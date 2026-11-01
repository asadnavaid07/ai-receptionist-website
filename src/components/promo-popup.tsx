import { useState, useEffect, useRef, useCallback } from "react";
import { useLocation } from "wouter";

const PROMO_KEY = "callacy_promo_dismissed";
const SHORT_DELAY_MS = 7 * 1000;       // 7 seconds — normal visitors
const VIBE_DELAY_MS = 3 * 60 * 1000;  // 3 minutes — when vibe builder / demo agent is used
const TTL_DAYS = 1; // 24 hours

export const VIBE_ACTIVE_EVENT = "callacy:vibeActive";
export const VIBE_IDLE_EVENT = "callacy:vibeIdle";
export const DEMO_LIMIT_EVENT = "callacy:demoLimitReached";

const LANDING_PATHS = new Set(['/', '/us', '/uk', '/au', '/nz', '/ca']);

const FEATURES = [
  { icon: "✦", label: "Social Media Auto Posting" },
  { icon: "✦", label: "Social Media Auto Replies" },
  { icon: "✦", label: "Pricing & Quote Automation" },
  { icon: "✦", label: "Email & SMS Notifications" },
  { icon: "✦", label: "Appointment Booking" },
  { icon: "✦", label: "Staff Dispatching" },
  { icon: "✦", label: "Invoice Automation" },
  { icon: "✦", label: "Call Recording & Transcripts" },
  { icon: "✦", label: "Multi-Department Transfer" },
  { icon: "✦", label: "SEO Automation" },
  { icon: "✦", label: "24/7 Inbound & Outbound" },
  { icon: "✦", label: "Mass Campaign Dialler" },
  { icon: "✦", label: "Mid Call Human Takeover" },
];

function isDismissed(): boolean {
  try {
    const raw = localStorage.getItem(PROMO_KEY);
    if (!raw) return false;
    const { ts } = JSON.parse(raw) as { ts: number };
    return Date.now() - ts < TTL_DAYS * 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

function markDismissed() {
  try {
    localStorage.setItem(PROMO_KEY, JSON.stringify({ ts: Date.now() }));
  } catch {}
}

/**
 * Mount once in App.tsx. Handles timing + suppression logic.
 *
 * Default behaviour (no vibe activity): show popup after 3 seconds.
 *
 * Vibe builder / demo agent behaviour:
 *   - The moment the vibe builder or demo agent becomes active, we switch
 *     to a 3-minute budget (measured from page load).
 *   - We will not interrupt an active session.
 *   - When the session ends, if the 3-minute budget has already elapsed,
 *     we show the popup immediately. If not, the timer continues.
 *
 * Not shown on /dashboard, /portal, /login, /register.
 * Suppressed for 30 days after dismissal.
 */
export function PromoPopupController() {
  const [location] = useLocation();
  const [show, setShow] = useState(false);
  const [limitReached, setLimitReached] = useState(false);

  const timerFiredRef = useRef(false);
  const vibeActiveRef = useRef(false);
  const vibeEverActiveRef = useRef(false);
  const shownRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountTimeRef = useRef(Date.now());
  const locationRef = useRef(location);

  // Keep locationRef current on every render so timer callbacks see the latest path
  locationRef.current = location;

  const showPopup = useCallback((asLimitReached = false) => {
    if (shownRef.current || isDismissed()) return;
    if (!LANDING_PATHS.has(locationRef.current)) return;
    shownRef.current = true;
    if (asLimitReached) setLimitReached(true);
    setShow(true);
  }, []);

  useEffect(() => {
    if (isDismissed()) return;

    const scheduleTimer = (delayMs: number) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        timerFiredRef.current = true;
        if (!vibeActiveRef.current) {
          showPopup();
        }
        // If vibe is still active, defer — handleVibeIdle will call showPopup
      }, delayMs);
    };

    const handleVibeActive = () => {
      vibeActiveRef.current = true;

      if (!vibeEverActiveRef.current) {
        // First time vibe becomes active: cancel short timer, switch to 3-min budget
        vibeEverActiveRef.current = true;
        const elapsed = Date.now() - mountTimeRef.current;
        const remaining = Math.max(0, VIBE_DELAY_MS - elapsed);
        scheduleTimer(remaining);
      }
    };

    const handleVibeIdle = () => {
      vibeActiveRef.current = false;
      // If the 3-minute timer already fired while session was active → show now
      if (timerFiredRef.current) {
        showPopup();
      }
    };

    // Demo call hit the 2-minute limit — show popup immediately regardless of timers
    const handleDemoLimit = () => {
      if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; }
      showPopup(true);
    };

    window.addEventListener(VIBE_ACTIVE_EVENT, handleVibeActive);
    window.addEventListener(VIBE_IDLE_EVENT, handleVibeIdle);
    window.addEventListener(DEMO_LIMIT_EVENT, handleDemoLimit);

    // Default: show after 7 seconds for normal (non-vibe) visitors
    scheduleTimer(SHORT_DELAY_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      window.removeEventListener(VIBE_ACTIVE_EVENT, handleVibeActive);
      window.removeEventListener(VIBE_IDLE_EVENT, handleVibeIdle);
      window.removeEventListener(DEMO_LIMIT_EVENT, handleDemoLimit);
    };
  }, []); // intentionally empty — runs once on mount

  if (!show) return null;

  return (
    <PromoPopupModal
      limitReached={limitReached}
      onDismiss={() => {
        markDismissed();
        setShow(false);
      }}
    />
  );
}

