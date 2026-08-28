/**
 * Live browser-mic call against the Callacy demo voice agent.
 *
 * Lifted verbatim out of components/conversation-demo.tsx so a second surface
 * (the landing page voice picker) can place the same call without that file
 * having to change. The identical hook is still inlined in
 * conversation-demo.tsx, rlanding/conversation-demo.tsx, Hero.tsx and
 * rlanding/Hero.tsx — those four are the ones to point at this module when
 * they are next touched, at which point this comment can go.
 *
 * WebSocket audio: PCM16 @ 16kHz up, PCM16 @ 24kHz down, both base64 framed.
 */

import { useState, useRef, useCallback, useEffect } from "react";
import { APP_WS_BASE } from "@/lib/api";

export type ConversationState = 'idle' | 'connecting' | 'live' | 'speaking' | 'error';
export interface TranscriptMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface UseLiveVoiceOptions {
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

export function useLiveVoiceConversation({ scenario = 'receptionist', agentId, demoToken, onTranscript, onStateChange }: UseLiveVoiceOptions) {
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
