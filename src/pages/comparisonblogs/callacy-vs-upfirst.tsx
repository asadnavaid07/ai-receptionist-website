import { useState, type ReactNode } from "react";
import {
  Sparkles, Scale, Check, X, Minus, DollarSign, Sliders,
  ChevronDown, ShieldCheck, Zap, UserCheck,
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useSEO } from "@/lib/seo";
import OtherComparisons from "./other-comparisons";
import ExploreAISummary from "@/components/blog/ExploreAISummary";
import SharePost from "@/components/blog/SharePost";

const PUBLISHED = "18 July 2026";
const AUTHOR = "Callacy Editorial";

const HERO_PILLS = [
  "Per-Call vs Per-Minute Billing",
  "Included Call Volume",
  "Front Desk vs Answering Tool",
  "Multilingual & Automation",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "AI call answering" },
  { label: "Billing", callacy: "Per-minute, published tiers", other: "Per-call, published tiers" },
  { label: "Setup", callacy: "About 30 minutes", other: "10–30 minutes" },
];

const CALLACY_BEST = [
  "Businesses with many short calls that shouldn't each cost a full \"call\" credit",
  "Teams that want quoting and invoicing generated from the call itself",
  "Owners who want workflows built in plain English, not configured manually",
];
const OTHER_BEST = [
  "Very low call volume businesses (under 30 calls a month)",
  "Businesses wanting the lowest possible advertised starting price",
  "Teams needing support across 35+ languages",
];

const CALLACY_HIGHLIGHTS = [
  "Per-minute pricing, so short calls cost less than long ones",
  "Quote and invoice automation included across plans",
  "Natural Language Workflow Automation for follow-ups and CRM updates",
  "Published pricing from pay-as-you-go through Enterprise",
  "White-label option for agencies at the Enterprise tier",
];
const OTHER_HIGHLIGHTS = [
  "Per-call pricing across four published tiers",
  "35+ supported languages on every plan",
  "Spam calls excluded from the billed call count",
  "Google Calendar, Outlook, and Clio scheduling integration",
  "14-day free trial, no credit card required",
];

const CALLACY_SUITED = [
  "Businesses with a mix of short and long calls wanting fair, per-minute billing",
  "Teams that want quoting and invoicing handled inside the call",
  "Owners who want workflows described once and automated",
  "Agencies wanting a white-label phone AI product",
  "Businesses in trades, healthcare, real estate, and similar service industries",
];
const OTHER_SUITED = [
  "Businesses making fewer than 30 real calls a month",
  "Teams wanting the lowest possible advertised starting price",
  "Businesses needing support across many languages beyond bilingual",
  "Law firms using Clio for scheduling",
  "Buyers who value a longer trial period before committing",
];