function PromoPopupModal({ onDismiss, limitReached = false }: { onDismiss: () => void; limitReached?: boolean }) {
  const [leaving, setLeaving] = useState(false);
  const [hoverBtn, setHoverBtn] = useState(false);

  const dismiss = useCallback(() => {
    setLeaving(true);
    setTimeout(onDismiss, 380);
  }, [onDismiss]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") dismiss(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [dismiss]);

  return (
    <>
      {/* Responsive styles for the popup */}
      <style>{`
        .promo-border-wrap { max-width: 680px; }
        .promo-card { display: flex; flex-direction: row; }
        .promo-left  { flex: 0 0 55%; padding: 28px 28px 22px; border-right: 1px solid rgba(255,255,255,0.05); border-bottom: none; }
        .promo-right { display: flex; }
        .promo-hero-num { font-size: 76px; }
        @media (max-width: 599px) {
          .promo-border-wrap { max-width: 420px; }
          .promo-card { flex-direction: column; }
          .promo-left  { flex: 1; padding: 22px 18px 18px; border-right: none; border-bottom: 1px solid rgba(255,255,255,0.05); }
          .promo-right { display: none; }
          .promo-hero-num { font-size: 56px; }
        }
      `}</style>

      {/* Backdrop */}
      <div
        onClick={dismiss}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9100,
          background: "rgba(0,0,0,0.75)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          opacity: leaving ? 0 : 1,
          transition: "opacity 0.38s ease",
        }}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="7 days free promotional offer"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9110,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px",
          pointerEvents: "none",
          opacity: leaving ? 0 : 1,
          transform: leaving ? "scale(0.97) translateY(8px)" : "scale(1) translateY(0)",
          transition: "opacity 0.38s ease, transform 0.38s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {/* Gradient border wrapper */}
        <div
          className="promo-border-wrap"
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "relative",
            borderRadius: 18,
            padding: 1.5,
            background:
              "linear-gradient(135deg,rgba(220,38,38,0.6) 0%,rgba(255,255,255,0.07) 40%,rgba(139,92,246,0.4) 100%)",
            boxShadow:
              "0 40px 100px -20px rgba(0,0,0,0.95),0 0 60px -20px rgba(180,20,20,0.2)",
            width: "100%",
            pointerEvents: "all",
          }}
        >
          {/* Card */}
          <div
            className="promo-card"
            style={{
              borderRadius: 17,
              overflow: "hidden",
              background: "#0c0a18",
              fontFamily: "-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",
            }}
          >
            {/* ── LEFT PANEL ─────────────────────────────────── */}
            <div
              className="promo-left"
              style={{
                background:
                  "linear-gradient(160deg,#110a1a 0%,#0d0818 60%,#0a0612 100%)",
                position: "relative",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Ambient glow */}
              <div
                style={{
                  position: "absolute",
                  top: 40,
                  left: -30,
                  width: 220,
                  height: 220,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle,rgba(185,28,28,0.18) 0%,transparent 70%)",
                  pointerEvents: "none",
                }}
              />

              {/* Close */}
              <button
                onClick={dismiss}
                aria-label="Close promotional offer"
                style={{
                  position: "absolute",
                  top: 14,
                  right: 14,
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.3)",
                  fontSize: 14,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  lineHeight: 1,
                  padding: 0,
                  transition: "all 0.15s",
                }}
              >
                ×
              </button>

              {/* Badge */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "4px 10px",
                  borderRadius: 100,
                  border: limitReached ? "1px solid rgba(251,146,60,0.5)" : "1px solid rgba(220,38,38,0.4)",
                  background: limitReached ? "rgba(251,146,60,0.08)" : "rgba(220,38,38,0.08)",
                  marginBottom: 16,
                  width: "fit-content",
                }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: limitReached ? "#fb923c" : "#ef4444",
                    display: "inline-block",
                    boxShadow: limitReached ? "0 0 6px #fb923c" : "0 0 6px #ef4444",
                  }}
                />
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: limitReached ? "#fed7aa" : "#fca5a5",
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                  }}
                >
                  {limitReached ? "Demo time reached" : "Limited-time offer"}
                </span>
              </div>

              {/* Headline */}
              <div style={{ marginBottom: 14, position: "relative" }}>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 600,
                    color: "rgba(255,255,255,0.28)",
                    letterSpacing: "0.16em",
                    marginBottom: 8,
                    textTransform: "uppercase",
                  }}
                >
                  {limitReached ? "Sign up to keep going · Get" : "Start your trial · Get"}
                </div>

                {/* "1" hero */}
                <div style={{ display: "flex", alignItems: "flex-end", gap: 10, marginBottom: 2 }}>
                  <div
                    className="promo-hero-num"
                    style={{
                      fontWeight: 900,
                      lineHeight: 1,
                      letterSpacing: "-0.06em",
                      color: "#fff",
                    }}
                  >
                    7
                  </div>
                  <div style={{ paddingBottom: 9, display: "flex", flexDirection: "column", gap: 2 }}>
                    <div
                      style={{
                        fontSize: 21,
                        fontWeight: 800,
                        lineHeight: 1,
                        letterSpacing: "-0.03em",
                        background: "linear-gradient(90deg,#fff 0%,#fca5a5 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      days
                    </div>
                    <div
                      style={{
                        fontSize: 9.5,
                        fontWeight: 700,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,0.28)",
                      }}
                    >
                      on any plan
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div
                  style={{
                    height: 1.5,
                    borderRadius: 2,
                    background:
                      "linear-gradient(90deg,rgba(220,38,38,0.8) 0%,rgba(220,38,38,0.15) 70%,transparent 100%)",
                    marginBottom: 8,
                    width: "75%",
                  }}
                />

                {/* "absolutely free." */}
                <div
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                    background: "linear-gradient(90deg,#ef4444 0%,#fb923c 60%,#f87171 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    display: "inline-block",
                  }}
                >
                  absolutely free.
                </div>
              </div>

              {/* Testimonial */}
              <div
                style={{
                  marginTop: 12,
                  padding: "10px 12px",
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div style={{ display: "flex", gap: 2, marginBottom: 6 }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ fontSize: 10, color: "#f59e0b" }}>★</span>
                  ))}
                </div>
                <p
                  style={{
                    margin: "0 0 8px",
                    fontSize: 11.5,
                    color: "rgba(255,255,255,0.55)",
                    lineHeight: 1.5,
                    fontStyle: "italic",
                  }}
                >
                  "We went live in under 10 minutes. Our AI agent now handles every inbound call — we haven't missed one since."
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg,#dc2626,#7c3aed)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 9,
                      fontWeight: 700,
                      color: "#fff",
                      flexShrink: 0,
                    }}
                  >
                    JM
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.65)" }}>
                      James M.
                    </div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.28)" }}>
                      Owner, Metro Plumbing Co.
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust line */}
              <div style={{ display: "flex", gap: 12, marginTop: 10, flexWrap: "wrap" }}>
                {[
                  { text: "No credit card" },
                  { text: "Cancel anytime" },
                  { text: "Live in 10 min" },
                ].map((item) => (
                  <span
                    key={item.text}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      fontSize: 11,
                      color: "rgba(255,255,255,0.35)",
                      fontWeight: 500,
                    }}
                  >
                    <span style={{ color: "#4ade80", fontSize: 10, fontWeight: 700 }}>✓</span>
                    {item.text}
                  </span>
                ))}
              </div>

              <div style={{ minHeight: 12 }} />

              {/* CTA */}
              <a href="https://app.callacy.com/signup" onClick={dismiss}>
                <button
                  onMouseEnter={() => setHoverBtn(true)}
                  onMouseLeave={() => setHoverBtn(false)}
                  style={{
                    width: "100%",
                    padding: "12px 20px",
                    borderRadius: 11,
                    border: "none",
                    background: hoverBtn
                      ? "linear-gradient(135deg,#b91c1c 0%,#dc2626 50%,#c2184a 100%)"
                      : "linear-gradient(135deg,#dc2626 0%,#e11d48 60%,#be123c 100%)",
                    color: "#fff",
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: "-0.01em",
                    cursor: "pointer",
                    boxShadow: hoverBtn
                      ? "0 8px 36px -8px rgba(220,38,38,0.75)"
                      : "0 6px 28px -8px rgba(220,38,38,0.55)",
                    transform: hoverBtn ? "translateY(-1px)" : "translateY(0)",
                    transition: "all 0.18s ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 7,
                    marginBottom: 10,
                  }}
                >
                  Claim 7 Free Days
                  <span style={{ fontSize: 15, opacity: 0.9 }}>→</span>
                </button>
              </a>

              <p
                style={{
                  fontSize: 10.5,
                  color: "rgba(255,255,255,0.22)",
                  textAlign: "center",
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                Free trial capped at 50 minutes.
              </p>
            </div>

            {/* ── RIGHT PANEL — hidden on mobile via .promo-right ─ */}
            <div
              className="promo-right"
              style={{
                flex: 1,
                padding: "28px 22px",
                background: "linear-gradient(170deg,#0e0b1c 0%,#0a0815 100%)",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.28)",
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  marginBottom: 14,
                  paddingTop: 2,
                }}
              >
                Everything unlocked
              </div>

              {/* Feature list */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 0 }}>
                {FEATURES.map((f) => (
                  <div
                    key={f.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "5px 8px",
                      borderRadius: 8,
                    }}
                  >
                    <span style={{ fontSize: 7, color: "#ef4444", flexShrink: 0, opacity: 0.9 }}>
                      {f.icon}
                    </span>
                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", fontWeight: 500 }}>
                      {f.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Value box */}
              <div
                style={{
                  marginTop: 14,
                  padding: "12px 14px",
                  borderRadius: 12,
                  background:
                    "linear-gradient(135deg,rgba(220,38,38,0.08) 0%,rgba(139,92,246,0.06) 100%)",
                  border: "1px solid rgba(220,38,38,0.18)",
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.28)",
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    marginBottom: 8,
                  }}
                >
                  Your price for 7 days
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {/* Struck-out original */}
                  <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
                    <span
                      style={{
                        fontSize: 20,
                        fontWeight: 800,
                        color: "rgba(255,255,255,0.25)",
                        letterSpacing: "-0.03em",
                      }}
                    >
                      $178
                    </span>
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        top: "50%",
                        height: 2,
                        borderRadius: 2,
                        background: "linear-gradient(90deg,#dc2626 0%,#ef4444 100%)",
                        transform: "translateY(-50%) rotate(-8deg)",
                      }}
                    />
                  </div>

                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.2)" }}>→</span>

                  {/* $0 */}
                  <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
                    <span
                      style={{
                        fontSize: 32,
                        fontWeight: 900,
                        letterSpacing: "-0.04em",
                        lineHeight: 1,
                        background: "linear-gradient(135deg,#4ade80 0%,#22d3ee 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      $0
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: "rgba(74,222,128,0.55)",
                        letterSpacing: "0.03em",
                        paddingBottom: 3,
                      }}
                    >
                      today
                    </span>
                  </div>

                  {/* Saved badge */}
                  <div
                    style={{
                      marginLeft: "auto",
                      padding: "4px 10px",
                      borderRadius: 8,
                      background: "rgba(74,222,128,0.1)",
                      border: "1px solid rgba(74,222,128,0.2)",
                      fontSize: 11,
                      fontWeight: 700,
                      color: "#4ade80",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Save $178
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
