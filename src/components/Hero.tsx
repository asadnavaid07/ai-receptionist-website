import { useState, useRef, useEffect, lazy, Suspense, useCallback } from 'react';
import type { RefObject } from 'react';
import { ShieldCheck, Globe, Sparkles, Zap, ArrowRight } from "lucide-react";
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
const HERO_VIDEO_ID = "elOktgfNFNg";

/* The ticker. Rendered twice - once inside the copy column for desktop, once
   after the grid for mobile - because on a phone the columns stack and the
   strip belongs under the portrait rather than above it. Same markup either
   way, so the two can never drift apart. */
function HeroMarquee({ className = "" }: { className?: string }) {
  return (
    <div className={`z-30 overflow-hidden ${className}`}>
      <style>{`
      @keyframes hero-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      .hero-marquee-track { animation: hero-marquee 35s linear infinite; will-change: transform; }
      .hero-marquee-track:hover { animation-play-state: paused; }
      `}</style>
      <div className="hero-marquee-track flex items-center " style={{ width: 'max-content' }}>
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
  );
}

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

  /* Shared by the button and the Enter key, so typing a URL and hitting return
     does the same thing as clicking. Blurs first: on mobile the keyboard stays
     up over the result otherwise. */
  const submitUrl = () => {
    const url = customUrl.trim();
    if (!url || !onBuildWebsite) return;
    (document.activeElement as HTMLElement)?.blur();
    onBuildWebsite(url);
  };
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
        /* The bubble drifts, so it reads as hovering rather than pasted on. */
        @keyframes _cloudImgFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        ._cloud-img { animation: _cloudImgFloat 6.5s ease-in-out infinite; will-change: transform; }
        @media (prefers-reduced-motion: reduce) { ._cloud-img { animation: none; } }
        @keyframes _hf1{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes _hf2{0%,100%{transform:translateY(0)}50%{transform:translateY(10px)}}
        ._hfa{animation:_hf1 2.2s ease-in-out infinite;will-change:transform}
        ._hfb{animation:_hf2 2.6s ease-in-out infinite;will-change:transform}
      `}</style>
      {/* ── Top Hero ── */}
      {/* <WorldMapBackground> */}
 <div
  className="isolate flex h-[calc(100svh-5rem)] lg:h-[min(703px,calc(100vh-5rem))] 2xl:h-[700px] relative overflow-x-clip px-4 sm:px-6 lg:px-0 justify-center mx-auto mb-0 lg:mb-[0rem] mt-[5rem]  bg-cover  "
>
            {/* Light-mode background. Back to an <img>, so the theme swap is
              pure CSS again - the hidden one is never fetched. */}
          <img
            src="/whitebg.webp"
            alt=""
            aria-hidden
            width="1672"
            height="941"
            loading="eager"
            fetchPriority="low"
            decoding="async"
            className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full object-cover object-center lg:block lg:dark:hidden "
          />
          <img
            src="/darkbg.webp"
            alt=""
            aria-hidden
            width="1672"
            height="941"
            loading="eager"
            fetchPriority="low"
            decoding="async"
            className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full object-cover object-center lg:dark:block"
          />
        <div className="relative isolate min-w-0 max-w-[1450px] grid h-full grid-cols-1 grid-rows-[auto_minmax(0,1fr)] lg:h-auto lg:grid-cols-12 lg:grid-rows-1 w-full">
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
      
          <div className="flex min-w-0 lg:col-span-6">
    <div className={`flex min-w-0 flex-col ml-2 md:ml-4 2xl:ml-16 justify-start items-start mt-8   mt-[2rem]`}>

      {/* Eyebrow. A gradient hairline ring around a solid core rather than a
          flat 2px border: the ring is a 1.5px gradient-filled parent showing
          through the padding, which no single border colour can do. The star
          image was a 25px raster for a glyph, so it is an icon now. */}
      <div className="relative z-20 mb-2.5 max-w-fit xl:mb-3">
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-[3px] rounded-full bg-[#D21323]/20 blur-md dark:bg-[#D21323]/40"
        />
        <span className="relative block rounded-full bg-gradient-to-r from-[#F3B4B4] via-[#D21323] to-[#F3B4B4] p-[1.5px] shadow-[0_6px_18px_-8px_rgba(210,19,35,0.6)] dark:from-[#7A0A12] dark:via-[#FF3B47] dark:to-[#7A0A12]">
          <span className="relative flex items-center gap-1.5 overflow-hidden rounded-full bg-white px-3 py-[5px] sm:gap-2 sm:px-4 sm:py-1.5 dark:bg-black">
            <span
              aria-hidden="true"
              className="_btn-shimmer pointer-events-none absolute top-0 left-0 h-full w-1/3"
              style={{ background: 'linear-gradient(90deg,transparent 0%,rgba(210,19,35,0.18) 50%,transparent 100%)', transform: 'skewX(-20deg)' }}
            />
            <Sparkles className="relative z-10 h-3.5 w-3.5 shrink-0 text-[#D21323] sm:h-4 sm:w-4" strokeWidth={2.5} />
            <span className="relative z-10 bg-gradient-to-r from-[#B00E1D] via-[#E30000] to-[#FF5A64] bg-clip-text text-[10.5px] font-bold uppercase tracking-[0.11em] text-transparent sm:text-[12px] xl:text-[13px]">
              {eyebrow
                ? eyebrow.toUpperCase()
                : countryConfig
                  ? `AUSTRALIAN-BUILT AI BUSINESS PLATFORM`
                  : "REVOLUTIONARY AI BREAKTHROUGH"}
            </span>
          </span>
        </span>
      </div>

      {/* Heading */}
      <div className="relative mt-1 flex w-full flex-col gap-[0.5rem] lg:gap-[0.9rem] xl:gap-2 2xl:gap-4 z-30">

        {headline ? (
          <h1
  className="
    text-[clamp(2.1rem,8.8vw,3.7rem)] max-[400px]:text-[1.8rem] sm:text-[clamp(2.1rem,4vw,3.7rem)]
    font-black
    leading-[0.95]
    tracking-tight
    text-black
    dark:text-white
  "
>
  {/* Two explicit lines rather than letting it wrap: the old copy ran to
      three or four lines at laptop widths. Both halves are near the same
      length, so the break reads as deliberate. */}
  <span className="block">Skip the Receptionist.</span>
  <span className="block text-[#D21323]">Get a Full Front Desk.</span>
</h1>
        ) : (
          <>
       <h1
  className="
    text-[clamp(2.1rem,8.8vw,3.7rem)] max-[400px]:text-[1.8rem] sm:text-[clamp(2.1rem,4vw,3.7rem)]
    font-black
    leading-[0.95]
    tracking-tight
    text-black
    dark:text-white
  "
>
  {/* Same scale and the same two-line break as the US headline, so the two
      markets read identically rather than one running to three lines. */}
  <span className="block">Start, Run &amp; Grow</span>
  <span className="block text-[#D21323]">Your Business with AI.</span>
</h1>
           
          </>
        )}

        {/* Paragraph */}
        <p className={`2xl:mt-3 text-[15px]  sm:text-[13px] ${description ? "md:text-[18px]" : "md:text-[19px]"} mt-1 leading-relaxed 2xl:${description?"text-[22px]":"text-[24px]"} text-black dark:text-white/90 w-full md:w-[100%] leading-7 sm:leading-8`}>
          {description ? description : (
            <>
              Build your website, find leads and manage socials. Let AI answer calls, book jobs, send quotes and invoice customers.
              <span className="font-bold text-[#D21323]"> One subscription.</span>
            </>
          )}
         
        </p>

                {/* Composer-style field. The input owns the full top of the
                    card and the controls sit below a hairline rule - the rule is
                    what stops the gap between them reading as dead space, and it
                    is what the height is actually buying. */}
                <div className="relative mt-3 w-full max-w-xl overflow-hidden rounded-[22px] border border-black/10 bg-white/95 shadow-[0_18px_45px_-20px_rgba(15,23,42,0.4)] backdrop-blur-md transition-[border-color,box-shadow] duration-300 focus-within:border-[#D21323]/50 focus-within:shadow-[0_0_0_4px_rgba(210,19,35,0.09),0_22px_50px_-20px_rgba(210,19,35,0.35)] dark:border-white/[0.09] dark:bg-white/[0.04]">
                  {/* Brand wash in the corner and a lit top edge, so the card has
                      some depth of its own instead of sitting flat on the hero. */}
                  <span aria-hidden className="pointer-events-none absolute -left-16 -top-24 h-52 w-52 rounded-full bg-[#D21323]/15 blur-3xl dark:bg-[#D21323]/25" />
                  <span aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#D21323]/50 to-transparent" />

                  <div className="relative px-4 pt-2.5 sm:px-5 sm:pt-3 2xl:pt-5">
                    <label className="flex cursor-text items-center gap-2.5">
                      {/* Live dot: the field is ready and waiting, and it gives
                          the caret something to sit against. */}
                      <span className="relative flex h-2 w-2 shrink-0">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D21323]/60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D21323]" />
                      </span>
                      <input
                        type="url"
                        value={customUrl}
                        onChange={e => setCustomUrl(e.target.value)}
                        onKeyDown={e => { if (e.key === "Enter") submitUrl(); }}
                        placeholder={typedPlaceholder}
                        className="w-full bg-transparent text-[16px] font-medium tracking-tight text-black outline-none placeholder:font-normal placeholder:text-[#B4B4B4] sm:text-[17px] 2xl:text-[21px] dark:text-white dark:placeholder:text-white/30"
                      />
                    </label>

                    {/* Desktop only - on a phone the card has to stay short. */}
                    <p className="mt-1.5 hidden pl-[18px] text-[11px] text-[#9A9A9A] sm:block sm:text-[11.5px] 2xl:mt-2 2xl:text-[12.5px] dark:text-white/35">
                      Paste any page - we read it and build the agent from it.
                    </p>
                  </div>

                  <div className="relative mt-2 flex items-center gap-2 border-t border-black/[0.07] px-4 py-1.5 sm:mt-2.5 sm:gap-2.5 sm:px-5 sm:py-2 2xl:mt-5 2xl:py-3 dark:border-white/[0.07]">
                    <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-black/[0.04] px-2.5 py-1 text-[11px] font-semibold text-[#6B6B6B] 2xl:py-1.5 2xl:text-[12px] dark:bg-white/[0.07] dark:text-white/60">
                      <Globe className="h-3.5 w-3.5" strokeWidth={2.2} />
                      Website
                    </span>
                    <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-black/[0.04] px-2.5 py-1 text-[11px] font-semibold text-[#6B6B6B] sm:flex 2xl:py-1.5 2xl:text-[12px] dark:bg-white/[0.07] dark:text-white/60">
                      <Zap className="h-3.5 w-3.5 text-[#D21323]" strokeWidth={2.4} />
                      No card needed
                    </span>

                    <button
                      disabled={!customUrl.trim()}
                      onClick={submitUrl}
                      className="group relative ml-auto flex shrink-0 items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full bg-[#D21323] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_10px_26px_-8px_rgba(210,19,35,0.75)] transition-transform duration-300 hover:scale-[1.03] active:scale-95 disabled:opacity-50 disabled:hover:scale-100 sm:px-5 sm:py-2 sm:text-[14px] 2xl:px-6 2xl:py-3 2xl:text-[15px]"
                    >
                      <span
                        aria-hidden="true"
                        className="_btn-shimmer pointer-events-none absolute top-0 left-0 h-full w-1/3"
                        style={{ background: 'linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.45) 50%,transparent 100%)', transform: 'skewX(-20deg)' }}
                      />
                      <Sparkles className="relative z-10 h-4 w-4" strokeWidth={2.3} />
                      <span className="relative z-10">Launch AI Agent</span>
                      <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={2.3} />
                    </button>
                  </div>
                </div>

                <p className="mt-1 hidden sm:flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[12.5px] sm:text-[14px] text-[#5E5E5E] dark:text-gray-400 lg:text-[17px]">
                  <span>In 3 minutes, experience the future of your business.</span>
                  {/* AU only: the local domain, set smaller than the sentence it follows. */}
                  {countryConfig?.country === "au" && (
                    <span className="flex items-center gap-1 text-[12px] font-semibold tracking-wide text-black/60 lg:text-[13px] dark:text-white/60">
                      <Globe className="h-3.5 w-3.5 shrink-0 text-[#D21323]" strokeWidth={2.2} />
                      callacy.com.au
                    </span>
                  )}
                </p>
               <div className="mt-3 mb-2 md:mt-3 md:mb-0 flex min-w-0 max-w-full flex-nowrap items-center gap-1.5 sm:gap-2 md:gap-0 lg:gap-1.5 xl:gap-3 text-base">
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
  <div className="min-w-0">
    <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 py-0.5 pl-1 pr-2 sm:gap-2.5 sm:py-1.5 sm:pl-2 sm:pr-3.5 lg:gap-2 lg:pr-3 xl:mr-3">
      {/* The faces and the rating belong together - a number is a claim, a
          row of customers is the evidence for it. */}
      <img
        src="/Hero/people.webp"
        alt=""
        width="273"
        height="96"
        loading="lazy"
        decoding="async"
        className="h-5 w-auto shrink-0 sm:h-7 lg:h-6 xl:h-7"
      />
      {/* Stars over the count rather than beside it - stacking halves the
          pill's width, which is what lets it share a row with the compliance
          badges instead of pushing them onto their own line. */}
      <span className="flex min-w-0 flex-col gap-0.5 leading-none">
        <span className="flex items-center gap-0.5" aria-hidden>
          {[1, 2, 3, 4, 5].map((n) => (
            <svg key={n} viewBox="0 0 24 24" fill="currentColor" className="h-2.5 w-2.5 text-amber-400 sm:h-4 sm:w-4 lg:h-3.5 lg:w-3.5 xl:h-4 xl:w-4">
              <path d="M12 2l2.9 6.2 6.6.9-4.8 4.6 1.2 6.5L12 17.1 6.1 20.2l1.2-6.5L2.5 9.1l6.6-.9z" />
            </svg>
          ))}
        </span>
        <span className="whitespace-nowrap text-[8.5px] font-semibold leading-tight text-red-600 sm:text-[11px] dark:text-red-400">
          4.9 / 5<span className="hidden sm:inline lg:hidden xl:inline"> across 49 verified</span><span className="sm:hidden lg:inline xl:hidden"> &middot; 15</span> reviews
        </span>
      </span>
    </div>
  </div>

  {/* SOC 2 */}
  <div className="flex shrink-0">
  <div className="flex items-center gap-1 px-0.5 py-1 sm:gap-2.5 sm:px-1 sm:py-2 lg:gap-2 lg:px-0.5 xl:gap-2.5 xl:px-3 rounded-xl">
    <ShieldCheck className="w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-6 lg:h-6 xl:w-7 xl:h-7 text-black dark:text-white shrink-0" />
    <div className="flex flex-col leading-tight">
      <span className="text-[10px] sm:text-[12px] xl:text-sm font-bold text-black dark:text-white whitespace-nowrap">SOC 2</span>
      <span className="text-[9px] sm:text-[10px] xl:text-sm text-black/70 dark:text-white/70">Compliant</span>
    </div>
  </div>

  {/* GDPR */}
  <div>

  
  <div className="flex items-center gap-1 px-0.5 py-1 sm:gap-2.5 sm:px-1 sm:py-2 lg:gap-2 lg:px-0.5 xl:gap-2.5 xl:px-3 rounded-xl">
    <svg
      className="w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-6 lg:h-6 xl:w-7 xl:h-7 text-black dark:text-white shrink-0"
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
      <span className="text-[10px] sm:text-[12px] xl:text-sm font-bold text-black dark:text-white whitespace-nowrap">GDPR</span>
      <span className="text-[9px] sm:text-[10px] xl:text-sm text-black/70 dark:text-white/70">Compliant</span>
    </div>
    
  </div>
  
</div> 

</div></div>

<HeroMarquee className="relative mt-1 hidden w-full lg:-ml-4 lg:block lg:w-screen 2xl:-ml-16" />

              </div>
            </div>
          </div>

          <div className="flex min-h-0 items-start justify-center lg:col-span-6">
            <div className='relative flex justify-center items-end lg:items-baseline  h-full min-h-0 w-[88%] xl:w-[95%] max-w-[740px]'>
              {/* Ticker laid over the portrait on phones; on desktop it lives under the copy instead. */}
              <HeroMarquee className="absolute bottom-0 left-1/2 z-30 w-screen -translate-x-1/2 lg:hidden" />

              {/* Thought bubble. Two <img> tags rather than one with a swapped
                  src: the theme is a CSS class, not React state, so CSS picks
                  and the hidden one is never fetched - a display:none image is
                  not a load the browser makes. Both carry a readable dashboard,
                  so they are sized to stay legible rather than as decoration,
                  and both are lazy: the LCP here is the hero portrait. */}
              {/* <img
                src="/Hero/whitecloud-1536.webp"
                srcSet="/Hero/whitecloud-1024.webp 1024w, /Hero/whitecloud-1536.webp 1536w"
                sizes="(min-width: 1280px) 560px, 420px"
                alt=""
                aria-hidden
                width="1536"
                height="1024"
                loading="lazy"
                decoding="async"
                className="_cloud-img pointer-events-none absolute left-0 top-[6%] z-20 hidden w-[57%] lg:block lg:dark:hidden xl:w-[57%]"
              />
              <img
                src="/Hero/blackcloud-1536.webp"
                srcSet="/Hero/blackcloud-1024.webp 1024w, /Hero/blackcloud-1536.webp 1536w"
                sizes="(min-width: 1280px) 560px, 420px"
                alt=""
                aria-hidden
                width="1536"
                height="1024"
                loading="lazy"
                decoding="async"
                className="_cloud-img pointer-events-none absolute left-0 top-[6%] z-20 hidden w-[57%] lg:dark:block xl:w-[57%]"
              /> */}

              {/* Hero portrait. /Hero/girl.webp rather than the root /girl.webp:
                  that one is a PNG behind a .webp extension at 1.59MB, this is a
                  real WebP of the same shot at 150KB. lg and up, like the cloud
                  it replaces - the column stacks under the copy on a phone. */}
              <img
                src="/girl.webp"
                alt=""
                aria-hidden
                width="1156"
                height="1361"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="relative z-10 h-auto w-auto max-h-[min(38svh,100%)] max-w-[62vw] sm:max-h-[min(34svh,100%)] sm:max-w-[45vw] lg:max-h-[min(640px,calc(100vh-7rem))] lg:max-w-full self-end mx-auto object-contain lg:-translate-y-1 xl:-translate-y-1 2xl:translate-y-1 2xl:max-h-[min(700px,calc(100vh-9rem))] block dark:hidden"
              />
              <img
                src="/blackgil.webp"
                alt=""
                aria-hidden
                width="1181"
                height="1332"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="relative z-10 hidden h-auto w-auto max-h-[min(38svh,100%)] max-w-[62vw] sm:max-h-[min(34svh,100%)] sm:max-w-[45vw] lg:max-h-[min(640px,calc(100vh-8rem))] lg:max-w-full self-end mx-auto object-contain lg:-translate-y-8 xl:-translate-y-10 2xl:translate-y-0 2xl:max-h-[min(700px,calc(100vh-9rem))] dark:block"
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
      {/* </WorldMapBackground> */}
    </>
  );
};

export default HeroComponent;