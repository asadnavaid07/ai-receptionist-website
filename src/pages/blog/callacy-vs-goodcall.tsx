import { useState } from "react";
import { Link } from "wouter";
import { LazyMotion, domAnimation } from "framer-motion";
import { Check, X, ArrowRight, Star, Quote } from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import PricingSection from "@/components/landing/PricingSection";
import CTASection from "@/components/landing/CTASection";
import { COUNTRY_CONFIGS } from "@/lib/country-pricing";
import { useSEO } from "@/lib/seo";

const CANONICAL = "https://callacy.com/blog/callacy-vs-goodcall";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Callacy vs GoodCall: In-Depth AI Receptionist Comparison",
  description:
    "Compare Callacy and GoodCall on features, reputation, and costs. See how businesses answer calls, capture leads, and serve clients better with Callacy's 24/7 AI receptionist.",
  url: CANONICAL,
  mainEntityOfPage: { "@type": "WebPage", "@id": CANONICAL },
  datePublished: "2026-07-02",
  dateModified: "2026-07-02",
  author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
  publisher: {
    "@type": "Organization",
    name: "Callacy",
    url: "https://callacy.com",
    logo: { "@type": "ImageObject", url: "https://callacy.com/logo.webp" },
  },
  image: "https://callacy.com/logo.webp",
};

const RATINGS = [
  { score: "4.8", platform: "Clutch" },
  { score: "4.9", platform: "G2" },
  { score: "4.8", platform: "Capterra" },
  { score: "4.3", platform: "Trustpilot" },
];

type CompareCell = { ok?: boolean; bad?: boolean; note?: string };
type CompareRow = { feature: string; callacy: CompareCell; goodcall: CompareCell };
type CompareGroup = { group: string; rows: CompareRow[] };

const COMPARE_GROUPS: CompareGroup[] = [
  {
    group: "Capabilities",
    rows: [
      { feature: "Human escalation", callacy: { ok: true, note: "Live human jump-in any time" }, goodcall: { bad: true } },
      { feature: "Calls answered 24/7", callacy: { ok: true }, goodcall: { ok: true } },
      { feature: "Lead qualification", callacy: { ok: true, note: "Included in all plans" }, goodcall: { note: "Higher plans only" } },
      { feature: "Appointment scheduling", callacy: { ok: true, note: "Booked live, in-call" }, goodcall: { note: "Calendar links via SMS only" } },
      { feature: "Call screening, routing & prioritization", callacy: { ok: true }, goodcall: { ok: true } },
      { feature: "Multilingual support", callacy: { ok: true }, goodcall: { bad: true, note: "No public mention" } },
      { feature: "Answer FAQs", callacy: { ok: true }, goodcall: { ok: true } },
      { feature: "Call transfers", callacy: { ok: true }, goodcall: { ok: true } },
      { feature: "Instant call summaries", callacy: { ok: true }, goodcall: { ok: true } },
      { feature: "Recording and transcription", callacy: { ok: true }, goodcall: { ok: true } },
      { feature: "Answer multiple calls at a time", callacy: { ok: true }, goodcall: { ok: true } },
      { feature: "AI voice customization", callacy: { ok: true }, goodcall: { ok: true } },
      { feature: "Quotes & invoices from calls", callacy: { ok: true }, goodcall: { bad: true } },
      { feature: "Outbound calling & campaigns", callacy: { ok: true }, goodcall: { bad: true } },
    ],
  },
  {
    group: "Integrated technology",
    rows: [
      { feature: "Zapier / Make integration", callacy: { ok: true }, goodcall: { note: "Zapier only" } },
      { feature: "Calendaring software", callacy: { ok: true, note: "Real-time calendar sync" }, goodcall: { note: "Calendar links via SMS only" } },
      { feature: "No-code solutions", callacy: { ok: true }, goodcall: { ok: true } },
      { feature: "CRM, intake & marketing software", callacy: { ok: true }, goodcall: { bad: true } },
      { feature: "Slack and Teams", callacy: { ok: true }, goodcall: { bad: true } },
    ],
  },
  {
    group: "Costs",
    rows: [
      { feature: "Starting price", callacy: { note: "$89/mo (500 min included)" }, goodcall: { note: "$59/mo (per agent)" } },
      { feature: "Pricing model", callacy: { note: "Per minute, flat subscription" }, goodcall: { note: "Per unique caller, per agent" } },
      { feature: "Overage cost", callacy: { note: "$0.12/min" }, goodcall: { note: "$0.50/unique caller" } },
      { feature: "Spam calls", callacy: { note: "Blocked free" }, goodcall: { note: "$0.39–$0.59/caller" } },
      { feature: "Setup fee", callacy: { note: "None" }, goodcall: { note: "None" } },
      { feature: "Free trial", callacy: { note: "1 month free" }, goodcall: { note: "14-day free trial" } },
      { feature: "Contracts", callacy: { note: "No contracts" }, goodcall: { note: "No contracts" } },
    ],
  },
];

