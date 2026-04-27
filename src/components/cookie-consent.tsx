import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { X, Cookie } from "lucide-react";

const CONSENT_KEY = "callacy_cookie_consent";
const CONSENT_VERSION = "1";

type ConsentValue = "accepted" | "declined";

function getStoredConsent(): ConsentValue | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed.version !== CONSENT_VERSION) return null;
    return parsed.value as ConsentValue;
  } catch {
    return null;
  }
}

function storeConsent(value: ConsentValue) {
  localStorage.setItem(CONSENT_KEY, JSON.stringify({ value, version: CONSENT_VERSION, ts: Date.now() }));
}

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  function accept() {
    storeConsent("accepted");
    setVisible(false);
  }

  function decline() {
    storeConsent("declined");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-modal="false"
      className="fixed bottom-0 left-0 right-0 z-[9999] p-3 sm:p-4"
    >
      <div className="max-w-4xl mx-auto bg-background/95 backdrop-blur-xl border border-border/60 rounded-2xl shadow-2xl shadow-black/20 overflow-hidden">
        <div className="p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center shrink-0 mt-0.5">
              <Cookie className="w-4 h-4 text-white" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground mb-1">
                We use cookies on this site
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We use strictly necessary cookies to make our site work (e.g. remembering your region) and security cookies for bot protection via Cloudflare Turnstile.
                No advertising or tracking cookies are used.{" "}
                <button
                  onClick={() => setShowDetails(v => !v)}
                  className="underline text-foreground hover:text-primary transition-colors"
                >
                  {showDetails ? "Hide details" : "See details"}
                </button>
              </p>

              {showDetails && (
                <div className="mt-3 rounded-xl border border-border/50 overflow-hidden text-xs">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-muted/40">
                        <th className="text-left px-3 py-2 font-medium text-foreground">Cookie</th>
                        <th className="text-left px-3 py-2 font-medium text-foreground">Purpose</th>
                        <th className="text-left px-3 py-2 font-medium text-foreground">Duration</th>
                        <th className="text-left px-3 py-2 font-medium text-foreground">Type</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30">
                      <tr>
                        <td className="px-3 py-2 font-mono text-muted-foreground">callacy_geo</td>
                        <td className="px-3 py-2 text-muted-foreground">Remembers your region so you see localised pricing on return visits</td>
                        <td className="px-3 py-2 text-muted-foreground">1 year</td>
                        <td className="px-3 py-2"><span className="px-1.5 py-0.5 rounded bg-green-500/10 text-green-600 dark:text-green-400 font-medium">Strictly necessary</span></td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2 font-mono text-muted-foreground">cf_clearance / _cf_bm</td>
                        <td className="px-3 py-2 text-muted-foreground">Cloudflare Turnstile — prevents bots from abusing the free demo</td>
                        <td className="px-3 py-2 text-muted-foreground">Session / 30 min</td>
                        <td className="px-3 py-2"><span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium">Security</span></td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2 font-mono text-muted-foreground">callacy_cookie_consent</td>
                        <td className="px-3 py-2 text-muted-foreground">Stores your cookie preference (localStorage, not transmitted to servers)</td>
                        <td className="px-3 py-2 text-muted-foreground">Persistent</td>
                        <td className="px-3 py-2"><span className="px-1.5 py-0.5 rounded bg-green-500/10 text-green-600 dark:text-green-400 font-medium">Strictly necessary</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              <p className="text-xs text-muted-foreground mt-2">
                Read our{" "}
                <Link href="/privacy" className="underline text-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/gdpr" className="underline text-foreground hover:text-primary transition-colors">
                  GDPR Statement
                </Link>.
              </p>
            </div>

            <button
              onClick={decline}
              aria-label="Dismiss"
              className="shrink-0 text-muted-foreground hover:text-foreground transition-colors mt-0.5"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 mt-4 sm:justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={decline}
              className="text-xs"
              data-testid="cookie-decline"
            >
              Decline Non-Essential
            </Button>
            <Button
              size="sm"
              onClick={accept}
              className="bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90 text-xs"
              data-testid="cookie-accept"
            >
              Accept All Cookies
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
