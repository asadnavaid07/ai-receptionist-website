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

const HERO_PILLS = ["Pricing Structure", "Minute Limits & Overages", "Language & Spam Coverage", "Workflow Fit"];

const SCORE_ROWS = [
  { label: "Model", callacy: "Flat, predictable AI automation", other: "Tiered, minute-based plans" },
  { label: "Billing", callacy: "Predictable", other: "Usage-based (overage fees)" },
  { label: "Setup", callacy: "Minutes", other: "Minutes" },
];

const CALLACY_BEST = [
  "Businesses with variable or growing call volume",
  "Teams that want a workflow with booking and CRM sync built in, not bolted on",
  "Owners who don't want to track minutes or manage plan upgrades",
];
const OTHER_BEST = [
  "Very low call volume that comfortably fits a base-tier minute allowance",
  "Businesses comfortable monitoring usage and upgrading tiers as needed",
  "Teams prioritizing a low advertised monthly starting price",
];

const CALLACY_HIGHLIGHTS = [
  "Flat pricing, not tied to minutes used",
  "No overage fees as call volume grows",
  "Booking and CRM sync included in the workflow",
  "Fast, simple setup",
  "Scales automatically during busy periods",
];
const OTHER_HIGHLIGHTS = [
  "Multiple pricing tiers by minute allowance",
  "Per-minute overage charges beyond included minutes",
  "Appointment booking and lead qualification included",
  "CRM integration varies by tier",
  "No native bilingual support or spam blocking at time of review",
];

const CALLACY_SUITED = [
  "Businesses with unpredictable or seasonal call volume",
  "Teams that want booking and CRM sync as part of the core workflow",
  "Owners who don't want to track minutes or manage overage risk",
  "Companies that want one plan instead of choosing between tiers",
  "Businesses that want fast setup without configuring minute allowances",
  "Teams prioritizing workflow consistency over a low advertised entry price",
];
const OTHER_SUITED = [
  "Businesses with very low, predictable monthly call volume",
  "Teams comfortable monitoring minute usage",
  "Owners who don't need bilingual support",
  "Businesses that don't require built-in spam filtering",
  "Teams willing to upgrade tiers as call volume grows",
  "Buyers prioritizing the lowest possible advertised starting price",
];

