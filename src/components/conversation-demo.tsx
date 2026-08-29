﻿import { useState, useRef, useCallback, useEffect, forwardRef, useImperativeHandle } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import {  PhoneOff, Loader2, AlertCircle, Sparkles } from "lucide-react";
import { APP_BASE, APP_WS_BASE } from "@/lib/api";
import { DemoSignupModal } from "./demo-signup-modal";
import { Clock, Mic, CheckCircle } from "lucide-react";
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
  const features = [
    {
      icon: CheckCircle,
      text: "Real Time Conversation",
    },
    {
      icon: Clock,
      text: "Human Response Latency",
    },
    {
      icon: Mic,
      text: "No Scripted Responses",
    },
  ];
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
  const silentGainRef = useRef<GainNode | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const playbackCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const nextStartRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const stateRef = useRef<ConversationState>('idle');
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const readyReceivedRef = useRef(false);
  const inputPipelineStartedRef = useRef(false);
  // Audio chunks that arrive before the mic is granted are buffered here and
  // flushed once the input pipeline starts — so the AI never speaks before the
  // user has accepted mic permission.
  const pendingAudioRef = useRef<string[]>([]);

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
    silentGainRef.current = null;
    inputCtxRef.current = null;
    try { playbackCtxRef.current?.close(); } catch { /* ignore */ }
    playbackCtxRef.current = null;
    if (streamRef.current) { streamRef.current.getTracks().forEach(t => t.stop()); streamRef.current = null; }
    if (wsRef.current) { try { wsRef.current.close(); } catch { /* ignore */ } wsRef.current = null; }
    nextStartRef.current = 0;
    readyReceivedRef.current = false;
    inputPipelineStartedRef.current = false;
    pendingAudioRef.current = [];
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

  const startInputPipeline = useCallback((stream: MediaStream, ws: WebSocket) => {
    if (inputPipelineStartedRef.current) return;
    inputPipelineStartedRef.current = true;

    const ctx = playbackCtxRef.current;
    if (!ctx) return;
    inputCtxRef.current = ctx;
    if (ctx.state !== 'running') void ctx.resume();

    const nativeRate = ctx.sampleRate;
    const source = ctx.createMediaStreamSource(stream);
    const processor = ctx.createScriptProcessor(2048, 1, 1);
    processorRef.current = processor;

    const silentGain = ctx.createGain();
    silentGain.gain.value = 0;
    silentGainRef.current = silentGain;
    processor.onaudioprocess = (e) => {
      if (ws.readyState !== WebSocket.OPEN) return;
      const raw = e.inputBuffer.getChannelData(0);
      const pcmB64 = float32ToPCM16Base64(raw, nativeRate);
      ws.send(JSON.stringify({ type: "audio", data: pcmB64 }));
    };

    source.connect(processor);
    processor.connect(silentGain);
    silentGain.connect(ctx.destination);
    updateState('live');

    // Mic is live — flush any greeting audio that arrived while we waited.
    if (pendingAudioRef.current.length) {
      const queued = pendingAudioRef.current;
      pendingAudioRef.current = [];
      queued.forEach(playChunk);
    }
  }, [updateState, playChunk]);

  const connect = useCallback(async (turnstileToken?: string, preAcquiredStream?: MediaStream | null, preAcquiredError?: string | null) => {
    try {
      setError(null);
      updateState('connecting');
      readyReceivedRef.current = false;
      inputPipelineStartedRef.current = false;

      if (preAcquiredError) {
        setError(preAcquiredError);
        updateState('error');
        cleanup();
        return;
      }

      // Open WebSocket immediately — don't wait for mic or AudioContext first.
      let wsParams: string;
      if (demoToken) {
        wsParams = `demoToken=${encodeURIComponent(demoToken)}`;
      } else if (agentId) {
        wsParams = `agentId=${encodeURIComponent(agentId)}`;
      } else {
        wsParams = `scenario=${encodeURIComponent(scenario)}`;
      }
      const tsParam = turnstileToken ? `&ts=${encodeURIComponent(turnstileToken)}` : '';
      const ws = new WebSocket(`${APP_WS_BASE}/api/voice-live?${wsParams}${tsParam}`);
      wsRef.current = ws;

      // Reuse pre-warmed context or create one; resume without blocking WS handshake.
      const playCtx = playbackCtxRef.current ?? new AudioContext({ latencyHint: 'interactive' });
      playbackCtxRef.current = playCtx;
      if (playCtx.state !== 'running') void playCtx.resume();

      const attachStream = (stream: MediaStream) => {
        streamRef.current = stream;
        if (readyReceivedRef.current) startInputPipeline(stream, ws);
      };

      // Acquire mic in parallel with WS connect (desktop getUserMedia can take several seconds).
      const micPromise: Promise<MediaStream> = preAcquiredStream
        ? Promise.resolve(preAcquiredStream)
        : navigator.mediaDevices.getUserMedia({
            audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
          });

      micPromise.then(attachStream).catch((err) => {
        console.error('[LiveVoice] mic error', err);
        const name = err instanceof Error ? err.name : '';
        if (name === 'NotAllowedError') setError('Microphone permission denied — please allow mic access and try again.');
        else if (name === 'NotFoundError') setError('No microphone found — please connect one and try again.');
        else setError('Could not access microphone — please try again.');
        updateState('error');
        cleanup();
      });

      ws.onmessage = async (event) => {
        try {
          const msg = JSON.parse(event.data as string);

          if (msg.type === 'ready') {
            readyReceivedRef.current = true;
            const stream = streamRef.current;
            // Only go live once the mic is granted; otherwise stay 'connecting'
            // until attachStream fires startInputPipeline.
            if (stream) startInputPipeline(stream, ws);
            return;
          }

          if (msg.type === 'audio') {
            // Hold greeting audio until the mic is live (permission accepted).
            if (!inputPipelineStartedRef.current) pendingAudioRef.current.push(msg.data as string);
            else playChunk(msg.data as string);
            return;
          }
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
            console.error('[LiveVoice] server error frame:', msg);
            const safe = /quota|rate.?limit|limit|exceeded/i.test(raw) ? 'Too many requests — please try again in a moment.' : 'Voice agent unavailable — please try again.';
            setError(safe); updateState('error'); cleanup();
          }
        } catch (e) { console.error('[LiveVoice] parse error', e, 'raw:', event.data); }
      };

      const wsConnectTime = Date.now();
      ws.onerror = (e) => {
        console.error('[LiveVoice] ws.onerror', e);
        const elapsed = Date.now() - wsConnectTime;
        const msg = elapsed < 900 ? 'Too many requests — please try again in a moment.' : 'Voice connection failed — please try again.';
        setError(msg); updateState('error'); cleanup();
      };
      ws.onclose = (e) => {
        console.error(`[LiveVoice] issue=${e} ws.onclose code=${e.code} reason="${e.reason}" wasClean=${e.wasClean} stateAtClose=${stateRef.current}`);
        if (stateRef.current === 'connecting') { setError('Voice agent unavailable — please try again.'); updateState('error'); cleanup(); }
        else if (stateRef.current !== 'idle' && stateRef.current !== 'error') { cleanup(); updateState('idle'); }
      };
    } catch (err) {
      console.error('[LiveVoice] connect error', err);
      setError('Voice connection failed — please try again.');
      updateState('error');
      cleanup();
    }
  }, [scenario, agentId, demoToken, onTranscript, updateState, cleanup, clearAudioQueue, playChunk, scheduleStateRestore, startInputPipeline]);

  const disconnect = useCallback(() => { cleanup(); updateState('idle'); setError(null); }, [cleanup, updateState]);
  useEffect(() => () => { cleanup(); }, [cleanup]);

  const preWarmAudio = useCallback(() => {
    if (!playbackCtxRef.current) {
      playbackCtxRef.current = new AudioContext({ latencyHint: 'interactive' });
    }
    if (playbackCtxRef.current.state !== 'running') {
      void playbackCtxRef.current.resume();
    }
  }, []);

  return { state, error, connect, disconnect, preWarmAudio, isConnected: state === 'live' || state === 'speaking' };
}

