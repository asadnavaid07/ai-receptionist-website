import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Shield, ChevronUp, ChevronDown, Lock } from "lucide-react";

const CONSENT_KEY = "callacy_cookie_consent";
const CONSENT_VERSION = "2";

type ConsentState = {
  analytics: boolean;
  functional: boolean;
};

interface ConsentRecord {
  version: string;
  ts: number;
  state: ConsentState;
}

const OFF: ConsentState = { analytics: false, functional: false };
const ALL: ConsentState = { analytics: true, functional: true };

function getStoredConsent(): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const rec = JSON.parse(raw) as ConsentRecord;
    if (rec.version !== CONSENT_VERSION) return null;
    return rec;
  } catch {
    return null;
  }
}

function storeConsent(state: ConsentState) {
  try {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ state, version: CONSENT_VERSION, ts: Date.now() })
    );
  } catch {}
}

const CATEGORIES: {
  id: keyof ConsentState | "essential";
  label: string;
  description: string;
  locked: boolean;
}[] = [
  {
    id: "essential",
    label: "Essential",
    description:
      "Required for the site to function — region detection, security tokens, and your consent record. These cannot be disabled.",
    locked: true,
  },
  {
    id: "analytics",
    label: "Analytics",
    description:
      "Help us understand how visitors use the site (page views, session duration). No personal data is sold or shared with advertisers.",
    locked: false,
  },
  {
    id: "functional",
    label: "Functional",
    description:
      "Remember your preferences such as language, region, and display settings across visits.",
    locked: false,
  },
];

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [draft, setDraft] = useState<ConsentState>(OFF);

  useEffect(() => {
    if (!getStoredConsent()) {
      const t = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = (state: ConsentState) => {
    storeConsent(state);
    setLeaving(true);
    setTimeout(() => setVisible(false), 350);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-[9000]"
      style={{
        transform: leaving ? "translateY(100%)" : "translateY(0)",
        opacity: leaving ? 0 : 1,
        transition: "transform 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.35s ease",
      }}
    >
      {/* Preferences panel */}
      {showPrefs && (
        <div
          className="px-4 py-5"
          style={{
            background: "rgba(8,8,22,0.99)",
            borderTop: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[13px] font-semibold text-white">
                Manage Cookie Preferences
              </span>
              <button
                onClick={() => setShowPrefs(false)}
                aria-label="Close preferences"
                className="text-white/35 hover:text-white/65 transition-colors"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-0 mb-5 rounded-xl overflow-hidden border border-white/[0.07]">
              {CATEGORIES.map((cat, i) => {
                const isOn =
                  cat.locked ||
                  (cat.id !== "essential" && draft[cat.id as keyof ConsentState]);
                return (
                  <div
                    key={cat.id}
                    className={`flex items-start gap-4 px-4 py-3.5 ${
                      i < CATEGORIES.length - 1 ? "border-b border-white/[0.06]" : ""
                    }`}
                    style={{ background: "rgba(255,255,255,0.02)" }}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[13px] font-medium text-white">
                          {cat.label}
                        </span>
                        {cat.locked && (
                          <span className="inline-flex items-center gap-1 text-[10px] text-white/30 uppercase tracking-wide">
                            <Lock className="w-2.5 h-2.5" />
                            Always on
                          </span>
                        )}
                      </div>
                      <p className="text-[12px] text-white/40 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>

                    {cat.locked ? (
                      <div
                        className="flex-shrink-0 mt-0.5 w-10 h-[22px] rounded-full flex items-center justify-end pr-[3px] cursor-not-allowed"
                        style={{ background: "rgba(220,38,38,0.3)" }}
                      >
                        <div className="w-4 h-4 rounded-full bg-red-400/50" />
                      </div>
                    ) : (
                      <button
                        role="switch"
                        aria-checked={isOn}
                        aria-label={`${isOn ? "Disable" : "Enable"} ${cat.label} cookies`}
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            [cat.id]: !prev[cat.id as keyof ConsentState],
                          }))
                        }
                        className="flex-shrink-0 mt-0.5"
                      >
                        <div
                          className="w-10 h-[22px] rounded-full transition-all duration-200 flex items-center"
                          style={{
                            background: isOn
                              ? "linear-gradient(135deg,#dc2626,#e11d48)"
                              : "rgba(255,255,255,0.1)",
                            padding: "3px",
                            justifyContent: isOn ? "flex-end" : "flex-start",
                          }}
                        >
                          <div className="w-4 h-4 rounded-full bg-white shadow" />
                        </div>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => dismiss(draft)}
                className="px-4 py-1.5 rounded-lg text-[12px] font-semibold text-white transition-all active:scale-[0.97]"
                style={{
                  background: "linear-gradient(135deg,#dc2626 0%,#e11d48 100%)",
                  boxShadow: "0 3px 10px -2px rgba(220,38,38,0.4)",
                }}
              >
                Save preferences
              </button>
              <button
                onClick={() => dismiss(ALL)}
                className="px-4 py-1.5 rounded-lg text-[12px] font-medium text-white/50 hover:text-white/80 hover:bg-white/5 transition-all border border-white/10 hover:border-white/20"
              >
                Accept all
              </button>
              <button
                onClick={() => dismiss(OFF)}
                className="px-4 py-1.5 rounded-lg text-[12px] font-medium text-white/35 hover:text-white/60 hover:bg-white/5 transition-all"
              >
                Reject non-essential
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main bar */}
      <div
        className="px-4 py-3"
        style={{
          background: "rgba(7,7,18,0.97)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          boxShadow: "0 -8px 40px -8px rgba(0,0,0,0.65)",
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-0">
          <div className="flex items-center gap-2.5 flex-1 min-w-0">
            <Shield className="w-3.5 h-3.5 text-red-400/80 flex-shrink-0" />
            <p className="text-[12px] text-white/45 leading-relaxed">
              We use cookies to improve your experience. View our{" "}
              <Link
                href="/cookies"
                className="text-white/70 hover:text-white underline underline-offset-2 decoration-white/25 hover:decoration-white/60 transition-all"
              >
                Cookie Policy
              </Link>
              ,{" "}
              <Link
                href="/privacy"
                className="text-white/70 hover:text-white underline underline-offset-2 decoration-white/25 hover:decoration-white/60 transition-all"
              >
                Privacy Policy
              </Link>
              , and{" "}
              <Link
                href="/gdpr"
                className="text-white/70 hover:text-white underline underline-offset-2 decoration-white/25 hover:decoration-white/60 transition-all"
              >
                GDPR Statement
              </Link>
              .
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0 pl-6 sm:pl-8">
            <button
              onClick={() => setShowPrefs((p) => !p)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11.5px] font-medium text-white/40 hover:text-white/65 hover:bg-white/[0.05] transition-all"
              aria-expanded={showPrefs}
            >
              Manage
              {showPrefs ? (
                <ChevronDown className="w-3 h-3" />
              ) : (
                <ChevronUp className="w-3 h-3" />
              )}
            </button>

            <button
              onClick={() => dismiss(OFF)}
              className="px-3 py-1.5 rounded-lg text-[11.5px] font-medium text-white/45 hover:text-white/70 border border-white/10 hover:border-white/25 hover:bg-white/[0.04] transition-all"
            >
              Reject non-essential
            </button>

            <button
              onClick={() => dismiss(ALL)}
              className="px-4 py-1.5 rounded-lg text-[11.5px] font-semibold text-white transition-all hover:opacity-90 active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg,#dc2626 0%,#e11d48 100%)",
                boxShadow: "0 3px 10px -2px rgba(220,38,38,0.35)",
              }}
            >
              Accept all
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
