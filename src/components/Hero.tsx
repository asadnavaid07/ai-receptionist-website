import { useState, useRef, useEffect, lazy, Suspense, useCallback } from 'react';
import type { RefObject } from 'react';
import { ShieldCheck, Globe, PhoneCall, MessageSquareText, Mail, Share2, CalendarCheck, ReceiptText, Check } from "lucide-react";
const WorldMapBackground = lazy(() => import("./WorldMapBackground"));
const ConversationDemo = lazy(() =>
  import("./conversation-demo").then((m) => ({ default: m.ConversationDemo }))
);
import { type CountryPricingConfig } from "@/lib/country-pricing";
import type { ConversationDemoHandle } from "./conversation-demo";
import type { VibeBuilderWidgetDemoHandle } from "./vibe-builder-widget-demo";
import { APP_BASE, APP_WS_BASE } from '@/lib/api';
import ConnectingOverlay from './ConnectingOverlay';
import { DemoSignupModal } from './demo-signup-modal';

declare global {
  interface Window {
    turnstile?: {
      render: (container: string | HTMLElement, options: Record<string, unknown>) => string;
      execute: (widgetId: string) => void;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || "";
const loadTurnstile = () => {
  if (window.turnstile) return Promise.resolve();

  return new Promise<void>((resolve) => {
    const script = document.createElement("script");
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    document.body.appendChild(script);
  });
};

type ConversationState = 'idle' | 'connecting' | 'live' | 'speaking' | 'error';

interface TranscriptMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface UseLiveVoiceOptions {
  scenario?: string;
  agentId?: string;
  demoToken?: string;
  onTranscript?: (message: TranscriptMessage) => void;
  onStateChange?: (state: ConversationState) => void;
}

function float32ToPCM16Base64(input: Float32Array, fromRate: number): string {
  let samples = input;
  if (fromRate !== 16000) {
    const ratio = fromRate / 16000;
    const outLen = Math.floor(input.length / ratio);
    samples = new Float32Array(outLen);
    for (let i = 0; i < outLen; i++) {
      const src = i * ratio;
      const lo = Math.floor(src);
      const hi = Math.min(lo + 1, input.length - 1);
      samples[i] = input[lo] + (input[hi] - input[lo]) * (src - lo);
    }
  }
  const pcm16 = new Int16Array(samples.length);
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  const bytes = new Uint8Array(pcm16.buffer);
  const CHUNK = 32768;
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += CHUNK) {
    binary += String.fromCharCode.apply(null, bytes.subarray(offset, offset + CHUNK) as unknown as number[]);
  }
  return btoa(binary);
}

function pcm16Base64ToFloat32(base64: string): Float32Array {
  const binaryStr = atob(base64);
  const bytes = new Uint8Array(binaryStr.length);
  const CHUNK = 32768;
  for (let offset = 0; offset < binaryStr.length; offset += CHUNK) {
    for (let i = offset; i < Math.min(offset + CHUNK, binaryStr.length); i++) {
      bytes[i] = binaryStr.charCodeAt(i);
    }
  }
  const pcm16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(pcm16.length);
  for (let i = 0; i < pcm16.length; i++) float32[i] = pcm16[i] / 32768;
  return float32;
}

function useLiveVoiceConversation({ scenario = 'receptionist', agentId, demoToken, onTranscript, onStateChange }: UseLiveVoiceOptions) {
  const [state, setState] = useState<ConversationState>('idle');
  const [error, setError] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const playbackCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const nextStartRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const stateRef = useRef<ConversationState>('idle');
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);


  const updateState = useCallback((s: ConversationState) => {
    stateRef.current = s;
    setState(s);
    onStateChange?.(s);
  }, [onStateChange]);

  const clearAudioQueue = useCallback(() => {
    const ctx = playbackCtxRef.current;
    activeSourcesRef.current.forEach(src => {
      try { src.stop(ctx ? ctx.currentTime : 0); } catch { /* already stopped */ }
    });
    activeSourcesRef.current = [];
    nextStartRef.current = 0;
  }, []);

  const cleanup = useCallback(() => {
    clearAudioQueue();
    if (silenceTimerRef.current) { clearTimeout(silenceTimerRef.current); silenceTimerRef.current = null; }
    try { processorRef.current?.disconnect(); } catch { /* ignore */ }
    processorRef.current = null;
    try { inputCtxRef.current?.close(); } catch { /* ignore */ }
    inputCtxRef.current = null;
    try { playbackCtxRef.current?.close(); } catch { /* ignore */ }
    playbackCtxRef.current = null;
    if (streamRef.current) { streamRef.current.getTracks().forEach(t => t.stop()); streamRef.current = null; }
    if (wsRef.current) { try { wsRef.current.close(); } catch { /* ignore */ } wsRef.current = null; }
    nextStartRef.current = 0;
  }, [clearAudioQueue]);

  const scheduleStateRestore = useCallback(() => {
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    silenceTimerRef.current = setTimeout(() => {
      if (stateRef.current === 'speaking') updateState('live');
    }, 350);
  }, [updateState]);

  const playChunk = useCallback((base64: string) => {
    const ctx = playbackCtxRef.current;
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    try {
      const float32 = pcm16Base64ToFloat32(base64);
      if (float32.length === 0) return;
      const buf = ctx.createBuffer(1, float32.length, 24000);
      buf.getChannelData(0).set(float32);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      const startTime = Math.max(nextStartRef.current, ctx.currentTime + 0.01);
      src.start(startTime);
      nextStartRef.current = startTime + buf.duration;
      activeSourcesRef.current.push(src);
      src.onended = () => { activeSourcesRef.current = activeSourcesRef.current.filter(s => s !== src); };
      if (stateRef.current !== 'speaking') updateState('speaking');
      scheduleStateRestore();
    } catch (e) {
      console.error('[LiveVoice] playChunk error', e);
    }
  }, [updateState, scheduleStateRestore]);

  const connect = useCallback(async (turnstileToken?: string, preAcquiredStream?: MediaStream | null, preAcquiredError?: string | null) => {
    try {
      setError(null);
      updateState('connecting');

      let stream: MediaStream;
      if (preAcquiredStream) {
        stream = preAcquiredStream;
      } else if (preAcquiredError) {
        setError(preAcquiredError);
        updateState('error');
        cleanup();
        return;
      } else {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        });
      }
      streamRef.current = stream;
      const playCtx = new AudioContext();
      playbackCtxRef.current = playCtx;
      if (playCtx.state !== 'running') await playCtx.resume();
      let wsParams: string;
      if (demoToken) {
        wsParams = `demoToken=${encodeURIComponent(demoToken)}`;
      } else if (agentId) {
        wsParams = `agentId=${encodeURIComponent(agentId)}`;
      } else {
        wsParams = `scenario=${encodeURIComponent(scenario)}`;
      }
      const tsParam = turnstileToken ? `&ts=${encodeURIComponent(turnstileToken)}` : '';
      const ws = new WebSocket(`${APP_WS_BASE}/api/gemini-live?${wsParams}${tsParam}`);
      wsRef.current = ws;
      ws.onmessage = async (event) => {
        try {
          const msg = JSON.parse(event.data as string);
          if (msg.type === 'ready') {
            const inputCtx = new AudioContext();
            inputCtxRef.current = inputCtx;
            if (inputCtx.state !== 'running') await inputCtx.resume();
            const nativeRate = inputCtx.sampleRate;
            const source = inputCtx.createMediaStreamSource(stream);
            const processor = inputCtx.createScriptProcessor(512, 1, 1);
            processorRef.current = processor;
            processor.onaudioprocess = (e) => {
              if (ws.readyState !== WebSocket.OPEN) return;
              const raw = e.inputBuffer.getChannelData(0);
              const pcmB64 = float32ToPCM16Base64(raw, nativeRate);
              ws.send(JSON.stringify({ type: 'audio', data: pcmB64 }));
            };
            source.connect(processor);
            processor.connect(inputCtx.destination);
            updateState('live');
            return;
          }
          if (msg.type === 'audio') { playChunk(msg.data as string); return; }
          if (msg.type === 'transcript') {
            onTranscript?.({ id: `${Date.now()}-${Math.random()}`, role: msg.role as 'user' | 'assistant', content: msg.text as string, timestamp: new Date() });
            return;
          }
          if (msg.type === 'turnComplete') { scheduleStateRestore(); return; }
          if (msg.type === 'interrupted') {
            clearAudioQueue();
            if (silenceTimerRef.current) { clearTimeout(silenceTimerRef.current); silenceTimerRef.current = null; }
            if (stateRef.current === 'speaking') updateState('live');
            return;
          }
          if (msg.type === 'error') {
            const raw = (msg.message as string) || '';
            const safe = /quota|rate.?limit|limit|exceeded/i.test(raw) ? 'Too many requests — please try again in a moment.' : 'Voice agent unavailable — please try again.';
            setError(safe); updateState('error'); cleanup();
          }
        } catch (e) { console.error('[LiveVoice] parse error', e); }
      };
      const wsConnectTime = Date.now();
      ws.onerror = () => {
        const elapsed = Date.now() - wsConnectTime;
        const msg = elapsed < 900 ? 'Too many requests — please try again in a moment.' : 'Voice connection failed — please try again.';
        setError(msg); updateState('error'); cleanup();
      };
      ws.onclose = () => {
        if (stateRef.current === 'connecting') { setError('Voice agent unavailable — please try again.'); updateState('error'); cleanup(); }
        else if (stateRef.current !== 'idle' && stateRef.current !== 'error') { cleanup(); updateState('idle'); }
      };
    } catch (err) {
      console.error('[LiveVoice] connect error', err);
      const name = err instanceof Error ? (err as Error).name : '';
      if (name === 'NotAllowedError') setError('Microphone permission denied — please allow mic access and try again.');
      else if (name === 'NotFoundError') setError('No microphone found — please connect one and try again.');
      else setError('Could not access microphone — please try again.');
      updateState('error');
      cleanup();
    }
  }, [scenario, agentId, demoToken, onTranscript, updateState, cleanup, clearAudioQueue, playChunk, scheduleStateRestore]);

  const disconnect = useCallback(() => { cleanup(); updateState('idle'); setError(null); }, [cleanup, updateState]);
  useEffect(() => () => { cleanup(); }, [cleanup]);

  return { state, error, connect, disconnect, isConnected: state === 'live' || state === 'speaking' };
}