type ScenarioRow = { label: string; callacy: string; goodcall: string; total?: boolean };
type Scenario = { title: string; rows: ScenarioRow[]; verdict: string };

const SCENARIOS: Scenario[] = [
  {
    title: "Solo Operator (40–60 calls/month, ~150 minutes)",
    rows: [
      { label: "Best plan", callacy: "Pay As You Go ($0.25/min)", goodcall: "$79/mo (100 customers)" },
      { label: "Usage cost", callacy: "150 min × $0.25 = $37.50", goodcall: "None (under 100 callers)" },
      { label: "Spam callers (~15)", callacy: "Blocked free", goodcall: "15 × $0.49 ≈ $7" },
      { label: "Monthly total", callacy: "≈ $37.50", goodcall: "≈ $86", total: true },
    ],
    verdict:
      "At solo-operator volume, Callacy's pay-as-you-go model wins comfortably. You pay only for the minutes you actually use, and spam never touches your bill — while GoodCall's flat fee applies whether the phone rings or not.",
  },
  {
    title: "Growing Crew (150–200 calls/month, ~600 minutes)",
    rows: [
      { label: "Best plan", callacy: "Starter $89/mo (500 min)", goodcall: "$129/mo (250 customers)" },
      { label: "Overage", callacy: "100 min × $0.12 = $12", goodcall: "None (under cap)" },
      { label: "Spam callers (~40)", callacy: "Blocked free", goodcall: "40 × $0.49 ≈ $19.60" },
      { label: "Monthly total", callacy: "≈ $101", goodcall: "≈ $148.60", total: true },
    ],
    verdict:
      "At crew size the gap widens. Callacy's per-minute overage stays small and predictable, while GoodCall's per-unique-caller billing means every spam call, wrong number, and tyre-kicker adds to the invoice.",
  },
  {
    title: "High Volume (500+ calls/month, ~1,500 minutes)",
    rows: [
      { label: "Best plan", callacy: "Professional $249/mo (1,800 min)", goodcall: "$199/mo (top tier)" },
      { label: "Overage", callacy: "None (within capacity)", goodcall: "250 extra callers × $0.50 = $125" },
      { label: "Spam callers (~100)", callacy: "Blocked free", goodcall: "100 × $0.49 ≈ $49" },
      { label: "Monthly total", callacy: "$249 flat", goodcall: "≈ $373+", total: true },
    ],
    verdict:
      "At scale, per-caller billing punishes growth. Callacy's Professional plan absorbs the volume at a flat rate — the busier your month, the better the math gets.",
  },
];

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-3.5 h-3.5 fill-red-600 text-red-600" />
      ))}
    </span>
  );
}

function Cell({ cell }: { cell: CompareCell }) {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      {cell.ok && (
        <span className="w-6 h-6 rounded-full bg-emerald-500/15 flex items-center justify-center" aria-label="Yes">
          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
        </span>
      )}
      {cell.bad && (
        <span className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center" aria-label="No">
          <X className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
        </span>
      )}
      {cell.note && <span className="text-sm text-muted-foreground leading-snug">{cell.note}</span>}
    </div>
  );
}