const DEMO_AGENTS = [
  { id: 'callacy',        emoji: '🤖', img: '/callgirl3.webp',activeimg:'/logo-64.webp', label: 'Callacy',   business: 'Callacy AI Platform', description: 'Ask anything about the platform, the features, or how it would work for your business' },
  { id: 'plumbing',       emoji: '🔧', img: null,         label: 'Plumbing',  business: "Mike's Plumbing",     description: 'Book a job or report an emergency with a 24/7 plumbing response agent.' },
  { id: 'dentist',        emoji: '🦷', img: null,         label: 'Dental',    business: 'Bright Smile Dental', description: 'Book appointments and ask about treatments. Warm and reassuring tone for nervous patients.' },
  { id: 'car_dealership', emoji: '🚗', img: null,         label: 'Car Sales', business: 'Apex Motors',         description: 'Book test drives, handle service bookings, trade-in enquiries, and finance questions.' },
] as const;

// AU-version copy for the active-agent panel. Tiles render label/emoji/img only,
// so we just override the business name + description shown in the panel below.
const AU_AGENT_COPY: Record<string, { business: string; description: string }> = {
  callacy:        { business: 'Callacy',       description: 'Ask anything about the platform. Pricing, features, set-up, integrations, or how it would actually run inside your business.' },
  plumbing:       { business: "Mike's Plumbing", description: 'Book a callout or report a burst pipe. Triages call 24/7 and dispatches the right tradie based on urgency.' },
  dentist:        { business: 'Bright Smile Dental',       description: 'Book check-ups, ask about treatments, or sort out billing. Calm, reassuring tone for the patients who get nervous on the phone.' },
  car_dealership: { business: 'Apex Motors',        description: 'Book test drives, check stock, handle trade-in enquiries, and answer finance questions. Knows the lot and prices on the spot.' },
};