const DEMO_AGENTS = [
  { id: 'callacy',  img:'/callgirl-Photoroom.webp' ,     emoji: '⚡', label: 'Callacy',  business: 'Callacy AI Platform', description: 'Ask our own AI receptionist about the platform, features, and how it works for your business.' },
  { id: 'plumbing',  img:'/wrench.webp' ,       emoji: '🪛', label: 'Plumbing', business: "Mike's Plumbing",     description: 'Book a job or report an emergency with a 24/7 plumbing response agent.' },
  { id: 'dentist',   img:'/teeth.webp' ,       emoji: '🦷', label: 'Dental',   business: 'Bright Smile Dental', description: 'Book appointments and ask about treatments. Warm and reassuring tone for nervous patients.' },
  { id: 'car_dealership', img:'/car.webp' ,  emoji: '🏎️', label: 'Auto',     business: 'Apex Motors',         description: 'Book test drives, handle service bookings, trade-in enquiries, and finance questions.' },
] as const;

type DemoScenario = typeof DEMO_AGENTS[number]['id'];


interface HeroComponentProps {
  onBuildWebsite?: (url: string) => void;
  customAgentId?: string;
  customDemoToken?: string;
  countryConfig?: CountryPricingConfig;
  eyebrow?: string;
  headline?: string;
  description?: string;
}