function ScenarioTable({ scenario }: { scenario: Scenario }) {
  return (
    <div className="my-8">
      <h4 className="font-bold text-lg mb-4">{scenario.title}</h4>
      <div className="rounded-xl border border-border/50 overflow-hidden overflow-x-auto shadow-sm">
        <table className="w-full text-[15px] border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-red-700 to-red-800 text-white">
              <th className="text-left font-bold uppercase tracking-wider text-[13px] px-5 py-3.5 w-[30%]"></th>
              <th className="text-left font-bold uppercase tracking-wider text-[13px] px-5 py-3.5">Callacy</th>
              <th className="text-left font-bold uppercase tracking-wider text-[13px] px-5 py-3.5">GoodCall</th>
            </tr>
          </thead>
          <tbody>
            {scenario.rows.map(({ label, callacy, goodcall, total }, i) => (
              <tr
                key={label}
                className={
                  total
                    ? "bg-red-700/10 dark:bg-red-500/10 border-t-2 border-red-700/30"
                    : i % 2 === 1
                    ? "bg-rose-500/[0.04] dark:bg-rose-500/[0.06]"
                    : "bg-background"
                }
              >
                <td className={`px-5 py-3.5 font-semibold ${total ? "text-red-700 dark:text-red-500" : ""}`}>{label}</td>
                <td className={`px-5 py-3.5 ${total ? "font-bold text-red-700 dark:text-red-500" : ""}`}>
                  {total ? (
                    <span className="inline-flex items-center gap-2">
                      {callacy}
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold uppercase tracking-wide">
                        Winner
                      </span>
                    </span>
                  ) : (
                    callacy
                  )}
                </td>
                <td className={`px-5 py-3.5 ${total ? "font-bold" : "text-muted-foreground"}`}>{goodcall}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{scenario.verdict}</p>
    </div>
  );
}

export default function CallacyVsGoodcallComparison() {
  const [email, setEmail] = useState("");

  useSEO({
    title: "Callacy vs GoodCall: In-Depth AI Receptionist Comparison | Callacy",
    description:
      "Compare Callacy and GoodCall on features, reputation, and costs. See how businesses answer calls, capture leads, and serve clients better with Callacy's 24/7 AI receptionist.",
    canonical: CANONICAL,
  });

  return (
    <LazyMotion features={domAnimation}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <PublicHeader />

        {/* ── Section 1: Hero with rating badges ─────────────────────────── */}
        <section className="relative pt-28 pb-16 border-b border-border/50 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-rose-500/5 to-background" aria-hidden="true" />
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute -top-24 right-[10%] w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-[5%] w-72 h-72 bg-rose-500/10 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-6 2xl:px-0">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left: copy + CTAs */}
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-700 dark:text-red-400 text-xs font-bold tracking-[0.15em] uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" aria-hidden="true" />
                  In-Depth Comparison
                </span>
                <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
                  Callacy vs.{" "}
                  <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">GoodCall</span>
                </h1>
                <p data-blog-date className="text-sm text-muted-foreground mt-2 mb-6">Published on June 20, 2026</p>
                <p className="mt-6 max-w-xl text-xl text-muted-foreground leading-relaxed">
                  Compare AI answering service features, reputation, and costs. See how businesses
                  like yours can answer calls, capture leads, and serve clients better with Callacy's
                  24/7 AI receptionist.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/signup"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-red-700 to-red-800 text-white font-semibold shadow-lg shadow-red-700/25 hover:opacity-90 hover:shadow-red-700/40 transition-all"
                  >
                    Start free trial <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-border bg-background/60 backdrop-blur-sm font-semibold hover:border-red-700/40 hover:text-red-700 dark:hover:text-red-500 transition-colors"
                  >
                    See pricing
                  </Link>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  1 month free · No credit card required · No contracts
                </p>
              </div>

              {/* Right: versus scorecard */}
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-gradient-to-br from-red-700 to-red-800 text-white p-6 shadow-xl shadow-red-800/30">
                    <p className="font-bold text-lg mb-4">callacy</p>
                    <ul className="space-y-3 text-[15px]">
                      {["Books appointments in-call", "Human jump-in 24/7", "Spam blocked free", "Quotes & invoices sent"].map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <span className="mt-0.5 w-4 h-4 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                          <span className="leading-snug">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-border/60 bg-card/80 backdrop-blur-sm p-6 shadow-lg">
                    <p className="font-bold text-lg mb-4 text-muted-foreground">goodcall</p>
                    <ul className="space-y-3 text-[15px] text-muted-foreground">
                      {["SMS booking links only", "No human escalation", "$0.39–$0.59 per spam caller", "Answering only"].map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <span className="mt-0.5 w-4 h-4 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
                            <X className="w-3 h-3 text-red-600 dark:text-red-400" />
                          </span>
                          <span className="leading-snug">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background border-2 border-red-700/30 shadow-lg flex items-center justify-center">
                  <span className="text-xs font-black text-red-700 dark:text-red-500">VS</span>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-10 border-t border-border/40 grid grid-cols-2 md:grid-cols-4 gap-8">
              {RATINGS.map(({ score, platform }) => (
                <div key={platform} className="flex items-center gap-3">
                  <span className="text-sm font-bold">{score}</span>
                  <Stars />
                  <span className="text-lg font-semibold">{platform}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section 2: "Best alternative" grouped comparison table ─────── */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute top-1/3 -left-32 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 -right-32 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-10">
              Callacy AI Receptionist:
              <br />
              The best alternative to GoodCall
            </h2>

            <div className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-sm overflow-hidden shadow-lg shadow-red-900/5">
              <div className="grid grid-cols-[1.4fr_1fr_1fr] items-stretch">
                <div />
                <div className="py-5 flex justify-center items-center bg-red-700/[0.05] dark:bg-red-500/[0.07] border-x border-red-700/15">
                  <span className="px-5 py-1.5 rounded-full bg-gradient-to-r from-red-700 to-red-800 text-white font-bold shadow-md shadow-red-800/25">
                    callacy
                  </span>
                </div>
                <div className="py-5 flex justify-center items-center">
                  <span className="font-semibold text-muted-foreground">goodcall</span>
                </div>
              </div>

              {COMPARE_GROUPS.map(({ group, rows }) => (
                <div key={group}>
                  <div className="grid grid-cols-[1.4fr_1fr_1fr] items-stretch bg-gradient-to-r from-red-700/10 via-rose-500/5 to-transparent border-y border-border/50">
                    <span className="px-5 py-2.5 text-[11px] font-bold tracking-[0.15em] uppercase text-red-700 dark:text-red-500">
                      {group}
                    </span>
                    <span className="bg-red-700/[0.05] dark:bg-red-500/[0.07] border-x border-red-700/15" aria-hidden="true" />
                    <span aria-hidden="true" />
                  </div>
                  {rows.map(({ feature, callacy, goodcall }, i) => (
                    <div
                      key={feature}
                      className={`grid grid-cols-[1.4fr_1fr_1fr] items-stretch ${
                        i !== rows.length - 1 ? "border-b border-border/30" : ""
                      }`}
                    >
                      <span className="text-base font-medium pl-5 pr-4 py-3.5 flex items-center">{feature}</span>
                      <div className="py-3.5 px-2 flex items-center justify-center bg-red-700/[0.05] dark:bg-red-500/[0.07] border-x border-red-700/15">
                        <Cell cell={callacy} />
                      </div>
                      <div className="py-3.5 px-2 flex items-center justify-center">
                        <Cell cell={goodcall} />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Section 3: CTA band ─────────────────────────────────────────── */}
        <section className="relative py-16 bg-gradient-to-r from-red-700 to-red-800 text-white overflow-hidden">
          <div
            className="absolute -top-1/2 -right-[10%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)]"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-6 2xl:px-0 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Take the faster path to growth.
                <br />
                Get Callacy today.
              </h2>
              <p className="mt-3 text-lg text-white/80">Affordable plans for every budget.</p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-red-700 font-semibold hover:bg-white/90 transition-colors"
              >
                Get started
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/60 text-white font-semibold hover:bg-white/10 transition-colors"
              >
                Learn more
              </Link>
            </div>
          </div>
        </section>

        {/* ── Section 4: Article body with scenario cost tables ──────────── */}
        <section className="py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
              Callacy vs. GoodCall: which AI phone answering service is the better fit?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              When it comes to choosing the right{" "}
              <Link href="/solutions/ai-phone-answering" className="text-red-700 dark:text-red-500 underline underline-offset-2">
                AI phone answering service
              </Link>
              , both the AI Receptionist from Callacy and GoodCall promise 24/7 availability and
              essential call-handling features. But which one truly delivers the value and expertise
              your business needs? Let's break it down to see why Callacy consistently wins.
            </p>

            <h3 className="text-2xl font-bold mt-10 mb-4">
              Feature comparison: what's included with both solutions
            </h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Both Callacy and GoodCall handle the basics, including:
            </p>
            <ul className="space-y-3 mb-6">
              {[
                ["Calls answered 24/7", "Ensure your business never misses an opportunity."],
                ["Call routing", "Direct calls to the right department or person effortlessly."],
                ["Answers frequently asked questions", "Both services can answer common questions about your business."],
                ["Call transfers", "Seamlessly connect callers to your internal departments."],
                ["Instant call notifications", "Stay informed with detailed call recaps."],
                ["Recording and transcription", "Maintain an accurate record of every conversation."],
                ["Zapier integration", "Automate workflows with thousands of connected apps."],
                ["No coding is required", "Both platforms can be set up without technical expertise or coding."],
              ].map(([title, body]) => (
                <li key={title} className="flex gap-3">
                  <Check className="w-5 h-5 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-base leading-relaxed">
                    <strong className="font-semibold">{title}:</strong>{" "}
                    <span className="text-muted-foreground">{body}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              These features are table stakes — basic capabilities that every AI phone agent should
              provide. Don't let these bare essentials overshadow the standout differences that truly
              impact your business operations.
            </p>

            <h3 className="text-2xl font-bold mb-4">What sets Callacy apart</h3>

            <h4 className="text-lg font-semibold mt-6 mb-2">Live appointment booking, not SMS links</h4>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              GoodCall doesn't book appointments during the call — it sends the caller an SMS with a
              link to your booking page and hopes they finish the job later. Callacy checks your
              calendar, finds a slot, confirms it with the caller, and books it before they hang up.
              The difference shows up directly in your conversion rate: every extra step between
              "I want to book" and "booked" is a place where callers drop off.
            </p>

            <h4 className="text-lg font-semibold mt-6 mb-2">A real front office, not just an answering machine</h4>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Callacy goes far beyond answering. It sends quotes and invoices from calls, allocates
              bookings to staff, follows up with customers, runs outbound campaigns, and automates
              custom workflows. GoodCall customers who need to capture caller information and build
              logic around it must upgrade beyond the starter plan — Callacy includes these
              capabilities in all plans.
            </p>

            <h4 className="text-lg font-semibold mt-6 mb-2">Automatic spam filtering</h4>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Here's the kicker: GoodCall bills per unique caller — including spam, at $0.39–$0.59
              per caller on top of your plan. Callacy blocks spam callers for free, so irrelevant
              calls never touch your bill, your time, or your patience.
            </p>

            <h4 className="text-lg font-semibold mt-6 mb-2">Human takeover when it matters</h4>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              AI has come a long way, but some calls still deserve a human. Callacy lets your team
              listen in and jump into any live call instantly. GoodCall offers no human escalation
              path at all — when the AI hits a wall, the caller does too.
            </p>

            <h4 className="text-lg font-semibold mt-6 mb-2">Notifications via Slack and Microsoft Teams</h4>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Stay updated in real time with call notifications delivered straight to the tools your
              team already lives in. GoodCall lacks this crucial feature for businesses that rely on
              modern workflows.
            </p>

            {/* Scenario cost tables */}
            <h3 className="text-2xl font-bold mt-12 mb-4">What you'll actually pay: three real-world scenarios</h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-2">
              Sticker prices don't tell the whole story. Callacy bills per minute with a flat
              subscription; GoodCall bills per unique caller, per agent — and spam counts. Here's how
              the two models play out at three common call volumes.
            </p>
            {SCENARIOS.map((scenario) => (
              <ScenarioTable key={scenario.title} scenario={scenario} />
            ))}

            <h3 className="text-2xl font-bold mt-12 mb-4">How the pricing models actually work</h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              <strong className="font-semibold text-foreground">Callacy charges for conversation time.</strong>{" "}
              Your plan includes a pool of minutes (500 on Starter, 1,800 on Professional), and
              overage is billed at $0.10–$0.12 per minute. A 30-second wrong number barely registers.
              A blocked spam call costs nothing. Your bill tracks the value you actually receive.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              <strong className="font-semibold text-foreground">GoodCall charges for people.</strong>{" "}
              Every unique caller in a month counts against your cap — whether they became a customer,
              dialed the wrong number, or tried to sell you an extended car warranty. Cross the cap
              and each new caller costs $0.50. Run a marketing campaign that works, and your phone
              bill punishes you for it. Add a second agent and the subscription multiplies.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              For a business that plans to grow, that structural difference matters more than the $30
              gap in starting price. The question isn't "what does the first month cost?" — it's
              "what does a <em>good</em> month cost?"
            </p>

            <h3 className="text-2xl font-bold mt-12 mb-4">When GoodCall makes sense</h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              To be fair: if you run a single-location business with a small, stable base of repeat
              callers, simple call types, and no need for live booking, CRM integration, or human
              escalation, GoodCall's entry price is lower and its flat subscription is easy to
              understand. It's a reasonable answering machine with AI on top.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              But the moment your calls need to <em>convert</em> — booked jobs, sent quotes, qualified
              leads, follow-ups that actually happen — you've outgrown it. That's the gap Callacy was
              built to fill.
            </p>

            <h3 className="text-2xl font-bold mt-12 mb-4">Why expertise and reputation matter</h3>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Callacy customers praise the platform's human-like voice quality, reliable bookings,
              and game-changing automation. GoodCall's voice is frequently described in independent
              reviews as functional but slightly robotic, with higher latency than newer platforms —
              leaving potential users with little insight into real-world performance. With Callacy,
              you're choosing a partner that's proven, trusted, and committed to making every
              interaction a win for your business.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Want to see more head-to-head breakdowns before you decide? Read{" "}
              <Link href="/blog/callacy-vs-smith-ai" className="text-red-700 dark:text-red-500 underline underline-offset-2">
                Callacy vs Smith.ai
              </Link>{" "}
              and{" "}
              <Link href="/blog/callacy-vs-avoca" className="text-red-700 dark:text-red-500 underline underline-offset-2">
                Callacy vs Avoca
              </Link>
              .
            </p>

           
          </div>
        </section>

        {/* ── Section 5: Trust + testimonial ──────────────────────────────── */}
        <section className="relative py-20 border-t border-border/50 overflow-hidden">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute top-0 left-1/3 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 max-w-[1350px] mx-auto px-4 sm:px-6 lg:px-6 2xl:px-0">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-10">
              Callacy is trusted by growing businesses
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
              {RATINGS.map(({ score, platform }) => (
                <div key={platform} className="flex items-center gap-3">
                  <span className="text-lg font-semibold">{platform}</span>
                  <span className="text-sm font-bold text-muted-foreground">{score} stars</span>
                </div>
              ))}
            </div>

            <div className="max-w-2xl mx-auto rounded-2xl border border-border/50 bg-card p-8 sm:p-10 shadow-lg shadow-red-900/5">
              <Quote className="w-8 h-8 text-red-700 dark:text-red-500 mb-4" aria-hidden="true" />
              <p className="text-lg font-bold mb-3">Converts callers into clients</p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Callacy is our inbound sales team. Having a natural, human-like voice answering every
                call has transformed our ability to pick up the phone and convert callers into booked
                jobs — even at 2 AM.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-r from-red-700 to-red-800 text-white flex items-center justify-center font-bold">
                  C
                </div>
                <div>
                  <p className="font-semibold text-sm">Callacy customer</p>
                  <p className="text-xs text-muted-foreground">Owner, home services business</p>
                </div>
              </div>
              <Link
                href="/testimonials"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-red-700 dark:text-red-500 hover:underline"
              >
                Read more stories <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Section 6: Homepage pricing cards ───────────────────────────── */}
        <PricingSection isUS={true} pricing={COUNTRY_CONFIGS.us} />

        {/* ── Section 7: Final CTA (homepage) ─────────────────────────────── */}
        <CTASection isUS={true} email={email} setEmail={setEmail} />

        <PublicFooter />
      </div>
    </LazyMotion>
  );
}
