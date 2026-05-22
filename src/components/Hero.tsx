import { useState, useRef, useCallback, useEffect } from 'react';
import {
  ShieldCheck,
  Brain,
  AudioWaveform,
  UserRound,
  Zap,
  ChevronRight,
  Loader2,
  AlertCircle,
  PhoneOff,
  Sparkles,
  Globe,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
// import Microphone from './diamond-mic';
import { APP_BASE, APP_WS_BASE } from "@/lib/api";
import { DemoSignupModal } from "./demo-signup-modal";
import { type CountryPricingConfig } from "@/lib/country-pricing";
import WorldMapBackground from './WorldMapBackground';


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

  const connect = useCallback(async (turnstileToken?: string) => {
    try {
      setError(null);
      updateState('connecting');
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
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

const COUNTRY_FLAGS: Record<string, string> = {
  us: "🇺🇸",
  uk: "🇬🇧",
  au: "🇦🇺",
  nz: "🇳🇿",
  ca: "🇨🇦",
};

interface HeroComponentProps {
  onBuildWebsite?: (url: string) => void;
  customAgentId?: string;
  customDemoToken?: string;
  countryConfig?: CountryPricingConfig;
  eyebrow?: string;
  headline?: string;
  description?: string;
}

const HeroComponent = ({ onBuildWebsite, customAgentId, customDemoToken, countryConfig, eyebrow, headline, description }: HeroComponentProps) => {

  // Demo state
  const [selectedScenario, setSelectedScenario] = useState<DemoScenario>('callacy');
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customUrl, setCustomUrl] = useState('');
  const [typedPlaceholder, setTypedPlaceholder] = useState('');
  useEffect(() => {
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
  }, []);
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
        size: "invisible",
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

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    const tryInit = () => {
      if (window.turnstile) { initTurnstile(); return true; }
      return false;
    };
    if (!tryInit()) {
      const interval = setInterval(() => { if (tryInit()) clearInterval(interval); }, 200);
      return () => clearInterval(interval);
    }
    return () => {
      if (widgetIdRef.current && window.turnstile) {
        try { window.turnstile.remove(widgetIdRef.current); } catch { /* ignore */ }
        widgetIdRef.current = "";
      }
    };
  }, [initTurnstile]);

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

  const handleSelectAgent = useCallback((id: DemoScenario) => {
    if (isConnected) { disconnect(); resetTurnstile(); }
    setIsCustomMode(false);
    setSelectedScenario(id);
  }, [isConnected, disconnect, resetTurnstile]);

  const handleSelectCustom = useCallback(() => {
    if (isConnected) { disconnect(); resetTurnstile(); }
    setIsCustomMode(true);
  }, [isConnected, disconnect, resetTurnstile]);

  const handleMicClick = useCallback(async () => {
    if (isConnected) { disconnect(); resetTurnstile(); return; }
    try {
      const res = await fetch(`${APP_BASE}/api/demo-rate-status`);
      if (res.ok) {
        const data = await res.json() as { vbdAllowed: boolean; callAllowed: boolean };
        if (!data.callAllowed) { setShowRateLimitModal(true); return; }
      }
    } catch { /* network error — fail open */ }
    setIsVerifying(true);
    const token = await getTurnstileToken();
    setIsVerifying(false);
    if (token) { connect(token); } else { resetTurnstile(); }
  }, [isConnected, connect, disconnect, getTurnstileToken, resetTurnstile]);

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
    document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

  const waveformBars = Array.from({ length: 40 }, (_, i) => i);

  const cards = [
    { icon: "1icon.png", img:'/logo4.webp', title: "24/7 Availability",  text: "Never miss a call, day or night." },
    { icon: "2icon.png",   title: "Instant Response",    text: "Answers in seconds, not minutes." },
    { icon: "3icon.png",   title: "Smart Bookings",       text: "Books appointments directly on your calendar." },
    { icon: "4icon.png",   title: "Close More Deals",     text: "Qualifies leads and closes more deals." },
  ];

  const leftBars  = [18, 40, 70, 105, 130, 96, 62, 30, 14, 10, 17, 130, 96, 62, 30, 14, 10, 17, 10, 40];
  const rightBars = [14, 30, 62, 96, 130, 130, 96, 62, 30, 14, 10, 17, 105, 70, 40, 18, 30, 40, 17];

  
  return (
    <>
      <style>{`
        @keyframes _hf1{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes _hf2{0%,100%{transform:translateY(0)}50%{transform:translateY(10px)}}
        ._hfa{animation:_hf1 2.2s ease-in-out infinite;will-change:transform}
        ._hfb{animation:_hf2 2.6s ease-in-out infinite;will-change:transform}
      `}</style>
      {/* ── Top Hero ── */}
      <WorldMapBackground>
 <div
  className="flex h-auto lg:h-[703px] relative px-4 sm:px-6 lg:px-8 xl:px-0 justify-center mx-auto mb-[4rem] lg:mb-[0rem] mt-[5rem]  bg-cover bg-left"
>
        
        <div className="grid grid-cols-1  lg:grid-cols-2 xl:grid-cols-2 max-w-[1350px] w-full">
          <div className="flex">
    <div className="flex flex-col justify-start items-start mt-8  md:mt-[2rem]">

      {/* Badge */}
     <div className="border-2 border-[#F5CFCF] flex justify-center items-center text-[12px] sm:text-[14px] md:text-[16px] text-[#E30000] rounded-3xl z-20 px-4 h-[30px] mb-3 max-w-fit">
        <span className="spark">
          
            <img
              src="/Hero/star.webp"
              alt="star"
              width="25"
              height="25"
              className="w-[20px] h-[20px] sm:w-[25px] sm:h-[25px]"
            />
        
        </span>
        <span>
          {eyebrow
            ? eyebrow.toUpperCase()
            : countryConfig
              ? `OUR AI RECEPTIONIST IS ALWAYS READY `
              : "REVOLUTIONARY AI BREAKTHROUGH"}
        </span>
      </div>

      {/* Heading */}
      <div className="relative flex flex-col lg:gap-2 xl:gap-3 2xl:gap-4 z-10">

        {headline ? (
          <h1 className="text-[2.6rem] font-[900]  leading-[40px] md:text-[54px] xl:text-[58px] md:font-bold 2xl:text-6xl text-black md:leading-[58px] tracking-tight drop-shadow-[0_4px_10px_rgba(255,255,255,0.18)]">
            {headline.includes('Answers Every Call Like a Human') ? (
              <>
                {headline.split('Answers Every Call Like a Human')[0]}
                <span className="text-red-600">Answers Every Call Like a Human</span>
                {headline.split('Answers Every Call Like a Human')[1]}
              </>
            ) : headline}
          </h1>
        ) : (
          <>
            <h1 className="text-[2.2rem] font-[900] sm:text-[50px] text-black leading-[40px] md:text-[54px] xl:text-[58px] 2xl:text-6xl md:font-bold md:leading-[52px] tracking-tight">
              World’s First{" "}
              <span className="]">
                Intelligent
              </span>
            </h1>
            <h2 className="text-[2.2rem] font-[900] sm:text-[50px] text-[#D21323] leading-[40px] md:text-[54px] xl:text-[58px] 2xl:text-6xl xl:text-6xl md:font-bold md:leading-[52px] tracking-tight ">
              Phone AI That Thinks
              
              Speaks & Acts
            </h2>
          </>
        )}

        {/* Paragraph */}
        <p className="mt-3 text-[17px] sm:text-[15px] md:text-[18px] lg:text-[21px] 2xl:text-[24px] text-black w-full md:w-[100%] leading-7 sm:leading-8">
          {description ? description : (
            <>
              Handles inbound & outbound calls, books appointments,
              qualifies leads, escalates issues and automates business workflows
              <span className="font-bold text-[#D21323]"> 24/7</span>
            </>
          )}
         
        </p>

                   <div className="  flex mt-2 w-full max-w-2xl items-center rounded-2xl border-[2px] border-[#F59191]   p-1 shadow-[0_0_30px_rgba(255,0,0,0.12)] backdrop-blur-md">
                  <Globe className="ml-2 shrink-0 w-5 h-5 text-[#AFAFAF]" />
                  <input     type="url"
                        value={customUrl}
                        onChange={e => setCustomUrl(e.target.value)} placeholder={typedPlaceholder} className="flex-1 bg-transparent px-1 lg:px-4 text-[13px] md:text-[15px] xl:text-[21px] font-normal placeholder:text-[#AFAFAF] outline-none" />
                  <button   disabled={!customUrl.trim()}
                      onClick={() => {
                        const url = customUrl.trim();
                        if (!url || !onBuildWebsite) return;
                        (document.activeElement as HTMLElement)?.blur();
                        onBuildWebsite(url);
                      }}
                   className="relative overflow-hidden rounded-xl bg-[#D21323] px-2 py-2 md:px-3 md:py-3 xl:px-[12px] xl:py-[12px] text-[14px] sm:text-[12px] md:text-base xl:text-xl font-semibold text-white shadow-[0_0_25px_rgba(255,0,0,0.35)] transition hover:scale-105 whitespace-nowrap">
  <motion.span
    aria-hidden="true"
    className="pointer-events-none absolute top-0 left-0 h-full w-1/3"
    style={{ background: 'linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.45) 50%,transparent 100%)' }}
    initial={{ skewX: -20 }}
    animate={{ x: ['-150%', '400%'], skewX: -20 }}
    transition={{ duration: 3.8, ease: 'easeInOut', repeat: Infinity, repeatDelay: 1.4 }}
  />
  <span className="relative z-10">Launch AI Agent →</span>
</button>
                </div>
                <p className="text-[10px] sm:text-[12px] text-[#5E5E5E]  lg:text-[17px] ">
                  In 3 minutes, experience the future of your business.
                </p>
               <div className="mt-4 mb-4 md:mt-2 md:mb-0 flex flex-wrap items-center gap-3 md:gap-0 xl:gap-4 text-base">
  {/* Trusted */}
  <div className="flex items-center gap-3 min-w-[210px]">
    <div className="relative shrink-0">
      <img
        src="/Hero/people.webp"
        alt="people"
        loading="lazy"
        width="156"
        height="60"
        className="w-[90px] xl:w-[156px] h-auto object-contain"
      />

      <div className="
        absolute -right-3 bottom-1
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
      <p className="text-[11px] xl:text-[13px] md:text-sm text-black">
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

        <p className="font-bold text-[12px] sm:text-[14px] md:text-[15px] text-black ml-2">
          4.9/5
        </p>
      </div>
    </div>
  </div>

  {/* SOC 2 */}
  <div className="flex">
  <div className="flex items-center gap-2 px-1 xl:px-3 py-2 rounded-xl">
    <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-black shrink-0" />
    <div className="flex flex-col leading-tight">
      <span className="text-[12px] xl:text-sm font-bold text-black">SOC 2</span>
      <span className="text-[11px] xl:text-sm text-black/70">Compliant</span>
    </div>
  </div>

  {/* GDPR */}
  <div>

  
  <div className="flex items-center gap-2 px-1 xl:px-3 py-2 rounded-xl">
    <svg
      className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-black shrink-0"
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
      <span className="text-[12px] xltext-sm font-bold text-black">GDPR</span>
      <span className="text-[11px] xl:text-sm text-black/70">Compliant</span>
    </div>
  </div>
</div> </div></div>
              </div>
            </div>
          </div>

          <div className="flex items-start justify-center">
            <div className='relative flex justify-center items-end lg:items-baseline  h-full w-full max-w-[640px]'>
              
              {/* <div className="flex top-[24%] w-full max-w-[533px] md:max-w-[367px] lg:max-w-[505px] items-center justify-between gap-40 absolute z-20">
                <div className="_hfa relative  flex justify-center items-center w-[60px] lg:w-full lg:max-w-[100px] lg:h-[100px] rounded-full">
                  <img src="/New/phone.svg" alt="phone" loading="lazy" className="relative z-10 w-[60px] lg:w-full lg:max-w-[90px] lg:h-[90px] rounded-full object-cover" />
                </div>
                <div className="_hfb relative flex justify-center items-center w-[60px] lg:w-full lg:max-w-[100px] lg:h-[100px]  rounded-full">
                  <img src="/New/message.svg" alt="phone" loading="lazy" className="relative z-10 w-auto lg:w-full lg:max-w-[90px] lg:h-[90px] rounded-full object-contain" />
                </div>
              </div> */}
              <div
  className="
    hero-glass inline-flex items-center gap-4 absolute top-[55%] z-20
    rounded-2xl
    border-white/20
    border-[1.25px]
    px-4 py-3 md:px-5 md:py-2
  "
  style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)' }}
>
  <div className="text-6xl text-red-200">
    <img
      src="/Hero/star.webp"
      alt="star"
      width="100"
      height="100"
      className="max-w-[70px] md:max-w-[70px]"
    />
  </div>

  <div>
    <h3 className="text-[12px] md:text-[20px]  text-white">
      AI Receptionist
    </h3>

    <div className="mt-1 flex items-center gap-2">
      <p className="text-[12px] md:text-[20px]  text-emerald-400">
        Online & Ready
      </p>
      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
    </div>
  </div>
</div>       
       {/* <img src='/New/waves7.webp' alt='circle' loading="eager" className="absolute  z-10 w-[95%]  lg:left-auto top-[30%] 2xl:left-auto right-auto bottom-auto object-cover" />
              <img src='/New/circlen.webp' alt='circle' loading="eager" className="absolute  z-10 w-auto  sm:max-w-[497px] md:max-w-[345px] lg:max-w-[450px]    lg:left-auto top-[60px] 2xl:left-auto right-auto bottom-auto object-cover" /> */}
              <img src='/new32.webp' alt='girl' fetchPriority="high" loading="eager" decoding="async" width="500" height="600" className="w-full md:w-[93%] xl:w-[83%] 2xl:w-[94%] z-10 object-contain" />
            </div>
          </div>
        </div>

        {/* ─── Marquee ticker strip ─── */}
        <div className="w-full z-40 absolute top-[90%]  lg:top-[73%] xl:top-[77%] 2xl:top-[84%] overflow-hidden"
          style={{  WebkitBackdropFilter: 'blur(14px)', }}>
          <style>{`
            @keyframes hero-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
            .hero-marquee-track { animation: hero-marquee 35s linear infinite; will-change: transform; }
            .hero-marquee-track:hover { animation-play-state: paused; }
          `}</style>
          <div className="hero-marquee-track flex items-center py-8" style={{ width: 'max-content' }}>
            {[
              { line1: "No Credit Card", line2: "Required" },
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
              { line1: "No Credit Card", line2: "Required" },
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
                <span className="flex flex-col leading-tight px-5 md:px-7">
                  <span className="text-[20px] md:text-[24px] text-black">{item.line1} {item.line2}</span>
                  {/* <span className="text-[12px] md:text-[24px] font-semibold text-black">{item.line2}</span> */}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0 mx-1 select-none" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Demo Section ── */}
     

      {/* Modals */}
      {showRateLimitModal && <DemoSignupModal isRateLimit={true} onClose={() => setShowRateLimitModal(false)} />}
      {showDemoEndedModal && <DemoSignupModal agentName={activeAgent?.business ?? null} isRateLimit={true} onClose={() => setShowDemoEndedModal(false)} />}

      {/* Connecting overlay */}
      <AnimatePresence>
        {overlayVisible && (
          <motion.div key="connecting-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.45 } }} transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center" style={{ background: '#000000' }}>
            <motion.div className="absolute pointer-events-none rounded-full"
              style={{ width: '80vmax', height: '80vmax', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'radial-gradient(circle, rgba(220,38,38,0.2) 0%, rgba(220,38,38,0.05) 45%, transparent 70%)' }}
              animate={{ scale: [0.9, 1.1, 0.9] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="relative z-10 flex flex-col items-center gap-7 px-6 text-center">
              <motion.div className="flex items-center gap-2.5" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
                <img src="/logo.webp" alt="Callacy AI" className="w-9 h-9 rounded-xl object-contain" />
                <span className="text-2xl font-bold bg-gradient-to-r from-red-400 to-white bg-clip-text text-transparent">Callacy AI</span>
              </motion.div>
              <div className="relative flex items-center justify-center">
                {[0, 1].map((i) => (
                  <motion.div key={i} className="absolute rounded-full"
                    style={{ width: 200 + i * 62, height: 200 + i * 62, border: '1px solid rgba(220,38,38,0.15)' }}
                    animate={{ scale: [1, 1.13, 1], opacity: [0.45, 0, 0.45] }}
                    transition={{ duration: 3.2, repeat: Infinity, delay: i * 1.0, ease: 'easeOut' }}
                  />
                ))}
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <motion.div className="absolute inset-0 rounded-full"
                    style={{ background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 200deg, rgba(220,38,38,0.3) 230deg, rgba(239,68,68,0.7) 260deg, rgba(248,113,113,0.95) 285deg, rgba(252,165,165,1) 305deg, rgba(254,202,202,0.85) 325deg, rgba(254,202,202,0.3) 345deg, transparent 360deg)' }}
                    animate={{ rotate: 360 }} transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.div className="absolute rounded-full"
                    style={{ inset: '-6px', background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 200deg, rgba(220,38,38,0.12) 230deg, rgba(239,68,68,0.3) 260deg, rgba(248,113,113,0.45) 285deg, rgba(252,165,165,0.5) 305deg, rgba(254,202,202,0.35) 325deg, transparent 355deg, transparent 360deg)', filter: 'blur(10px)' }}
                    animate={{ rotate: 360 }} transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                  />
                  <div className="absolute rounded-full" style={{ inset: '4px', background: '#000000' }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex items-end gap-[3.5px]" style={{ height: 48 }}>
                      {[6, 14, 22, 32, 40, 32, 22, 14, 6].map((peak, i) => (
                        <motion.div key={i} className="rounded-full"
                          style={{ width: 3, background: 'linear-gradient(to top, rgba(220,38,38,0.85), rgba(248,113,113,0.9))' }}
                          animate={{ height: [peak * 0.3, peak, peak * 0.3] }}
                          transition={{ duration: 0.55 + i * 0.055, repeat: Infinity, ease: 'easeInOut', delay: i * 0.07 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <motion.div className="flex flex-col items-center gap-3 max-w-[280px]" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}>
                <p className=" text-[1.15rem] font-semibold tracking-tight flex items-baseline justify-center gap-px">
                  <span>Connecting your call</span>
                  {[0, 1, 2].map((i) => (
                    <motion.span key={i} animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.28, ease: 'easeInOut' }}>.</motion.span>
                  ))}
                </p>
                <div className="w-8 h-px bg-white/10" />
                <p className="text-gray-300 text-[13px] font-medium leading-relaxed">
                  World's first AI call agents with <span className="text-red-400 font-semibold">sub-300ms response</span>
                </p>
                <div className="flex flex-wrap justify-center gap-2 mt-0.5">
                  {['Human-like voice', 'Always on', 'Zero wait time'].map((feat) => (
                    <span key={feat} className="text-[10px] text-gray-500 border border-red-900/30 rounded-full px-2.5 py-1 font-medium tracking-wide">{feat}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </WorldMapBackground>
    </>
  );
};

export default HeroComponent;
