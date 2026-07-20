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

const PUBLISHED = "20 July 2026";
const AUTHOR = "Callacy Editorial";

const HERO_PILLS = [
  "Minute Allowance Reality",
  "Overage Exposure",
  "Front Desk vs Answering Tool",
  "Language & CRM Depth",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "AI call answering" },
  { label: "Billing", callacy: "Per-minute, published tiers", other: "Per-minute, tiered plans" },
  { label: "Setup", callacy: "About 30 minutes", other: "Not publicly disclosed" },
];

const CALLACY_BEST = [
  "Businesses getting more than a call or two a day",
  "Teams that want quoting and invoicing generated from the call",
  "Owners who want a minute allowance that matches real usage",
];
const OTHER_BEST = [
  "Very low call volume businesses comfortable with 60 minutes a month",
  "Teams needing language support beyond English and Spanish",
  "Businesses already using Calendly or Square for scheduling",
];

const CALLACY_HIGHLIGHTS = [
  "500 minutes included on the Starter tier",
  "Quote and invoice automation included across plans",
  "Natural Language Workflow Automation for follow-ups and CRM updates",
  "Published pricing from pay-as-you-go through Enterprise",
  "White-label option for agencies at the Enterprise tier",
];
const OTHER_HIGHLIGHTS = [
  "Starter plan includes 60 minutes a month",
  "Overage charges apply once that allowance is used",
  "Multi-language support beyond English and Spanish",
  "Calendar integrations with Google Calendar, Calendly, and Square",
  "Zapier integration for custom workflows",
];

const CALLACY_SUITED = [
  "Businesses getting daily or near-daily call volume",
  "Teams that want quoting and invoicing handled inside the call",
  "Owners who want workflows described once and automated",
  "Agencies wanting a white-label phone AI product",
  "Businesses in trades, healthcare, real estate, and similar service industries",
];
const OTHER_SUITED = [
  "Businesses with very light, occasional call volume",
  "Teams needing multi-language support beyond bilingual",
  "Businesses already using Google Calendar, Calendly, or Square",
  "Companies wanting Zapier-based custom workflow connections",
  "Buyers comfortable monitoring minutes and managing potential overage",
];