/* Click-to-load, not a bare <iframe>. YouTube's embed pulls roughly a megabyte
   of script and several third-party connections on load; dropping one straight
   into the hero would undo the LCP work. This shows the poster frame and only
   mounts the player once someone actually asks for it. */
/* The reference graphic, rebuilt: six event cards down the left, a curved
   dashed connector from each one, all converging on a single tick.

   The geometry is fixed on purpose. CARD_H and CARD_GAP below drive both the
   card layout and the SVG's viewBox, so the curves always meet the cards they
   belong to - a percentage-based layout would drift out of alignment the
   moment a label wrapped. The whole graphic scales as one unit instead. */
const FLOW_W = 300;
const CARD_H = 52;
const CARD_GAP = 8;
const CARD_W = 206;
const FLOW_H = 6 * CARD_H + 5 * CARD_GAP;
const NODE_R = 21;
const NODE_X = FLOW_W - NODE_R - 2;
const NODE_Y = FLOW_H / 2;

const FLOW_EVENTS = [
  { icon: PhoneCall,         title: "Call answered",          note: "New lead captured",       time: "3m ago",  tint: "bg-red-500",     wire: "#ef4444" },
  { icon: MessageSquareText, title: "Text replied",           note: "To: 0412 345 678",        time: "3m ago",  tint: "bg-emerald-500", wire: "#10b981" },
  { icon: Mail,              title: "Email responded",        note: "Quote request",           time: "3m ago",  tint: "bg-blue-500",    wire: "#3b82f6" },
  { icon: Share2,            title: "Social message handled", note: "New inquiry",             time: "3m ago",  tint: "bg-pink-500",    wire: "#ec4899" },
  { icon: CalendarCheck,     title: "Appointment booked",     note: "Tue, 21 May at 10:00 AM", time: "3m ago",  tint: "bg-sky-500",     wire: "#0ea5e9" },
  { icon: ReceiptText,       title: "Invoice paid",           note: "INV-1024 - $1,250",       time: "15m ago", tint: "bg-amber-500",   wire: "#f59e0b" },
];

