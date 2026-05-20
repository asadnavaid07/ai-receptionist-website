import { useState } from "react";
import { motion } from "framer-motion";
import {
  Cookie,
  BarChart2,
  Settings,
  Globe,
  Mail,
  Shield,
  RefreshCw,
  Lock,
} from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";

const CONSENT_KEY = "callacy_cookie_consent";

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const cookieSections = [
  {
    icon: Settings,
    label: "Essential",
    alwaysOn: true,
    description:
      "These cookies are strictly necessary for the website to function and cannot be switched off. They are set in response to actions you take — logging in, filling in forms, or setting privacy preferences.",
    cookies: [
      { name: "session", purpose: "Maintains your authenticated login session", duration: "Session" },
      { name: "csrf_token / csrfNonce", purpose: "Prevents cross-site request forgery attacks", duration: "Session / 7 days" },
      { name: "authToken", purpose: "Keeps you signed in across page loads", duration: "30 days" },
      { name: "callacy_cookie_consent", purpose: "Stores your cookie consent choices", duration: "1 year" },
      { name: "callacy_geo", purpose: "Stores your country landing page preference", duration: "1 year" },
    ],
  },
  {
    icon: BarChart2,
    label: "Analytics",
    alwaysOn: false,
    description:
      "Analytics cookies help us understand how visitors interact with the website. All data is aggregated and anonymous — we do not use it to identify individuals, and it is never sold or shared with advertisers.",
    cookies: [
      { name: "_ga", purpose: "Google Analytics — distinguishes unique users", duration: "2 years" },
      { name: "_ga_*", purpose: "Google Analytics 4 — session and event tracking", duration: "2 years" },
    ],
  },
  {
    icon: Globe,
    label: "Functional",
    alwaysOn: false,
    description:
      "Functional cookies allow the website to remember choices you have made in the past to provide a more personalised experience.",
    cookies: [
      { name: "theme", purpose: "Remembers your light / dark mode preference", duration: "1 year" },
    ],
  },
];

const jurisdictions = [
  {
    region: "European Union & UK — GDPR / UK GDPR",
    accentClass: "text-blue-600 dark:text-blue-400",
    borderClass: "border-blue-200 dark:border-blue-500/20",
    bgClass: "bg-blue-50 dark:bg-blue-500/5",
    dotClass: "bg-blue-500 dark:bg-blue-400",
    rights: [
      "Right to be informed about how your data is used",
      "Right of access to your personal data",
      "Right to rectification of inaccurate data",
      "Right to erasure ('right to be forgotten')",
      "Right to restrict processing",
      "Right to data portability",
      "Right to object to processing",
      "Rights related to automated decision-making",
    ],
    note: "We rely on your explicit consent as the legal basis for analytics and functional cookies. You may withdraw consent at any time with no detriment.",
  },
  {
    region: "United States — CCPA / CPRA (California)",
    accentClass: "text-red-600 dark:text-red-400",
    borderClass: "border-red-200 dark:border-red-500/20",
    bgClass: "bg-red-50 dark:bg-red-500/5",
    dotClass: "bg-red-500 dark:bg-red-400",
    rights: [
      "Right to know what personal information is collected",
      "Right to delete personal information",
      "Right to opt out of the sale or sharing of personal information",
      "Right to correct inaccurate personal information",
      "Right to limit use of sensitive personal information",
      "Right to non-discrimination for exercising your rights",
    ],
    note: "We do not sell or share personal information with third parties for cross-context behavioural advertising. Analytics data is used solely for improving our services.",
  },
  {
    region: "Australia — Privacy Act 1988 / Australian Privacy Principles",
    accentClass: "text-yellow-700 dark:text-yellow-400",
    borderClass: "border-yellow-200 dark:border-yellow-500/20",
    bgClass: "bg-yellow-50 dark:bg-yellow-500/5",
    dotClass: "bg-yellow-500 dark:bg-yellow-400",
    rights: [
      "Right to know why information is collected and how it will be used",
      "Right to access your personal information",
      "Right to correct inaccurate, incomplete, or out-of-date information",
      "Right to complain about a breach of the Australian Privacy Principles",
      "Right to anonymity or pseudonymity where practicable",
    ],
    note: "Complaints may be directed to the Office of the Australian Information Commissioner (OAIC).",
  },
  {
    region: "New Zealand — Privacy Act 2020",
    accentClass: "text-green-700 dark:text-green-400",
    borderClass: "border-green-200 dark:border-green-500/20",
    bgClass: "bg-green-50 dark:bg-green-500/5",
    dotClass: "bg-green-500 dark:bg-green-400",
    rights: [
      "Right to know that personal information is being collected",
      "Right to access your personal information",
      "Right to correct your personal information",
      "Right to ask us to stop using your information",
      "Right to complain to the Privacy Commissioner",
    ],
    note: "NZ residents may direct privacy complaints to the Office of the Privacy Commissioner of New Zealand.",
  },
  {
    region: "Canada — PIPEDA / Bill C-27",
    accentClass: "text-orange-700 dark:text-orange-400",
    borderClass: "border-orange-200 dark:border-orange-500/20",
    bgClass: "bg-orange-50 dark:bg-orange-500/5",
    dotClass: "bg-orange-500 dark:bg-orange-400",
    rights: [
      "Right to know about the collection, use, and disclosure of your information",
      "Right of access to your personal information",
      "Right to challenge the accuracy of your personal information",
      "Right to withdraw consent",
      "Right to complain to the Office of the Privacy Commissioner of Canada",
    ],
    note: "We obtain meaningful consent before collecting personal information beyond what is strictly necessary for service delivery.",
  },
];

