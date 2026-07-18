import { useState, type ReactNode } from "react";
import {
  Sparkles, Scale, Check, X, Minus, DollarSign, Sliders,
  ChevronDown, ShieldCheck, Zap, UserCheck, ArrowRight,
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useSEO } from "@/lib/seo";
import OtherComparisons from "./other-comparisons";
import ExploreAISummary from "@/components/blog/ExploreAISummary";
import SharePost from "@/components/blog/SharePost";

const PUBLISHED = "17 July 2026";
const AUTHOR = "Callacy Editorial";

const HERO_PILLS = ["Pricing Model", "Per-Call Add-Ons", "Setup & Automation", "Scalability"];

const SCORE_ROWS = [
  { label: "Model", callacy: "Flat-rate AI answering", smith: "Per-call AI answering" },
  { label: "Billing", callacy: "Predictable", smith: "Usage-based" },
  { label: "Setup", callacy: "Minutes", smith: "48+ hours (guided plans)" },
];

const CALLACY_BEST = [
  "Small and mid-sized businesses that want cost certainty every month",
  "Teams that want booking, quoting, and CRM sync included — not billed separately",
  "Businesses that want to launch quickly without a long guided setup",
];
const SMITH_BEST = [
  "Businesses that need live-agent transfer as a core requirement",
  "Teams willing to pay per-call and per-feature pricing for human backup",
  "Larger operations with budget to absorb variable monthly bills",
];

const CALLACY_HIGHLIGHTS = [
  "Flat monthly pricing, no per-call charges",
  "Appointment booking and CRM sync included",
  "Fast self-serve setup",
  "No add-on fees for core features",
  "Scales automatically during busy periods",
];
const SMITH_HIGHLIGHTS = [
  "Per-call billing on self-service plans",
  "Live-agent handoff available at extra cost",
  "Guided setup available (longer onboarding)",
  "Add-on fees for scheduling, SMS, and recording",
  "Broad CRM integration list",
];

const CALLACY_SUITED = [
  "Businesses that want predictable software costs",
  "Teams that don't want to pay separately for scheduling or SMS features",
  "Owners who want booking and CRM sync handled automatically",
  "Companies that experience seasonal or campaign-driven call spikes",
  "Teams that want to launch quickly without a lengthy onboarding process",
  "Businesses prioritizing flat pricing over per-minute human labor costs",
];
const SMITH_SUITED = [
  "Businesses that require a large live-agent bench as a core feature",
  "Law firms and enterprises with dedicated onboarding support",
  "Teams with budget to absorb per-call and add-on pricing",
  "Businesses needing outbound calling capabilities",
  "Companies wanting a bundled web chat product",
  "Operations with predictable, high-value call volume that justifies the cost",
];