function HeroFlowGraphic() {
  return (
    <div
      aria-hidden
      /* The graphic is laid out in fixed pixels so the connectors stay aligned
         with their cards, so it cannot reflow to fit a narrower column - it
         scales as one piece instead. Full size from xl up, three-quarters on
         the 1024-1279px laptops where the hero column is tightest.
         `origin-left` keeps it pinned to the same left edge as it shrinks. */
      className="_flow pointer-events-none absolute left-[50px] xl:left-[20px] top-[40%] xl:top-[48%] z-20 hidden origin-left -translate-y-[90%] scale-[0.75] lg:block xl:scale-100"
      style={{ width: FLOW_W, height: FLOW_H }}
    >
      {/* Connectors sit under the cards, so a curve leaving a dot is hidden
          behind the card it came from rather than crossing over it. */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${FLOW_W} ${FLOW_H}`}
        fill="none"
      >
        {FLOW_EVENTS.map((e, i) => {
          const y = i * (CARD_H + CARD_GAP) + CARD_H / 2;
          const x = CARD_W - 6;
          const endX = NODE_X - NODE_R - 2;
          /* Two control points pulled horizontally: the curve leaves each card
             flat and arrives at the tick flat, which is what stops the six
             lines crossing each other on the way in. */
          const d = `M ${x} ${y} C ${x + 44} ${y} ${endX - 40} ${NODE_Y} ${endX} ${NODE_Y}`;
          return (
            <path
              key={e.title}
              d={d}
              stroke={e.wire}
              strokeWidth="1.5"
              strokeDasharray="4 4"
              strokeLinecap="round"
              opacity="0.75"
              className="_flow-wire"
              style={{ animationDelay: `${240 + i * 380}ms` }}
            />
          );
        })}
      </svg>

      {/* Cards */}
      <div className="relative flex flex-col" style={{ gap: CARD_GAP }}>
        {FLOW_EVENTS.map((e, i) => (
          <div
            key={e.title}
            className="_flow-card relative flex items-center gap-2.5 rounded-xl border border-black/5 bg-white px-2.5 shadow-[0_10px_26px_-12px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-900"
            style={{ width: CARD_W, height: CARD_H, animationDelay: `${i * 380}ms` }}
          >
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white ${e.tint}`}>
              <e.icon className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[11.5px] font-bold leading-tight text-slate-900 dark:text-white">
                {e.title}
              </span>
              <span className="block truncate text-[9.5px] leading-tight text-slate-500 dark:text-slate-400">
                {e.note}
              </span>
              <span className="block text-[8px] leading-tight text-slate-400 dark:text-slate-500">
                {e.time}
              </span>
            </span>
            {/* The dot each connector leaves from. */}
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${e.tint}`} />
          </div>
        ))}
      </div>

      {/* The tick everything converges on. */}
      <div
        className="_flow-node absolute flex items-center justify-center rounded-full border border-black/5 bg-white shadow-[0_10px_28px_-10px_rgba(15,23,42,0.5)] dark:border-white/10 dark:bg-zinc-900"
        style={{
          width: NODE_R * 2,
          height: NODE_R * 2,
          left: NODE_X - NODE_R,
          top: NODE_Y - NODE_R,
        }}
      >
        <Check className="h-5 w-5 text-red-600" strokeWidth={3} />
      </div>
    </div>
  );
}

const HERO_VIDEO_ID = "elOktgfNFNg";

function HeroVideo() {
  const [started, setStarted] = useState(false);

  return (
    <div className="mt-3 w-full max-w-full sm:max-w-[420px] lg:hidden">
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-black/10 bg-black shadow-lg dark:border-white/10">
        {started ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${HERO_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
            title="Callacy AI walkthrough"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label="Play the Callacy walkthrough video"
            className="group absolute inset-0 cursor-pointer"
          >
            <img
              src={`https://i.ytimg.com/vi/${HERO_VIDEO_ID}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/15" />
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-600 shadow-lg shadow-red-900/40 transition-transform duration-300 group-hover:scale-110">
              <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-6 w-6 text-white" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

const HeroComponent = ({ onBuildWebsite, customAgentId, customDemoToken, countryConfig, eyebrow, headline, description }: HeroComponentProps) => {

  // Demo state
  const [selectedScenario, setSelectedScenario] = useState<DemoScenario>('callacy');
 
  const [customUrl, setCustomUrl] = useState('');
  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;
  const [typedPlaceholder, setTypedPlaceholder] = useState('');
  useEffect(() => {
    if (isMobile) return;
    const phrases = [
      'dentist.com',
      'plumbingpros.com',
      'hvacexperts.com',
      'lawfirmnyc.com',
      'realestatehub.com',
      'Write your business name or website',
    ];
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const current = phrases[phraseIdx];
      if (!deleting) {
        charIdx++;
        setTypedPlaceholder(current.slice(0, charIdx));
        if (charIdx === current.length) { deleting = true; timer = setTimeout(tick, 1800); return; }
      } else {
        charIdx--;
        setTypedPlaceholder(current.slice(0, charIdx));
        if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; timer = setTimeout(tick, 400); return; }
      }
      timer = setTimeout(tick, deleting ? 45 : 80);
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, [isMobile]);
  const [showRateLimitModal, setShowRateLimitModal] = useState(false);
  const [showDemoEndedModal, setShowDemoEndedModal] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string>("");
  const tokenResolveRef = useRef<((token: string) => void) | null>(null);
    const videoRef = useRef(null);


  const initTurnstile = useCallback(() => {
    if (!TURNSTILE_SITE_KEY || !window.turnstile || !turnstileRef.current || widgetIdRef.current) return;
    try {
      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        appearance: "interaction-only",
        execution: "execute",
        callback: (token: string) => { tokenResolveRef.current?.(token); tokenResolveRef.current = null; },
        "expired-callback": () => { tokenResolveRef.current?.(""); tokenResolveRef.current = null; },
        "error-callback": (code: unknown) => {
          console.error('[Demo] Turnstile widget error:', code);
          tokenResolveRef.current?.("");
          tokenResolveRef.current = null;
        },
      });
    } catch (e) {
      console.error('[Demo] Turnstile render failed:', e);
    }
  }, []);



  const getTurnstileToken = useCallback((): Promise<string> => {
    if (!TURNSTILE_SITE_KEY || !window.turnstile) return Promise.resolve("");
    if (!widgetIdRef.current) { console.error('[Demo] Turnstile widget not initialised yet'); return Promise.resolve(""); }
    return new Promise((resolve) => {
      const timeout = setTimeout(() => { console.error('[Demo] Turnstile token timeout after 12s'); tokenResolveRef.current = null; resolve(""); }, 12000);
      tokenResolveRef.current = (token: string) => { clearTimeout(timeout); resolve(token); };
      try { window.turnstile!.execute(widgetIdRef.current); }
      catch (e) { console.error('[Demo] Turnstile execute failed:', e); clearTimeout(timeout); tokenResolveRef.current = null; resolve(""); }
    });
  }, []);

  const resetTurnstile = useCallback(() => {
    tokenResolveRef.current = null;
    if (widgetIdRef.current && window.turnstile) {
      try { window.turnstile.reset(widgetIdRef.current); } catch { /* ignore */ }
    }
  }, []);

  const { state, error, connect, disconnect, isConnected } = useLiveVoiceConversation({
    scenario: selectedScenario,
    agentId: customAgentId,
    demoToken: customDemoToken,
  });

  useEffect(() => {
    if (error && error.includes('Too many requests')) setShowRateLimitModal(true);
  }, [error]);

  const firstAudioFiredRef = useRef(false);
  const [overlayVisible, setOverlayVisible] = useState(false);
  useEffect(() => {
    if (isVerifying || state === 'connecting') {
      firstAudioFiredRef.current = false;
      setOverlayVisible(true);
    } else if (state === 'speaking' && !firstAudioFiredRef.current) {
      firstAudioFiredRef.current = true;
      setOverlayVisible(false);
    } else if (state === 'idle' || state === 'error') {
      setOverlayVisible(false);
      firstAudioFiredRef.current = false;
    }
  }, [isVerifying, state]);

  const activeAgent = DEMO_AGENTS.find(a => a.id === selectedScenario) ?? DEMO_AGENTS[0];



const handleMicClick = useCallback(async () => {
  if (isConnected) {
    disconnect();
    resetTurnstile();
    return;
  }

  // Request mic FIRST — must be within the user-gesture context before any await.
  let micStream: MediaStream | null = null;
  let micErrorMsg: string | null = null;
  try {
    micStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
  } catch (err) {
    const name = err instanceof Error ? (err as Error).name : '';
    if (name === 'NotAllowedError') micErrorMsg = 'Microphone permission denied — please allow mic access and try again.';
    else if (name === 'NotFoundError') micErrorMsg = 'No microphone found — please connect one and try again.';
    else micErrorMsg = 'Could not access microphone — please try again.';
  }

  try {
    const res = await fetch(`${APP_BASE}/api/demo-rate-status`);
    if (res.ok) {
      const data = await res.json();
      if (data.callAllowed === false) {
        if (micStream) micStream.getTracks().forEach(t => t.stop());
        setShowRateLimitModal(true);
        return;
      }
    }
  } catch {}

  setIsVerifying(true);

  await loadTurnstile();
  initTurnstile();

  const token = await getTurnstileToken();

  setIsVerifying(false);

  if (token) {
    connect(token, micStream, micErrorMsg);
  } else {
    if (micStream) micStream.getTracks().forEach(t => t.stop());
    resetTurnstile();
  }
}, [
  isConnected,
  connect,
  disconnect,
  getTurnstileToken,
  resetTurnstile,
  initTurnstile,
]);

  useEffect(() => {
    window.dispatchEvent(new Event(isConnected ? "callacy:vibeActive" : "callacy:vibeIdle"));
  }, [isConnected]);

  useEffect(() => {
    window.dispatchEvent(new Event(isConnected ? "callacy:scrollLock" : "callacy:scrollUnlock"));
    return () => { window.dispatchEvent(new Event("callacy:scrollUnlock")); };
  }, [isConnected]);

  const callTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (isConnected) {
      callTimerRef.current = setTimeout(() => {
        disconnect();
        setShowDemoEndedModal(true);
        window.dispatchEvent(new Event("callacy:demoLimitReached"));
      }, 2 * 60 * 1000);
    } else {
      if (callTimerRef.current) { clearTimeout(callTimerRef.current); callTimerRef.current = null; }
    }
    return () => { if (callTimerRef.current) { clearTimeout(callTimerRef.current); callTimerRef.current = null; } };
  }, [isConnected, disconnect]);

  const handleMicClickRef = useRef(handleMicClick);
  useEffect(() => { handleMicClickRef.current = handleMicClick; }, [handleMicClick]);

  useEffect(() => {
    if (!customDemoToken && !customAgentId) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const t = setTimeout(() => { handleMicClickRef.current(); }, 350);
    return () => clearTimeout(t);
  }, [customDemoToken, customAgentId]);

  const getStateText = () => {
    switch (state) {
      case 'connecting': return 'Connecting...';
      case 'live': return 'Listening...';
      case 'speaking': return 'AI is speaking...';
      case 'error': return error || 'An error occurred';
      default: return 'Click to start a voice conversation with our AI Assistant';
    }
  };


  
  return (
    <>
      <style>{`
        /* Cards deal in one at a time; each connector draws itself right after
           its own card lands; the tick pops once the last wire has arrived.
           One 9s cycle, then it replays. */
        @keyframes _flowCard {
          0%      { opacity: 0; transform: translateX(-16px) scale(.96); }
          6%, 88% { opacity: 1; transform: translateX(0) scale(1); }
          96%,100%{ opacity: 0; transform: translateX(-16px) scale(.96); }
        }
        ._flow-card { animation: _flowCard 9s cubic-bezier(0.4,0,0.2,1) infinite both; }

        /* dasharray/dashoffset is what makes a path appear to draw itself. */
        @keyframes _flowWire {
          0%      { stroke-dashoffset: 240; opacity: 0; }
          6%      { opacity: .75; }
          26%,88% { stroke-dashoffset: 0; opacity: .75; }
          96%,100%{ opacity: 0; }
        }
        ._flow-wire { stroke-dashoffset: 240; animation: _flowWire 9s linear infinite both; }

        @keyframes _flowNode {
          0%, 26% { opacity: 0; transform: scale(.4); }
          34%     { opacity: 1; transform: scale(1.15); }
          40%,88% { opacity: 1; transform: scale(1); }
          96%,100%{ opacity: 0; transform: scale(.4); }
        }
        ._flow-node { animation: _flowNode 9s cubic-bezier(0.34,1.4,0.5,1) infinite both; }

        @media (prefers-reduced-motion: reduce) {
          ._flow-card, ._flow-wire, ._flow-node { animation: none; opacity: 1; transform: none; }
          ._flow-wire { stroke-dashoffset: 0; }
        }
        @keyframes _carFloat {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-16px); }
        }
        ._car-float { animation: _carFloat 4.5s ease-in-out infinite; will-change: transform; }
        @media (prefers-reduced-motion: reduce) { ._car-float { animation: none; } }
        @keyframes _hf1{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes _hf2{0%,100%{transform:translateY(0)}50%{transform:translateY(10px)}}
        ._hfa{animation:_hf1 2.2s ease-in-out infinite;will-change:transform}
        ._hfb{animation:_hf2 2.6s ease-in-out infinite;will-change:transform}
      `}</style>
      {/* ── Top Hero ── */}
      <WorldMapBackground>
 <div
  className="flex h-auto lg:h-[703px] relative px-4 sm:px-6 lg:px-0 justify-center mx-auto mb-[4rem] lg:mb-[0rem] mt-[5rem]  bg-cover  "
>
        
        <div className="relative isolate grid grid-cols-1 lg:grid-cols-12 w-full">
          {/* Backdrop for the whole grid. Two <img> tags rather than one with a
              swapped src: the theme is a CSS class, not React state, so letting
              CSS choose means no re-render and no flash on toggle, and the
              hidden one is never fetched - a display:none image is not a load
              the browser makes.

              An <img> rather than a CSS background so each can carry a srcset.
              `-top-20` matches the hero's mt-[5rem], so the picture runs behind
              the translucent navbar instead of starting where it ends.
              `isolate` on the parent keeps the negative z-index inside this
              grid. Eager because it is above the fold, but low priority so it
              never competes with the hero portrait the LCP preload fetches. */}
          <img
            src="/Hero/herobg2-1536.webp"
            srcSet="/Hero/herobg2-1024.webp 1024w, /Hero/herobg2-1536.webp 1536w"
            sizes="(min-width: 1350px) 1350px, 100vw"
            alt=""
            aria-hidden
            width="1672"
            height="941"
            loading="eager"
            fetchPriority="low"
            decoding="async"
            className="pointer-events-none absolute inset-x-0 -top-20 bottom-0 -z-10 hidden w-full object-cover object-[40%_30%] lg:block lg:dark:hidden"
          />
          <img
            src="/Hero/herobg3-1536.webp"
            srcSet="/Hero/herobg3-1024.webp 1024w, /Hero/herobg3-1536.webp 1536w"
            sizes="(min-width: 1350px) 1350px, 100vw"
            alt=""
            aria-hidden
            width="1672"
            height="941"
            loading="eager"
            fetchPriority="low"
            decoding="async"
            className="pointer-events-none absolute inset-x-0 -top-20 bottom-0 -z-10 hidden w-full object-cover object-[40%_30%] lg:dark:block"
          />
          <div className="flex lg:col-span-5">
    <div className={`flex flex-col ml-2 2xl:ml-16 justify-start items-start mt-8   ${!headline?"mt-[2rem]":"lg:mt-4 2xl:mt-[2rem]"}`}>

      {/* Badge */}
     <div className={`border-2 border-[#F5CFCF]  dark:border-[#E30000] flex justify-center items-center text-[12px] sm:text-[14px] xl:text-[16px] text-[#E30000] rounded-3xl z-20 px-4 h-[30px] ${headline?"mb-2 xl:mb-1 ":"mb-2.5 xl:mb-3 "} max-w-fit`}>
        <span className="spark">
          
            <img
              src="/Hero/star.webp"
              alt="star"
              width="25"
              height="25"
              className="w-[20px] h-[20px] sm:w-[20px] sm:h-[20px]"
            />
        
        </span>
        <span>
          {eyebrow
            ? eyebrow.toUpperCase()
            : countryConfig
              ? `Full Front Desk For Australian Businesses `
              : "REVOLUTIONARY AI BREAKTHROUGH"}
        </span>
      </div>

      {/* Heading */}
      <div className="relative flex flex-col gap-1.5 lg:gap-2 xl:gap-2 2xl:gap-4 z-10">

        {headline ? (
          <h1
  className="
    text-[clamp(2.3rem,4vw,3.7rem)]
    font-black
    leading-[0.95]
    tracking-tight
    text-black
    dark:text-white
    // drop-shadow-[0_4px_10px_rgba(255,255,255,0.18)]
  "
>
  Forget Hiring a Receptionist.{" "}
  <span className="text-red-600">
    Get a Complete Front Desk!
  </span>
</h1>
        ) : (
          <>
       <h1
  className="
    text-[clamp(2.4rem,4vw,4.3rem)]
    2xl:text-[4.5rem]
    font-black
    leading-[0.95]
    2xl:leading-[0.85]
    tracking-tight
    text-black
    dark:text-white
  "
>
  Your AI Front Desk{" "}
  <span
    className="
      text-[clamp(2.4rem,4vw,4.3rem)]
      2xl:text-[4.5rem]
      text-[#D21323]
      
    "
  >
    for Aussie Businesses
  </span>
</h1>
           
          </>
        )}

        {/* Paragraph */}
        <p className={`2xl:mt-3 text-[15px] sm:text-[13px] ${description ? "md:text-[18px]" : "md:text-[19px]"} mt-0 leading-relaxed 2xl:${description?"text-[22px]":"text-[24px]"} text-black dark:text-white/90 w-full md:w-[100%] leading-7 sm:leading-8`}>
          {description ? description : (
            <>
Answers calls, texts, emails & socials. Captures enquiries in Callacy CRM, creates and sends quotes & invoices.

              <span className="font-bold text-[#D21323]">  All in one place.</span>
            </>
          )}
         
        </p>

                   <div className="  flex mt-2 w-full max-w-2xl items-center rounded-2xl border-[2px] border-[#F59191] dark:border-red-900 dark:bg-black/40   p-1 shadow-[0_0_30px_rgba(255,0,0,0.12)] backdrop-blur-md">
                  <Globe className="ml-2 shrink-0 w-5 h-5 text-[#AFAFAF]" />
                  <input     type="url"
                        value={customUrl}
                        onChange={e => setCustomUrl(e.target.value)} placeholder={typedPlaceholder} className="flex-1 bg-transparent px-1 lg:px-4 text-[13px] md:text-[15px] xl:text-[21px] font-normal text-black dark:text-white placeholder:text-[#AFAFAF] dark:placeholder:text-gray-500 outline-none" />
                  <button   disabled={!customUrl.trim()}
                      onClick={() => {
                        const url = customUrl.trim();
                        if (!url || !onBuildWebsite) return;
                        (document.activeElement as HTMLElement)?.blur();
                        onBuildWebsite(url);
                      }}
                   className="relative overflow-hidden rounded-xl bg-[#D21323] px-2 py-2 md:px-3 md:py-3 xl:px-[12px] xl:py-[12px] text-[14px] sm:text-[12px] md:text-base xl:text-xl font-semibold text-white shadow-[0_0_25px_rgba(255,0,0,0.35)] transition hover:scale-105 whitespace-nowrap">
  <span
    aria-hidden="true"
    className="_btn-shimmer pointer-events-none absolute top-0 left-0 h-full w-1/3"
    style={{ background: 'linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.45) 50%,transparent 100%)', transform: 'skewX(-20deg)' }}
  />
  <span className="relative z-10">Launch AI Agent →</span>
</button>
                </div>
                <p className="mt-1 text-[12.5px] sm:text-[14px] text-[#5E5E5E] dark:text-gray-400 lg:text-[17px]">
                  In 3 minutes, experience the future of your business.
                </p>
               <div className="mt-3 mb-2 md:mt-3 md:mb-0 flex flex-wrap items-center gap-2 md:gap-0 xl:flex-nowrap xl:gap-3 text-base">
  {/* Trusted */}
  {/* <div className="flex items-center gap-3 min-w-[210px]">
    <div className="relative shrink-0">
      <img
        src="/Hero/people.webp"
        alt="people"
        loading="lazy"
        width="156"
        height="60"
        className="w-[90px] md:w-[120px] xl:w-[156px] h-auto object-contain"
      />

      <div className="
        absolute -right-3 bottom-2
        w-[32px] h-[32px] 
        sm:w-[38px] sm:h-[38px]
        xl:w-[45px] xl:h-[45px]
        rounded-full bg-[#D21323]
        border-2 border-white
        flex items-center justify-center
        text-white font-bold
        text-[10px] sm:text-xs xl:text-sm
      ">
        10K+
      </div>
    </div>

    <div className="flex flex-col items-start">
      <p className="text-[11px] xl:text-[13px] md:text-sm text-black dark:text-white">
        Trusted By 10K+ Businesses
      </p>

      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <img
            key={star}
            src="/Hero/Star 1.webp"
            alt="star"
            width="17"
            height="17"
            className="w-[12px] sm:w-[15px] md:w-[17px] h-auto object-contain"
          />
        ))}

        <p className="font-bold text-[12px] sm:text-[14px] md:text-[15px] text-black dark:text-white ml-2">
          4.9/5
        </p>
      </div>
    </div>
  </div> */}

  {/* Rating pill, sitting above the compliance badges. The review count is
      literal rather than read from @/data/testimonials - the hero is on the
      critical path and is not lazy-loaded, so pulling that module in here
      would add the whole testimonial set to the initial bundle. Keep it in
      step with INITIAL_TESTIMONIALS + CASE_STUDY_TESTIMONIALS. */}
  <div className="w-full xl:w-auto">
    <div className="mb-2 inline-flex max-w-full items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 py-1 pl-1.5 pr-3 sm:mb-2 sm:gap-2.5 sm:py-1.5 sm:pl-2 sm:pr-3.5 xl:mb-0 xl:mr-3">
      {/* The faces and the rating belong together - a number is a claim, a
          row of customers is the evidence for it. */}
      <img
        src="/Hero/people.webp"
        alt=""
        width="273"
        height="96"
        loading="lazy"
        decoding="async"
        className="h-6 w-auto shrink-0 sm:h-7"
      />
      {/* Stars over the count rather than beside it - stacking halves the
          pill's width, which is what lets it share a row with the compliance
          badges instead of pushing them onto their own line. */}
      <span className="flex min-w-0 flex-col gap-0.5 leading-none">
        <span className="flex items-center gap-0.5" aria-hidden>
          {[1, 2, 3, 4, 5].map((n) => (
            <svg key={n} viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 text-amber-400 sm:h-4 sm:w-4">
              <path d="M12 2l2.9 6.2 6.6.9-4.8 4.6 1.2 6.5L12 17.1 6.1 20.2l1.2-6.5L2.5 9.1l6.6-.9z" />
            </svg>
          ))}
        </span>
        <span className="whitespace-nowrap text-[10px] font-semibold leading-tight text-red-600 sm:text-[11px] dark:text-red-400">
          4.9 / 5 across 15 verified reviews
        </span>
      </span>
    </div>
  </div>

  {/* SOC 2 */}
  <div className="flex">
  <div className="flex items-center gap-2.5 px-1 py-1.5 sm:py-2 xl:px-3 rounded-xl">
    <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-black dark:text-white shrink-0" />
    <div className="flex flex-col leading-tight">
      <span className="text-[12px] xl:text-sm font-bold text-black dark:text-white">SOC 2</span>
      <span className="text-[10px] xl:text-sm text-black/70 dark:text-white/70">Compliant</span>
    </div>
  </div>

  {/* GDPR */}
  <div>

  
  <div className="flex items-center gap-2.5 px-1 py-1.5 sm:py-2 xl:px-3 rounded-xl">
    <svg
      className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-black dark:text-white shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>

    <div className="flex flex-col leading-tight">
      <span className="text-[12px] xl:text-sm font-bold text-black dark:text-white">GDPR</span>
      <span className="text-[10px] xl:text-sm text-black/70 dark:text-white/70">Compliant</span>
    </div>
  </div>
</div> </div></div>

                <HeroVideo />
              </div>
            </div>
          </div>

          <div className="flex items-start justify-center lg:col-span-7">
            <div className='relative flex justify-center items-end lg:items-baseline  h-full  w-[88%] xl:w-[95%] max-w-[740px]'>
              <HeroFlowGraphic />

              {/* Thought bubble, pinned to the right end of this column. It is
                  a transparent PNG source, so it is encoded with alpha and
                  needs no frame of its own. Scaled down on the 1024-1279px
                  laptops for the same reason the flow graphic is - the column
                  is tightest there. */}
              <img
                src="/Hero/car-520.webp"
                srcSet="/Hero/car-320.webp 320w, /Hero/car-520.webp 520w"
                sizes="(min-width: 1280px) 260px, 190px"
                alt=""
                aria-hidden
                width="520"
                height="520"
                loading="lazy"
                decoding="async"
                className="_car-float pointer-events-none absolute right-0 top-6 z-20 hidden w-[190px] lg:block xl:w-[260px]"
              />
              
              
            
       {/* <img src='/New/waves7.webp' alt='circle' loading="eager" className="absolute  z-10 w-[95%]  lg:left-auto top-[30%] 2xl:left-auto right-auto bottom-auto object-cover" />
              <img src='/New/circlen.webp' alt='circle' loading="eager" className="absolute  z-10 w-auto  sm:max-w-[497px] md:max-w-[345px] lg:max-w-[450px]    lg:left-auto top-[60px] 2xl:left-auto right-auto bottom-auto object-cover" /> */}
{/* <picture className="hidden lg:block">
  <source
    type="image/webp"
    srcSet="/new32-640.webp 640w, /new32-800.webp 800w"
    sizes="(min-width: 1536px) 665px, (min-width: 1280px) 590px, 53vw"
  />

  <img
    src="/new32-640.webp"
    alt="girl"
    fetchPriority="high"
    loading="eager"
    decoding="async"
    width="665"
    height="793"
    className="w-full lg:w-[93%] xl:w-[83%] 2xl:w-[94%] z-10 object-contain"
  />
</picture> */}
</div>
          </div>
        </div>

        {/* ─── Marquee ticker strip ─── */}
        <div className={`w-full z-40 absolute top-full mt-1.5 lg:mt-0 ${countryConfig?.country === "au" ? "lg:top-[70%] xl:top-[72%]" : "lg:top-[73%] xl:top-[73%]"} 2xl:top-[84%] overflow-hidden`}
    >
          <style>{`
            @keyframes hero-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
            .hero-marquee-track { animation: hero-marquee 35s linear infinite; will-change: transform; }
            .hero-marquee-track:hover { animation-play-state: paused; }
          `}</style>
          <div className="hero-marquee-track flex items-center py-8" style={{ width: 'max-content' }}>
            {[
             
              { line1: "Set-up in", line2: "60 Seconds" },
              { line1: "Cancel", line2: "Anytime" },
              { line1: "1 Month", line2: "Free Trial" },
           
             
              { line1: "24/7 Live", line2: "Smart Answering" },
              { line1: "Smart", line2: "Bookings" },
              { line1: "Follow-Up", line2: "Automation" },
              { line1: "More Customers", line2: "More Revenue" },
              { line1: "Appointment", line2: "Booked" },
              { line1: "Quote", line2: "Sent" },
              { line1: "Missed Call", line2: "Recovered" },
              
              { line1: "Set-up in", line2: "60 Seconds" },
              { line1: "Cancel", line2: "Anytime" },
              { line1: "1 Month", line2: "Free Trial" },
             
             
              { line1: "24/7 Live", line2: "Smart Answering" },
              { line1: "Smart", line2: "Bookings" },
              { line1: "Follow-Up", line2: "Automation" },
              { line1: "More Customers", line2: "More Revenue" },
              { line1: "Appointment", line2: "Booked" },
              { line1: "Quote", line2: "Sent" },
              { line1: "Missed Call", line2: "Recovered" },
            ].map((item, i) => (
              <span key={i} className="flex items-center text-white whitespace-nowrap">
                <span className="flex flex-col leading-tight px-2.5 md:px-5">
                  <span className="text-[20px] md:text-[24px] text-black dark:text-white">{item.line1} {item.line2}</span>
                  {/* <span className="text-[12px] md:text-[24px] font-semibold text-black">{item.line2}</span> */}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0 mx-1 select-none" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Demo Section ── */}
     

<Suspense fallback={null}>
  {showRateLimitModal && (
    <DemoSignupModal isRateLimit onClose={() => setShowRateLimitModal(false)} />
  )}
</Suspense>
      {showDemoEndedModal && <DemoSignupModal agentName={activeAgent?.business ?? null} isRateLimit={true} onClose={() => setShowDemoEndedModal(false)} />}

      {/* Connecting overlay — lazy-loaded so framer-motion doesn't block initial render */}
      <Suspense fallback={null}>
        <ConnectingOverlay visible={overlayVisible} />
      </Suspense>
      </WorldMapBackground>
    </>
  );
};

export default HeroComponent;