type DemoScenario = typeof DEMO_AGENTS[number]['id'];

export interface ConversationDemoHandle {
  start: () => void;
}

interface ConversationDemoProps {
  onBuildWebsite?: (url: string) => void;
  customAgentId?: string;
  customDemoToken?: string;
  countryConfig?:any;
  isUS ?: boolean;
  isUK ?: boolean;
}

export const ConversationDemo = forwardRef<ConversationDemoHandle, ConversationDemoProps>(function ConversationDemoInner({ onBuildWebsite, customAgentId, customDemoToken, countryConfig,isUS, isUK = false }, ref) {
  const isCA = countryConfig?.country === "ca";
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
      const TS_TIMEOUT_MS = 1200;
      const timeout = setTimeout(() => {
        console.error(`[Demo] Turnstile token timeout after ${TS_TIMEOUT_MS}ms`);
        tokenResolveRef.current = null;
        resolve("");
      }, TS_TIMEOUT_MS);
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

  const { state, error, connect, disconnect, preWarmAudio, isConnected } = useLiveVoiceConversation({
    scenario: selectedScenario,
    agentId: customAgentId,
    demoToken: customDemoToken,
  });

  useEffect(() => {
    if (error && error.includes('Too many requests')) {
      setShowRateLimitModal(true);
    }
  }, [error]);

  // Overlay: show during preparing/connecting, hide as soon as call is live
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [preparing, setPreparing] = useState(false);
  useEffect(() => {
    if (preparing || isVerifying || state === 'connecting') {
      setOverlayVisible(true);
    } else if (state === 'live' || state === 'speaking') {
      setOverlayVisible(false);
    } else if (state === 'idle' || state === 'error') {
      setOverlayVisible(false);
    }
  }, [preparing, isVerifying, state]);

  const activeAgent = DEMO_AGENTS.find(a => a.id === selectedScenario) ?? DEMO_AGENTS[0];
  const activeCopy = isUS ? activeAgent : (AU_AGENT_COPY[activeAgent.id] ?? activeAgent);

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
  if (isConnected) {
    disconnect();
    resetTurnstile();
    return;
  }

  preWarmAudio();
  setPreparing(true);

  // WebSocket + mic request run in parallel inside connect (fast). The hook holds
  // the AI greeting / "live" state until the mic permission is actually granted.
  connect("", null, null);
  setPreparing(false);

  fetch(`${APP_BASE}/api/demo-rate-status`)
    .then((res) => res.ok ? res.json() : null)
    .then((data: { callAllowed?: boolean } | null) => {
      if (data?.callAllowed === false) {
        disconnect();
        setShowRateLimitModal(true);
      }
    })
    .catch(() => {});
}, [isConnected, connect, disconnect, resetTurnstile, preWarmAudio]);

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