const OTHER_LIMITATIONS = [
  {
    title: "The Starter plan's 60 minutes disappear fast",
    body: "At typical call lengths, 60 minutes covers roughly 12 to 20 calls a month, less than one call per business day. A moderately busy plumber or contractor can burn through that allowance in the first week.",
    example: "A business receiving five calls a day at 3 minutes each would use 60 minutes in about four business days, well before the month is halfway done.",
    takeaway: "Overage charges apply for the rest of the month once that happens.",
  },
  {
    title: "Overage exposure applies on both published tiers",
    body: "Both Starter and Pro carry overage charges once minutes run out, meaning even upgrading doesn't fully remove the risk of an unpredictable bill during a busy stretch.",
    example: "A seasonal spike in calls can push a business past its Pro-tier allowance too, adding overage costs on top of the higher base price.",
    takeaway: "Businesses with variable call volume carry ongoing budget risk on either tier.",
  },
  {
    title: "No confirmed quoting, invoicing, or workflow automation",
    body: "Welco's public feature list covers answering, booking, transcripts, and SMS follow-up, but doesn't confirm quote generation, invoicing, or a natural-language workflow builder as part of the offering.",
    example: "A business wanting the AI to generate a quote directly from a call would need to build that separately through Zapier rather than have it included.",
    takeaway: "Businesses wanting that functionality built in should confirm directly with Welco.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 AI Call Handling", callacy: "yes", other: "yes" },
  { feature: "Starter Tier Minutes", callacy: "500 min/month", other: "60 min/month" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "SMS Follow-Up", callacy: "Configurable", other: "yes" },
  { feature: "Multi-Language Support", callacy: "Configurable", other: "Broader, beyond bilingual" },
  { feature: "CRM Integration", callacy: "Professional tier+", other: "Zapier-based" },
  { feature: "Overage Rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "Applies on Starter and Pro" },
  { feature: "White-Label / Agency Option", callacy: "Enterprise tier", other: "Not publicly confirmed" },
];

const SIDE_BY_SIDE = [
  { cat: "Entry-Tier Volume", callacy: "500 minutes/month (Starter)", other: "60 minutes/month (Starter)", fit: "Callacy for real usage" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Workflow Automation", callacy: "Natural language builder included", other: "Zapier-based, manual setup", fit: "Callacy for simplicity" },
  { cat: "Language Coverage", callacy: "Configurable", other: "Broader, multi-language", fit: "Welco for range" },
  { cat: "Calendar Integrations", callacy: "Native booking included", other: "Google Calendar, Calendly, Square", fit: "Depends on existing stack" },
  { cat: "Overage Risk", callacy: "Lower, gradual per-minute rate", other: "Applies on both tiers", fit: "Callacy" },
  { cat: "Agency / White-Label", callacy: "Available at Enterprise", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Best-Fit Buyer", callacy: "Businesses with steady daily call volume", other: "Very light or occasional call volume", fit: "Depends on volume" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "$39/month, 60 minutes included" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "$99/month, larger minute allowance" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "Applies on both Starter and Pro" },
  { factor: "Quote/invoice automation", callacy: "Included", other: "Not publicly confirmed" },
  { factor: "Best value fit", callacy: "Businesses with steady, real call volume", other: "Businesses with very light, occasional calls" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if your business gets daily calls",
    body: "You don't want to run out of minutes by the first week of the month.",
    points: ["You receive more than a call or two a day", "You want quoting and invoicing generated during the call", "You want workflows automated without manual Zapier setup"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want a real front desk, not just answering",
    body: "You want the AI to move a lead forward, not just log a message.",
    points: ["Quote and invoice automation matters to your workflow", "You're an agency interested in a white-label option", "Predictable, published pricing helps you plan your budget"],
  },
  {
    brand: "other" as const,
    title: "Choose Welco if your call volume is genuinely light",
    body: "You're comfortable with a plan built around occasional, short calls.",
    points: ["You receive well under an hour of call time a month", "You want SMS follow-up and transcripts as standard features", "You're fine monitoring minutes and managing potential overage"],
  },
  {
    brand: "other" as const,
    title: "Choose Welco if you need broader language coverage or specific calendar tools",
    body: "Your business already runs on Calendly or Square, or serves customers across several languages.",
    points: ["Multi-language support beyond bilingual matters to your customer base", "You want native Calendly or Square integration", "Zapier-based custom workflows fit how your team already operates"],
  },
];

const FAQS = [
  { q: "Is Welco cheaper than Callacy?", a: "On paper, Welco's $39/month Starter price is lower than Callacy's $89/month Starter plan. But Welco's 60-minute allowance covers far less real call volume than Callacy's 500 minutes, so the effective cost per usable call often favors Callacy once overage is factored in." },
  { q: "How many calls does Welco's Starter plan actually cover?", a: "At typical call lengths of 3 to 5 minutes, 60 minutes works out to roughly 12 to 20 calls a month, less than one call per business day." },
  { q: "Does Callacy support multiple languages like Welco?", a: "Callacy's language handling is configurable, though Welco's published range extends further beyond bilingual support. Businesses with broad language needs should compare both directly." },
  { q: "Can Callacy generate quotes and invoices during a call?", a: "Yes, quote and invoice automation is included across Callacy's plans, generated from information gathered on the call itself." },
  { q: "Does Welco charge overage fees on its Pro plan too?", a: "Yes, overage charges apply on both Welco's Starter and Pro tiers once the included minutes are used." },
  { q: "Does Welco integrate with Calendly and Square?", a: "Yes, Welco offers calendar integrations with Google Calendar, Calendly, and Square, along with Zapier for custom workflow connections." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Welco's figures reflect publicly available plan information and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsWelco() {
  const [monthlyCalls, setMonthlyCalls] = useState(100);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs Welco: AI Voice vs SMS Automation Platform",
    description:
      "Comparing Callacy and Welco? See how Callacy's 500-minute Starter tier with quoting and invoicing compares to Welco's tight 60-minute entry plan.",
    canonical: "https://callacy.com/comparison/callacy-vs-welco",
  });

  // Callacy shown at its $89 Starter tier (500 minutes). Welco's 60-minute Starter
  // only covers very light volume, so anything real lands on Pro plus overage.
  const callacyCost = "89";
  const welcoCost = monthlyCalls <= 20 ? "39" : "99+";

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-welco-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Welco</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Welco:</span>
              <span className="block text-brand-600">A Workable Allowance vs a Tight Starter Cap</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Welco answers calls, books appointments, and sends follow-up texts, and does it competently. The catch
              shows up fast on the entry plan: 60 minutes a month, which is barely enough for a call or two a day
              before overage kicks in. Callacy works differently. It's a complete front desk that answers, qualifies,
              books, and can generate a quote or invoice from the call itself, priced by the minute with room to
              actually use it.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-welco" title="Callacy vs Welco" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-welco" title="Callacy vs Welco" heading="Share this page" />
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
                    <span className="px-3 py-2">Welco</span>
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
                    Our editorial team compared Welco's published Starter and Pro tiers against Callacy's minute-based
                    pricing and included front-desk functionality. Callacy stands out for a workable entry-tier minute
                    allowance and built-in automation. Welco's strength is its multi-language range and calendar
                    integration options.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Welco" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The gap between Callacy and Welco shows up in the numbers, not the pitch. Welco's Starter plan includes 60 minutes a month, which works out to roughly one short call a day before overage charges apply. Callacy's Starter plan includes 500 minutes, enough room for real call volume without hitting a wall in the first week. Callacy also goes further than answering, generating quotes and invoices directly from what's discussed on the call.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that get more than a handful of calls a week and want an entry-tier plan that actually covers real usage, plus quoting and invoicing built into the call itself.</p>
          <p><b className="text-gray-900 dark:text-white">Welco may be worth considering</b> for businesses with very light call volume that specifically want its broader language options or its Calendly and Square calendar integrations.</p>
          <p>The right choice depends on your real weekly call count more than the advertised monthly price.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Welco is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Welco" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="Front desk, real volume" name="Callacy — A Front Desk Sized for Real Call Volume"
            intro="Callacy answers with natural conversation, qualifies the caller, books the appointment, and can build a quote or invoice from the call, with a Starter tier minute allowance built for actual daily use rather than a handful of calls a week."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Tight entry-tier cap" name="Welco — AI Answering With a Tight Entry-Tier Cap"
            intro="Welco answers calls, books appointments, and sends SMS follow-ups, with a Starter plan minute allowance that's thin for anything beyond occasional calls."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy was built after talking to business owners who kept describing the same problem in different words. A plumber loses jobs he can't answer on a job site. A dental office watches calls go to voicemail during a full day. A solo attorney misses weekend intake requests. Every missed call walked straight to a competitor, and none of them had time for a plan that ran out of minutes by the second week.</p>
          <p>Callacy answers with natural, unscripted conversation, not a menu. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from what was said on the call. That's the front desk part. Most AI answering tools stop at the message.</p>
          <p>Its Natural Language Workflow Automation lets a business describe a process in plain English, like what should happen after a missed call, and Callacy turns it into a live, multi-step workflow with calls, scheduling, follow-ups, and CRM updates. No developer needed.</p>
          <p>Setup takes about 30 minutes with a guided prompt generator. Most businesses go live the same day. Agencies can also access a white-label option at the Enterprise tier.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built around a workable minute allowance and full front-desk automation, so it's worth knowing where Welco's approach might suit a business better.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Very light, occasional call volume" body="A business fielding only a handful of calls a week might not need more than Welco's 60-minute Starter cap, even with its overage exposure." />
          <MiniPoint n={2} title="Needs language support beyond bilingual" body="Welco's multi-language range extends further than Callacy's standard bilingual configuration. Businesses serving customers across several languages should compare both directly." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses with steady, real call volume that want automation built in. It's less relevant for very low-volume businesses whose calls rarely add up to more than an hour a month.</p>
      </Section>

      {/* ── WHAT IS WELCO ────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Welco?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Welco is an AI receptionist that answers incoming calls, books appointments, and sends SMS follow-ups to callers, with call transcripts and summaries included. It also offers calendar integrations with Google Calendar, Calendly, and Square, along with Zapier connectivity for custom workflows and multi-language support beyond English and Spanish.</p>
          <p>Its pricing runs on two published tiers. The Starter plan is $39/month with 60 minutes included, and the Pro plan is $99/month with a larger minute allowance. Overage charges apply on both tiers once the included minutes are used. At roughly 3 to 5 minutes per average business call, 60 minutes covers somewhere between 12 and 20 calls a month, less than one call per business day.</p>
          <p>For businesses with genuinely low call volume, or those that specifically need Welco's calendar or language options, this structure can work fine. For anything close to typical small-business call volume, the Starter allowance runs out fast.</p>
        </div>
        <SuitedList title="Welco is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Welco's current tier pricing, minute allowances, and overage rates directly with the provider, since plan structures can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Welco</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Welco can work for businesses with very light call volume or specific calendar and language needs. It becomes a harder fit once daily call volume climbs past a handful of short calls.</p>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Welco" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Welco</th>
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
                <th className="px-4 py-3 font-semibold">Welco</th>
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
            The core issue with Welco isn't its feature list, which is genuinely solid, it's the Starter tier's minute
            allowance. Sixty minutes a month sounds fine until you map it against real call volume, where it covers
            less than a call a day before overage applies. Callacy's Starter tier includes 500 minutes, enough room for
            a business to actually operate without watching the clock, and builds quoting, invoicing, and workflow
            automation into the same system rather than relying on third-party Zapier configuration. Businesses with
            very light call volume or a specific need for Welco's language range may still find it workable. Most
            growing service businesses will find Callacy's allowance and included automation closes real gaps.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="A Workable Minute Allowance vs a Tight Starter Cap" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare Real Usable Minutes Against Your Actual Call Volume", d: "Welco's $39/month Starter price looks appealing until you map it against typical call length and daily volume, where 60 minutes runs out in days for most active businesses." },
            { t: "Overage Applies on Both of Welco's Tiers", d: "Unlike a model where the top tier removes overage risk entirely, Welco's Pro plan still carries overage exposure, just with a larger buffer before it kicks in." },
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
                <th className="px-4 py-3 font-semibold">Welco Model</th>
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
              type="range" min={10} max={500} step={10}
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
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Per-minute tiered plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89/month (Starter, 500 minutes covers this volume)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Starter tier includes quoting and invoicing automation by default.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Welco (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Per-minute tiers</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">${welcoCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Per-minute tiered plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">$99/month (Pro) plus likely overage, since Starter's 60 minutes covers only a fraction of this</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Even Pro's larger allowance may not fully absorb 100 calls without added overage.</dd></div>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk Sized for How Your Business Actually Works?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Welco's Starter plan gives you 60 minutes a month, less than one call a day before overage kicks in.
            Callacy's Starter tier includes 500 minutes and handles the entire front-desk job, including quoting,
            invoicing, and automated follow-up, at published pricing built to match real call volume.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["500 minutes included on the Starter tier", "Quote, invoice, and appointment automation included across plans", "Natural Language Workflow Automation, no developer required", "About 30 minutes to get set up and live", "White-label option available for agencies"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Welco: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="A Workable Allowance vs a Tight Starter Cap" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Welco both offer capable AI call answering, but the entry-tier math tells very different stories. Welco's Starter plan is priced lower but includes just 60 minutes, less than a call a day before overage applies. Callacy's Starter tier includes 500 minutes and builds quoting, invoicing, and workflow automation directly into the call, going beyond basic answering into full front-desk functionality.</p>
          <p>Choose Callacy when your business handles real, daily call volume and you want a system that does more than take a message. Choose Welco when your call volume is genuinely light or you specifically need its language range and calendar integrations.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: total up your actual monthly call minutes, then check whether either Starter plan would realistically cover that number without overage.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best front desk with a Starter allowance built for real call volume, plus automation included.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Welco</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for very light call volume or specific calendar and language needs.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-welco" />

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
