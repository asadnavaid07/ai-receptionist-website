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
        // Fallback: request mic directly (works on Safari which doesn't need the gesture workaround)
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        });
      }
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
    // No site key configured — skip verification entirely
    if (!TURNSTILE_SITE_KEY) return Promise.resolve("skip");
    if (!window.turnstile || !widgetIdRef.current) {
      console.error('[Demo] Turnstile not ready');
      return Promise.resolve("");
    }
    // Reset before each execute so stale state doesn't block Android retries
    try { window.turnstile!.reset(widgetIdRef.current); } catch { /* ignore */ }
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

    // Request mic permission FIRST — must happen synchronously within the user-gesture context.
    // Android Chrome blocks getUserMedia after any await (network call / Turnstile).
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

    // Rate limit pre-check (after mic so the gesture is consumed above, not here)
    try {
      const res = await fetch(`${APP_BASE}/api/demo-rate-status`);
      if (res.ok) {
        const data = await res.json() as { vbdAllowed: boolean; callAllowed: boolean };
        if (data.callAllowed === false) {
          if (micStream) micStream.getTracks().forEach(t => t.stop());
          setShowRateLimitModal(true);
          return;
        }
      }
    } catch { /* network error — fail open */ }

    let token = "";
    if (TURNSTILE_SITE_KEY) {
      setIsVerifying(true);
      token = await getTurnstileToken();
      setIsVerifying(false);
      if (!token) {
        // Turnstile crashed or timed out (e.g. error 9bfkb) — reset widget and
        // fall through without a token rather than silently aborting the call.
        resetTurnstile();
      }
    }
    connect(token, micStream, micErrorMsg);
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

  // 2-minute countdown timer — visible during the call
  const CALL_LIMIT = 2 * 60; // seconds
  const [secondsLeft, setSecondsLeft] = useState(CALL_LIMIT);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const callTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isConnected) {
      setSecondsLeft(CALL_LIMIT);
      // Tick every second
      countdownRef.current = setInterval(() => {
        setSecondsLeft(s => Math.max(0, s - 1));
      }, 1000);
      // Hard cutoff at 2 min
      callTimerRef.current = setTimeout(() => {
        if (countdownRef.current) { clearInterval(countdownRef.current); countdownRef.current = null; }
        setSecondsLeft(0);
        disconnect();
        setShowDemoEndedModal(true);
        window.dispatchEvent(new Event("callacy:demoLimitReached"));
      }, CALL_LIMIT * 1000);
    } else {
      if (countdownRef.current) { clearInterval(countdownRef.current); countdownRef.current = null; }
      if (callTimerRef.current) { clearTimeout(callTimerRef.current); callTimerRef.current = null; }
      setSecondsLeft(CALL_LIMIT);
    }
    return () => {
      if (countdownRef.current) { clearInterval(countdownRef.current); countdownRef.current = null; }
      if (callTimerRef.current) { clearTimeout(callTimerRef.current); callTimerRef.current = null; }
    };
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
const waveformHeights = [10, 14, 20, 13, 27, 17, 33, 16, 23, 36, 18, 44, 29, 19, 34, 20, 40, 28, 16, 27, 18, 35, 21, 30, 17, 25, 12, 18, 32, 22, 38, 19, 28, 14, 33, 23, 17, 29, 12, 21];