return (
  <div id="demo" className="w-full  py-16 dark:bg-background dark:bg-[radial-gradient(ellipse_120%_70%_at_50%_0%,rgba(185,10,10,0.35),transparent_70%)] dark:bg-fixed">
    <Card className="relative mx-auto grid w-full   max-w-6xl  grid-cols-[1.04fr_1fr] overflow-hidden  border-[0.25px]  dark:border-[#ff1414] bg-gradient-to-br from-[#0a0f1a]/95 via-[#0f172a]/95 to-[#1a1040]/95 dark:bg-none dark:bg-black backdrop-blur-xl border-white/10 shadow-2xl shadow-violet-900/30 md:grid-cols-[1.04fr_1fr] max-md:min-h-0 max-md:grid-cols-1 max-md:rounded-[25px]">
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] " />

      {/* Left */}
      <div className="relative z-[1] flex flex-col gap-3 border-r border-white/15  py-7 px-5 max-md:border-b max-md:border-r-0 max-md:px-7 max-md:py-8 max-sm:px-[18px]">
        <div className=" flex items-center gap-2 text-sm text-red-400 font-medium max-sm:text-[13px]">
          <motion.span
            className="h-3 w-3 rounded-full text-white bg-red-500 "
            animate={{ scale: [1, 1.16, 1], opacity: [1, 0.78, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          {isCA ? "Hear It Handle a Real Call" : isUK ? "Don't Just Take Our Word for It. Ring It." : "Don't Take Our Word For It. Talk to It."}

        </div>

        <h3 className="text-3xl md:text-4xl font-bold text-white   leading-tight">
          {isUK ? "Try Callacy." : isUS && !isCA ? "Try Callacy" : "Try It "}{" "}

           <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-red-400 bg-clip-text text-transparent">{
           isUK || isCA ? "Right Now." : "Right Now"}</span>
        </h3>

        <p className=" text-slate-400 text-sm mb-2 ">
          {isCA ? (
            "Select a scenario your business gets every week. A new patient booking, a quote request, a billing question. Hit play and hear exactly how your Canadian customers will be greeted from the very first call."
          ) : isUK ? (
            "Reading about an AI receptionist and actually talking to one are two different things. Pick an industry below — plumber, dentist, garage, whatever's closest to your business — and have a real, live conversation with the agent. No form to fill in, no card details, no queue."
          ) : isUS ? (
            "People want a real voice on the other end. So do their customers. Pick a scenario below, and Callacy will run a real call with you, start to finish. No sign-up, no card, no waiting room."
          ) : (
            "Pick an industry, tap the mic, and have a real conversation. No sign-up, no card, no waiting. Just hear how Callacy sounds before you commit to anything."
          )}
        </p>

        <div className="grid grid-cols-4 gap-1.5 ">
          {DEMO_AGENTS.map((agent) => {
            const active = !isCustomMode && selectedScenario === agent.id;

            return (
              <button
                key={agent.id}
                onClick={() => handleSelectAgent(agent.id)}
               className={`flex flex-col justify-center items-center gap-1 p-2 rounded-xl border transition-all duration-200 text-center ${!isCustomMode && selectedScenario === agent.id ? 'bg-white/10 border-white/30 shadow-lg shadow-violet-500/10' : 'bg-white/[0.03] border-white/[0.07] hover:bg-white/[0.07] hover:border-white/20'}`}
              >
                {agent.img
                  ? <img src={agent.img} alt={agent.label} className="w-10 h-10 rounded-md object-contain" />
                  : <span className="text-2xl leading-none">{agent.emoji}</span>}
                <span className={`text-[10px] font-medium leading-tight ${!isCustomMode && selectedScenario === agent.id ? 'text-white' : 'text-slate-400'}`}>{agent.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={handleSelectCustom}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 mb-3 text-left ${isCustomMode ? 'bg-gradient-to-r from-violet-900/40 to-fuchsia-900/30 border-violet-500/40 shadow-lg shadow-violet-500/10 dark:bg-black  dark:from-black dark:to-black' : 'bg-white/[0.03] border-white/[0.07] hover:bg-white/[0.06] hover:border-white/20'}`}
        >
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${isCustomMode ? 'bg-gradient-to-br from-violet-500 to-fuchsia-500' : 'bg-white/8'}`}>
                  <span className="text-sm">🌐</span>
                </div>
                          <div className="flex-1 min-w-0">
                  <p className={`text-xs font-semibold leading-tight ${isCustomMode ? 'text-white' : 'text-slate-300'}`}>Try with your own website</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{isUS ? "Get a personalized agent built around your business in under three minutes." : "Drop in your URL and Callacy builds a personalized agent around what you actually do. Live in under three minutes."}</p>
                </div>
 {isCustomMode && (
                  <span className="text-[9px] font-bold text-violet-400 bg-violet-500/15 dark:bg-black  border border-violet-500/30 px-2 py-0.5 rounded-full flex-shrink-0">CUSTOM</span>
                )}
        </button>

         {isCustomMode ? (
                <div className="p-4 rounded-2xl bg-gradient-to-br from-violet-900/20 to-fuchsia-900/10 dark:bg-none dark:bg-black border border-violet-500/20 overflow-hidden">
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
                  <div className="flex items-center gap-3 ">
                     {activeAgent.img
                  ? <img src={activeAgent.activeimg} alt={activeAgent.label} className="w-12 h-12 rounded-md object-contain" />
                  : <span className="text-2xl leading-none">{activeAgent.emoji}</span>}
                    <div>
                      <p className="text-white font-semibold text-start text-sm">{activeCopy.business}</p>
                      <p className="text-slate-400 text-xs text-start">AI Receptionist</p>
                    </div>
                  </div>
                  <p className="text-slate-400 text-xs text-start leading-relaxed">{activeCopy.description}</p>
                </div>
              )}
            </div>

      {/* Right */}
      <div className="relative flex min-w-0 flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_49%_50%,rgba(255,12,12,.2),transparent_18%),radial-gradient(circle_at_60%_25%,rgba(255,0,0,.13),transparent_28%),#040000] py-10 md:py-0 ">

  <div className="relative z-[1] flex flex-1 flex-col items-center justify-center">
    {/* Waveform */}
    <div className="flex items-end gap-[2px] h-16">
      {waveformBars.map((i) => (
        <motion.div
          key={i}
          className={`w-1 rounded-full ${
            isConnected
              ? "bg-gradient-to-t from-violet-600 to-fuchsia-400"
              : "bg-white/10"
          }`}
          animate={
            isConnected
              ? { height: [8, Math.random() * 48 + 8, 8] }
              : { height: 8 }
          }
          transition={{
            duration: 0.5 + Math.random() * 0.5,
            repeat: Infinity,
            delay: i * 0.05,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>

    {/* Mic Button */}
    <div className="relative grid my-4 place-items-center rounded-full">
      <motion.button
        onPointerDown={preWarmAudio}
        onClick={handleMicClick}
        disabled={preparing || state === "connecting" || isVerifying}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className={`relative w-28 h-28 rounded-full flex items-center justify-center transition-all duration-500 ${
          state === "error"
            ? "bg-gradient-to-br from-red-600 to-red-700 text-white shadow-xl shadow-red-500/30"
            : isConnected
            ? "bg-gradient-to-br from-violet-600 via-fuchsia-600 to-rose-700 text-white shadow-2xl shadow-violet-500/50"
            : preparing || state === "connecting" || isVerifying
            ? "bg-gradient-to-br from-violet-600/50 to-fuchsia-600/50 text-white/70"
            : "bg-gradient-to-br from-violet-600 via-fuchsia-600 to-rose-700 text-white shadow-xl shadow-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/50"
        }`}
      >
        {preparing || isVerifying || state === "connecting" ? (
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

    <div className="text-center">
      <strong className="text-slate-300 font-medium">
        {isConnected
          ? "Tap to end call"
          : preparing || state === "connecting" || isVerifying
          ? "Connecting..."
          : "Tap to start"}
      </strong>

      <p className="mx-auto max-w-[260px] sm:max-w-[310px] text-sm font-semibold leading-[1.45] text-[#8e8e8e]">
        {getStateText()}
      </p>

      {isConnected && (
        <div className="mt-4 flex flex-col items-center gap-1">
          <div
            className={`text-2xl font-bold tabular-nums ${
              secondsLeft <= 30 ? "text-red-400" : "text-white/80"
            }`}
          >
            {Math.floor(secondsLeft / 60)}:
            {String(secondsLeft % 60).padStart(2, "0")}
          </div>

          <div className="w-32 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                secondsLeft <= 30 ? "bg-red-500" : "bg-violet-500"
              }`}
              style={{ width: `${(secondsLeft / CALL_LIMIT) * 100}%` }}
            />
          </div>

          <span
            className={`text-[11px] font-medium ${
              secondsLeft <= 30 ? "text-red-400" : "text-white/40"
            }`}
          >
            {secondsLeft <= 30 ? "Demo ending soon" : "Demo time remaining"}
          </span>
        </div>
      )}
    </div>

    <div
      ref={turnstileRef}
      className="fixed left-1/2 top-4 z-[10000] -translate-x-1/2"
    />
  </div>

  {/* Features Bottom */}
  <div className="relative z-[1] w-[50%] md:w-full mt-8 md:mt-0 mx-auto px-4 pb-8">
    <div className="mx-auto flex max-w-5xl flex-wrap items-center md:justify-center gap-5 sm:gap-8">
      {features.map((feature, index) => {
        const Icon = feature.icon;

        return (
          <div key={index} className="flex items-center gap-2 text-white">
            <div className="flex h-5 w-5 items-center justify-center rounded-full dark:border bg-gradient-to-br from-violet-600 via-fuchsia-600 to-rose-700  dark:from-black dark:to-black dark:via-black dark:border-white/20 dark:bg-black">
              <Icon className="h-3 w-3 text-white" />
            </div>

            <span className="text-[11px] text-start ">
              {feature.text}
            </span>
          </div>
        );
      })}
    </div>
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
