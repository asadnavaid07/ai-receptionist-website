import { useState, useRef, useCallback, useEffect, forwardRef, useImperativeHandle } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Mic, PhoneOff, Loader2, AlertCircle, Sparkles } from "lucide-react";
import { APP_BASE, APP_WS_BASE } from "@/lib/api";
import { DemoSignupModal } from "./demo-signup-modal";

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

      // Always connect to app.callacy.com — this is the Cloudflare Pages public site
      // demoToken takes priority (Vibe Builder custom agent) — sent as demoToken= so the server's
      // ephemeral token lookup fires. agentId= is for whitelisted DB agents. scenario= is the fallback.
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
  { id: 'callacy',        emoji: '🤖', label: 'Callacy',   business: 'Callacy AI Platform', description: 'Ask anything about the platform, the features, or how it would work for your business' },
  { id: 'plumbing',       emoji: '🔧', label: 'Plumbing',  business: "Mike's Plumbing",     description: 'Book a job or report an emergency with a 24/7 plumbing response agent.' },
  { id: 'dentist',        emoji: '🦷', label: 'Dental',    business: 'Bright Smile Dental', description: 'Book appointments and ask about treatments. Warm and reassuring tone for nervous patients.' },
  { id: 'car_dealership', emoji: '🚗', label: 'Car Sales', business: 'Apex Motors',         description: 'Book test drives, handle service bookings, trade-in enquiries, and finance questions.' },
] as const;

type DemoScenario = typeof DEMO_AGENTS[number]['id'];

export interface ConversationDemoHandle {
  start: () => void;
}

interface ConversationDemoProps {
  onBuildWebsite?: (url: string) => void;
  customAgentId?: string;
  customDemoToken?: string;
  countryConfig?:any;
}

