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
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
// import Microphone from './diamond-mic';
import { APP_BASE, APP_WS_BASE } from "@/lib/api";
import { DemoSignupModal } from "./demo-signup-modal";
import { type CountryPricingConfig } from "@/lib/country-pricing";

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
  { id: 'callacy',  img:'/callgirl-Photoroom.png' ,     emoji: '⚡', label: 'Callacy',  business: 'Callacy AI Platform', description: 'Ask our own AI receptionist about the platform, features, and how it works for your business.' },
  { id: 'plumbing',  img:'/wrench.png' ,       emoji: '🪛', label: 'Plumbing', business: "Mike's Plumbing",     description: 'Book a job or report an emergency with a 24/7 plumbing response agent.' },
  { id: 'dentist',   img:'/teeth.png' ,       emoji: '🦷', label: 'Dental',   business: 'Bright Smile Dental', description: 'Book appointments and ask about treatments. Warm and reassuring tone for nervous patients.' },
  { id: 'car_dealership', img:'/car.png' ,  emoji: '🏎️', label: 'Auto',     business: 'Apex Motors',         description: 'Book test drives, handle service bookings, trade-in enquiries, and finance questions.' },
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
    { icon: "4 .webp", img:'/logo4.webp', title: "24/7 Availability",  text: "Never miss a call, day or night." },
    { icon: "1 .webp",   title: "Instant Response",    text: "Answers in seconds, not minutes." },
    { icon: "3 .webp",   title: "Smart Bookings",       text: "Books appointments directly on your calendar." },
    { icon: "2 .webp",   title: "Close More Deals",     text: "Qualifies leads and closes more deals." },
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
      <div className='flex   h-full relative  px-4 sm:px-6 lg:px-8 xl:px-0 justify-center max-w-7xl mx-auto mb-[4rem] lg:mb-[0rem] mt-[5rem]'>
      
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 max-w-7xl w-full">
          <div className="flex">
    <div className="flex flex-col justify-start items-start mt-8 md:mt-[2rem]">

      {/* Badge */}
      <div className="bg-[#F5CFCF] flex justify-center items-center text-[12px] sm:text-[14px] md:text-[16px] text-[#E30000] rounded-3xl z-20 px-4 h-[30px] mb-3 max-w-fit">
        <span className="spark">
          
            <img
              src="/Hero/star.webp"
              alt="star"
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
      <div className="relative z-10">

        {headline ? (
          <h1 className="text-[2.2rem] leading-[38px] md:text-4xl lg:text-[52px] 2xl:text-5xl font-black md:leading-[58px] tracking-tight drop-shadow-[0_4px_10px_rgba(255,255,255,0.18)]">
            {headline}
          </h1>
        ) : (
          <>
            <h1 className="text-[2.4rem] leading-[40px] md:text-4xl lg:text-[58px] 2xl:text-6xl font-black md:leading-[52px] tracking-tight drop-shadow-[0_4px_10px_rgba(255,255,255,0.18)]">
              World’s First{" "}
              <span className="text-[#D21323]">
                Intelligent
              </span>
            </h1>
            <h2 className="text-[2.4rem] leading-[40px] md:text-4xl lg:text-[58px] 2xl:text-[58px] xl:text-6xl font-black md:leading-[52px] tracking-tight drop-shadow-[0_4px_10px_rgba(255,255,255,0.18)] mt-2">
              Phone AI That Thinks
              <br />
              Speaks & Acts
            </h2>
          </>
        )}

        {/* Paragraph */}
        <p className="mt-3 text-[15px] sm:text-[17px] lg:text-[18px] 2xl:text-[20px] w-full md:w-[90%] leading-7 sm:leading-8">
          {description ? description : (
            <>
              Handles inbound & outbound calls, books appointments,
              qualifies leads, escalates issues and automates business workflows
              <span className="font-bold text-[#D21323]"> 24/7</span>
            </>
          )}
         
        </p>

                <div className="  flex mt-2 w-full max-w-2xl items-center rounded-2xl border-[2px] border-[#F59191]  bg-[#F6E2E2] p-1 shadow-[0_0_30px_rgba(255,0,0,0.12)] backdrop-blur-md">
                  <input     type="url"
                        value={customUrl}
                        onChange={e => setCustomUrl(e.target.value)} placeholder="Enter your business website" className="flex-1 bg-transparent px-1 lg:px-4 text-[13px] md:text-[15px] xl:text-[21px] font-bold  placeholder:text-[#AFAFAF] outline-none" />
                  <button   disabled={!customUrl.trim()}
                      onClick={() => {
                        const url = customUrl.trim();
                        if (!url || !onBuildWebsite) return;
                        (document.activeElement as HTMLElement)?.blur();
                        onBuildWebsite(url);
                      }}
                   className="rounded-xl bg-gradient-to-b text-white bg-[#D21323] px-2 py-2 md:px-3 md:py-3 xl:px-[12px] xl:py-[12px] text-[14px] sm:text-[12px] md:text-base xl:text-xl font-semibold shadow-[0_0_25px_rgba(255,0,0,0.2)] transition hover:scale-105 whitespace-nowrap">
  Launch AI Agent →
