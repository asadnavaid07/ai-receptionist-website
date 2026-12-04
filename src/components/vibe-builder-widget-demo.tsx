import { useState, useEffect, useRef, useCallback, forwardRef, useImperativeHandle, KeyboardEvent } from "react";
import { APP_BASE, APP_WS_BASE } from "@/lib/api";
import { withReferral } from "@/lib/referral";
import {
  Mic, MicOff, PhoneOff, Loader2, CheckCircle, Globe, Bot,
  Sparkles, X, Send, Zap, ArrowRight, Phone,
  Calendar, DollarSign, Users, MessageSquare, Star, UserPlus,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoSignupModal } from "./demo-signup-modal";

const SignupModal = DemoSignupModal;

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || "";

// ─── Audio helpers ────────────────────────────────────────────────────────────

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
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += CHUNK) {
    binary += String.fromCharCode.apply(null, bytes.subarray(offset, offset + CHUNK) as unknown as number[]);
  }
  return btoa(binary);
}

function pcm16Base64ToFloat32(base64: string): Float32Array {
  const binaryStr = atob(base64);
  const bytes = new Uint8Array(binaryStr.length);
  for (let i = 0; i < binaryStr.length; i++) bytes[i] = binaryStr.charCodeAt(i);
  const pcm16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(pcm16.length);
  for (let i = 0; i < pcm16.length; i++) float32[i] = pcm16[i] / 32768;
  return float32;
}

// ─── Types ────────────────────────────────────────────────────────────────────

type SessionState = "idle" | "connecting" | "ready" | "error" | "done";

interface TranscriptEntry {
  id: string;
  role: "user" | "assistant";
  text: string;
  partial?: boolean;
}

interface ToolEvent {
  id: string;
  tool: string;
  status: "running" | "done" | "error";
  message?: string;
  result?: any;
}

// ─── Wave bars ────────────────────────────────────────────────────────────────

function WaveBars({ active }: { active: boolean }) {
  const heights = [3, 5, 8, 6, 9, 5, 7, 4, 6, 8, 5, 3];
  return (
    <div className="flex items-center gap-[2px] h-5">
      {heights.map((h, i) => (
        <div
          key={i}
          className={cn("w-[2px] rounded-full transition-all", active ? "bg-red-400" : "bg-white/20")}
          style={{
            height: active ? `${h * 2}px` : "3px",
            transitionDuration: active ? `${150 + i * 40}ms` : "300ms",
            transitionDelay: active ? `${i * 30}ms` : "0ms",
          }}
        />
      ))}
    </div>
  );
}

// ─── Orb ─────────────────────────────────────────────────────────────────────

function Orb({ state, speaking }: { state: SessionState; speaking: boolean }) {
  return (
    <div className="relative flex items-center justify-center">
      {speaking && (
        <>
          <div className="absolute w-14 h-14 rounded-2xl bg-red-500/20 animate-ping" style={{ animationDuration: "1.8s" }} />
          <div className="absolute w-11 h-11 rounded-2xl bg-red-500/30 animate-ping" style={{ animationDuration: "1.2s" }} />
        </>
      )}
      <div className="relative w-9 h-9 transition-all duration-500" style={{
        filter: speaking ? "drop-shadow(0 0 8px rgba(239,68,68,0.7))" : "drop-shadow(0 0 4px rgba(239,68,68,0.3))",
      }}>
        {state === "connecting"
          ? <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-red-600 flex items-center justify-center"><Loader2 className="w-4 h-4 text-white animate-spin" /></div>
          : state === "done"
            ? <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center"><CheckCircle className="w-4 h-4 text-white" /></div>
            : <img src="/logo-64.webp" alt="Callacy" className="w-9 h-9 rounded-xl object-cover" />}
      </div>
    </div>
  );
}

// ─── Build Animation 2 (demo-independent copy) ────────────────────────────────

interface BuildAnimState {
  capabilities: string[];
  agentName: string;
  completing?: boolean; // fills ring to 100% without fading yet
  closing?: boolean;    // fades overlay out
}

function extractBuildCapabilities(desc: string): string[] {
  if (!desc || desc.length < 5) return ["Answer Questions", "Book Appointments", "Capture Leads"];
  const parts = desc
    .split(/[,;]|\band\b|\bor\b/i)
    .map(p =>
      p.replace(/^(to|the|for|also|handle|handling|including|like|such as|all those things|maybe|perhaps)\s+/i, "")
        .replace(/\.$/, "").trim()
    )
    .filter(p => p.length > 5 && p.length < 72);
  const caps = parts.slice(0, 3).map(p => p.charAt(0).toUpperCase() + p.slice(1));
  while (caps.length < 2) caps.push("Assist Callers");
  return caps;
}

function getCapOutcome(cap: string): string {
  const l = cap.toLowerCase();
  if (/demo|schedul/.test(l)) return "Demo booked";
  if (/pric|cost|rate|quot/.test(l)) return "Pricing explained";
  if (/lead|qualif|captur/.test(l)) return "Lead qualified";
  if (/book|appoint|reserv/.test(l)) return "Appointment set";
  if (/answer|question|faq|info/.test(l)) return "Question answered";
  if (/support|help|issue/.test(l)) return "Issue resolved";
  if (/onboard/.test(l)) return "Onboarding started";
  return "Request handled";
}

function getCapIcon(cap: string) {
  const l = cap.toLowerCase();
  if (/demo|schedul|book|appoint|reserv/.test(l)) return Calendar;
  if (/pric|cost|rate|quot|fee|bill/.test(l)) return DollarSign;
  if (/lead|qualif|captur|prospect/.test(l)) return Users;
  if (/answer|question|faq|info|support|help|issue/.test(l)) return MessageSquare;
  return Star;
}

const RING_R2 = 38;
const RING_C2 = 2 * Math.PI * RING_R2;

const BUILD_STEPS2 = [
  { label: "Analyzing your business", color: "#f97316" },
  { label: "Generating AI prompt",    color: "#a855f7" },
  { label: "Training voice model",    color: "#3b82f6" },
  { label: "Connecting telephony",    color: "#10b981" },
];

const PIPELINE2 = [
  { label: "Input",   sub: "Business data",  icon: "Globe",     color: "#f97316" },
  { label: "AI Core", sub: "Language model", icon: "Sparkles",  color: "#a855f7" },
  { label: "Voice",   sub: "Voice synthesis", icon: "Mic",      color: "#3b82f6" },
  { label: "Deploy",  sub: "Telephony",      icon: "Phone",     color: "#10b981" },
];

const PHASE_LOGS2: string[][] = [
  [],
  ["Scanning business profile...", "Extracting context...", "Loading knowledge base..."],
  ["Initializing language model...", "Building prompt layers...", "Injecting business rules..."],
  ["Configuring voice profile...", "Pre-warming audio buffers...", "Testing voice latency..."],
  ["Registering telephony endpoint...", "Provisioning handler...", "Validating routing..."],
  ["Running final checks...", "Agent coming online..."],
];

const STATUS2 = [
  "Initializing...", "Analyzing your business...", "Generating AI prompt...",
  "Training voice model...", "Connecting telephony...", "Almost ready...",
];

function ProgressRing2({ progress }: { progress: number }) {
  const pct = Math.round(Math.min(progress, 100));
  const offset = RING_C2 - (RING_C2 * pct) / 100;
  const dim = RING_R2 * 2 + 20;
  return (
    <div style={{ position: "relative", width: dim, height: dim, flexShrink: 0 }}>
      <svg width={dim} height={dim} style={{ transform: "rotate(-90deg)", display: "block" }}>
        <defs>
          <linearGradient id="vb2-rg" x1="0" y1="0" x2={dim} y2={dim} gradientUnits="userSpaceOnUse">
            <stop offset="0%"   stopColor="#ef4444" />
            <stop offset="50%"  stopColor="#a855f7" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <circle cx={RING_R2 + 10} cy={RING_R2 + 10} r={RING_R2}
          fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
        <circle cx={RING_R2 + 10} cy={RING_R2 + 10} r={RING_R2}
          fill="none" stroke="url(#vb2-rg)" strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={RING_C2}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.9s cubic-bezier(0.4,0,0.2,1)" }} />
      </svg>
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        pointerEvents: "none",
      }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: "rgba(255,255,255,0.88)", lineHeight: 1 }}>{pct}%</span>
      </div>
    </div>
  );
}