export const ConversationDemo = forwardRef<ConversationDemoHandle, ConversationDemoProps>(function ConversationDemoInner({ onBuildWebsite, customAgentId, customDemoToken, countryConfig }, ref) {
  const [selectedScenario, setSelectedScenario] = useState<DemoScenario>('callacy');
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customUrl, setCustomUrl] = useState('');
  const [showRateLimitModal, setShowRateLimitModal] = useState(false);
  const [showDemoEndedModal, setShowDemoEndedModal] = useState(false);

  const [isVerifying, setIsVerifying] = useState(false);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string>("");
  const tokenResolveRef = useRef<((token: string) => void) | null>(null);
  console.log("countery",countryConfig)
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
    if (!widgetIdRef.current) {
      console.error('[Demo] Turnstile widget not initialised yet');
      return Promise.resolve("");
    }
    return new Promise((resolve) => {
      const timeout = setTimeout(() => {
        console.error('[Demo] Turnstile token timeout after 12s');
        tokenResolveRef.current = null;
        resolve("");
      }, 12000);
      tokenResolveRef.current = (token: string) => { clearTimeout(timeout); resolve(token); };
      try {
        window.turnstile!.execute(widgetIdRef.current);
      } catch (e) {
        console.error('[Demo] Turnstile execute failed:', e);
        clearTimeout(timeout);
        tokenResolveRef.current = null;
        resolve("");
      }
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
    if (error && error.includes('Too many requests')) {
      setShowRateLimitModal(true);
    }
  }, [error]);

  // Overlay: show through connecting + live, hide exactly when first audio fires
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
    // state === 'live' && !firstAudioFiredRef.current → keep overlay visible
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
    // Rate limit pre-check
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
    if (token) {
      connect(token);
    } else {
      resetTurnstile();
      return;
    }
  }, [isConnected, connect, disconnect, getTurnstileToken, resetTurnstile]);

  useImperativeHandle(ref, () => ({
    start: () => {
      if (!isConnected) handleMicClick();
    },
  }), [isConnected, handleMicClick]);

  // Signal promo popup to defer its timer while a call is live
  useEffect(() => {
    window.dispatchEvent(new Event(isConnected ? "callacy:vibeActive" : "callacy:vibeIdle"));
  }, [isConnected]);

  // Prevent pull-to-refresh while a demo call is in progress
  useEffect(() => {
    window.dispatchEvent(new Event(isConnected ? "callacy:scrollLock" : "callacy:scrollUnlock"));
    return () => { window.dispatchEvent(new Event("callacy:scrollUnlock")); };
  }, [isConnected]);

  // 2-minute demo call cutoff — ends the call and shows the signup promo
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

  // Keep a stable ref to handleMicClick so the auto-connect timer always calls
  // the latest version without needing handleMicClick in the dependency array.
  const handleMicClickRef = useRef(handleMicClick);
  useEffect(() => { handleMicClickRef.current = handleMicClick; }, [handleMicClick]);

  // Auto-connect when a new custom agent is ready from the vibe builder.
  // Fires on either customDemoToken (Vibe Builder ephemeral agent) or customAgentId (whitelisted DB agent).
  useEffect(() => {
    if (!customDemoToken && !customAgentId) return;
    // Ensure the mic button is visible before auto-connecting (extra guard for mobile).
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

  return (
    <div id="demo" className="w-full max-w-6xl mx-auto">
      <div className="relative">
        <motion.div className="absolute -top-20 -left-20 w-64 h-64 bg-gradient-to-br from-violet-600/40 to-fuchsia-600/30 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], x: [0, 30, 0], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="absolute -bottom-16 -right-16 w-56 h-56 bg-gradient-to-br from-red-500/35 to-red-600/25 rounded-full blur-3xl"
          animate={{ scale: [1.2, 0.9, 1.2], x: [0, -20, 0], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }} />
        <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-rose-500/20 to-pink-500/15 rounded-full blur-3xl"
          animate={{ scale: [0.8, 1.1, 0.8], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }} />

        <Card className="relative overflow-hidden bg-gradient-to-br from-[#0a0f1a]/95 via-[#0f172a]/95 to-[#1a1040]/95 backdrop-blur-xl border border-white/10 shadow-2xl shadow-violet-900/30">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-red-500/20 opacity-50" style={{ padding: '1px' }}>
            <div className="absolute inset-[1px] rounded-xl bg-gradient-to-br from-[#0a0f1a] via-[#0f172a] to-[#1a1040]" />
          </div>
          <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
            animate={{ x: ['-100%', '100%'] }} transition={{ duration: 3, repeat: Infinity, repeatDelay: 5 }} />

          <div className="relative grid md:grid-cols-2 gap-0">
            {/* Left: Agent Selector */}
            <div className="p-4 sm:p-8 md:p-10 flex flex-col justify-center md:border-r border-white/5 min-w-0 overflow-hidden">
              <div className="flex items-center gap-2 mb-5">
                <motion.div className="w-3 h-3 rounded-full bg-red-500"
                  animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                <h2 className="text-sm text-red-400 font-medium">Don't Take Our Word For It. Talk to It.</h2>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
                Try It{" "}
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-red-400 bg-clip-text text-transparent">Right Now</span>
              </h3>
              <p className="text-slate-400 text-sm mb-5">
                {countryConfig && 'People expect a robotic voice on the other end. What they get with Callacy is a conversation that feels completely real. Pick an industry below, tap the mic, and hear exactly how it sounds before you commit to anything. No sign-up. No pitch. Just 30 seconds to decide for yourself.'}
               {!countryConfig &&
  "Pick an industry, tap the mic, and have a real conversation. No sign-up, no waiting. Just hear how Callacy sounds before you commit to anything."
}

                </p>
              <div className="grid grid-cols-4 gap-1.5 mb-3">
                {DEMO_AGENTS.map((agent) => (
                  <button key={agent.id} onClick={() => handleSelectAgent(agent.id)}
                    className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all duration-200 text-center ${!isCustomMode && selectedScenario === agent.id ? 'bg-white/10 border-white/30 shadow-lg shadow-violet-500/10' : 'bg-white/[0.03] border-white/[0.07] hover:bg-white/[0.07] hover:border-white/20'}`}>
                    <span className="text-lg leading-none">{agent.emoji}</span>
                    <span className={`text-[10px] font-medium leading-tight ${!isCustomMode && selectedScenario === agent.id ? 'text-white' : 'text-slate-400'}`}>{agent.label}</span>
                  </button>
                ))}
              </div>

              {/* Your Website card */}
              <button
                onClick={handleSelectCustom}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 mb-3 text-left ${isCustomMode ? 'bg-gradient-to-r from-violet-900/40 to-fuchsia-900/30 border-violet-500/40 shadow-lg shadow-violet-500/10' : 'bg-white/[0.03] border-white/[0.07] hover:bg-white/[0.06] hover:border-white/20'}`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${isCustomMode ? 'bg-gradient-to-br from-violet-500 to-fuchsia-500' : 'bg-white/8'}`}>
                  <span className="text-sm">🌐</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-semibold leading-tight ${isCustomMode ? 'text-white' : 'text-slate-300'}`}>Try with your own website</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Get a personalized agent built around your business in under three minutes.</p>
                </div>
                {isCustomMode && (
                  <span className="text-[9px] font-bold text-violet-400 bg-violet-500/15 border border-violet-500/30 px-2 py-0.5 rounded-full flex-shrink-0">CUSTOM</span>
                )}
              </button>

              {/* Description / URL input */}
              {isCustomMode ? (
                <div className="p-4 rounded-2xl bg-gradient-to-br from-violet-900/20 to-fuchsia-900/10 border border-violet-500/20 overflow-hidden">
                  <p className="text-white font-semibold text-xs mb-0.5">Your Business</p>
                  <p className="text-slate-400 text-[11px] mb-3">Enter your website and we'll build a personalized AI agent for you.</p>
                  <div className="flex gap-2">
                    {/* Wrapper div forces flex item to shrink — plain <input> can resist min-w-0 on iOS Safari */}
                    <div className="flex-1 min-w-0 overflow-hidden">
                      <input
                        type="url"
                        value={customUrl}
                        onChange={e => setCustomUrl(e.target.value)}
                        placeholder="https://yourbusiness.com"
                        className="w-full bg-white/[0.06] border border-white/[0.12] rounded-lg px-3 py-2 text-white placeholder:text-slate-500 focus:outline-none focus:border-violet-500/60 transition-colors"
                        style={{ fontSize: '16px' }}
                      />
                    </div>
                    <button
                      disabled={!customUrl.trim()}
                      onClick={() => {
                        const url = customUrl.trim();
                        if (!url || !onBuildWebsite) return;
                        (document.activeElement as HTMLElement)?.blur();
                        onBuildWebsite(url);
                      }}
                      className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white shadow-lg shadow-violet-900/40"
                      style={{ touchAction: 'manipulation' }}
                    >
                      <Sparkles className="w-3 h-3" />
                      Build
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{activeAgent.emoji}</span>
                    <div>
                      <p className="text-white font-semibold text-sm">{activeAgent.business}</p>
                      <p className="text-slate-400 text-xs">AI Receptionist</p>
                    </div>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed">{activeAgent.description}</p>
                </div>
              )}
            </div>

            {/* Right: Voice */}
            <div className="p-4 sm:p-8 md:p-10 flex flex-col">
              <div className="flex-1 flex flex-col items-center justify-center gap-8">
                {isCustomMode && !customDemoToken && !customAgentId ? (
                  /* Custom mode — waiting to build, show pre-build state */
                  <div className="flex flex-col items-center gap-6 text-center">
                    <div className="relative">
                      <div className="w-28 h-28 rounded-full bg-gradient-to-br from-violet-900/50 to-fuchsia-900/40 border border-violet-500/30 flex items-center justify-center">
                        <span className="text-4xl">🌐</span>
                      </div>
                      <motion.div className="absolute inset-0 rounded-full border border-violet-500/20"
                        animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }} />
                      <motion.div className="absolute inset-0 rounded-full border border-fuchsia-500/15"
                        animate={{ scale: [1, 1.35, 1], opacity: [0.3, 0, 0.3] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }} />
                    </div>
                    <div>
                      <p className="text-slate-200 font-semibold text-sm mb-1">
                        {customUrl.trim() ? 'Ready to build your agent' : 'Enter your website to start'}
                      </p>
                      <p className="text-xs text-slate-500 leading-relaxed max-w-[200px]">
                        {customUrl.trim()
                          ? 'We\'ll scan your site and build a personalized AI agent tailored to your business.'
                          : 'Add your website URL on the left — we\'ll scan it and create a custom agent just for you.'}
                      </p>
                    </div>
                    {customUrl.trim() && (
                      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                        <span className="text-xs text-violet-300 font-medium">Click Build to generate your agent</span>
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <>
                  <div className="flex items-end gap-[2px] h-16">
                    {waveformBars.map((i) => (
                      <motion.div key={i} className={`w-1 rounded-full ${isConnected ? 'bg-gradient-to-t from-violet-600 to-fuchsia-400' : 'bg-white/10'}`}
                        animate={isConnected ? { height: [8, Math.random() * 48 + 8, 8] } : { height: 8 }}
                        transition={{ duration: 0.5 + Math.random() * 0.5, repeat: Infinity, delay: i * 0.05, ease: "easeInOut" }} />
                    ))}
                  </div>
                  <div className="flex flex-col items-center gap-6">
                    <motion.button
                      onClick={handleMicClick}
                      disabled={state === 'connecting' || isVerifying}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative w-28 h-28 rounded-full flex items-center justify-center transition-all duration-500 ${
                        state === 'error'
                          ? 'bg-gradient-to-br from-red-600 to-red-700 text-white shadow-xl shadow-red-500/30'
                          : isConnected
                            ? 'bg-gradient-to-br from-violet-600 via-fuchsia-600 to-rose-700 text-white shadow-2xl shadow-violet-500/50'
                            : (state === 'connecting' || isVerifying)
                              ? 'bg-gradient-to-br from-violet-600/50 to-fuchsia-600/50 text-white/70'
                              : 'bg-gradient-to-br from-violet-600 via-fuchsia-600 to-rose-700 text-white shadow-xl shadow-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/50'
                      }`}
                    >
                      <div className="absolute inset-2 rounded-full bg-gradient-to-br from-white/20 to-transparent" />
                      {(isVerifying || state === 'connecting')
                        ? <Loader2 className="w-10 h-10 animate-spin relative z-10" />
                        : state === 'error'
                        ? <AlertCircle className="w-10 h-10 relative z-10" />
                        : isConnected
                        ? <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 0.8, repeat: Infinity }} className="relative z-10">
                            <PhoneOff className="w-10 h-10" />
                          </motion.div>
                        : <Mic className="w-10 h-10 relative z-10" />}
                    </motion.button>
                    <div className="text-center max-w-[220px]">
                      {state === 'error' && error ? (
                        <div className="flex items-start gap-2 px-3 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-left">
                          <AlertCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                          <p className="text-xs text-red-300 leading-relaxed">{error}</p>
                        </div>
                      ) : (
                        <>
                          <p className="text-slate-300 font-medium">
                            {isConnected ? 'Tap to end call' : (state === 'connecting' || isVerifying) ? 'Connecting...' : 'Tap to start'}
                          </p>
                          <p className="text-xs text-slate-500 mt-1">{getStateText()}</p>
                        </>
                      )}
                    </div>
                  </div>
                  </>
                )}
                  <div ref={turnstileRef} style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', width: 0, height: 0, overflow: 'hidden' }} />
                </div>
            </div>
          </div>
        </Card>
      </div>
      {showRateLimitModal && (
        <DemoSignupModal
          isRateLimit={true}
          onClose={() => setShowRateLimitModal(false)}
        />
      )}

      {showDemoEndedModal && (
        <DemoSignupModal
          agentName={activeAgent?.business ?? null}
          isRateLimit={true}
          onClose={() => setShowDemoEndedModal(false)}
        />
      )}

      <AnimatePresence>
        {overlayVisible && (
          <motion.div
            key="connecting-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
            style={{ background: '#05080f' }}
          >
            {/* Ambient glow */}
            <motion.div
              className="absolute pointer-events-none rounded-full"
              style={{
                width: '80vmax', height: '80vmax',
                top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, rgba(109,40,217,0.2) 0%, rgba(109,40,217,0.05) 45%, transparent 70%)',
              }}
              animate={{ scale: [0.9, 1.1, 0.9] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="relative z-10 flex flex-col items-center gap-7 px-6 text-center">
              {/* Logo */}
              <motion.div
                className="flex items-center gap-2.5"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <img loading="lazy" src="/logo.webp" alt="Callacy AI" className="w-9 h-9 rounded-xl object-contain" />
                <span className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-rose-400 bg-clip-text text-transparent">
                  Callacy AI
                </span>
              </motion.div>

              {/* Spinning ring + audio bars */}
              <div className="relative flex items-center justify-center">
                {[0, 1].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{ width: 200 + i * 62, height: 200 + i * 62, border: '1px solid rgba(139,92,246,0.15)' }}
                    animate={{ scale: [1, 1.13, 1], opacity: [0.45, 0, 0.45] }}
                    transition={{ duration: 3.2, repeat: Infinity, delay: i * 1.0, ease: 'easeOut' }}
                  />
                ))}
                <div className="relative w-44 h-44 flex items-center justify-center">
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 200deg, rgba(109,40,217,0.3) 230deg, rgba(124,58,237,0.7) 260deg, rgba(139,92,246,0.95) 285deg, rgba(192,38,211,1) 305deg, rgba(225,29,72,0.85) 325deg, rgba(225,29,72,0.3) 345deg, transparent 360deg)' }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.div
                    className="absolute rounded-full"
                    style={{ inset: '-6px', background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 200deg, rgba(109,40,217,0.12) 230deg, rgba(124,58,237,0.3) 260deg, rgba(139,92,246,0.45) 285deg, rgba(192,38,211,0.5) 305deg, rgba(225,29,72,0.35) 325deg, transparent 355deg, transparent 360deg)', filter: 'blur(10px)' }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                  />
                  <div className="absolute rounded-full" style={{ inset: '4px', background: '#05080f' }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex items-end gap-[3.5px]" style={{ height: 48 }}>
                      {[6, 14, 22, 32, 40, 32, 22, 14, 6].map((peak, i) => (
                        <motion.div
                          key={i}
                          className="rounded-full"
                          style={{ width: 3, background: 'linear-gradient(to top, rgba(124,58,237,0.85), rgba(192,38,211,0.9))' }}
                          animate={{ height: [peak * 0.3, peak, peak * 0.3] }}
                          transition={{ duration: 0.55 + i * 0.055, repeat: Infinity, ease: 'easeInOut', delay: i * 0.07 }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Status + marketing */}
              <motion.div
                className="flex flex-col items-center gap-3 max-w-[280px]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
              >
                <p className="text-white text-[1.15rem] font-semibold tracking-tight flex items-baseline justify-center gap-px">
                  <span>Connecting your call</span>
                  {[0, 1, 2].map((i) => (
                    <motion.span key={i} animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.28, ease: 'easeInOut' }}>.</motion.span>
                  ))}
                </p>
                <div className="w-8 h-px bg-white/10" />
                <p className="text-slate-300 text-[13px] font-medium leading-relaxed">
                  World's first AI call agents with{' '}
                  <span className="text-violet-400 font-semibold">sub-300ms response</span>
                </p>
                <div className="flex flex-wrap justify-center gap-2 mt-0.5">
                  {['Human-like voice', 'Always on', 'Zero wait time'].map((feat) => (
                    <span key={feat} className="text-[10px] text-slate-500 border border-white/[0.08] rounded-full px-2.5 py-1 font-medium tracking-wide">
                      {feat}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
ConversationDemo.displayName = "ConversationDemo";
