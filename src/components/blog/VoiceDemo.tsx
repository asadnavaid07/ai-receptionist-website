import { useEffect, useRef, useState } from "react";

/**
 * Audio-first "Voice Demo" player for article bodies.
 *
 * Extracted from the inline copy in pages/blog/us-best-ai-receptionist-small-business.tsx
 * so posts can embed it without duplicating the playback logic again. Styles are
 * scoped to `cly-*` class names and shipped with the component, so it does not
 * depend on any page-level CSS (the original relied on the `.smb-page` shell).
 *
 * Deliberately plays audio only — no transcript is rendered, so the demo speaks
 * for itself rather than repeating a written script alongside it.
 */

export type VoiceDemoLine = {
  /** Seconds into the demo this line begins. */
  start: number;
  /** Seconds into the demo this line ends; the last entry sets total duration. */
  end: number;
  speaker: "ai" | "caller";
  /** Spoken by the browser only when `audioSrc` is absent or fails to load. */
  text: string;
  audioSrc?: string;
};

export default function VoiceDemo({
  title,
  subtitle,
  script,
  displayDuration,
}: {
  title: string;
  subtitle: string;
  script: VoiceDemoLine[];
  /** Overrides the progress-bar total when the audio runs shorter than the script. */
  displayDuration?: number;
}) {
  const duration = script[script.length - 1].end;

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [elapsed, setElapsed] = useState(0);

  const pausedAtRef = useRef(-1);
  const pausedElapsedRef = useRef(0);
  const wallStartRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const completionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isMountedRef = useRef(true);
  const shouldContinueRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      shouldContinueRef.current = false;
      if (timerRef.current) clearInterval(timerRef.current);
      if (completionTimerRef.current) clearTimeout(completionTimerRef.current);
      audioRef.current?.pause();
      if (typeof window !== "undefined") window.speechSynthesis?.cancel();
    };
  }, []);

  const startTimer = (fromElapsed: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    wallStartRef.current = Date.now() - fromElapsed * 1000;
    timerRef.current = setInterval(() => {
      const t = Math.min((Date.now() - wallStartRef.current) / 1000, duration);
      setElapsed(t);
      if (t >= duration && timerRef.current) clearInterval(timerRef.current);
    }, 80);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  // Fallback only: used when a line has no recording to play.
  const pickVoice = (speaker: "ai" | "caller"): SpeechSynthesisVoice | null => {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    const enVoices = voices.filter((v) => v.lang.startsWith("en"));
    if (speaker === "ai") {
      return (
        enVoices.find((v) => /samantha|karen|victoria|zira|google us english/i.test(v.name)) ||
        enVoices.find((v) => /female/i.test(v.name)) ||
        enVoices[0] ||
        null
      );
    }
    return (
      enVoices.find((v) => /daniel|david|alex|george|mark|guy/i.test(v.name)) ||
      enVoices.find((v) => /male/i.test(v.name)) ||
      enVoices[1] ||
      enVoices[0] ||
      null
    );
  };

  const speakFrom = (startIndex: number, fromElapsed: number) => {
    shouldContinueRef.current = true;
    window.speechSynthesis.cancel();
    startTimer(fromElapsed);
    let idx = startIndex;

    const speakNext = () => {
      if (!isMountedRef.current || !shouldContinueRef.current) return;

      if (idx >= script.length) {
        setActiveIndex(script.length);
        const targetDuration = displayDuration ?? duration;
        const remainingMs = Math.max(0, targetDuration * 1000 - (Date.now() - wallStartRef.current));
        completionTimerRef.current = setTimeout(() => {
          if (!isMountedRef.current || !shouldContinueRef.current) return;
          setElapsed(targetDuration);
          setIsPlaying(false);
          setActiveIndex(script.length - 1);
          stopTimer();
        }, remainingMs);
        return;
      }

      const line = script[idx];
      setActiveIndex(idx);

      if (line.audioSrc) {
        const audio = new Audio(line.audioSrc);
        audioRef.current = audio;
        audio.currentTime = idx === startIndex ? Math.max(0, fromElapsed - line.start) : 0;
        // Advance on error too, so one missing file can't stall the whole demo.
        audio.onended = () => {
          if (shouldContinueRef.current) {
            idx++;
            speakNext();
          }
        };
        audio.onerror = () => {
          if (shouldContinueRef.current) {
            idx++;
            speakNext();
          }
        };
        void audio.play();
        return;
      }

      const utt = new SpeechSynthesisUtterance(line.text);
      utt.rate = line.speaker === "ai" ? 1.0 : 0.95;
      utt.pitch = line.speaker === "ai" ? 1.1 : 0.85;
      const voice = pickVoice(line.speaker);
      if (voice) utt.voice = voice;
      utt.onend = () => {
        if (shouldContinueRef.current) {
          idx++;
          speakNext();
        }
      };
      utt.onerror = (e) => {
        if (shouldContinueRef.current && e.error !== "canceled") {
          idx++;
          speakNext();
        }
      };
      window.speechSynthesis.speak(utt);
    };

    speakNext();
  };

  const toggle = () => {
    if (isPlaying) {
      shouldContinueRef.current = false;
      if (completionTimerRef.current) {
        clearTimeout(completionTimerRef.current);
        completionTimerRef.current = null;
      }
      audioRef.current?.pause();
      window.speechSynthesis.cancel();
      stopTimer();
      pausedAtRef.current = activeIndex;
      pausedElapsedRef.current = elapsed;
      setIsPlaying(false);
    } else {
      const fromIdx = pausedAtRef.current >= 0 ? pausedAtRef.current : 0;
      const fromTime = pausedAtRef.current >= 0 ? pausedElapsedRef.current : 0;
      pausedAtRef.current = -1;
      setIsPlaying(true);
      speakFrom(fromIdx, fromTime);
    }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  const progressDuration = displayDuration ?? duration;
  const progress = Math.min((elapsed / progressDuration) * 100, 100);

  return (
    <div className="cly-voice-demo not-prose">
      <style>{`
        .cly-voice-demo {
          background: linear-gradient(135deg, #7B1D1D 0%, #A93226 60%, #8B2018 100%);
          border-radius: 16px;
          padding: 28px; margin: 32px 0;
          color: #fff;
          display: flex; align-items: center; gap: 20px;
          box-shadow: 0 8px 24px rgba(169,50,38,0.18);
          position: relative; overflow: hidden;
        }
        .cly-voice-demo::before {
          content: ''; position: absolute; top: -30%; right: -10%;
          width: 280px; height: 280px;
          background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .cly-demo-icon {
          width: 64px; height: 64px;
          background: rgba(255,255,255,0.15); border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; cursor: pointer; transition: all 0.2s;
          border: 0; padding: 0;
        }
        .cly-demo-icon:hover { background: rgba(255,255,255,0.25); transform: scale(1.05); }
        .cly-demo-icon svg { width: 28px; height: 28px; fill: #fff; }
        .cly-demo-content { flex: 1; min-width: 0; }
        .cly-demo-label {
          font-size: 11px; text-transform: uppercase;
          letter-spacing: 0.1em; opacity: 0.7; margin-bottom: 4px;
        }
        .cly-demo-title { font-size: 17px; font-weight: 600; margin-bottom: 4px; color: #fff; }
        .cly-demo-sub { font-size: 13px; opacity: 0.8; margin-bottom: 12px; color: #fff; }
        .cly-demo-progress { display: flex; align-items: center; gap: 12px; }
        .cly-progress-bar {
          flex: 1; height: 4px;
          background: rgba(255,255,255,0.2); border-radius: 2px; overflow: hidden;
        }
        .cly-progress-fill { height: 100%; background: #fff; border-radius: 2px; }
        .cly-progress-time { font-size: 12px; font-variant-numeric: tabular-nums; opacity: 0.7; }
        .cly-demo-status {
          margin-top: 14px; border-top: 1px solid rgba(255,255,255,0.15);
          padding-top: 12px; min-height: 24px;
          font-size: 12px; font-style: italic; opacity: 0.55; color: #fff;
        }
        @media (max-width: 640px) {
          .cly-voice-demo { flex-direction: column; text-align: center; padding: 24px; }
        }
      `}</style>

      <button
        type="button"
        className="cly-demo-icon"
        onClick={toggle}
        aria-label={isPlaying ? "Pause the voice demo" : "Play the voice demo"}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
        )}
      </button>

      <div className="cly-demo-content">
        <div className="cly-demo-label">Voice Demo</div>
        <div className="cly-demo-title">{title}</div>
        <div className="cly-demo-sub">{subtitle}</div>

        <div className="cly-demo-progress">
          <div className="cly-progress-bar">
            <div className="cly-progress-fill" style={{ width: `${progress}%`, transition: "width 0.4s ease" }} />
          </div>
          <div className="cly-progress-time">
            {formatTime(elapsed)} / {formatTime(progressDuration)}
          </div>
        </div>

        <div className="cly-demo-status">
          {isPlaying ? "Playing…" : activeIndex < 0 ? "Press play to hear the demo" : "Paused"}
        </div>
      </div>
    </div>
  );
}