return (
  <div id="demo" className="w-full  px-3">
    <Card className="relative mx-auto grid w-full   max-w-[1350px] grid-cols-[1.04fr_1fr] overflow-hidden rounded-[39px] border-2 border-transparent dark:border-[#ff1414] bg-gradient-to-br from-[#0a0f1a] via-[#0f172a] to-[#1a1040] dark:bg-none dark:bg-card md:grid-cols-[1.04fr_1fr] max-md:min-h-0 max-md:grid-cols-1 max-md:rounded-[25px]">
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_17%_10%,rgba(255,0,0,.15),transparent_27%)]" />

      {/* Left */}
      <div className="relative z-[1] flex flex-col gap-3 border-r border-white/15  py-10 px-5 max-md:border-b max-md:border-r-0 max-md:px-7 max-md:py-8 max-sm:px-[18px]">
        <div className="mb-[17px] flex items-center gap-3.5 text-base font-extrabold text-[#ff1414] max-sm:text-[13px]">
          <motion.span
            className="h-[22px] w-[22px] rounded-full text-white bg-[#ff1414] "
            animate={{ scale: [1, 1.16, 1], opacity: [1, 0.78, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          Don't Take Our Word For It. Talk to It.
        </div>

        <h3 className="text-3xl sm:text-4xl md:text-5xl text-white leading-none text-start tracking-normal">
          Try It <span className="text-[#ff1414]">Right Now</span>
        </h3>

        <p className=" max-w-[700px] text-white text-[15px] text-start font-medium leading-[1.52]  max-sm:text-sm">
          {countryConfig
            ? "People expect a robotic voice on the other end. What they get with Callacy is a conversation that feels completely real. Pick an industry below, tap the mic, and hear exactly how it sounds before you commit to anything. No sign-up. No pitch. Just 30 seconds to decide for yourself."
            : "Pick an industry, tap the mic, and have a real conversation. No sign-up, no waiting. Just hear how Callacy sounds before you commit to anything."}
        </p>

        <div className=" grid grid-cols-4 gap-5 max-md:grid-cols-2 max-md:gap-3">
          {DEMO_AGENTS.map((agent) => {
            const active = !isCustomMode && selectedScenario === agent.id;

            return (
              <button
                key={agent.id}
                onClick={() => handleSelectAgent(agent.id)}
                className={`flex min-h-[80px] flex-col items-center justify-center gap-2.5 rounded-2xl border  text-center text-[15px] font-bold transition duration-200 max-md:min-h-[94px] max-sm:text-[13px] ${
                  active
                    ? "border-[#ff1414]  bg-[radial-gradient(circle_at_50%_0%,rgba(255,0,0,.18),transparent_60%),rgba(10,0,0,.88)]  shadow-[0_0_26px_rgba(255,0,0,.34),inset_0_0_0_1px_rgba(255,20,20,.35)]"
                    : "border-white/15  hover:border-[#ff1414] hover:bg-[radial-gradient(circle_at_50%_0%,rgba(255,0,0,.18),transparent_60%),rgba(10,0,0,.88)] hover: hover:shadow-[0_0_26px_rgba(255,0,0,.34),inset_0_0_0_1px_rgba(255,20,20,.35)]"
                }`}
              >
                <span className="text-[25px] text-white leading-none drop-shadow-[0_0_10px_rgba(255,0,0,.55)]">
                  {agent.emoji}
                </span>
                <span className='text-white'>{agent.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={handleSelectCustom}
          className=" grid min-h-[60px] w-full grid-cols-[80px_1fr_33px] items-center gap-6 rounded-[18px] border border-[#ff1414]/30 bg-[linear-gradient(90deg,rgba(255,0,0,.045),rgba(255,255,255,.015)),rgba(6,6,6,.9)] px-[35px] py-3 text-left  transition duration-200 hover:-translate-y-px hover:border-[#ff1414]/70 hover:shadow-[0_16px_40px_rgba(255,0,0,.12)] max-md:grid-cols-[58px_1fr_24px] max-md:p-[18px]"
        >
          <span className="grid h-[62px] w-[62px] place-items-center rounded-full border border-[#ff1414]/50  text-3xl shadow-[0_0_23px_rgba(255,0,0,.48)] max-md:h-[50px] max-md:w-[50px]">
            🌐
          </span>
          <span className="min-w-0">
            <strong className="mb-2 block text-[17px] leading-tight text-white ">Try with your own website</strong>
            <span className="block text-xs font-semibold leading-normal text-white ]">
              Get a personalized agent built around your business in under three minutes.
            </span>
          </span>
          <span className="text-[42px] font-light leading-none text-[#ff1414]">›</span>
        </button>

        {isCustomMode ? (
          <div className="rounded-[18px] border border-[#ff1414]/30 bg-black d p-5">
            <p className="mb-1 text-sm font-semibold text-white ">Your Business</p>
            <p className="mb-4 text-xs text-white">Enter your website and we'll build a personalized AI agent for you.</p>
            <div className="flex gap-2">
              <input
                type="url"
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                placeholder="https://yourbusiness.com"
                className="min-w-0 flex-1 rounded-lg border border-[#ff1414]/25  px-3 py-2  text-black focus:border-[#ff1414]/70 focus:outline-none"
                style={{ fontSize: "16px" }}
              />
              <button
                disabled={!customUrl.trim()}
                onClick={() => {
                  const raw = customUrl.trim();
                  if (!raw || !onBuildWebsite) return;
                  (document.activeElement as HTMLElement)?.blur();
                  const url = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
                  onBuildWebsite(url);
                }}
                className="flex items-center gap-1.5 rounded-lg bg-[#ff1414] px-4 py-2 text-xs font-bold  shadow-[0_0_22px_rgba(255,0,0,.35)] transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Sparkles className="h-3 w-3" />
                Build
              </button>
            </div>
          </div>
        ) : (
          <button className="grid min-h-[80px] w-full grid-cols-[80px_1fr_33px] items-center gap-[17px] rounded-[18px] border border-[#ff1414]/30 bg-[linear-gradient(90deg,rgba(255,0,0,.045),rgba(255,255,255,.015)),rgba(6,6,6,.9)] px-5 py-2 text-left  transition duration-200 hover:-translate-y-px hover:border-[#ff1414]/70 max-md:grid-cols-[58px_1fr_24px] max-md:p-[18px]">
            <span className="grid h-[62px] w-[62px] place-items-center rounded-full border border-[#ff1414]/50 bg-[radial-gradient(circle,rgba(255,0,0,.42),rgba(70,0,0,.18)_50%,rgba(0,0,0,.72)_70%)] text-3xl shadow-[0_0_23px_rgba(255,0,0,.48)] max-md:h-[50px] max-md:w-[50px]">
              {activeAgent.emoji}
            </span>
            <span className="min-w-0">
              <strong className="mb-1 block text-[17px] leading-tight text-white">{activeAgent.business}</strong>
              <span className="mb-1.5 block text-[15px] font-extrabold text-[#ff1414]">AI Receptionist</span>
              <span className="block text-xs font-semibold leading-normal text-white">{activeAgent.description}</span>
            </span>
            <span className="text-[42px] font-light leading-none text-[#ff1414]">›</span>
          </button>
        )}
      </div>

      {/* Right */}
      <div className="relative flex min-w-0 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_49%_50%,rgba(255,12,12,.2),transparent_18%),radial-gradient(circle_at_60%_25%,rgba(255,0,0,.13),transparent_28%),#040000] py-10 md:py-0 md:min-h-[520px]">

        <div className="relative z-[1] flex flex-col items-center">
          {/* Waveform — full width, capped */}
          <div className="mb-6 flex h-[44px] w-full max-w-[340px] sm:max-w-[410px] items-end justify-center gap-[3px] px-4 drop-shadow-[0_0_10px_rgba(255,0,0,.75)]">
            {waveformBars.map((i) => (
              <motion.div
                key={i}
                className="w-[3px] rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-600 to-rose-700"
                animate={{ height: [8, waveformHeights[i] ?? 24, 8] }}
                transition={{ duration: 0.72, repeat: Infinity, delay: i * 0.04, ease: "easeInOut" }}
              />
            ))}
          </div>

          {/* Mic button ring — responsive size */}
          <div className="relative grid h-[180px] w-[180px] sm:h-[220px] sm:w-[220px] md:h-[246px] md:w-[246px] place-items-center rounded-full bg-gradient-to-br from-violet-600 via-fuchsia-600 to-rose-700 shadow-xl shadow-violet-500/30">
            <motion.button
              onClick={handleMicClick}
              disabled={state === "connecting" || isVerifying}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="relative h-24 w-24 sm:h-28 sm:w-28 rounded-full flex items-center justify-center bg-gradient-to-br from-violet-600 via-fuchsia-600 to-rose-700 shadow-xl shadow-violet-500/30 disabled:opacity-70"
            >
              {(isVerifying || state === "connecting") ? (
                <Loader2 className="h-10 w-10 sm:h-[50px] sm:w-[50px] animate-spin drop-shadow-[0_0_8px_rgba(255,255,255,.55)]" />
              ) : state === "error" ? (
                <AlertCircle className="h-10 w-10 sm:h-[50px] sm:w-[50px] drop-shadow-[0_0_8px_rgba(255,255,255,.55)]" />
              ) : isConnected ? (
                <PhoneOff className="h-10 w-10 sm:h-[50px] sm:w-[50px] drop-shadow-[0_0_8px_rgba(255,255,255,.55)]" />
              ) : (
                <Mic className="h-10 w-10 sm:h-[50px] sm:w-[50px] drop-shadow-[0_0_8px_rgba(255,255,255,.55)]" />
              )}
            </motion.button>
          </div>

          <div className="mt-6 text-center">
            <strong className="mb-2 block text-xl sm:text-2xl text-white leading-none">
              {isConnected ? "Tap to end call" : state === "connecting" || isVerifying ? "Connecting..." : "Tap to start"}
            </strong>
            <p className="mx-auto max-w-[260px] sm:max-w-[310px] text-sm font-semibold leading-[1.45] text-[#8e8e8e]">
              {getStateText()}
            </p>

            {/* Countdown timer — only shown while connected */}
            {isConnected && (
              <div className="mt-4 flex flex-col items-center gap-1">
                <div className={`text-2xl font-bold tabular-nums ${secondsLeft <= 30 ? 'text-red-400' : 'text-white/80'}`}>
                  {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
                </div>
                {/* Progress bar */}
                <div className="w-32 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${secondsLeft <= 30 ? 'bg-red-500' : 'bg-violet-500'}`}
                    style={{ width: `${(secondsLeft / CALL_LIMIT) * 100}%` }}
                  />
                </div>
                <span className={`text-[11px] font-medium ${secondsLeft <= 30 ? 'text-red-400' : 'text-white/40'}`}>
                  {secondsLeft <= 30 ? 'Demo ending soon' : 'Demo time remaining'}
                </span>
              </div>
            )}
          </div>

          <div ref={turnstileRef} className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0" />
        </div>
      </div>
    </Card>

    {showRateLimitModal && (
      <DemoSignupModal isRateLimit={true} onClose={() => setShowRateLimitModal(false)} />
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
        // keep your existing overlay code here unchanged
        <motion.div />
      )}
    </AnimatePresence>
  </div>
);});
ConversationDemo.displayName = "ConversationDemo";