const OTHER_LIMITATIONS = [
  {
    title: "Minute limits can be used up quickly",
    body: "Even entry-tier plans include a limited number of monthly minutes. A moderately busy small business can exceed that allowance well before the month ends, triggering per-minute overage charges.",
    example: "A business fielding a steady stream of calls averaging a few minutes each can burn through a base-tier minute allowance in a matter of weeks, not months.",
    takeaway: "The busier your business gets, the more a minute-based plan can work against your budget.",
  },
  {
    title: "Feature access varies by tier",
    body: "Certain capabilities — like fuller CRM integration — are more available on higher tiers, which means the entry-level price doesn't necessarily reflect the cost of the feature set most businesses actually want.",
    example: "A business wanting robust CRM integration alongside answering may need to move up from the base tier to get it.",
    takeaway: "It's worth comparing the tier that has the features you need, not just the lowest advertised price.",
  },
  {
    title: "No native bilingual support or spam blocking (at time of review)",
    body: "Businesses serving Spanish-speaking callers, or those dealing with frequent robocalls and spam, don't have those needs addressed natively within Dialzara's plans.",
    example: "A business where a meaningful share of callers prefer Spanish may find those calls handled less effectively without native bilingual detection.",
    takeaway: "For businesses where language coverage or spam filtering matters, this is worth testing directly before committing.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 AI Answering", callacy: "yes", other: "yes" },
  { feature: "Flat Monthly Pricing", callacy: "yes", other: "no" },
  { feature: "Unlimited-Style Usage", callacy: "yes", other: "no" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Lead Qualification", callacy: "yes", other: "yes" },
  { feature: "CRM Sync", callacy: "Included", other: "Varies by tier" },
  { feature: "Bilingual Support", callacy: "yes", other: "Not available" },
  { feature: "Spam Blocking", callacy: "yes", other: "Not available" },
  { feature: "Call Transcripts", callacy: "yes", other: "Not available" },
  { feature: "Overage Fees", callacy: "None", other: "Per-minute overage" },
];

const SIDE_BY_SIDE = [
  { cat: "Pricing Model", callacy: "Flat monthly workflow pricing", other: "Tiered plans with per-minute overage", fit: "Callacy for predictability" },
  { cat: "Volume Flexibility", callacy: "Consistent price regardless of volume", other: "Cost rises with usage", fit: "Callacy for growing volume" },
  { cat: "Bilingual Coverage", callacy: "Included", other: "Not available (at time of review)", fit: "Callacy" },
  { cat: "Spam Filtering", callacy: "Included", other: "Not available (at time of review)", fit: "Callacy" },
  { cat: "Call Transcripts", callacy: "Included", other: "Not available (at time of review)", fit: "Callacy" },
  { cat: "CRM Integration", callacy: "Included in workflow", other: "Varies by tier", fit: "Callacy for simplicity" },
  { cat: "Entry Price (very low volume)", callacy: "Flat rate", other: "Lowest tier may appear cheaper", fit: "Depends on volume" },
  { cat: "Best-Fit Buyer", callacy: "Growing or variable-volume businesses", other: "Very light, stable call volume", fit: "Depends on call pattern" },
];

const PRICING_ROWS = [
  { factor: "Pricing model", callacy: "Flat monthly workflow price", other: "Tiered plans by minute allowance" },
  { factor: "Entry-level fee", callacy: "Predictable flat fee", other: "Lower base tier, limited minutes" },
  { factor: "Usage risk", callacy: "Low — flat pricing", other: "High once minutes are exceeded" },
  { factor: "Overage risk", callacy: "None", other: "Per-minute overage on every tier" },
  { factor: "Bilingual cost", callacy: "Included", other: "Not available (at time of review)" },
  { factor: "Best value fit", callacy: "Growing or variable call volume", other: "Very light, stable call volume" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if your call volume varies",
    body: "Seasonal demand, marketing campaigns, or simple month-to-month unpredictability shouldn't mean a changing bill. Flat pricing keeps your workflow cost the same regardless of volume.",
    points: ["Call volume fluctuates month to month", "You don't want to track minutes or manage overage risk", "Booking and CRM sync should be part of the workflow, not add-ons"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if language coverage or spam filtering matters",
    body: "Native bilingual support and spam blocking are built into the workflow rather than absent or tier-gated.",
    points: ["You serve Spanish-speaking callers", "Robocalls and spam are eating into staff time", "You want full call transcripts for every conversation"],
  },
  {
    brand: "other" as const,
    title: "Choose Dialzara if your call volume is very light and stable",
    body: "A low, predictable number of monthly calls may comfortably fit within a base-tier minute allowance.",
    points: ["Call volume is consistently low", "You're comfortable monitoring minutes and upgrading tiers if needed", "Bilingual support and spam blocking aren't required"],
  },
  {
    brand: "other" as const,
    title: "Choose Dialzara if you want to start small and scale tiers",
    body: "Some businesses prefer choosing a plan sized to current volume and moving up manually as needs grow.",
    points: ["You want to size your plan precisely to known usage", "Monthly billing fits your budgeting style", "You don't need CRM sync included by default"],
  },
];

const FAQS = [
  { q: "Is Callacy cheaper than Dialzara?", a: "It depends on your call volume. Dialzara's lowest tier may look cheaper for very light usage, but per-minute overage charges apply once included minutes are exceeded — and moderate call volume can quickly push costs past Callacy's flat rate. Callacy's price stays the same regardless of volume." },
  { q: "What happens if I exceed Dialzara's minute limit?", a: "Dialzara charges a per-minute overage fee once a plan's included minutes are used up, on top of the base subscription price for that tier." },
  { q: "Does Callacy have the same AI capability as Dialzara?", a: "Both platforms use modern conversational AI for call answering, appointment booking, and lead qualification. The meaningful differences are in pricing structure and included features like bilingual support, spam blocking, and transcripts." },
  { q: "Does Dialzara offer bilingual support?", a: "At the time of this review, Dialzara did not offer native English/Spanish bilingual support. Confirm current availability directly with Dialzara, as offerings can change." },
  { q: "Which is better for a growing business?", a: "Callacy, since flat pricing means growing call volume doesn't trigger overage fees or require moving to a higher-priced tier." },
  { q: "Does Callacy include call transcripts?", a: "Yes, Callacy provides call detail records as part of the standard workflow." },
  { q: "Is there a free trial?", a: "Check Callacy's current pricing page for trial availability and terms, as offerings can be updated over time." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsDialzara() {
  const [monthlyCalls, setMonthlyCalls] = useState(100);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Dialzara: AI Receptionist Comparison (2026)",
    description:
      "Comparing Callacy and Dialzara AI receptionists? See how flat-rate pricing compares to Dialzara's tiered, minute-based plans. Compare features, cost, and fit.",
    canonical: "https://callacy.com/comparison/callacy-vs-dialzara",
  });

  // Callacy flat vs Dialzara tiered minutes (base tier + likely overage) — modeled from published pricing.
  const callacyCost = 209;
  const dialzaraLow = Math.round(75 + monthlyCalls * 0.24);
  const dialzaraHigh = Math.round(75 + monthlyCalls * 0.62);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-dialzara-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Dialzara</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Dialzara:</span>
              <span className="block text-brand-600">Which AI Assistant Actually Fits Your Workflow?</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Dialzara has built a strong presence in the AI receptionist space with tiered, minute-based plans.
              But once you look past the entry price and into how minutes, overages, and features are actually
              structured, the real cost — and the real fit for your workflow — can look very different. This guide
              compares Callacy and Dialzara on pricing, features, and day-to-day usability.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-dialzara" title="Callacy vs Dialzara" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-dialzara" title="Callacy vs Dialzara" heading="Share this page" />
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
                    <span className="px-3 py-2">Dialzara</span>
                  </div>
                  {SCORE_ROWS.map((r) => (
                    <div key={r.label} className="grid grid-cols-3 border-t border-gray-100 text-xs dark:border-gray-800">
                      <span className="px-3 py-2.5 font-semibold text-gray-700 dark:text-gray-300">{r.label}</span>
                      <span className="px-3 py-2.5 font-medium text-gray-900 dark:text-gray-100">{r.callacy}</span>
                      <span className="px-3 py-2.5 text-gray-500">{r.other}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-2 rounded-xl border border-gray-100 bg-gray-50 p-4 text-xs text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
                  <p className="flex items-center gap-1.5 font-bold text-gray-800 dark:text-gray-200">
                    <Scale className="h-4 w-4 text-brand-500" /> Review Highlights
                  </p>
                  <p>
                    Our editorial team reviewed published plan tiers, minute allowances, and overage structures.
                    Callacy stands out for predictable pricing and included automation; Dialzara's tiered plans can
                    suit very light call volume but grow costly as usage increases.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Dialzara" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The real difference between Callacy and Dialzara isn't AI quality — both use modern conversational AI for answering, booking, and lead capture. The difference is how you pay for it, and how much falls into your workflow versus getting billed separately.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want one predictable price covering answering, booking, and CRM sync, without watching a minute counter or budgeting for overage charges as call volume grows.</p>
          <p><b className="text-gray-900 dark:text-white">Dialzara is generally better</b> for very light call volume — occasional callers, low monthly minutes — where a low entry-tier price may cover usage without triggering overage fees.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Dialzara is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Dialzara" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" name="Callacy — Flat-Rate AI Workflow Automation"
            intro="Built to handle your entire front-desk workflow — answering, qualifying, booking, and syncing to your CRM — under one flat, predictable price that doesn't shift with call volume."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" name="Dialzara — Tiered, Minute-Based AI Answering"
            intro="Offers multiple plan tiers, each with a set number of included minutes per month, plus per-minute overage charges once that allowance is used up."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy is an AI-powered phone answering and workflow platform designed around one principle: your bill shouldn't change just because your business gets busier. It answers calls, qualifies leads, books appointments directly into your calendar, and updates your CRM — all included in a flat monthly workflow, with no minute counter running in the background.</p>
          <p>Rather than gating features behind higher tiers or charging extra once usage crosses a threshold, Callacy is built so the workflow stays consistent whether call volume is light or during a seasonal spike. That consistency is particularly useful for businesses that can't predict month-to-month call volume in advance.</p>
          <p>Callacy also escalates to a human when a conversation genuinely calls for one, so the workflow isn't limited to scripted automation alone.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm Callacy's current plan details and included usage directly on the pricing page, since feature bundling can vary slightly by plan.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built for consistent, flat-rate automation, so it's worth understanding where a tiered, pay-for-what-you-use model might appeal more.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Very light call volume may not need a flat plan" body="If your business receives only a handful of calls a month, a minute-based entry tier could technically cost less on paper — though it comes with the tradeoff of tracking usage." />
          <MiniPoint n={2} title="No plan-hopping for occasional heavy months" body="Callacy's flat model means you're not choosing between tiers based on expected volume. Businesses that prefer to size their plan precisely to a known, stable call volume may want to compare that approach directly." />
        </div>
      </Section>

      {/* ── WHAT IS DIALZARA ─────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Dialzara?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Dialzara is an AI receptionist platform offered across multiple pricing tiers — typically a Lite, Pro, and Plus structure — each including a set number of monthly minutes. Once a plan's included minutes are used, additional usage is billed at a per-minute overage rate.</p>
          <p>Dialzara's core capabilities include AI call answering, appointment booking, and lead qualification, with CRM integration and other features varying by tier. Its pricing is structured to let very light users start at a lower monthly cost, with the expectation that heavier users move up to higher tiers.</p>
          <p>At the time of this review, Dialzara did not offer native bilingual (English/Spanish) support or built-in spam call blocking, and call transcripts were not included at any tier — details worth confirming directly with Dialzara, since offerings can change.</p>
        </div>
        <SuitedList title="Dialzara is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Dialzara's current tier pricing, included minutes, overage rates, and feature availability directly with Dialzara, since minute-based plans can change the real cost quickly as usage grows.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Dialzara</h3>
        <div className="mt-5 space-y-4">
          {OTHER_LIMITATIONS.map((l, i) => (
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
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Dialzara" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Dialzara</th>
              </tr>
            </thead>
            <tbody>
              {CHECKLIST.map((r, i) => (
                <tr key={r.feature} className={i % 2 ? "bg-gray-50 dark:bg-gray-900/40" : "bg-white dark:bg-black"}>
                  <td className="px-4 py-3 font-medium text-gray-800 dark:text-gray-200">{r.feature}</td>
                  <td className="px-4 py-3 text-center"><MatrixCell value={r.callacy} /></td>
                  <td className="px-4 py-3 text-center"><MatrixCell value={r.other} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[11px] text-gray-400">Pricing and feature details reflect publicly available information as of mid-2026. Verify current details with each provider.</p>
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
                <th className="px-4 py-3 font-semibold">Dialzara</th>
                <th className="px-4 py-3 font-semibold">Better Fit</th>
              </tr>
            </thead>
            <tbody>
              {SIDE_BY_SIDE.map((r, i) => (
                <tr key={r.cat} className={i % 2 ? "bg-gray-50 dark:bg-gray-900/40" : "bg-white dark:bg-black"}>
                  <td className="px-4 py-3 font-semibold text-gray-800 dark:text-gray-200">{r.cat}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{r.callacy}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{r.other}</td>
                  <td className="px-4 py-3"><span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700 dark:bg-brand-950/40 dark:text-brand-400">{r.fit}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
          <h3 className="flex items-center gap-2 font-display text-lg font-bold"><Scale className="h-5 w-5 text-brand-600" /> Expert Matrix Analysis</h3>
          <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            The core tradeoff between Callacy and Dialzara is how each handles growth. Dialzara's tiered, minute-based
            structure can look attractive for a business with very light, predictable call volume — but the moment
            usage grows even modestly, per-minute overage charges and tier upgrades start changing the real monthly
            cost. Callacy's flat pricing is built specifically to remove that variable: the workflow — answering,
            booking, CRM sync — stays the same price whether a month is quiet or unusually busy. Businesses should
            map their actual call pattern, not just the advertised entry price, against both models before deciding.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Flat Workflow Pricing vs Tiered Minutes" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "The Entry Tier Rarely Tells the Full Story", d: "Dialzara's lowest tier includes a limited number of monthly minutes. Businesses that exceed that allowance — which can happen faster than expected — move into overage pricing or a higher tier." },
            { t: "Overage Charges Compound With Volume", d: "Per-minute overage fees mean the more your business grows, the more a minute-based plan can cost relative to a flat-rate alternative." },
            { t: "Verify Current Tier Details", d: "Plan structures, minute allowances, and overage rates can change. Confirm current pricing directly on each provider's pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Dialzara Model</th>
              </tr>
            </thead>
            <tbody>
              {PRICING_ROWS.map((r, i) => (
                <tr key={r.factor} className={i % 2 ? "bg-gray-50 dark:bg-gray-900/40" : "bg-white dark:bg-black"}>
                  <td className="px-4 py-3 font-semibold text-gray-800 dark:text-gray-200">{r.factor}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{r.callacy}</td>
                  <td className="px-4 py-3 text-gray-500">{r.other}</td>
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
                <span className="font-bold text-gray-900 dark:text-white">Dialzara (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Tiered + overage</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${dialzaraLow}–${dialzaraHigh}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">Moderate volume can push usage past the base tier's included minutes, adding per-minute overage charges.</p>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Workflow That Doesn't Change With Your Call Volume?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Dialzara's tiered, minute-based plans mean your cost can shift as soon as call volume grows past your
            tier's allowance. Callacy bundles answering, booking, CRM sync, bilingual support, spam filtering, and
            full call transcripts into one flat, predictable price — so your workflow doesn't change, no matter how
            busy you get.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Flat monthly pricing, no minute limits or overage fees", "Bilingual support and spam blocking included", "Full call transcripts for every conversation", "Booking and CRM sync built into the workflow", "Fast setup, no tier-picking required"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Dialzara: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="Flat Workflow Pricing vs Tiered Minutes" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Dialzara both use modern AI to answer calls, qualify leads, and book appointments — the real difference is in how the pricing model behaves as your business changes. Callacy is built around one flat, predictable price that doesn't shift with call volume, with bilingual support, spam filtering, and CRM sync included as part of the core workflow. Dialzara's tiered, minute-based plans can suit very light, stable call volume, but overage fees and tier upgrades change the math quickly as usage grows.</p>
          <p>Choose Callacy when you want a workflow that stays consistent regardless of volume. Choose Dialzara when your call volume is low, predictable, and comfortably fits a base-tier minute allowance.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: estimate your actual monthly call volume and minutes, then compare that number against both pricing models — not just the lowest advertised starting price.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best flat-rate AI workflow for predictable, all-inclusive pricing.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Dialzara</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for very light, stable call volume on a tiered plan.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-dialzara" />

      {/* ── DISCLOSURE ───────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Explore More" title="Compare Callacy With Other AI Phone Services" />
        <a
          href="/comparison/callacy-vs-smith-ai"
          className="group flex items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white px-5 py-5 font-semibold text-gray-800 transition hover:border-brand-300 hover:text-brand-700 hover:shadow-sm dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200 dark:hover:border-brand-800 dark:hover:text-brand-400"
        >
          <span>Callacy vs Smith.ai</span>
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

function BestForCard({ tone, title, items }: { tone: "callacy" | "other"; title: string; items: string[] }) {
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

function GlanceCard({ tone, name, intro, items }: { tone: "callacy" | "other"; name: string; intro: string; items: string[] }) {
  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
      <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${tone === "callacy" ? "bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"}`}>
        {tone === "callacy" ? <Zap className="h-3 w-3" /> : <UserCheck className="h-3 w-3" />}
        {tone === "callacy" ? "Flat-rate" : "Tiered"}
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

function SuitedList({ title, items, tone }: { title: string; items: string[]; tone: "callacy" | "other" }) {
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