function BuildAnimation2({ state }: { state: BuildAnimState }) {
  const [phase, setPhase] = useState(0);
  const [progress, setProgress] = useState(0);
  const [logLines, setLogLines] = useState<string[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setProgress(0);
    let p = 0;
    intervalRef.current = setInterval(() => {
      // Calibrated for ~64s real build time (80s × 0.8). Stalls at 97% if build is slower.
      // Ramp: ~50% by 30s, ~80% by 58s, then holds at 97% until agent_created fires.
      const increment = p < 50 ? Math.random() * 1.0 + 0.625
                      : p < 80 ? Math.random() * 0.75 + 0.375
                      : Math.random() * 0.25 + 0.06;
      p = Math.min(97, p + increment);
      setProgress(p);
      if (p >= 97 && intervalRef.current) clearInterval(intervalRef.current);
    }, 500);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  useEffect(() => {
    if (state.completing || state.closing) {
      // Stop the progress interval and jump to 100% visibly.
      if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
      setProgress(100);
      setPhase(5);
    }
  }, [state.completing, state.closing]);

  useEffect(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    const at = (ms: number, ph: number) => {
      const id = setTimeout(() => {
        setPhase(ph);
        (PHASE_LOGS2[ph] ?? []).forEach((line, i) => {
          // Spread log lines evenly within each ~14s phase window
          const lid = setTimeout(() => setLogLines(prev => [...prev.slice(-9), line]), i * 4400);
          timersRef.current.push(lid);
        });
      }, ms);
      timersRef.current.push(id);
    };
    // 4 build steps equally divided across ~64s real build time (75s × 0.8, ~15s each).
    // Phase 5 fires at 58s so "Almost ready..." shows before agent_created closes it.
    at(6000,  1);
    at(16000, 2);
    at(31000, 3);
    at(46000, 4);
    at(58000, 5);
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  const caps = state.capabilities;
  const PipelineIcons2: Record<string, any> = { Globe, Sparkles, Mic, Phone };

  return (
    <div
      className={cn(
        "fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-700",
        state.closing ? "opacity-0 pointer-events-none" : "opacity-100"
      )}
    >
      <div className="absolute inset-0" style={{ background: "linear-gradient(150deg,#020009 0%,#07000f 55%,#020008 100%)" }} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 45%, rgba(168,85,247,0.08) 0%, rgba(239,68,68,0.07) 45%, transparent 72%)" }} />
      <div className="absolute inset-0 opacity-[0.18]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.14) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      {/* Scrollable area — full height, block layout so sticky header works correctly */}
      <div className="relative z-10 w-full vb-no-scroll"
        style={{ height: "100dvh", overflowY: "auto", overscrollBehavior: "contain" }}>

        {/* Sticky header — sticks to top of the scroll container on tall-content / small screens */}
        <div style={{ position: "sticky", top: 0, zIndex: 20, pointerEvents: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, paddingTop: 14, paddingBottom: 10, paddingLeft: 16, paddingRight: 16, background: "linear-gradient(to bottom, #020009 80%, transparent)" }}>
          <img src="/logo-64.webp" alt="Callacy" style={{ width: 44, height: 44, borderRadius: 12, objectFit: "cover" }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: "rgba(255,255,255,0.92)", letterSpacing: "-0.02em", lineHeight: 1.15 }}>
              Callacy Smart Agent Builder
            </div>
            <div style={{ marginTop: 4, fontSize: 10, color: "rgba(255,255,255,0.38)", fontStyle: "italic", letterSpacing: "0.01em" }}>
              The world's first voice AI agent builder — just speak, and your agent is live in minutes.
            </div>
          </div>
        </div>

        {/* Content — centred horizontally, scrolls under the sticky header */}
        <div style={{ display: "flex", justifyContent: "center", padding: "0 16px 24px" }}>
        <div className="w-full flex flex-col md:flex-row gap-4" style={{ maxWidth: 920 }}>

          <div className="flex flex-col gap-3" style={{ flex: "1 1 0", minWidth: 0 }}>
            <div style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.09)",
              borderRadius: 20, padding: "20px 22px", backdropFilter: "blur(24px)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.07)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <ProgressRing2 progress={progress} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.28)", textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 600, marginBottom: 4 }}>
                    Building Agent
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "rgba(255,255,255,0.92)", letterSpacing: "-0.02em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {state.agentName}
                  </div>
                  <div style={{ marginTop: 7, display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#ef4444", flexShrink: 0, animation: "vb-pulse 1.2s ease-in-out infinite" }} />
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.28)", fontFamily: "monospace" }}>
                      {STATUS2[Math.min(phase, STATUS2.length - 1)]}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{
              background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 18, padding: "18px 20px", backdropFilter: "blur(20px)",
            }}>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.20)", textTransform: "uppercase", letterSpacing: "0.16em", fontWeight: 600, marginBottom: 14 }}>
                Build Steps
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {BUILD_STEPS2.map((step, i) => {
                  const done   = phase > i + 1;
                  const active = phase === i + 1;
                  const queued = phase < i + 1;
                  return (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, opacity: queued ? 0.28 : 1, transition: "opacity 0.4s ease" }}>
                      <div style={{
                        width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        background: done ? `${step.color}20` : active ? `${step.color}18` : "rgba(255,255,255,0.04)",
                        border: `1.5px solid ${done ? step.color + "50" : active ? step.color + "80" : "rgba(255,255,255,0.12)"}`,
                        boxShadow: active ? `0 0 10px ${step.color}45` : "none",
                        transition: "all 0.45s ease",
                      }}>
                        {done
                          ? <span style={{ fontSize: 9, color: step.color, fontWeight: 700 }}>✓</span>
                          : active
                          ? <div style={{ width: 7, height: 7, borderRadius: "50%", background: step.color, animation: "vb-pulse 0.9s ease-in-out infinite" }} />
                          : null}
                      </div>
                      <span style={{
                        fontSize: 13, fontWeight: active ? 600 : 400, flex: 1,
                        color: done ? "rgba(255,255,255,0.28)" : active ? "rgba(255,255,255,0.90)" : "rgba(255,255,255,0.22)",
                        textDecoration: done ? "line-through" : "none",
                        transition: "all 0.4s ease",
                      }}>{step.label}</span>
                      {active && (
                        <span style={{ fontSize: 9, color: step.color, background: `${step.color}15`, border: `1px solid ${step.color}30`, borderRadius: 99, padding: "2px 8px", fontWeight: 700, letterSpacing: "0.06em" }}>
                          ACTIVE
                        </span>
                      )}
                      {done && (
                        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.20)", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 99, padding: "2px 8px" }}>
                          done
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {phase >= 2 && caps.length > 0 && (
              <div className="vb-node-in" style={{
                background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 18, padding: "18px 20px", backdropFilter: "blur(20px)",
              }}>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.20)", textTransform: "uppercase", letterSpacing: "0.16em", fontWeight: 600, marginBottom: 12 }}>
                  Capabilities
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {caps.map((cap, i) => {
                    if (phase < i + 2) return null;
                    const CapIcon = getCapIcon(cap);
                    const palette = ["#f97316", "#a855f7", "#3b82f6"];
                    const c = palette[i % palette.length];
                    return (
                      <div key={i} className="vb-node-in" style={{ animationDelay: `${i * 0.12}s` }}>
                        <div style={{
                          display: "flex", alignItems: "center", gap: 10,
                          background: `${c}08`, border: `1px solid ${c}22`,
                          borderRadius: 12, padding: "10px 14px",
                        }}>
                          <div style={{
                            width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            background: `${c}15`, border: `1px solid ${c}30`,
                          }}>
                            <CapIcon size={13} color={c} />
                          </div>
                          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.68)", fontWeight: 500, flex: 1 }}>{cap}</span>
                          {phase >= 5 && (
                            <span className="vb-node-in" style={{ fontSize: 9, color: c, background: `${c}15`, border: `1px solid ${c}30`, borderRadius: 99, padding: "2px 8px", fontWeight: 700 }}>
                              Ready
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3" style={{ flex: "1 1 0", minWidth: 0 }}>
            <div style={{
              background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 18, padding: "20px 22px", backdropFilter: "blur(20px)",
            }}>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.20)", textTransform: "uppercase", letterSpacing: "0.16em", fontWeight: 600, marginBottom: 20 }}>
                Build Pipeline
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", position: "relative" }}>
                <div style={{ position: "absolute", top: 20, left: "12.5%", right: "12.5%", height: 2, zIndex: 0, display: "flex" }}>
                  {[0, 1, 2].map(idx => {
                    const lit = phase >= idx + 2;
                    return (
                      <div key={idx} style={{
                        flex: 1, height: 2,
                        background: lit
                          ? `linear-gradient(90deg,${PIPELINE2[idx].color},${PIPELINE2[idx + 1].color})`
                          : "rgba(255,255,255,0.07)",
                        transition: "background 0.8s ease",
                        borderRadius: 2,
                      }} />
                    );
                  })}
                </div>
                {PIPELINE2.map((node, idx) => {
                  const active = phase >= idx + 1;
                  const done   = phase >  idx + 1;
                  const Icon = PipelineIcons2[node.icon];
                  return (
                    <div key={idx} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, position: "relative", zIndex: 1 }}>
                      <div style={{
                        width: 42, height: 42, borderRadius: "50%",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        background: active ? `${node.color}18` : "rgba(255,255,255,0.04)",
                        border: `1.5px solid ${active ? node.color + "55" : "rgba(255,255,255,0.09)"}`,
                        boxShadow: active ? `0 0 18px ${node.color}40` : "none",
                        transition: "all 0.6s ease",
                      }}>
                        {done
                          ? <span style={{ fontSize: 13, color: node.color, fontWeight: 700 }}>✓</span>
                          : <Icon size={16} color={active ? node.color : "rgba(255,255,255,0.22)"} style={{ transition: "color 0.6s ease" }} />
                        }
                      </div>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: 11, fontWeight: 600, color: active ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.22)", transition: "color 0.5s ease" }}>{node.label}</div>
                        <div style={{ fontSize: 10, color: active ? node.color + "cc" : "rgba(255,255,255,0.14)", transition: "color 0.5s ease", marginTop: 2 }}>{node.sub}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ marginTop: 20, padding: "12px 14px", background: "rgba(0,0,0,0.2)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.22)", marginBottom: 6, fontWeight: 500 }}>Current phase</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {phase > 0 && (
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: BUILD_STEPS2[Math.min(phase - 1, BUILD_STEPS2.length - 1)].color, animation: "vb-pulse 1s ease-in-out infinite" }} />
                  )}
                  <span style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", fontWeight: 500 }}>
                    {STATUS2[Math.min(phase, STATUS2.length - 1)]}
                  </span>
                </div>
              </div>
            </div>

            {logLines.length > 0 && (
              <div className="vb-node-in" style={{
                background: "rgba(0,0,0,0.35)", border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 14, padding: "16px 18px", backdropFilter: "blur(20px)",
              }}>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.18)", textTransform: "uppercase", letterSpacing: "0.16em", fontWeight: 600, marginBottom: 10 }}>
                  Live Activity
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {logLines.slice(-6).map((line, i, arr) => (
                    <div key={i} style={{
                      fontSize: 11, color: i === arr.length - 1 ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.22)",
                      fontFamily: "monospace", lineHeight: 1.5, display: "flex", alignItems: "center", gap: 8,
                      transition: "color 0.3s ease",
                    }}>
                      <span style={{ color: "#a855f7", flexShrink: 0 }}>›</span>
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
        </div>
      </div>
    </div>
  );
}

// ─── Demo Widget ──────────────────────────────────────────────────────────────

export interface VibeBuilderWidgetDemoHandle {
  open: (website?: string) => void;
}

interface VibeBuilderWidgetDemoProps {
  onCallAgent?: (demoToken: string, agentName: string) => void;
}

export const VibeBuilderWidgetDemo = forwardRef<VibeBuilderWidgetDemoHandle, VibeBuilderWidgetDemoProps>(function VibeBuilderWidgetDemoInner({ onCallAgent }, ref) {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionState, setSessionState] = useState<SessionState>("idle");
  const pendingWebsiteRef = useRef<string | null>(null);
  const autoStartRef = useRef(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [micEnabled, setMicEnabled] = useState(true);
  const micEnabledRef = useRef(true);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [toolEvents, setToolEvents] = useState<ToolEvent[]>([]);
  const [createdAgentName, setCreatedAgentName] = useState<string | null>(null);
  const [createdDemoToken, setCreatedDemoToken] = useState<string | null>(null);
  const [isAgentSpeaking, setIsAgentSpeaking] = useState(false);
  const [textInput, setTextInput] = useState("");
  const [buildAnim, setBuildAnim] = useState<BuildAnimState | null>(null);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [signupModalIsRateLimit, setSignupModalIsRateLimit] = useState(false);

  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const tokenResolveRef = useRef<((token: string) => void) | null>(null);
  const cachedTurnstileTokenRef = useRef<string>('');

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const playbackCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const nextStartRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);
  const turnBoundaryRef = useRef(0);
  const stateRef = useRef<SessionState>("idle");
  const textInputRef = useRef<HTMLInputElement | null>(null);
  const processingMusicRef = useRef<{ ctx: AudioContext; masterGain: GainNode } | null>(null);
  const buildAnimStallRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const finalSpeechPollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const agentSpeakingRef = useRef(false);
  const micGateCooldownRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fakeCompletionCorrectedRef = useRef(false);
  const vibeCapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const vibeCapFiredRef = useRef(false);
  const preAcquiredStreamRef = useRef<MediaStream | null>(null);
  const preAcquiredMicErrorRef = useRef<string | null>(null);
  // Holds the granted mic stream between acquisition and the "ready" handshake.
  // Until "ready" commits it to streamRef, disconnect() can't see it — so we track
  // it here and stop it on teardown, otherwise an early WS failure / rate-limit
  // leaves the mic open (browser mic indicator stays on).
  const pendingStreamRef = useRef<MediaStream | null>(null);

  const updateState = useCallback((s: SessionState) => {
    stateRef.current = s;
    setSessionState(s);
    // Signal promo popup controller to pause/resume its timer
    if (s === "connecting" || s === "ready") {
      window.dispatchEvent(new Event("callacy:vibeActive"));
    } else if (s === "idle" || s === "done" || s === "error") {
      window.dispatchEvent(new Event("callacy:vibeIdle"));
    }
  }, []);

  // Prevent pull-to-refresh while vibe builder is open or build animation is running
  useEffect(() => {
    const shouldLock = isOpen || !!buildAnim;
    window.dispatchEvent(new Event(shouldLock ? "callacy:scrollLock" : "callacy:scrollUnlock"));
    return () => { window.dispatchEvent(new Event("callacy:scrollUnlock")); };
  }, [isOpen, buildAnim]);

  // ─── 3-minute vibe builder cap — force agent creation when time is up ────────
  useEffect(() => {
    // Reset fired flag when session returns to idle so the next session gets a fresh timer
    if (sessionState === "idle") {
      vibeCapFiredRef.current = false;
      if (vibeCapTimerRef.current) { clearTimeout(vibeCapTimerRef.current); vibeCapTimerRef.current = null; }
      return;
    }

    // Cancel any running timer if agent was already created or session is no longer active
    if (createdAgentName || sessionState !== "ready") {
      if (vibeCapTimerRef.current) { clearTimeout(vibeCapTimerRef.current); vibeCapTimerRef.current = null; }
      return;
    }

    // Session is ready and no agent created yet — start the cap timer once
    if (!vibeCapFiredRef.current && !vibeCapTimerRef.current) {
      vibeCapTimerRef.current = setTimeout(() => {
        vibeCapFiredRef.current = true;
        vibeCapTimerRef.current = null;
        // Double-check at fire time that agent still hasn't been created
        if (wsRef.current?.readyState === WebSocket.OPEN && stateRef.current === "ready") {
          wsRef.current.send(JSON.stringify({
            type: "text",
            text: "[DEMO TIME LIMIT] The 3-minute demo conversation limit has been reached. You MUST immediately call the create_agent tool RIGHT NOW using whatever business information you have gathered so far. Do not ask any further questions. Do not wait for more details. Call create_agent immediately with the information you have. After the agent is created, if the user asks anything further, respond only with: 'I am built for demo purposes only, so I can only give you a basic minimum agent demo. To unlock the full experience, please sign up at Callacy.'",
          }));
        }
      }, 3 * 60 * 1000); // 3 minutes
    }

    return () => {
      if (vibeCapTimerRef.current) { clearTimeout(vibeCapTimerRef.current); vibeCapTimerRef.current = null; }
    };
  }, [sessionState, createdAgentName]);

  // ─── Turnstile invisible widget setup ────────────────────────────────────────
  const initTurnstile = useCallback(() => {
    if (!TURNSTILE_SITE_KEY || !window.turnstile || !turnstileRef.current || widgetIdRef.current) return;
    try {
      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        appearance: 'interaction-only',
        // No execution:'execute' — defaults to 'render' so challenge runs immediately on mount.
        // This pre-warms the token before the user clicks Build, avoiding 403 on fast paths.
        callback: (token: string) => {
          cachedTurnstileTokenRef.current = token;
          if (tokenResolveRef.current) { tokenResolveRef.current(token); tokenResolveRef.current = null; }
        },
        'expired-callback': () => {
          cachedTurnstileTokenRef.current = '';
          if (tokenResolveRef.current) { tokenResolveRef.current(''); tokenResolveRef.current = null; }
        },
        'error-callback': (code: unknown) => {
          console.warn('[VBD] Turnstile error:', code);
          cachedTurnstileTokenRef.current = '';
          if (tokenResolveRef.current) { tokenResolveRef.current(''); tokenResolveRef.current = null; }
        },
      });
    } catch (e) {
      console.warn('[VBD] Turnstile render failed:', e);
    }
  }, []);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;
    // Retry until window.turnstile is available — script may load after component mounts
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
        widgetIdRef.current = null;
      }
    };
  }, [initTurnstile]);

  const getTurnstileToken = useCallback((): Promise<string> => {
    if (!TURNSTILE_SITE_KEY || !widgetIdRef.current || !window.turnstile) {
      return Promise.resolve('');
    }
    // Use pre-warmed token if available (challenge ran on mount)
    if (cachedTurnstileTokenRef.current) {
      const token = cachedTurnstileTokenRef.current;
      cachedTurnstileTokenRef.current = '';
      // Reset so next call gets a fresh challenge
      try { window.turnstile!.reset(widgetIdRef.current!); } catch { /* ignore */ }
      return Promise.resolve(token);
    }
    // Token not cached yet — execute and wait (fallback for slow loads)
    try { window.turnstile!.reset(widgetIdRef.current!); } catch { /* ignore */ }
    return new Promise((resolve) => {
      const timeout = setTimeout(() => {
        tokenResolveRef.current = null;
        resolve('');
      }, 5000);
      tokenResolveRef.current = (token: string) => { clearTimeout(timeout); resolve(token); };
      try {
        window.turnstile!.execute(widgetIdRef.current!);
      } catch (e) {
        console.warn('[VBD] Turnstile execute failed:', e);
        clearTimeout(timeout);
        tokenResolveRef.current = null;
        resolve('');
      }
    });
  }, []);

  useImperativeHandle(ref, () => ({
    open: async (website?: string) => {
      // Request mic FIRST — open() is called directly from a button click (user gesture).
      // The auto-start path calls startSession() from a useEffect (outside user gesture),
      // so we must acquire the stream here and pass it via a ref.
      try {
        preAcquiredStreamRef.current = await navigator.mediaDevices.getUserMedia({
          audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        });
        preAcquiredMicErrorRef.current = null;
      } catch (micErr) {
        preAcquiredStreamRef.current = null;
        const mName = micErr instanceof Error ? (micErr as Error).name : '';
        preAcquiredMicErrorRef.current = mName === 'NotAllowedError'
          ? "Microphone permission denied — please allow mic access and try again. You can also type your responses below."
          : mName === 'NotFoundError'
          ? "No microphone found — please connect one. You can also type your responses below."
          : "Could not access microphone. You can still type your responses below.";
      }

      try {
        const res = await fetch(`${APP_BASE}/api/demo-rate-status`);
        if (res.ok) {
          const data = await res.json() as { vbdAllowed: boolean; callAllowed: boolean };
          if (!data.vbdAllowed) {
            preAcquiredStreamRef.current?.getTracks().forEach(t => t.stop());
            preAcquiredStreamRef.current = null;
            setSignupModalIsRateLimit(true);
            setShowSignupModal(true);
            return;
          }
        }
      } catch { /* network error — fail open */ }
      if (website) pendingWebsiteRef.current = /^https?:\/\//i.test(website) ? website : `https://${website}`;
      autoStartRef.current = true;
      setIsOpen(true);
    },
  }), []);

  const clearAudioQueue = useCallback(() => {
    const ctx = playbackCtxRef.current;
    activeSourcesRef.current.forEach(src => {
      try { src.stop(ctx ? ctx.currentTime : 0); } catch { }
    });
    activeSourcesRef.current = [];
    nextStartRef.current = 0;
    if (silenceTimerRef.current) { clearTimeout(silenceTimerRef.current); silenceTimerRef.current = null; }
    if (micGateCooldownRef.current) { clearTimeout(micGateCooldownRef.current); micGateCooldownRef.current = null; }
    agentSpeakingRef.current = false;
    setIsAgentSpeaking(false);
  }, []);

  const startProcessingMusic = useCallback(() => {
    if (processingMusicRef.current) return;
    try {
      const ctx = new AudioContext();
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.4);
      masterGain.connect(ctx.destination);
      processingMusicRef.current = { ctx, masterGain };

      const BPM = 120;
      const beat = 60 / BPM;

      const kick = (t: number) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.frequency.setValueAtTime(100, t);
        osc.frequency.exponentialRampToValueAtTime(30, t + 0.12);
        g.gain.setValueAtTime(0.22, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        osc.connect(g); g.connect(masterGain);
        osc.start(t); osc.stop(t + 0.2);
      };

      const snare = (t: number) => {
        const bufLen = Math.floor(ctx.sampleRate * 0.1);
        const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1);
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass"; hp.frequency.value = 1800;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.13, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
        src.connect(hp); hp.connect(g); g.connect(masterGain);
        src.start(t);
        const tone = ctx.createOscillator();
        tone.frequency.value = 220;
        const tg = ctx.createGain();
        tg.gain.setValueAtTime(0.05, t);
        tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
        tone.connect(tg); tg.connect(masterGain);
        tone.start(t); tone.stop(t + 0.1);
      };

      const hat = (t: number, vol = 0.045) => {
        const bufLen = Math.floor(ctx.sampleRate * 0.03);
        const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1);
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass"; hp.frequency.value = 9000;
        const g = ctx.createGain();
        g.gain.setValueAtTime(vol, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);
        src.connect(hp); hp.connect(g); g.connect(masterGain);
        src.start(t);
      };

      const bars = Math.ceil(300 / (beat * 4));
      for (let bar = 0; bar < bars; bar++) {
        const b = ctx.currentTime + bar * beat * 4;
        kick(b);
        kick(b + beat * 2);
        snare(b + beat);
        snare(b + beat * 3);
        for (let i = 0; i < 8; i++) {
          hat(b + i * beat * 0.5, i % 2 === 0 ? 0.052 : 0.032);
        }
      }
    } catch { }
  }, []);

  const stopProcessingMusic = useCallback(() => {
    const music = processingMusicRef.current;
    if (!music) return;
    processingMusicRef.current = null;
    const { ctx, masterGain } = music;
    try {
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setValueAtTime(masterGain.gain.value, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
      setTimeout(() => { try { ctx.close(); } catch { } }, 700);
    } catch { try { ctx.close(); } catch { } }
  }, []);

  const disconnect = useCallback(() => {
    stopProcessingMusic();
    if (processorRef.current) { try { processorRef.current.disconnect(); } catch { } processorRef.current = null; }
    if (streamRef.current) { streamRef.current.getTracks().forEach(t => t.stop()); streamRef.current = null; }
    // Stop a mic stream that was granted but not yet committed to streamRef
    // (e.g. WS failed / rate-limited before the "ready" handshake).
    if (pendingStreamRef.current) { pendingStreamRef.current.getTracks().forEach(t => t.stop()); pendingStreamRef.current = null; }
    if (inputCtxRef.current) { try { inputCtxRef.current.close(); } catch { } inputCtxRef.current = null; }
    clearAudioQueue();
    if (playbackCtxRef.current) { try { playbackCtxRef.current.close(); } catch { } playbackCtxRef.current = null; }
    if (wsRef.current) { try { wsRef.current.close(); } catch { } wsRef.current = null; }
  }, [clearAudioQueue, stopProcessingMusic]);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript, toolEvents]);

  useEffect(() => () => disconnect(), [disconnect]);

  const handleClose = useCallback(() => {
    disconnect();
    setIsOpen(false);
    updateState("idle");
    setTranscript([]);
    turnBoundaryRef.current = 0;
    setToolEvents([]);
    setCreatedAgentName(null);
    setCreatedDemoToken(null);
    setErrorMsg(null);
    setTextInput("");
    setShowSignupModal(false);
    setBuildAnim(null); // Always clear build animation overlay on close
    if (buildAnimStallRef.current) { clearTimeout(buildAnimStallRef.current); buildAnimStallRef.current = null; }
    if (finalSpeechPollRef.current) { clearInterval(finalSpeechPollRef.current); finalSpeechPollRef.current = null; }
    fakeCompletionCorrectedRef.current = false;
    // Reset auto-start refs so a subsequent open() via Build button works correctly
    pendingWebsiteRef.current = null;
    autoStartRef.current = false;
  }, [disconnect, updateState]);

  const startSession = useCallback(async () => {
    updateState("connecting");
    setErrorMsg(null);
    setTranscript([]);
    turnBoundaryRef.current = 0;
    setToolEvents([]);
    setCreatedAgentName(null);
    setShowSignupModal(false);
    if (buildAnimStallRef.current) { clearTimeout(buildAnimStallRef.current); buildAnimStallRef.current = null; }
    fakeCompletionCorrectedRef.current = false;

    // Use stream pre-acquired in open() (auto-start path from useEffect — outside user gesture).
    // For direct button clicks ("Build My AI Agent"), open() wasn't called so we request fresh
    // here, which works because startSession() is still within the button-click gesture.
    let pendingStream: MediaStream | null = preAcquiredStreamRef.current;
    let pendingMicError: string | null = preAcquiredMicErrorRef.current;
    preAcquiredStreamRef.current = null;
    preAcquiredMicErrorRef.current = null;

    if (!pendingStream && !pendingMicError) {
      try {
        pendingStream = await navigator.mediaDevices.getUserMedia({
          audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        });
      } catch (micErr) {
        const mName = micErr instanceof Error ? (micErr as Error).name : '';
        if (mName === 'NotAllowedError') pendingMicError = "Microphone permission denied — please allow mic access and try again. You can also type your responses below.";
        else if (mName === 'NotFoundError') pendingMicError = "No microphone found — please connect one. You can also type your responses below.";
        else pendingMicError = "Could not access microphone. You can still type your responses below.";
      }
    }

    // Track the granted stream so teardown can stop it even before "ready" commits
    // it to streamRef (e.g. early WS failure / rate-limit).
    pendingStreamRef.current = pendingStream;

    // Abort if user closed the modal while we were awaiting mic permission
    if (stateRef.current !== "connecting") {
      if (pendingStream) pendingStream.getTracks().forEach(t => t.stop());
      pendingStreamRef.current = null;
      return;
    }

    // Get Turnstile bot-check token (invisible, resolves silently)
    let tsParam = '';
    if (TURNSTILE_SITE_KEY) {
      const token = await getTurnstileToken();
      if (token) {
        tsParam = `&ts=${encodeURIComponent(token)}`;
      }
      // Empty token means Turnstile crashed (e.g. error 9bfkb), timed out, or was blocked
      // by a privacy extension — fall through without ts param rather than hard-failing.
    }

    // Abort if user closed the modal while we were awaiting Turnstile (can take up to 12s)
    if (stateRef.current !== "connecting") {
      if (pendingStream) pendingStream.getTracks().forEach(t => t.stop());
      pendingStreamRef.current = null;
      return;
    }

    const wsBase = `${APP_WS_BASE}/api/vibe-builder-demo`;
    const wsUrl = pendingWebsiteRef.current
      ? `${wsBase}?website=${encodeURIComponent(pendingWebsiteRef.current)}${tsParam}`
      : `${wsBase}${tsParam ? `?${tsParam.slice(1)}` : ''}`;

    let ws: WebSocket;
    const wsOpenTime = Date.now();
    try { ws = new WebSocket(wsUrl); } catch {
      updateState("error");
      setErrorMsg("Could not connect. Please try again.");
      if (pendingStream) pendingStream.getTracks().forEach(t => t.stop());
      pendingStreamRef.current = null;
      return;
    }
    wsRef.current = ws;

    const playCtx = new AudioContext({ sampleRate: 48000 });
    playbackCtxRef.current = playCtx;

    ws.onmessage = async (event) => {
      try {
        const msg = JSON.parse(event.data);

        if (msg.type === "ready") {
          updateState("ready");
          if (pendingStream) {
            streamRef.current = pendingStream;
            pendingStreamRef.current = null; // now owned by streamRef
            const inCtx = new AudioContext();
            inputCtxRef.current = inCtx;
            const nativeRate = inCtx.sampleRate;
            const source = inCtx.createMediaStreamSource(pendingStream);
            const processor = inCtx.createScriptProcessor(512, 1, 1);
            processorRef.current = processor;
            source.connect(processor);
            processor.connect(inCtx.destination);
            // Send ALL frames including silence — Gemini server-side VAD needs
            // continuous audio to reliably detect end-of-turn and real barge-in.
            // echoCancellation (set on getUserMedia) handles speaker echo.
            processor.onaudioprocess = (e) => {
              if (!micEnabledRef.current) return;
              if (stateRef.current !== "ready") return;
              if (ws.readyState !== WebSocket.OPEN) return;
              const b64 = float32ToPCM16Base64(e.inputBuffer.getChannelData(0), nativeRate);
              ws.send(JSON.stringify({ type: "audio", data: b64 }));
            };
          } else if (pendingMicError) {
            setErrorMsg(pendingMicError);
          }
          setTimeout(() => textInputRef.current?.focus(), 200);

          // pendingWebsiteRef was already consumed in the WS URL (?website=…)
          // — no need to re-send it as a text message here.
          pendingWebsiteRef.current = null;
        }

        if (msg.type === "audio" && typeof msg.data === "string") {
          if (playCtx.state === "suspended") await playCtx.resume();
          const float32 = pcm16Base64ToFloat32(msg.data);
          const buffer = playCtx.createBuffer(1, float32.length, 24000);
          buffer.getChannelData(0).set(float32);
          const src = playCtx.createBufferSource();
          src.buffer = buffer;
          src.connect(playCtx.destination);
          const now = playCtx.currentTime;
          const start = Math.max(nextStartRef.current, now);
          src.start(start);
          nextStartRef.current = start + buffer.duration;
          activeSourcesRef.current.push(src);
          agentSpeakingRef.current = true;
          setIsAgentSpeaking(true);
          src.onended = () => {
            activeSourcesRef.current = activeSourcesRef.current.filter(s => s !== src);
            if (activeSourcesRef.current.length === 0) {
              if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
              silenceTimerRef.current = setTimeout(() => {
                agentSpeakingRef.current = false;
                setIsAgentSpeaking(false);
              }, 400);
            }
          };
        }

        if (msg.type === "interrupted") {
          clearAudioQueue();
          setTranscript(prev => { turnBoundaryRef.current = prev.length; return prev; });
        }

        if (msg.type === "turnComplete") {
          setTranscript(prev => { turnBoundaryRef.current = prev.length; return prev; });
        }

        if (msg.type === "transcript") {
          const isPartial = msg.partial === true;
          setTranscript(prev => {
            const last = prev[prev.length - 1];
            // Update in-place: same role still partial → replace last
            if (last && last.role === msg.role && last.partial) {
              return [...prev.slice(0, -1), { ...last, text: msg.text, partial: isPartial }];
            }
            // Merge consecutive finalized entries of same role
            if (!isPartial && last && last.role === msg.role && !last.partial) {
              return [...prev.slice(0, -1), { ...last, text: last.text + " " + msg.text }];
            }
            // Ordering fix: voice STT fires after Gemini has already started responding.
            // Only look back as far as the last turn boundary so we never reorder entries
            // from a prior agent turn (e.g. the greeting stays before the user's first reply).
            if (msg.role === "user" && !isPartial) {
              const boundary = turnBoundaryRef.current;
              let insertAt = prev.length;
              for (let i = prev.length - 1; i >= boundary; i--) {
                if (prev[i].role === "assistant") insertAt = i;
                else break;
              }
              const newEntry = { id: `${Date.now()}-${Math.random()}`, role: "user" as const, text: msg.text, partial: false };
              if (insertAt < prev.length) {
                return [...prev.slice(0, insertAt), newEntry, ...prev.slice(insertAt)];
              }
              return [...prev, newEntry];
            }
            return [...prev, { id: `${Date.now()}-${Math.random()}`, role: msg.role as "user" | "assistant", text: msg.text, partial: isPartial }];
          });
        }

        if (msg.type === "tool_start") {
          if (msg.tool === "create_agent") {
            const caps = extractBuildCapabilities(msg.args?.agentDescription || "");
            setBuildAnim({ capabilities: caps, agentName: msg.args?.agentName || "Your Agent" });
            // Do NOT start processing music — a 3rd concurrent AudioContext causes
            // audio distortion when Gemini's voice is still streaming during the build.
            // The animation is visually compelling on its own; Gemini's filler audio
            // ("I'm putting the agent together…") plays cleanly with no interference.

            // Stall guard: only fires if agent_created never arrives (e.g. total server failure).
            // Stored in a ref so it can be cancelled when the real completion arrives.
            if (buildAnimStallRef.current) clearTimeout(buildAnimStallRef.current);
            buildAnimStallRef.current = setTimeout(() => {
              buildAnimStallRef.current = null;
              setBuildAnim(prev => {
                if (prev && !prev.closing) return { ...prev, closing: true };
                return prev;
              });
              setTimeout(() => setBuildAnim(null), 800);
            }, 120000); // 120s — well past the GLM(45s) + DeepSeek(60s) worst case
          }
          setToolEvents(prev => [...prev, {
            id: `${msg.tool}-${Date.now()}`,
            tool: msg.tool,
            status: "running",
            message: msg.tool === "crawl_website"
              ? "Scanning your website…"
              : "Building your agent — about 30 seconds…"
          }]);
        }

        if (msg.type === "tool_progress") {
          setToolEvents(prev => {
            const idx = [...prev].reverse().findIndex(e => e.tool === msg.tool && e.status === "running");
            if (idx === -1) return prev;
            const ri = prev.length - 1 - idx;
            const u = [...prev];
            u[ri] = { ...u[ri], message: msg.message };
            return u;
          });
        }

        if (msg.type === "tool_done") {
          if (msg.tool === "create_agent") {
            // Cancel stall guard — agent_created message is coming right after this
            if (buildAnimStallRef.current) { clearTimeout(buildAnimStallRef.current); buildAnimStallRef.current = null; }
          }
          setToolEvents(prev => {
            const idx = [...prev].reverse().findIndex(e => e.tool === msg.tool && e.status === "running");
            if (idx === -1) return prev;
            const ri = prev.length - 1 - idx;
            const u = [...prev];
            u[ri] = { ...u[ri], status: msg.result?.ok === false ? "error" : "done", result: msg.result };
            return u;
          });
        }

        if (msg.type === "agent_created") {
          const builtName: string = msg.agentName;
          const builtToken: string | undefined = msg.demoToken;
          setCreatedAgentName(builtName);
          if (builtToken) setCreatedDemoToken(builtToken);
          updateState("done");
          // Cancel stall guard (belt-and-suspenders in case tool_done didn't clear it)
          if (buildAnimStallRef.current) { clearTimeout(buildAnimStallRef.current); buildAnimStallRef.current = null; }
          // Step 1: fill ring to 100% visibly (no fade yet) — ring CSS transition is 0.9s.
          setBuildAnim(prev => prev ? { ...prev, completing: true } : null);
          // Step 2: after ring fills, start fade-out.
          setTimeout(() => {
            setBuildAnim(prev => prev ? { ...prev, closing: true } : null);
            setTimeout(() => setBuildAnim(null), 750);
          }, 1100);

          // Inject closing remark into conversation transcript
          setTranscript(prev => [...prev, {
            id: `agent-live-${Date.now()}`,
            role: "assistant" as const,
            text: builtToken
              ? `Your agent is live! I'm connecting you now so you can test it out — it will greet you first, then you can start talking.`
              : `Your agent is ready! Sign up to activate it and start taking real calls.`,
          }]);

          // Auto-trigger call (if the landing page has wired up onCallAgent)
          if (builtToken && onCallAgent) {
            // Poll every 150ms until the farewell phrase finishes, then switch immediately.
            // endTime > 0 guard means we don't fire before Gemini starts streaming.
            const MAX_WAIT_MS = 9000;
            const pollStarted = Date.now();
            if (finalSpeechPollRef.current) return;
            finalSpeechPollRef.current = setInterval(() => {
              const ctx = playbackCtxRef.current;
              const endTime = nextStartRef.current;
              const elapsed = Date.now() - pollStarted;
              const audioDone = !!(ctx && endTime > 0 && ctx.currentTime >= endTime - 0.1);
              const timedOut = elapsed >= MAX_WAIT_MS;
              if (audioDone || timedOut) {
                if (finalSpeechPollRef.current) { clearInterval(finalSpeechPollRef.current); finalSpeechPollRef.current = null; }
                handleClose();
                onCallAgent(builtToken, builtName);
              }
            }, 150);
          }
        }

        if (msg.type === "error") {
          updateState("error");
          setErrorMsg(msg.message || "Something went wrong.");
        }
      } catch { }
    };

    ws.onerror = () => {
      if (stateRef.current !== "done") {
        updateState("error");
        setBuildAnim(null); // Clear animation overlay on connection error
        if (buildAnimStallRef.current) { clearTimeout(buildAnimStallRef.current); buildAnimStallRef.current = null; }
        // Fast failure (< 800ms) means HTTP 429 rate limit or token rejection
        const isLikelyRateLimit = Date.now() - wsOpenTime < 800;
        if (isLikelyRateLimit) {
          setErrorMsg("Demo limit reached. Please wait a few minutes and try again.");
          setSignupModalIsRateLimit(true);
          setShowSignupModal(true);
        } else {
          setErrorMsg("Connection error. Please try again.");
        }
        disconnect();
      }
    };

    ws.onclose = (e) => {
      if (stateRef.current === "done" || stateRef.current === "error" || stateRef.current === "idle") return;
      // Always clear build animation when the connection drops — regardless of close code.
      setBuildAnim(null);
      if (buildAnimStallRef.current) { clearTimeout(buildAnimStallRef.current); buildAnimStallRef.current = null; }
      if (e.code === 1000 || e.code === 1001) { disconnect(); updateState("idle"); }
      else if (e.code === 1006 && Date.now() - wsOpenTime < 800) {
        // 1006 abnormal closure within 800ms = rate limit or token rejection at HTTP level
        disconnect();
        updateState("error");
        setErrorMsg("Demo limit reached. Please wait a few minutes and try again.");
        setSignupModalIsRateLimit(true);
        setShowSignupModal(true);
      }
      else { disconnect(); updateState("error"); setErrorMsg("Connection closed unexpectedly."); }
    };
  }, [updateState, disconnect, clearAudioQueue, stopProcessingMusic, startProcessingMusic, getTurnstileToken]);

  // Auto-start session when opened via the Build button (after startSession is defined)
  useEffect(() => {
    if (isOpen && autoStartRef.current && sessionState === "idle") {
      autoStartRef.current = false;
      startSession();
    }
  }, [isOpen, sessionState, startSession]);

  // Fake-completion safety net: if Gemini claims the agent is done without create_agent
  // having returned, inject a one-time correction. Only fire after ≥6 assistant turns to
  // avoid false positives on mid-conversation phrases. Patterns must be unambiguous.
  useEffect(() => {
    if (createdAgentName || fakeCompletionCorrectedRef.current) return;
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    const assistantTurns = transcript.filter(e => e.role === "assistant" && !e.partial);
    if (assistantTurns.length < 6) return;
    const lastAssistant = assistantTurns[assistantTurns.length - 1];
    if (!lastAssistant) return;
    const lc = lastAssistant.text.toLowerCase();
    const fakeWords = [
      "agent is ready", "agent is built", "agent is live",
      "agent's ready", "agent's built",
      "agent has been created", "agent has been built",
      "sign up to activate",
      "created your agent", "built your agent",
    ];
    const hasFake = fakeWords.some(w => lc.includes(w));
    if (hasFake) {
      fakeCompletionCorrectedRef.current = true;
      const correction = "[SYSTEM CORRECTION] You said the agent is done/built/ready but create_agent was NEVER called — no tool result exists. This is a critical error. You MUST call create_agent RIGHT NOW with the business details from this conversation. Do not speak. Just call the tool.";
      wsRef.current.send(JSON.stringify({ type: "text", text: correction }));
    }
  }, [transcript, createdAgentName]);

  // Show signup modal when agent is built and no auto-connect call is initiated
  useEffect(() => {
    if (sessionState !== "done") return;
    // If there is an auto-connect flow (user will talk to their agent), skip the modal
    if (createdDemoToken && onCallAgent) return;
    const t = setTimeout(() => {
      setSignupModalIsRateLimit(false);
      setShowSignupModal(true);
    }, 1500);
    return () => clearTimeout(t);
  }, [sessionState, createdDemoToken, onCallAgent]);

  const sendTextMessage = useCallback(() => {
    const text = textInput.trim();
    if (!text || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    wsRef.current.send(JSON.stringify({ type: "text", text }));
    setTranscript(prev => [...prev, { id: `user-${Date.now()}`, role: "user", text }]);
    setTextInput("");
    textInputRef.current?.focus();
  }, [textInput]);

  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendTextMessage(); }
  }, [sendTextMessage]);

  const toolLabel = (tool: string, status: string, message?: string, result?: any) => {
    if (tool === "crawl_website") {
      if (status === "running") return message || "Scanning website…";
      if (status === "done") return "Website scanned successfully";
      return "Could not reach website";
    }
    if (tool === "create_agent") {
      if (status === "running") return message || "Building your AI agent…";
      if (status === "done") return `"${result?.agentName || "Agent"}" created!`;
      return "Agent creation failed";
    }
    return message || tool;
  };

  // ── Single render path — BuildAnimation2/SignupModal live outside isOpen ───

  const isReady = sessionState === "ready";
  const isDone = sessionState === "done";
  const isError = sessionState === "error";
  const isConnecting = sessionState === "connecting";

  const idleFeatures = [
    {
      icon: <Sparkles className="w-4 h-4 text-red-400" />,
      title: "Just say what you want to build",
      desc: "Describe your business, and the AI builds a full phone agent instantly.",
    },
    {
      icon: <Zap className="w-4 h-4 text-rose-400" />,
      title: "Powered by voice — no typing needed",
      desc: "Speak naturally. The agent listens, asks follow-ups, and handles the rest.",
    },
    {
      icon: <CheckCircle className="w-4 h-4 text-emerald-400" />,
      title: "Preview your agent live",
      desc: "See the build happen in real time — then sign up to go live instantly.",
    },
  ];

  return (
    <>
      {/* Invisible Turnstile container — no UI, executes on session start */}
      <div ref={turnstileRef} aria-hidden="true" style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', width: 0, height: 0, overflow: 'hidden' }} />

      {/* BuildAnimation2 and SignupModal are OUTSIDE the isOpen guard so they
          survive when handleClose() sets isOpen=false during the anim sequence */}
      {buildAnim && <BuildAnimation2 state={buildAnim} />}

      {showSignupModal && (
        <SignupModal
          agentName={createdAgentName}
          isRateLimit={signupModalIsRateLimit}
          onClose={() => setShowSignupModal(false)}
        />
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-[9000] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.1)", backdropFilter: "blur(6px)" }}
          onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
        >
          {sessionState === "idle" ? (
            /* ── Idle / intro screen ──────────────────────────────────────── */
            <div className={cn(
              "relative w-full max-w-[460px] flex flex-col rounded-2xl overflow-hidden",
              "bg-[#09090f] border border-white/[0.07]",
              "shadow-[0_32px_80px_-12px_rgba(0,0,0,0.9),0_0_0_1px_rgba(239,68,68,0.08)]",
            )}>
              <div className="flex items-center justify-end px-4 pt-4 pb-1">
                <button onClick={handleClose}
                  className="w-6 h-6 rounded-lg hover:bg-white/8 flex items-center justify-center text-white/30 hover:text-white/60 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </div>

              <div className="px-4 pt-3 pb-3 flex flex-col items-center text-center">
                <img src="/logo-64.webp" alt="Callacy AI" className="w-14 h-14 rounded-2xl object-contain shadow-lg shadow-black/40 mb-2.5" />
                <span className="text-[18px] font-bold text-white leading-tight tracking-tight mb-2">Try the Agent Builder — Free</span>
                <p className="text-[11.5px] text-white/40 leading-snug max-w-[280px]">
                  No account needed. Just speak, and watch your AI phone agent come to life.
                </p>
              </div>

              <div className="mx-4 my-2 border-t border-white/[0.06]" />

              <div className="px-4 py-5 flex flex-col gap-4">
                {idleFeatures.map((f, i) => (
                  <div key={i} className="flex items-start gap-3.5">
                    <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center flex-shrink-0 mt-0.5">
                      {f.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12.5px] font-semibold text-white leading-snug">{f.title}</p>
                      <p className="text-[11.5px] text-white/40 mt-0.5 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-4 pb-5 pt-1">
                <button
                  onClick={() => startSession()}
                  className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-[13px] font-semibold h-11 rounded-xl transition-all shadow-lg shadow-red-900/40 hover:shadow-red-900/60 hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Sparkles className="w-4 h-4" />
                  Build My AI Agent
                </button>
                <p className="text-center text-[10.5px] text-white/25 mt-2.5">
                  Free demo · No signup required · Powered by Callacy AI
                </p>
              </div>
            </div>
          ) : (
            /* ── Active session ───────────────────────────────────────────── */
            <div className={cn(
              "relative w-full max-w-[500px] flex flex-col rounded-2xl overflow-hidden",
              "bg-[#09090f] border border-white/[0.07]",
              "shadow-[0_32px_80px_-12px_rgba(0,0,0,0.9),0_0_0_1px_rgba(239,68,68,0.08)]",
            )} style={{ maxHeight: "min(680px, calc(100vh - 3rem))" }}>

              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.06] flex-shrink-0"
                style={{ background: "linear-gradient(135deg, rgba(220,38,38,0.15) 0%, rgba(239,68,68,0.1) 100%)" }}>
                <Orb state={sessionState} speaking={isAgentSpeaking} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] font-semibold text-white">Callacy Agent Builder</p>
                    <span className={cn(
                      "inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full",
                      isConnecting && "bg-blue-500/15 text-blue-300",
                      isReady && isAgentSpeaking && "bg-red-500/15 text-red-300",
                      isReady && !isAgentSpeaking && "bg-emerald-500/15 text-emerald-300",
                      isDone && "bg-emerald-500/15 text-emerald-300",
                      isError && "bg-red-500/15 text-red-300",
                    )}>
                      <span className={cn(
                        "w-1 h-1 rounded-full",
                        isConnecting && "bg-blue-400 animate-pulse",
                        isReady && isAgentSpeaking && "bg-red-400 animate-pulse",
                        isReady && !isAgentSpeaking && "bg-emerald-400",
                        isDone && "bg-emerald-400",
                        isError && "bg-red-400",
                      )} />
                      {isConnecting ? "Connecting" : isReady ? (isAgentSpeaking ? "Speaking" : "Ready") : isDone ? "Done" : "Error"}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/40 mt-0.5 truncate">
                    {isConnecting ? "Warming up your AI — just a moment…"
                      : isReady ? "Speak or type — I'll build your agent"
                        : isDone ? (createdAgentName ? `"${createdAgentName}" is ready — sign up to activate it` : "Agent ready — sign up to go live")
                          : isError ? errorMsg || "Something went wrong"
                            : "Starting…"}
                  </p>
                </div>
                <button onClick={handleClose}
                  className="w-7 h-7 rounded-lg hover:bg-white/8 flex items-center justify-center text-white/30 hover:text-white/70 transition-colors flex-shrink-0">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {toolEvents.length > 0 && (
                <div className="px-4 pt-3 pb-1 flex flex-col gap-1.5 flex-shrink-0">
                  {toolEvents.slice(-1).map(ev => (
                    <div key={ev.id} className={cn(
                      "flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs border transition-all",
                      ev.status === "running" && "bg-red-950/40 border-red-800/30 text-red-200",
                      ev.status === "done" && "bg-emerald-950/40 border-emerald-800/30 text-emerald-300",
                      ev.status === "error" && "bg-red-950/40 border-red-800/30 text-red-300",
                    )}>
                      <div className={cn(
                        "w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0",
                        ev.status === "running" && "bg-red-700/40",
                        ev.status === "done" && "bg-emerald-700/30",
                        ev.status === "error" && "bg-red-700/30",
                      )}>
                        {ev.status === "running"
                          ? <Loader2 className="w-3 h-3 animate-spin" />
                          : ev.status === "done"
                            ? <CheckCircle className="w-3 h-3" />
                            : ev.tool === "crawl_website"
                              ? <Globe className="w-3 h-3" />
                              : <Bot className="w-3 h-3" />}
                      </div>
                      <span className="truncate font-medium">{toolLabel(ev.tool, ev.status, ev.message, ev.result)}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3 min-h-0 scroll-smooth vibe-scroll"
                style={{ minHeight: 120 }}>
                {transcript.length === 0 && isReady && (
                  <div className="flex flex-col items-center justify-center h-full gap-2 py-6 text-center">
                    <div className="w-10 h-10 rounded-2xl bg-red-600/15 border border-red-500/20 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-red-400" />
                    </div>
                    <p className="text-[12px] text-white/30 leading-relaxed max-w-[220px]">
                      Tell me about your business — speak or type below
                    </p>
                  </div>
                )}
                {isConnecting && transcript.length === 0 && (
                  <div className="flex items-center justify-center h-full py-6">
                    <div className="flex items-center gap-2 text-white/30 text-xs">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Connecting to AI…
                    </div>
                  </div>
                )}
                {transcript.map(entry => (
                  <div key={entry.id} className={cn("flex items-end gap-2.5", entry.role === "user" ? "flex-row-reverse" : "flex-row")}>
                    {entry.role === "assistant" && (
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center flex-shrink-0 mb-0.5 shadow-md shadow-red-900/40">
                        <Sparkles className="w-2.5 h-2.5 text-white" />
                      </div>
                    )}
                    <div className={cn(
                      "relative max-w-[78%] px-3.5 py-2.5 text-[12.5px] leading-relaxed",
                      entry.role === "assistant"
                        ? "bg-white/[0.06] text-white/85 rounded-2xl rounded-bl-sm border border-white/[0.06]"
                        : "bg-gradient-to-br from-red-600 to-rose-600 text-white rounded-2xl rounded-br-sm shadow-md shadow-red-900/40"
                    )}>
                      {entry.text}
                    </div>
                  </div>
                ))}
                <div ref={transcriptEndRef} />
              </div>

              {isDone && (
                <div className="px-4 pb-3 flex-shrink-0">
                  <div className="bg-emerald-950/40 border border-emerald-800/30 rounded-xl px-4 py-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-700/30 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] font-semibold text-emerald-300">
                        {createdAgentName ? `"${createdAgentName}" is built!` : "Agent built!"}
                      </p>
                      <p className="text-[11px] text-emerald-300/60">Sign up to activate it and go live</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="px-3 pb-3 pt-2 flex-shrink-0 border-t border-white/[0.05]"
                style={{ background: "linear-gradient(to top, rgba(9,9,15,1) 60%, transparent)" }}>

                {isDone ? (
                  <div className="flex flex-col gap-2">
                    {createdDemoToken && onCallAgent && (
                      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-950/50 border border-emerald-700/30 text-emerald-300 text-[11px]">
                        <Loader2 className="w-3 h-3 animate-spin flex-shrink-0" />
                        Connecting your agent — just a moment…
                      </div>
                    )}
                    <div className="flex gap-2">
                      <button
                        onClick={() => { window.location.href = withReferral("https://app.callacy.com/signup"); }}
                        className="flex-1 flex items-center justify-center gap-2 bg-white/[0.06] hover:bg-white/[0.10] border border-white/[0.10] text-white text-[12px] font-semibold h-9 rounded-xl transition-all"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        Sign Up & Go Live
                      </button>
                      <button
                        onClick={handleClose}
                        className="px-4 h-9 rounded-xl border border-white/[0.08] text-white/50 hover:text-white/80 hover:bg-white/5 text-[12px] transition-all"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                ) : isError ? (
                  <button
                    onClick={() => startSession()}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 text-white text-[12px] font-semibold h-10 rounded-xl transition-all"
                  >
                    Try Again
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setMicEnabled(v => { micEnabledRef.current = !v; return !v; })}
                      title={micEnabled ? "Mute mic" : "Unmute mic"}
                      className={cn(
                        "w-10 h-10 rounded-xl border flex items-center justify-center transition-all flex-shrink-0",
                        micEnabled
                          ? "border-red-700/50 bg-red-900/20 text-red-300 hover:bg-red-900/40"
                          : "border-red-700/50 bg-red-900/15 text-red-400 hover:bg-red-900/30"
                      )}
                    >
                      {micEnabled ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                    </button>

                    <div className="flex-1 relative">
                      <input
                        ref={textInputRef}
                        type="text"
                        value={textInput}
                        onChange={e => setTextInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={isConnecting ? "Connecting…" : isReady ? "Type a message…" : ""}
                        disabled={!isReady && !isConnecting}
                        className={cn(
                          "w-full h-10 bg-white/[0.05] border border-white/[0.08] rounded-xl",
                          "pl-3.5 pr-10 text-[12.5px] text-white placeholder:text-white/25",
                          "focus:outline-none focus:border-red-500/50 focus:bg-white/[0.07]",
                          "transition-all disabled:opacity-40"
                        )}
                      />
                      <button
                        onClick={sendTextMessage}
                        disabled={!textInput.trim() || !isReady}
                        className={cn(
                          "absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg",
                          "flex items-center justify-center transition-all",
                          textInput.trim() && isReady
                            ? "bg-red-600 hover:bg-red-500 text-white"
                            : "bg-white/5 text-white/20"
                        )}
                      >
                        <Send className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={handleClose}
                      title="End session"
                      className="w-10 h-10 rounded-xl border border-white/[0.08] hover:bg-white/5 hover:border-red-700/40 text-white/30 hover:text-red-400 flex items-center justify-center transition-all flex-shrink-0"
                    >
                      <PhoneOff className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {isReady && (
                  <div className="flex items-center justify-center mt-2.5 gap-3">
                    <WaveBars active={isAgentSpeaking} />
                    <span className="text-[10px] text-white/20">
                      {isAgentSpeaking ? "AI speaking — interrupt anytime" : micEnabled ? "Mic on · speak or type" : "Mic muted · type to respond"}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
});