const SMITH_LIMITATIONS = [
  {
    title: "Per-call pricing adds up fast",
    body: "Smith.ai's self-service plans bill per call on top of the monthly base fee, with overage charges once included volume is exceeded. A modest increase in call volume — from marketing, spam, or seasonal demand — can meaningfully raise the monthly bill.",
    example: "A business receiving roughly 100 calls a month on a Starter-tier plan can see its bill roughly double once base fees and per-call overage are combined.",
    takeaway: "The more your call volume grows, the more Smith.ai's model works against your budget.",
  },
  {
    title: "Core features carry separate add-on fees",
    body: "Scheduling, SMS alerts, call recording, and live-agent handoff are billed individually rather than bundled into the base price.",
    example: "A business that wants appointment booking, SMS notifications, and occasional live-agent transfer will pay several add-on fees stacked on top of the base subscription.",
    takeaway: "What looks like a low entry price can grow once the features you actually need are added on.",
  },
  {
    title: "Longer setup on guided plans",
    body: "Smith.ai's guided annual plans, which unlock better per-call rates, typically involve a longer onboarding process compared to a self-serve setup.",
    example: "A business wanting to go live the same day may find the guided onboarding timeline slower than expected.",
    takeaway: "Teams that want to launch quickly should factor setup time into the decision.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; smith: CellValue }[] = [
  { feature: "AI Call Handling", callacy: "yes", smith: "yes" },
  { feature: "Appointment Booking", callacy: "Included", smith: "Add-on fee" },
  { feature: "Lead Capture & Qualification", callacy: "yes", smith: "yes" },
  { feature: "CRM Sync", callacy: "Included", smith: "Integration-based" },
  { feature: "SMS Notifications", callacy: "Included", smith: "Add-on fee" },
  { feature: "Call Recording", callacy: "yes", smith: "Add-on fee" },
  { feature: "Live Agent Handoff", callacy: "Escalation available", smith: "Per-call fee" },
  { feature: "Flat Monthly Pricing", callacy: "yes", smith: "no" },
  { feature: "Fast Self-Serve Setup", callacy: "yes", smith: "partial" },
  { feature: "Outbound Calling", callacy: "partial", smith: "yes" },
];

const SIDE_BY_SIDE = [
  { cat: "Pricing Model", callacy: "Flat monthly subscription", smith: "Per-call, usage-based", fit: "Callacy for predictability" },
  { cat: "Add-On Fees", callacy: "Core features included", smith: "Charged separately", fit: "Callacy" },
  { cat: "Setup Speed", callacy: "Fast, self-serve", smith: "Slower on guided plans", fit: "Callacy" },
  { cat: "Live Agent Access", callacy: "Escalation when needed", smith: "Dedicated live-agent bench", fit: "Smith.ai" },
  { cat: "Outbound Calling", callacy: "Limited", smith: "Available", fit: "Smith.ai" },
  { cat: "Call Spike Handling", callacy: "Flat pricing absorbs spikes", smith: "Costs rise with volume", fit: "Callacy" },
  { cat: "Best-Fit Buyer", callacy: "Predictable-cost automation seekers", smith: "Businesses needing live handoff", fit: "Depends on priority" },
];

const PRICING_ROWS = [
  { factor: "Pricing model", callacy: "Flat monthly subscription", smith: "Per-call with overage exposure" },
  { factor: "Entry-level fee", callacy: "Predictable flat fee", smith: "~$95/month self-service base" },
  { factor: "Add-on costs", callacy: "Included in plan", smith: "Billed separately per feature" },
  { factor: "Overage risk", callacy: "Low — flat pricing", smith: "High once included calls are exceeded" },
  { factor: "Live-agent cost", callacy: "Escalation available", smith: "+$3/call for live-agent handoff" },
  { factor: "Best value fit", callacy: "Predictable-cost automation", smith: "High-value calls needing live handoff" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if predictable pricing matters most",
    body: "Your priority is knowing exactly what you'll pay each month, regardless of call volume. You want booking, CRM sync, and notifications included rather than billed as add-ons.",
    points: ["Budget predictability is a priority", "You don't want per-feature add-on fees", "Fast setup matters", "Call volume varies month to month"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you experience call spikes",
    body: "Marketing campaigns, seasonal demand, or ad spikes shouldn't change your bill. Flat pricing absorbs volume swings that would raise a per-call invoice.",
    points: ["Frequent seasonal or campaign-driven surges", "Simultaneous call handling matters", "Overflow and after-hours coverage needed"],
  },
  {
    brand: "smith" as const,
    title: "Choose Smith.ai if live-agent access is essential",
    body: "Your business specifically needs a large network of live agents for handoff on complex calls, and you're comfortable with usage-based pricing to get it.",
    points: ["Live-agent transfer is a core requirement", "Budget can absorb per-call and add-on fees", "Guided onboarding timeline is acceptable"],
  },
  {
    brand: "smith" as const,
    title: "Choose Smith.ai if you need outbound calling",
    body: "You want a provider that can also place calls on your behalf, not just answer inbound ones.",
    points: ["Outbound follow-up calling needed", "Bundled web chat product is a plus", "Enterprise-level account support desired"],
  },
];

const FAQS = [
  { q: "Is Smith.ai more expensive than Callacy?", a: "Smith.ai's self-service AI Receptionist starts near $95/month but bills per call beyond a limited included volume, with additional fees for scheduling, SMS, and live-agent handoff. Callacy uses flat monthly pricing that doesn't change with call volume, which typically makes usage more predictable as usage grows." },
  { q: "Which platform is better for predictable budgeting?", a: "Callacy, since its flat-rate model means the invoice doesn't change whether a month is quiet or unusually busy." },
  { q: "Does Callacy offer live-agent handoff like Smith.ai?", a: "Callacy can escalate to a human when a call needs one, though it isn't built around a large dedicated live-agent bench the way Smith.ai's hybrid model is." },
  { q: "Can Callacy handle multiple simultaneous callers?", a: "Yes — as a software-based AI system, Callacy can handle concurrent calls without being limited by live-agent availability." },
  { q: "Does Smith.ai charge extra for scheduling and SMS?", a: "Yes, Smith.ai's self-service plans bill scheduling, SMS alerts, and call recording as separate add-on fees rather than bundling them into the base price." },
  { q: "Which is better for businesses with seasonal call spikes?", a: "Callacy, since flat pricing absorbs volume increases without raising the monthly bill the way per-call billing does." },
  { q: "How accurate is the pricing in this comparison?", a: "Figures reflect publicly available pricing as of mid-2026. Rates can change, so verify current pricing directly with each provider before deciding." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsSmithAi() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Smith.ai: Stop Paying Per-Call Fees | Callacy",
    description:
      "Comparing Callacy and Smith.ai AI Receptionists? See how flat-rate pricing beats per-call fees and add-on costs. Compare features, pricing, and find your best fit.",
    canonical: "https://callacy.com/comparison/callacy-vs-smith-ai",
  });

  // Flat Callacy fee vs usage-based Smith.ai — modeled from published pricing.
  const callacyCost = 209;
  const smithCost = Math.round(95 + monthlyCalls * 1.15);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-smith-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Smith.ai</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. <a href='https://smith.ai/' className="text-brand-600 hover:text-brand-700">Smith.ai:</a></span>
              <span className="block text-brand-600">Stop Paying Per Call for Your AI Receptionist</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Smith.ai's AI Receptionist is a capable tool, but its per-call billing model means your monthly
              bill grows every time your phone rings — and every add-on feature comes with its own line item.
              Callacy takes a different approach: one flat, predictable price that covers answering, booking,
              and CRM sync, so a busy month never turns into a budgeting problem.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button onClick={() => scrollTo("comparison-table")} className="cursor-pointer rounded-lg bg-brand-600 px-6 py-3 font-bold text-white shadow-md shadow-brand-200 transition-all hover:translate-y-[-1.5px] hover:bg-brand-700">
                Compare features
              </button>
              <button onClick={() => scrollTo("pricing-section")} className="cursor-pointer rounded-lg border border-gray-200 bg-white px-6 py-3 font-bold text-gray-800 shadow-sm transition-all hover:translate-y-[-1.5px] hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:text-white">
                See pricing
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-start gap-x-10 gap-y-4 border-t border-gray-200 dark:border-white/10 pt-6">
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-smith-ai" title="Callacy vs Smith.ai" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-smith-ai" title="Callacy vs Smith.ai" heading="Share this page" />
            </div>

            <div className="pt-6">
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-gray-400">Key comparison focal points:</p>
              <div className="flex flex-wrap gap-2">
                {HERO_PILLS.map((pill) => (
                  <span key={pill} className="rounded-md border border-gray-200/80 bg-white px-3 py-1 text-xs font-medium text-gray-700 shadow-sm dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300">
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Head-to-head score card */}
          <div className="lg:col-span-5">
            <div className="group relative">
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-brand-600 to-red-500 opacity-25 blur-md transition duration-1000 group-hover:opacity-40" />
              <div className="relative rounded-2xl border border-gray-200/80 bg-white p-6 shadow-xl dark:border-gray-800 dark:bg-gray-950 sm:p-8">
                <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4 dark:border-gray-800">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">Head-to-head score</span>
                  <span className="rounded bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700">{PUBLISHED}</span>
                </div>

                <div className="overflow-hidden rounded-xl border border-gray-100 dark:border-gray-800">
                  <div className="grid grid-cols-3 bg-gray-50 text-[11px] font-bold uppercase tracking-wide text-gray-500 dark:bg-gray-900">
                    <span className="px-3 py-2" />
                    <span className="px-3 py-2 text-brand-700">Callacy</span>
                    <span className="px-3 py-2">Smith.ai</span>
                  </div>
                  {SCORE_ROWS.map((r) => (
                    <div key={r.label} className="grid grid-cols-3 border-t border-gray-100 text-xs dark:border-gray-800">
                      <span className="px-3 py-2.5 font-semibold text-gray-700 dark:text-gray-300">{r.label}</span>
                      <span className="px-3 py-2.5 font-medium text-gray-900 dark:text-gray-100">{r.callacy}</span>
                      <span className="px-3 py-2.5 text-gray-500">{r.smith}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-2 rounded-xl border border-gray-100 bg-gray-50 p-4 text-xs text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
                  <p className="flex items-center gap-1.5 font-bold text-gray-800 dark:text-gray-200">
                    <Scale className="h-4 w-4 text-brand-500" /> Review Highlights
                  </p>
                  <p>
                    Our editorial team compared published pricing structures, add-on fee schedules, and setup
                    workflows. Callacy wins on cost predictability and included features; Smith.ai's strength is
                    its live-agent hybrid network for complex handoffs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Smith.ai" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The core difference between Callacy and Smith.ai comes down to how you're billed. Smith.ai's AI Receptionist charges per call, with additional fees layered on top for scheduling, SMS alerts, call recording, and live-agent handoff. Callacy bundles these into one flat monthly price.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want predictable software costs, full automation without add-on fees, and fast self-serve setup. It's built for teams that want to know exactly what their phone answering will cost, regardless of how busy a month gets.</p>
          <p><b className="text-gray-900 dark:text-white">Smith.ai is generally better</b> for businesses that specifically need a large live-agent network for human handoff on complex or sensitive calls, and are willing to absorb per-call and add-on pricing to get it.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="smith" title="Smith.ai is best for:" items={SMITH_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Smith.ai" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" name="Callacy — Flat-Rate AI Automation"
            intro="A complete AI front-desk: answering, lead qualification, appointment booking, and CRM updates handled automatically, all under one predictable monthly price."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="smith" name="Smith.ai — AI + Live Agent Hybrid"
            intro="Combines an AI receptionist with an optional live-agent network, billed per call with additional charges for several individual features."
            items={SMITH_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy is an AI-powered phone answering platform designed to replace the unpredictability of usage-based receptionist billing with a flat, all-in price. It answers calls, qualifies leads, books appointments directly into your calendar, and syncs details into your CRM — without charging extra every time a feature gets used.</p>
          <p>The platform is built around the idea that a busy month shouldn't mean a surprise invoice. Whether call volume is light or heavy, the subscription price stays the same, which makes budgeting straightforward for owners who don't want to track per-call meters.</p>
          <p>Callacy also escalates to a human when a call genuinely needs one, so businesses aren't forced to choose between full automation and having an option for complex conversations.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm Callacy's current plan tiers and included usage directly on the pricing page, since feature bundling can vary slightly by plan.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built for automation-first businesses, so it's worth understanding where it differs from a hybrid, human-backed model.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="No built-in large live-agent bench" body="Callacy escalates to a human when needed, but it isn't built around a large network of live agents the way Smith.ai's hybrid model is. Businesses that specifically want a big bench of human agents on standby for every complex call should weigh this carefully." />
          <MiniPoint n={2} title="Best fit is automation-first workflows" body="Callacy is optimized for businesses comfortable with an AI-first front desk. Teams that want most calls routed to a human by default, rather than automated first, may prefer a more human-heavy model." />
        </div>
      </Section>

      {/* ── WHAT IS SMITH.AI ─────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Smith.ai?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Smith.ai's AI Receptionist product answers calls using an AI agent, with the option to hand off to one of its live agents for a per-call fee. It's positioned as a hybrid model — AI-first, with human backup available when needed.</p>
          <p>Smith.ai's pricing separates its core plan from many individual features. The self-service AI Receptionist plan starts near $95/month for a limited number of daily calls, and per-call rates apply on top of that. Additional charges apply for live-agent handoff, scheduling, SMS alerts, and call recording, and better rates typically require moving to higher guided-annual plans.</p>
          <p>Smith.ai is a well-known name in the space, particularly among law firms and larger service businesses that specifically need live-agent support and are prepared to manage a more complex, usage-based bill.</p>
        </div>
        <SuitedList title="Smith.ai is best suited for:" items={SMITH_SUITED} tone="smith" />
        <BuyerNote>Verify Smith.ai's current per-call rates, add-on fees, and annual-plan pricing directly with Smith.ai, since usage-based costs can shift quickly as call volume changes.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Smith.ai</h3>
        <div className="mt-5 space-y-4">
          {SMITH_LIMITATIONS.map((l, i) => (
            <div key={l.title} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950 sm:p-6">
              <h4 className="flex items-start gap-2 font-bold text-gray-900 dark:text-white">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[11px] font-bold text-white">{i + 1}</span>
                {l.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{l.body}</p>
              <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:bg-amber-950/30 dark:text-amber-400"><b>Example:</b> {l.example}</p>
              <p className="mt-3 text-sm font-semibold text-gray-800 dark:text-gray-200">{l.takeaway}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Smith.ai" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Smith.ai</th>
              </tr>
            </thead>
            <tbody>
              {CHECKLIST.map((r, i) => (
                <tr key={r.feature} className={i % 2 ? "bg-gray-50 dark:bg-gray-900/40" : "bg-white dark:bg-black"}>
                  <td className="px-4 py-3 font-medium text-gray-800 dark:text-gray-200">{r.feature}</td>
                  <td className="px-4 py-3 text-center"><MatrixCell value={r.callacy} /></td>
                  <td className="px-4 py-3 text-center"><MatrixCell value={r.smith} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[11px] text-gray-400">Pricing reflects publicly available information as of mid-2026. Verify current details with each provider.</p>
      </Section>

      {/* ── SIDE BY SIDE ─────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Side-by-Side" title="Category-by-Category Comparison" />
        <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Callacy</th>
                <th className="px-4 py-3 font-semibold">Smith.ai</th>
                <th className="px-4 py-3 font-semibold">Better Fit</th>
              </tr>
            </thead>
            <tbody>
              {SIDE_BY_SIDE.map((r, i) => (
                <tr key={r.cat} className={i % 2 ? "bg-gray-50 dark:bg-gray-900/40" : "bg-white dark:bg-black"}>
                  <td className="px-4 py-3 font-semibold text-gray-800 dark:text-gray-200">{r.cat}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{r.callacy}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{r.smith}</td>
                  <td className="px-4 py-3"><span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">{r.fit}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold"><Scale className="h-5 w-5 text-brand-600" /> Expert Matrix Analysis</h3>
          <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            The clearest distinction between Callacy and Smith.ai is billing philosophy. Callacy is built around the
            idea that automation should replace both the cost and unpredictability of manual reception — one flat
            price regardless of how busy the phone gets. Smith.ai's hybrid model offers a genuine advantage for
            businesses that specifically need a large live-agent bench, but that advantage is priced per call, with
            several core features billed as separate add-ons. Businesses should weigh how often they'd actually use
            live-agent handoff against what that access costs across a full year.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Flat-Rate AI vs Per-Call Billing" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Entry Price Isn't the Full Story", d: "Smith.ai's published starting price covers a limited number of calls per day. Once that volume is exceeded, per-call and overage charges apply on top of the base fee." },
            { t: "Add-Ons Change the Math", d: "Features like scheduling, SMS alerts, and call recording are billed individually on Smith.ai, which means the real monthly cost is often higher than the advertised starting price." },
            { t: "Verify Current Rates", d: "Pricing structures for both providers can change. Confirm current rates directly on each provider's pricing page before deciding." },
          ].map((p, i) => (
            <div key={p.t} className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
              <span className="font-mono text-xs font-bold text-brand-600">0{i + 1}</span>
              <h4 className="mt-2 font-bold text-gray-900 dark:text-white">{p.t}</h4>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{p.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-500 dark:bg-gray-900">
                <th className="px-4 py-3 font-semibold">Pricing Factor</th>
                <th className="px-4 py-3 font-semibold text-brand-700">Callacy Model</th>
                <th className="px-4 py-3 font-semibold">Smith.ai Model</th>
              </tr>
            </thead>
            <tbody>
              {PRICING_ROWS.map((r, i) => (
                <tr key={r.factor} className={i % 2 ? "bg-gray-50 dark:bg-gray-900/40" : "bg-white dark:bg-black"}>
                  <td className="px-4 py-3 font-semibold text-gray-800 dark:text-gray-200">{r.factor}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{r.callacy}</td>
                  <td className="px-4 py-3 text-gray-500">{r.smith}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 rounded-lg border-l-4 border-brand-500 bg-brand-50/60 px-4 py-3 text-xs italic text-gray-600 dark:bg-brand-950/20 dark:text-gray-400">
          "Pricing changes frequently. Always verify current pricing on each provider's official website before making a purchase decision."
        </p>

        {/* Cost estimator */}
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950 sm:p-8">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold"><Sliders className="h-5 w-5 text-brand-600" /> Interactive Cost Estimator</h3>
          <p className="mt-1 text-sm text-gray-500">Drag the slider to compare projected costs at different call volumes.</p>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-semibold text-gray-700 dark:text-gray-300">Inbound Calls</span>
              <span className="font-mono font-bold text-brand-600">{monthlyCalls} calls/month</span>
            </div>
            <input
              type="range" min={25} max={500} step={25}
              value={monthlyCalls}
              onChange={(e) => setMonthlyCalls(Number(e.target.value))}
              className="w-full accent-brand-600"
            />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-brand-200 bg-brand-50/50 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Callacy (Est)</span>
                <span className="rounded bg-brand-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Minute-based tiers</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-brand-700 dark:text-brand-400">$89<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Minute-based tiered plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89/month (Starter, if usage stays within 500 minutes)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Includes quoting, invoicing, and appointment automation by default.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Smith.ai (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Usage-based</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${smithCost}+<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">Base fee plus per-call charges; add-ons and overage can push costs higher as volume grows.</p>
            </div>
          </div>
          <p className="mt-4 text-[11px] text-gray-400">Estimates modeled from publicly available pricing as of mid-2026 for budgeting purposes only — verify current rates with each provider.</p>
        </div>
      </Section>

      {/* ── WHICH TO CHOOSE ──────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Decision Guide" title="Which One Should Your Business Choose?" />
        <div className="grid gap-5 md:grid-cols-2">
          {CHOOSE_CARDS.map((c) => (
            <div key={c.title} className={`rounded-2xl border p-6 ${c.brand === "callacy" ? "border-brand-200 bg-white dark:border-brand-900/40 dark:bg-gray-950" : "border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950"}`}>
              <h3 className="font-display text-lg font-bold tracking-tight">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{c.body}</p>
              <ul className="mt-4 space-y-2">
                {c.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${c.brand === "callacy" ? "text-brand-600" : "text-gray-400"}`} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <Section>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-red-500 to-pink-600 p-8 text-center md:p-14">
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready to Stop Paying Per Call?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Smith.ai charges per call, with add-on fees for the features most businesses actually need. Callacy
            bundles answering, booking, CRM sync, and notifications into one flat, predictable price — so a busy
            month never means a surprise bill.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Flat monthly pricing, no per-call charges", "Appointment booking and CRM sync included", "No add-on fees for scheduling, SMS, or recording", "Fast self-serve setup", "Escalates to a human when a call needs one"].map((x) => (
              <span key={x} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0" /> {x}</span>
            ))}
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white px-6 py-3 font-bold text-brand-700 shadow-lg transition hover:bg-white/90">Get Started with Callacy</a>
            <a href="/pricing" className="rounded-lg border border-white/50 bg-white/15 px-6 py-3 font-bold text-white backdrop-blur-sm transition hover:bg-white/25">View Callacy Pricing</a>
          </div>
        </div>
      </Section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="FAQs" title="Callacy vs Smith.ai: FAQs" />
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div key={f.q} className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{f.q}</span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && (
                <p className="border-t border-gray-100 px-5 py-4 text-sm leading-relaxed text-gray-600 dark:border-gray-800 dark:text-gray-400">{f.a}</p>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* ── FINAL VERDICT ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Final Verdict" title="Predictable AI vs Per-Call Hybrid" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Smith.ai solve the same core problem — missed calls — but with different pricing philosophies. Callacy is built for businesses that want full AI automation at one flat, predictable price with no add-on fees. Smith.ai offers a hybrid AI-plus-live-agent model, priced per call, aimed at businesses that specifically need human backup on demand.</p>
          <p>Choose Callacy when predictable costs, included features, and fast setup matter most. Choose Smith.ai when live-agent access is a non-negotiable requirement and your budget can absorb usage-based billing.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: estimate your monthly call volume, then price both models against that number — not just the advertised starting price.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best flat-rate AI answering for predictable, all-inclusive pricing.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Smith.ai</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best hybrid option for businesses that need a live-agent bench.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-smith-ai" />

      {/* ── DISCLOSURE ───────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Explore More" title="Compare Callacy With Other AI Phone Services" />
        <a
          href="/comparison/callacy-vs-dialzara"
          className="group flex items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white px-5 py-5 font-semibold text-gray-800 transition hover:border-brand-300 hover:text-brand-700 hover:shadow-sm dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200 dark:hover:border-brand-800 dark:hover:text-brand-400"
        >
          <span>Callacy vs Dialzara</span>
          <ArrowRight className="h-5 w-5 shrink-0 text-gray-400 transition group-hover:translate-x-1 group-hover:text-brand-600" />
        </a>
      </Section>

      <section className="bg-white px-4 py-8 dark:bg-black">
        <div className="mx-auto max-w-5xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-gray-500">
            <span>{PUBLISHED} · {AUTHOR}</span>
            <a href="/comparison" className="font-semibold text-brand-600 hover:text-brand-700">← Back to Comparisons</a>
          </div>
          <p className="border-t border-gray-100 pt-4 text-[10px] leading-relaxed text-gray-400 dark:border-gray-900">
            Pricing and features reflect publicly available information as of mid-2026 and may change. This comparison
            is for informational purposes only — verify current rates and terms directly with each provider before
            purchasing. All trademarks belong to their respective owners.
          </p>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

/* ── Small building blocks ──────────────────────────────────────────────── */

function Section({ children, tinted, id }: { children: ReactNode; tinted?: boolean; id?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 px-4 py-16 ${tinted ? "border-y border-gray-100 bg-gray-50/70 dark:border-gray-900 dark:bg-gray-950" : ""}`}>
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  );
}

function SectionHead({ eyebrow, title, icon }: { eyebrow: string; title: string; icon?: ReactNode }) {
  return (
    <div className="mb-8">
      <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-600">{eyebrow}</span>
      <h2 className="mt-1 flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
        {icon && <span className="text-brand-600">{icon}</span>}
        {title}
      </h2>
    </div>
  );
}

function BestForCard({ tone, title, items }: { tone: "callacy" | "smith"; title: string; items: string[] }) {
  return (
    <div className={`rounded-2xl border p-6 ${tone === "callacy" ? "border-brand-200 bg-brand-50/40 dark:border-brand-900/40 dark:bg-brand-950/20" : "border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950"}`}>
      <h3 className="font-bold text-gray-900 dark:text-white">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((x) => (
          <li key={x} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${tone === "callacy" ? "text-brand-600" : "text-gray-400"}`} />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

function GlanceCard({ tone, name, intro, items }: { tone: "callacy" | "smith"; name: string; intro: string; items: string[] }) {
  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
      <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${tone === "callacy" ? "bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"}`}>
        {tone === "callacy" ? <Zap className="h-3 w-3" /> : <UserCheck className="h-3 w-3" />}
        {tone === "callacy" ? "Flat-rate" : "Hybrid"}
      </span>
      <h3 className="mt-3 font-display text-lg font-bold tracking-tight">{name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{intro}</p>
      <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-gray-400">Key highlights</p>
      <ul className="mt-2 space-y-2">
        {items.map((x) => (
          <li key={x} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${tone === "callacy" ? "text-brand-600" : "text-gray-400"}`} />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SuitedList({ title, items, tone }: { title: string; items: string[]; tone: "callacy" | "smith" }) {
  return (
    <div className="mt-6">
      <h4 className="font-bold text-gray-900 dark:text-white">{title}</h4>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {items.map((x) => (
          <li key={x} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300">
            <Check className={`mt-0.5 h-4 w-4 shrink-0 ${tone === "callacy" ? "text-brand-600" : "text-gray-400"}`} />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

function BuyerNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-400">
      <b>Buyer Note:</b> {children}
    </p>
  );
}

function MiniPoint({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
      <h4 className="flex items-start gap-2 font-bold text-gray-900 dark:text-white">
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-900 text-[11px] font-bold text-white dark:bg-white dark:text-black">{n}</span>
        {title}
      </h4>
      <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{body}</p>
    </div>
  );
}