function ManageConsentButton() {
  const [done, setDone] = useState(false);

  const resetConsent = () => {
    try {
      localStorage.removeItem(CONSENT_KEY);
    } catch {}
    setDone(true);
    setTimeout(() => window.location.reload(), 800);
  };

  return (
    <button
      onClick={resetConsent}
      disabled={done}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white transition-all disabled:opacity-60 active:scale-[0.97]"
      style={{
        background: "linear-gradient(135deg,#dc2626 0%,#e11d48 100%)",
        boxShadow: "0 4px 14px -3px rgba(220,38,38,0.4)",
      }}
    >
      <RefreshCw className={`w-3.5 h-3.5 ${done ? "animate-spin" : ""}`} />
      {done ? "Reloading…" : "Review cookie preferences"}
    </button>
  );
}

export default function CookiesPage() {
  return (
    <PublicPageLayout
      title="Cookie Policy — Callacy AI"
      description="How Callacy AI uses cookies. Covers GDPR, UK GDPR, CCPA, Australian Privacy Act, NZ Privacy Act, and PIPEDA. Manage or withdraw your consent at any time."
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

        {/* Header */}
        <motion.div {...fadeInUp} className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/40 mb-6">
            <Cookie className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
            <span className="text-xs font-semibold text-red-600 dark:text-red-400 uppercase tracking-wide">Cookie Policy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 leading-tight">
            How We Use Cookies
          </h1>
          <p className="text-sm text-muted-foreground">
            Last updated: <time dateTime="2026-04-27">27 April 2026</time>
          </p>
        </motion.div>

        {/* Intro */}
        <motion.section {...fadeInUp} className="mb-12">
          <p className="text-[15px] text-muted-foreground leading-relaxed mb-4">
            Callacy AI ("we", "us", "our") uses cookies and similar local-storage technologies on{" "}
            <strong className="text-foreground">callacy.com</strong> and its subdomains. This policy explains
            what each cookie does, why we use it, and how you can control or withdraw your consent.
          </p>
          <p className="text-[15px] text-muted-foreground leading-relaxed">
            Cookies are small files placed on your device when you visit a website. We use both browser
            cookies (sent with every HTTP request) and{" "}
            <code className="text-[13px] bg-muted px-1.5 py-0.5 rounded">localStorage</code>{" "}
            entries (stored only in your browser). Your consent choices are stored in{" "}
            <code className="text-[13px] bg-muted px-1.5 py-0.5 rounded">localStorage</code>{" "}
            so they are available instantly on your next visit without a network round-trip.
          </p>
        </motion.section>

        {/* Cookie categories */}
        <div className="space-y-10 mb-16">
          {cookieSections.map(({ icon: Icon, label, alwaysOn, description, cookies }) => (
            <motion.section key={label} {...fadeInUp}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/40 flex-shrink-0">
                  <Icon className="w-4 h-4 text-red-600 dark:text-red-400" />
                </div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-foreground">{label}</h2>
                  {alwaysOn ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-muted-foreground uppercase tracking-wide border border-border rounded-full px-2 py-0.5">
                      <Lock className="w-2.5 h-2.5" /> Always on
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-green-700 dark:text-green-400 uppercase tracking-wide border border-green-200 dark:border-green-800 rounded-full px-2 py-0.5">
                      Consent required
                    </span>
                  )}
                </div>
              </div>
              <p className="text-[13.5px] text-muted-foreground mb-4 leading-relaxed pl-11">{description}</p>
              <div className="rounded-xl border border-border/60 overflow-hidden">
                <table className="w-full text-[13px]" role="table" aria-label={`${label} cookies`}>
                  <thead>
                    <tr className="bg-muted/40 border-b border-border/60">
                      <th className="text-left px-4 py-2.5 font-semibold text-foreground/70 w-[38%]">Cookie / key</th>
                      <th className="text-left px-4 py-2.5 font-semibold text-foreground/70">Purpose</th>
                      <th className="text-left px-4 py-2.5 font-semibold text-foreground/70 w-[18%] whitespace-nowrap">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cookies.map((c, i) => (
                      <tr key={c.name} className={i < cookies.length - 1 ? "border-b border-border/40" : ""}>
                        <td className="px-4 py-3 font-mono text-[11.5px] text-red-600 dark:text-red-400 align-top break-all">{c.name}</td>
                        <td className="px-4 py-3 text-muted-foreground leading-relaxed align-top">{c.purpose}</td>
                        <td className="px-4 py-3 text-muted-foreground align-top whitespace-nowrap">{c.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.section>
          ))}
        </div>

        {/* Your choices */}
        <motion.section {...fadeInUp} className="mb-14">
          <h2 className="text-xl font-semibold text-foreground mb-4">Your Choices</h2>
          <div className="text-[14px] text-muted-foreground leading-relaxed space-y-3 mb-6">
            <p>
              When you first visit Callacy AI, a consent banner lets you accept all cookies, reject
              non-essential cookies, or choose individual categories via the "Manage" panel. Only essential
              cookies are active until you give consent — there are no pre-ticked boxes.
            </p>
            <p>
              You can withdraw or change your consent at any time by clicking the button below. Your
              preferences will be reset and the consent banner will reappear so you can make a fresh choice.
              Withdrawing consent is as straightforward as giving it.
            </p>
            <p>
              You can also opt out of Google Analytics across all websites using the{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-600 dark:text-red-400 underline underline-offset-2 hover:opacity-80 transition-opacity"
              >
                Google Analytics Opt-out Browser Add-on
              </a>
              .
            </p>
          </div>
          <ManageConsentButton />
        </motion.section>

        {/* Per-jurisdiction rights */}
        <motion.section {...fadeInUp} className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <Shield className="w-5 h-5 text-red-600 dark:text-red-400" />
            <h2 className="text-xl font-semibold text-foreground">Your Rights by Country</h2>
          </div>
          <p className="text-[14px] text-muted-foreground mb-6 leading-relaxed">
            Depending on where you are located, you have specific legal rights regarding your personal data.
            To exercise any of these rights, contact us at{" "}
            <a
              href="mailto:privacy@callacy.com"
              className="text-red-600 dark:text-red-400 underline underline-offset-2 hover:opacity-80 transition-opacity"
            >
              privacy@callacy.com
            </a>
            . We respond within 30 days (or sooner as required by applicable law).
          </p>
          <div className="space-y-3">
            {jurisdictions.map(({ region, accentClass, borderClass, bgClass, dotClass, rights, note }) => (
              <details
                key={region}
                className={`rounded-xl border ${borderClass} ${bgClass} overflow-hidden`}
              >
                <summary
                  className={`px-5 py-3.5 flex items-center justify-between cursor-pointer select-none text-[13.5px] font-semibold ${accentClass} list-none`}
                >
                  <span>{region}</span>
                  <span className="text-[10px] font-normal opacity-50 ml-2">Click to expand</span>
                </summary>
                <div className="px-5 pb-4 pt-1">
                  <ul className="space-y-1.5 mb-3">
                    {rights.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-[13px] text-muted-foreground">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotClass}`} />
                        {r}
                      </li>
                    ))}
                  </ul>
                  <p className="text-[12.5px] text-muted-foreground italic border-t border-border/40 pt-3 leading-relaxed">
                    {note}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </motion.section>

        {/* Related policies */}
        <motion.section {...fadeInUp} className="mb-10">
          <h2 className="text-xl font-semibold text-foreground mb-3">Related Policies</h2>
          <p className="text-[14px] text-muted-foreground leading-relaxed">
            For full details on how we collect and process personal data, including call recordings, CRM
            data, and AI processing, see our{" "}
            <a href="/privacy" className="text-red-600 dark:text-red-400 underline underline-offset-2 hover:opacity-80 transition-opacity">
              Privacy Policy
            </a>{" "}
            and our{" "}
            <a href="/gdpr" className="text-red-600 dark:text-red-400 underline underline-offset-2 hover:opacity-80 transition-opacity">
              GDPR Compliance
            </a>{" "}
            page.
          </p>
        </motion.section>

        {/* Contact */}
        <motion.section
          {...fadeInUp}
          className="rounded-2xl border border-border/60 bg-muted/20 p-6"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/40 flex-shrink-0">
              <Mail className="w-4 h-4 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground mb-1">Privacy Team</h2>
              <p className="text-[13.5px] text-muted-foreground leading-relaxed">
                Questions, data access requests, or complaints — contact us at{" "}
                <a
                  href="mailto:privacy@callacy.com"
                  className="text-red-600 dark:text-red-400 underline underline-offset-2 hover:opacity-80 transition-opacity"
                >
                  privacy@callacy.com
                </a>
                . We aim to respond within 5 business days and no later than 30 days as required by law.
              </p>
            </div>
          </div>
        </motion.section>

      </div>
    </PublicPageLayout>
  );
}