</button>
                </div>
                <p className="text-[10px] sm:text-[12px] font-bold lg:text-[15px] opacity-50 ">
                  In 3 minutes, experience the future of your business.
                </p>
                <div className="mt-4 mb-4 md:mt-2 md:mb-2 md:mb-0 flex items-center gap-3 text-base /80">
                  <div className="relative flex  items-center justify-center">
                    <img src='/Hero/people.webp' alt='people' loading="lazy" className=" w-[156px] h-full object-cover" />
                    <div className=' absolute left-[134px] bottom-[9px] rounded-full w-[45px] flex justify-center items-center font-bold text-white border-[#FFFFFF] border-[2px] text-sm h-[45px] bg-[#D21323]'>
                             10K+
                    </div>
                    <div className='ml-8 flex flex-col mb-auto  items-start'>
                      <p className='text-[13px] md:text-sm'>Trusted By 10K+ Businesses</p>
                      <div className='flex items-center  gap-1 '>
                        <img src='/Hero/Star 1.webp' alt='logos' className=" w-[17px]  h-full object-cover" />
                         <img src='/Hero/Star 1.webp' alt='logos' className=" w-[17px]  h-full object-cover" />
                          <img src='/Hero/Star 1.webp' alt='logos' className=" w-[17px]  h-full object-cover" />
                           <img src='/Hero/Star 1.webp' alt='logos' className=" w-[17px]  h-full object-cover" />
                            <img src='/Hero/Star 1.webp' alt='logos' className=" w-[17px]  h-full object-cover" />
                            <p className='font-bold text-[15px] ml-3'>4.9/5</p>
                      </div>
                    </div>
                  </div>
                 
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start justify-center">
            <div className='relative flex justify-center items-start h-full w-full max-w-[640px]'>
              
              <div className="flex top-[30%] w-full max-w-[505px] md:max-w-[367px] lg:max-w-[505px] items-center justify-between gap-40 absolute z-20">
                <div className="_hfa relative ml-[20px] flex justify-center items-center w-[60px] lg:w-full lg:max-w-[100px] lg:h-[100px] bg-white border-[#F59191] border-[1px] rounded-full">
                  <img src="/Hero/phone3.webp" alt="phone" loading="lazy" className="relative z-10 w-[60px] lg:w-full lg:max-w-[80px] lg:h-[80px] rounded-full object-cover" />
                </div>
                <div className="_hfb relative flex justify-center items-center w-[60px] lg:w-full lg:max-w-[100px] lg:h-[100px] bg-white border-[#F59191] border-[1px] rounded-full">
                  <img src="/Hero/mess3.webp" alt="phone" loading="lazy" className="relative z-10 w-auto lg:w-full lg:max-w-[180px] lg:h-[180px] rounded-full object-contain" />
                </div>
              </div>
              <div className="inline-flex items-center gap-4 absolute top-[67%] z-20 rounded-2xl bg-[#F6E2E2]/20 border-[2px] border-[#F59191] md:px-7 md:py-4 ">
                <div className="text-6xl text-red-200"><img src='/Hero/star.webp' alt='star' className='max-w-[100px]'/></div>
                <div>
                  <h3 className="text-[12px] md:text-[17px] font-semibold ">AI Receptionist</h3>
                  <div className="mt-1 flex items-center gap-2">
                    <p className="text-[12px] md:text-[15px] font-medium text-emerald-400">Online & Ready</p>
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                </div>
              </div>
              <img src='/Hero/Circle.webp' alt='circle' loading="eager" className="absolute  z-10 w-auto  sm:max-w-[497px] md:max-w-[345px] lg:max-w-[500px] xl:max-w-[497px] top-auto lg:left-[12%] 2xl:left-auto right-auto bottom-auto object-cover" />
              <img src='/Hero/girl.webp' alt='girl' fetchPriority="high" loading="eager" decoding="sync" width="500" height="600" className="w-[66%] 2xl:w-[75%] z-10 ml-0 md:ml-[45px] max-w-[500px] h-full object-contain" />
            </div>
          </div>
        </div>

        <div className="w-full max-w-7xl bg-white lg:bg-transparent  pb-3 md:pl-0 md:pr-0 md:pb-0 z-40 absolute top-[95%] md:top-[100%] lg:top-[90%] xl:top-[85%]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 xl:mx-0 lg:mx-2 xl:gap-4 md:grid-cols-4">
            {cards.map((card, index) => (
              <div key={index} className="flex w-[90%] md:w-[100%] lg:w-full  xl:w-full mx-auto items-center gap-5 rounded-2xl  bg-[#FFFFFF] border-[2.05px] border-[#F59191] px-2 py-2 md:px-2 md:py-2 xl:px-3 xl:py-3 ">
                <div>
                <div className={`flex w-[64px] h-[64px] md:w-10 md:h-10 lg:h-16 lg:w-16 shrink-0 items-center justify-center border-[2.05px] border-[#F59191]  bg-[#F6E2E2] rounded-sm font-black text-[#D21323]  ${index === 0 ? "text-xl" : "text-4xl"}`}>
                  <img src={`/Hero/${card.icon}`} alt={card.title} className="max-w-[40px] xl:h-[124px] w-[70px] md:w-[200px] lg:max-w-[55px] object-contain" />
                  </div>
                  <div className='bg-[#F30415] h-[2px] w-[80%] mt-[2px] md:mt-[10px] mx-auto'></div>
                  </div>
                <div>
                  <h3 className="text-[20px] lg:text-xl leading-[21px] font-bold ">{card.title}</h3>
                  <p className="text-md  ">{card.text}</p>
                </div>
              </div>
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
    </>
  );
};

export default HeroComponent;