const OTHER_LIMITATIONS = [
  {
    title: "Per-call pricing charges the same for a 30-second call as a 10-minute one",
    body: "A quick question and a detailed intake conversation both use one call credit, even though they take very different amounts of AI time to handle.",
    example: "A business fielding several brief \"are you open today\" calls burns through its monthly call count just as fast as one handling longer, more valuable conversations.",
    takeaway: "Businesses with many short calls get less real value out of each included call.",
  },
  {
    title: "The Starter tier's 30 calls run out fast",
    body: "Once real call volume passes 30 in a month, overage charges of $1.50 per call apply, and moderate-volume businesses often need to move to Premium or Pro sooner than expected.",
    example: "A moderately busy month can push a business well past 30 calls, adding overage costs on top of the base subscription.",
    takeaway: "The advertised entry price only reflects very light usage.",
  },
  {
    title: "No confirmed quoting, invoicing, or workflow automation",
    body: "Public information on Upfirst covers scheduling, transcripts, and Zapier connections, but doesn't confirm quote generation, invoicing, or a natural-language workflow builder as part of the offering.",
    example: "A business wanting the AI to generate a quote directly from a call would need to build that separately through Zapier rather than have it built in.",
    takeaway: "Businesses wanting that functionality included should confirm directly with Upfirst.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 AI Call Handling", callacy: "yes", other: "yes" },
  { feature: "Billing Model", callacy: "Per-minute", other: "Per-call" },
  { feature: "Appointment Scheduling", callacy: "yes", other: "Google, Outlook, Clio" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Spam Handling", callacy: "Not disclosed", other: "Excluded from billed calls" },
  { feature: "Multilingual Support", callacy: "Configurable", other: "35+ languages, all plans" },
  { feature: "CRM Integration", callacy: "Professional tier+", other: "Zapier on all plans" },
  { feature: "White-Label / Agency Option", callacy: "Enterprise tier", other: "Not publicly confirmed" },
  { feature: "Free Trial", callacy: "1 month free (capped 90 min)", other: "14 days" },
];

const SIDE_BY_SIDE = [
  { cat: "Billing Fairness", callacy: "Pay for minutes actually used", other: "Every call costs the same, regardless of length", fit: "Callacy for short calls" },
  { cat: "Entry-Tier Volume", callacy: "500 minutes/month (Starter)", other: "30 calls/month (Starter)", fit: "Depends on call length" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Workflow Automation", callacy: "Natural language builder included", other: "Zapier-based, manual setup", fit: "Callacy for simplicity" },
  { cat: "Language Coverage", callacy: "Configurable", other: "35+ languages on every plan", fit: "Upfirst for breadth" },
  { cat: "Spam Handling", callacy: "Not disclosed", other: "Excluded from billed count", fit: "Upfirst, confirmed" },
  { cat: "Trial Length", callacy: "1 month, capped at 90 minutes", other: "14 days", fit: "Depends on preference" },
  { cat: "Agency / White-Label", callacy: "Available at Enterprise", other: "Not publicly confirmed", fit: "Callacy" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "$24.95/month, 30 calls included" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "$59.95/month, 90 calls included" },
  { factor: "Higher-tier pricing", callacy: "$249/month, 1,800 minutes included", other: "$159.95/month, 300 calls included" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "$1.50/call (Starter), $0.75/call (Pro)" },
  { factor: "Quote/invoice automation", callacy: "Included", other: "Not publicly confirmed" },
  { factor: "Best value fit", callacy: "Businesses with mixed call lengths wanting automation included", other: "Low-volume businesses with mostly longer calls" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if your calls vary in length",
    body: "You don't want a 30-second call and a 10-minute call costing the same amount.",
    points: ["Call lengths vary widely across your business", "You want quoting and invoicing generated during the call", "You want workflows automated without manual Zapier setup"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want a real front desk, not just answering",
    body: "You want the AI to move a lead forward, not just log a message.",
    points: ["Quote and invoice automation matters to your workflow", "You're an agency interested in a white-label option", "Predictable, published pricing helps you plan your budget"],
  },
  {
    brand: "other" as const,
    title: "Choose Upfirst if your call volume is low and calls run long",
    body: "Per-call billing works in your favor when calls are consistently longer.",
    points: ["You make fewer than 30 real calls a month", "Your calls tend to run long rather than short", "You want the lowest possible advertised starting price"],
  },
  {
    brand: "other" as const,
    title: "Choose Upfirst if you need broad language coverage today",
    body: "You serve callers across many different languages beyond bilingual support.",
    points: ["35+ language support matters to your customer base", "You want a longer 14-day trial before committing", "You already use Clio and want native scheduling integration"],
  },
];

const FAQS = [
  { q: "Is Upfirst cheaper than Callacy?", a: "For very low call volume with mostly longer calls, Upfirst's entry price can work out cheaper. For businesses with a mix of call lengths, Callacy's per-minute model is often fairer, since Upfirst charges the same per call regardless of length." },
  { q: "Does Callacy exclude spam calls from billing like Upfirst?", a: "This isn't publicly confirmed for Callacy at the time of this review. Upfirst does exclude spam and very short calls from its billed call count." },
  { q: "Does Upfirst support multiple languages?", a: "Yes, Upfirst supports 35+ languages on every plan. Callacy's language handling is configurable but not confirmed at that same breadth." },
  { q: "Can Callacy generate quotes and invoices during a call?", a: "Yes, quote and invoice automation is included across Callacy's plans, generated from information gathered on the call itself." },
  { q: "What happens if I exceed my plan's call or minute limit?", a: "On Upfirst, overage is billed per additional call, starting at $1.50 on the Starter plan. On Callacy, overage is billed per minute, at $0.12 on Starter and $0.10 on Professional." },
  { q: "Does Upfirst offer a longer free trial than Callacy?", a: "Yes, Upfirst offers a 14-day trial with no credit card. Callacy offers one month free, capped at 90 minutes of usage." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Upfirst's figures reflect publicly available plan information and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsUpfirst() {
  const [monthlyCalls, setMonthlyCalls] = useState(90);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Upfirst: Per-Minute vs Per-Call AI Answering",
    description:
      "Comparing Callacy and Upfirst? See how Callacy's per-minute front desk with quoting and invoicing compares to Upfirst's per-call AI answering tiers.",
    canonical: "https://callacy.com/comparison/callacy-vs-upfirst",
  });

  // Callacy shown at its $89 Starter tier (per-minute); Upfirst steps through its
  // published per-call tiers ($24.95 / $59.95 / $159.95 / $299).
  const callacyCost = "89";
  const upfirstCost = monthlyCalls <= 30 ? "24.95" : monthlyCalls <= 90 ? "59.95" : monthlyCalls <= 300 ? "159.95" : "299";

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-upfirst-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Upfirst</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs Upfirst:</span>
              <span className="block text-brand-600">Per-Minute Front Desk vs Per-Call Answering</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Upfirst is a solid AI answering service built around per-call pricing, which means a 30-second call and a
              10-minute call cost the same. Callacy takes a different approach. It's a complete front desk that answers,
              qualifies, books, quotes, and invoices, priced by the minute rather than by the call, so short calls
              don't quietly eat into your plan the same way.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-upfirst" title="Callacy vs Upfirst" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-upfirst" title="Callacy vs Upfirst" heading="Share this page" />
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
                    <span className="px-3 py-2">Upfirst</span>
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
                    Our editorial team compared Upfirst's published per-call tiers against Callacy's per-minute tiers
                    and included front-desk functionality. Callacy stands out for quoting, invoicing, and workflow
                    automation. Upfirst's strength is its longer free trial and broad language support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Upfirst" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The core difference is how each platform counts usage. Upfirst bills per call, so a quick question and a long, detailed conversation cost the same. Callacy bills per minute, so short calls use less of your plan. Callacy also goes further than answering. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from the call.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses with a mix of call lengths that want per-minute fairness, plus quoting and invoicing handled inside the call itself.</p>
          <p><b className="text-gray-900 dark:text-white">Upfirst may be worth considering</b> for businesses with very low, predictable call volume, mostly longer calls, and a preference for the longer 14-day trial.</p>
          <p>The right choice depends on your actual call pattern more than the advertised starting price.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Upfirst is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Upfirst" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="Per-minute front desk" name="Callacy — A Front Desk Priced by the Minute"
            intro="Callacy answers with natural conversation, qualifies the caller, books the appointment, and can build a quote or invoice from the call, with usage measured in minutes rather than flat per-call units."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Per-call answering" name="Upfirst — Per-Call AI Answering With Broad Language Support"
            intro="Upfirst answers calls, schedules appointments, and filters spam, billed by the number of calls handled rather than the time spent on them."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy exists because business owners kept describing the same problem. A plumber loses jobs he can't answer on a job site. A dental office watches calls go to voicemail during a full day. A solo attorney misses weekend intake requests. Every missed call walked straight to a competitor.</p>
          <p>Callacy answers with natural, unscripted conversation, not a menu. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from what was said on the call. That's the front desk part. Most AI answering tools stop at the message.</p>
          <p>Its Natural Language Workflow Automation lets a business describe a process in plain English, like what should happen after a missed call, and Callacy turns it into a live, multi-step workflow with calls, scheduling, follow-ups, and CRM updates. No developer needed.</p>
          <p>Setup takes about 30 minutes with a guided prompt generator. Most businesses go live the same day. Agencies can also access a white-label option at the Enterprise tier.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built around per-minute pricing and full front-desk automation, so it's worth knowing where a per-call model might suit a business better.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Very low, predictable call volume" body="A business making under 30 short calls a month might find a low per-call plan simpler to reason about than tracking minutes." />
          <MiniPoint n={2} title="Heavy need for niche language coverage" body="Callacy's language handling is configurable, but Upfirst's 35+ language support on every plan is broader out of the box for businesses serving many different language communities." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses that want automation built in and fair per-minute billing. It's less relevant for very low-volume businesses needing extensive niche language coverage today.</p>
      </Section>

      {/* ── WHAT IS UPFIRST ──────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Upfirst?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Upfirst is an AI answering service offering 24/7 call handling, call summaries, transcripts, transfers, appointment scheduling, text follow-up, spam filtering, Zapier workflows, and multilingual support across 35+ languages.</p>
          <p>Its pricing is per-call, spread across four tiers: Starter at $24.95/month for 30 calls, Premium at $59.95/month for 90 calls, Pro at $159.95/month for 300 calls, and Scale at $299/month for 600 calls. Overage on the Starter plan runs $1.50 per additional call, dropping to $0.75 on Pro. Spam calls and very short calls are excluded from the billed count, which is a genuine advantage over pure per-call models without that exclusion.</p>
          <p>Upfirst also offers a 14-day free trial with no credit card required, longer than many competitors, and integrates with Google Calendar, Outlook, and Clio for legal scheduling workflows.</p>
        </div>
        <SuitedList title="Upfirst is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Upfirst's current tier pricing, overage rates, and language coverage directly with the provider, since call-based plans can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Upfirst</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Upfirst is a reasonable option for low-volume businesses that value broad language support and a long trial. It becomes a harder fit once call volume grows, or deeper automation is needed.</p>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Upfirst" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Upfirst</th>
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
        <p className="mt-3 text-[11px] text-gray-400">✓ Included · Partial/Limited · Not disclosed. Pricing and feature details reflect publicly available information as of mid-2026. Verify current details with each provider.</p>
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
                <th className="px-4 py-3 font-semibold">Upfirst</th>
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
            Upfirst's per-call model is easy to understand, but it treats every call as equal regardless of length,
            which quietly disadvantages businesses with many short calls. Its excluded spam calls and broad language
            support are genuine strengths. Callacy's per-minute model reflects actual usage more fairly, and builds
            quoting, invoicing, and workflow automation into the same system rather than leaving them to Zapier
            configuration. Businesses with low, predictable call volume and multilingual needs may lean toward Upfirst.
            Businesses wanting fair billing and built-in automation typically find Callacy the more complete fit.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Per-Minute Fairness vs Per-Call Simplicity" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare Cost Per Minute of Actual Use, Not Just the Sticker Price", d: "Upfirst's $24.95 entry price looks cheaper than Callacy's $89 Starter plan, but it covers only 30 calls, regardless of length, while Callacy's Starter includes 500 minutes." },
            { t: "Overage Adds Up Differently", d: "Upfirst charges per additional call once the limit is hit. Callacy charges per additional minute, which scales more gently for a mix of short and long calls." },
            { t: "Verify Current Tier Pricing", d: "Plan structures and rates can change for either provider. Confirm current numbers directly on each pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Upfirst Model</th>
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
              type="range" min={25} max={500} step={5}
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
              <p className="mt-3 font-display text-3xl font-extrabold text-brand-700 dark:text-brand-400">${callacyCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Minute-based tiered plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89/month (Starter, if usage stays within 500 minutes)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Includes quoting, invoicing, and appointment automation by default.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Upfirst (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Per-call tiers</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">${upfirstCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Per-call tiered plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">$59.95/month (Premium, 90-call allowance)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Premium tier covers the call count but is not confirmed to include quoting or invoicing.</dd></div>
              </dl>
            </div>
          </div>
          <p className="mt-4 text-[11px] text-gray-400">Estimates modeled from publicly available pricing as of mid-2026 for budgeting purposes only. Verify current rates with each provider.</p>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Bills Fairly and Does More Than Answer?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Upfirst charges the same for a quick question as a long, detailed call, and doesn't confirm quoting,
            invoicing, or built-in workflow automation. Callacy bills by the minute, so short calls cost less, and
            handles the entire front-desk job, including quoting, invoicing, and automated follow-up, at published
            pricing you can compare directly.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Per-minute billing, fairer for a mix of call lengths", "Quote, invoice, and appointment automation included across plans", "Natural Language Workflow Automation, no developer required", "About 30 minutes to get set up and live", "White-label option available for agencies"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Upfirst: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="Per-Minute Front Desk vs Per-Call Answering" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Upfirst both offer capable AI call answering, but they measure usage differently. Upfirst charges per call, which is simple to understand but treats a short question and a long conversation as equal cost. Callacy charges per minute and builds quoting, invoicing, and workflow automation directly into the call, going beyond basic answering into full front-desk functionality.</p>
          <p>Choose Callacy when you want fair, usage-based billing and a system that does more than take a message. Choose Upfirst when your call volume is low, your calls tend to run long, and broad language coverage matters today.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: estimate your typical call length and volume, then compare both models against that real pattern rather than the advertised starting price.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best per-minute front desk with quoting, invoicing, and automation included.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Upfirst</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for low-volume businesses with longer calls and broad language needs.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-upfirst" />

      {/* ── DISCLOSURE ───────────────────────────────────────────────────── */}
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

function GlanceCard({ tone, badge, name, intro, items }: { tone: "callacy" | "other"; badge: string; name: string; intro: string; items: string[] }) {
  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
      <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${tone === "callacy" ? "bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"}`}>
        {tone === "callacy" ? <Zap className="h-3 w-3" /> : <UserCheck className="h-3 w-3" />}
        {badge}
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
