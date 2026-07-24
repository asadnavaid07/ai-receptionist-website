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

const PUBLISHED = "24 July 2026";
const AUTHOR = "Callacy Editorial";

const HERO_PILLS = [
  "Legal-Only Specialization vs General Front Desk",
  "Per-Minute Billing Exposure",
  "Conflict Screening & CRM Depth",
  "Setup & Onboarding Speed",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Legal-only live receptionist service" },
  { label: "Billing", callacy: "Published minute-based tiers", other: "Minute buckets with per-minute overage" },
  { label: "Setup", callacy: "About 30 minutes", other: "Days of scripted intake build-out" },
];

const CALLACY_BEST = [
  "Businesses that get multiple calls at once and can't afford one going unanswered",
  "Teams that want quoting and invoicing generated inside the call",
  "Firms that can route the true emergencies to a human and automate the rest",
];
const OTHER_BEST = [
  "Firms handling high-value PI or mass-tort intake specifically",
  "Practices requiring live human conflict-checking on every call",
  "Teams deeply invested in Clio, MyCase, or Lawmatics workflows",
];

const CALLACY_HIGHLIGHTS = [
  "Unlimited concurrent call handling",
  "500 minutes included on the Starter tier at $89/month",
  "Quote and invoice automation included across plans",
  "Natural Language Workflow Automation for follow-ups",
  "About 30-minute setup, live the same day",
];
const OTHER_HIGHLIGHTS = [
  "Plans starting in the low hundreds monthly, verify current tiers",
  "Receptionists trained specifically on legal intake and conflict-check questions",
  "Native integration with Clio, MyCase, and Lawmatics",
  "U.S.-based 24/7 live coverage with a single onboarding contact",
  "Established legal-intake specialist since 2013",
];

const CALLACY_SUITED = [
  "Businesses that receive multiple calls at once during busy periods",
  "Teams that want quoting and invoicing handled inside the call",
  "Solo and small firms watching cost-per-call carefully",
  "Companies that want fast setup without a multi-day onboarding process",
  "Businesses in trades, healthcare, real estate, and similar service industries",
];
const OTHER_SUITED = [
  "Firms handling high-value PI, mass-tort, or similarly sensitive intake",
  "Practices requiring live human conflict-checking on every call",
  "Teams deeply invested in Clio, MyCase, or Lawmatics workflows",
  "Firms where bar rules or malpractice carriers require human intake",
  "Buyers comfortable with premium per-minute rates for a U.S.-based human voice",
];

const OTHER_LIMITATIONS = [
  {
    title: "Per-minute billing makes costs unpredictable",
    body: "Answering Legal charges by the minute, with effective rates generally in the $1.50 to $3 range depending on bucket size, which means longer, more thorough intake calls directly increase the bill.",
    example: "A detailed intake call that runs long due to a complicated matter costs meaningfully more than a quick, routine call, even though both represent the same kind of lead.",
    takeaway: "Firms handling nuanced intake conversations carry real budget exposure with a per-minute model.",
  },
  {
    title: "Spam and wrong-number calls still count against billable minutes",
    body: "Unlike platforms that exclude junk calls from billing, Answering Legal's minute-bucket model counts spam and wrong-number calls toward the same allowance as genuine leads.",
    example: "A firm fielding a mix of real prospective clients and spam or solicitor calls can burn through its bucket faster than expected.",
    takeaway: "The real, usable minute count ends up smaller than the plan number suggests.",
  },
  {
    title: "Onboarding takes days, and minimum commitments can outpace usage",
    body: "Building out scripted intake and conflict-check language takes time, and public reviews specifically flag that minimum monthly commitments can leave small firms paying for minutes they don't use.",
    example: "A solo or small firm with modest call volume may find itself paying for a bucket sized well above its actual monthly intake.",
    takeaway: "Firms should size their commitment carefully against real call patterns, not the discovery-call quote alone.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 Coverage", callacy: "yes", other: "yes" },
  { feature: "Concurrent Call Handling", callacy: "Unlimited", other: "Limited by staffed capacity" },
  { feature: "Bilingual Support", callacy: "Configurable", other: "Available" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Spam Handling", callacy: "Not disclosed", other: "Counts toward paid minutes" },
  { feature: "Legal CRM Integration", callacy: "Not specialized", other: "Clio, MyCase, Lawmatics" },
  { feature: "Live Conflict Screening", callacy: "Not built for this", other: "Human-trained" },
  { feature: "Starting price", callacy: "$89/month (Starter, 500 min)", other: "Low hundreds/month (custom quote)" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Model", callacy: "Complete AI front desk", other: "Legal-only live receptionist service", fit: "Depends on intake complexity" },
  { cat: "Entry-Tier Volume", callacy: "500 minutes for $89/month", other: "Custom quote, typically low hundreds/month", fit: "Callacy for cost predictability" },
  { cat: "Billing Basis", callacy: "Per-minute, gradual overage", other: "Per-minute, $1.50–$3/min effective", fit: "Callacy for predictable scaling" },
  { cat: "Concurrency", callacy: "Unlimited simultaneous calls", other: "Limited by staffed capacity", fit: "Callacy for spikes" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Setup Speed", callacy: "About 30 minutes", other: "Days of scripted intake build-out", fit: "Callacy" },
  { cat: "Legal CRM Integration", callacy: "Not specialized", other: "Native Clio, MyCase, Lawmatics", fit: "Answering Legal for legal case management" },
  { cat: "Conflict Screening", callacy: "Not built for this", other: "Human-trained", fit: "Answering Legal for legal-specific needs" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "Custom quote, typically low hundreds/month" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "Larger minute buckets, quoted after discovery call" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "Roughly $1.50–$3/min depending on bucket" },
  { factor: "Spam handling", callacy: "Not disclosed", other: "Counts toward paid minutes" },
  { factor: "Best value fit", callacy: "Businesses wanting complete automation at predictable, scaling pricing", other: "Firms needing legal-trained human intake and conflict-checking" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if simultaneous calls are a real risk",
    body: "You don't want a second caller left waiting because the first call is still in progress.",
    points: ["Multiple callers can hit your line at once", "You want every call answered instantly", "A low-hundreds monthly minimum with per-minute overage doesn't fit your budget"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you handle routine intake at real volume",
    body: "You can automate most of your intake and route only true emergencies to a human.",
    points: ["Most calls follow a predictable, routine pattern", "You want quoting or lead capture handled inside the call", "You want fast, self-serve setup instead of days of scripted onboarding"],
  },
  {
    brand: "other" as const,
    title: "Choose Answering Legal if live conflict-checking is essential",
    body: "Your practice needs a human specifically trained to screen for conflicts on every call.",
    points: ["You handle high-value PI or mass-tort matters", "Bar rules or your malpractice carrier require human intake", "You're deeply invested in Clio, MyCase, or Lawmatics workflows"],
  },
  {
    brand: "other" as const,
    title: "Choose Answering Legal if a legal-trained human voice drives conversion",
    body: "Every new-client call is high-stakes enough that a specialized human voice measurably improves outcomes.",
    points: ["Your conversion economics justify premium per-minute rates", "You want a single point of contact managing your onboarding", "Your call volume and intake length are predictable enough to budget around"],
  },
];

const FAQS = [
  { q: "Is Answering Legal more expensive than Callacy?", a: "Generally, yes, for comparable call volume. Answering Legal's quotes typically start in the low hundreds monthly with per-minute overage in the $1.50–$3 range, while Callacy's Starter plan is $89 a month for 500 minutes." },
  { q: "Does Answering Legal count spam calls toward my paid minutes?", a: "Yes, based on publicly available information, spam and wrong-number calls count toward Answering Legal's billable minute total rather than being filtered out for free." },
  { q: "Can Callacy handle more than one call at the same time?", a: "Yes, Callacy answers as many calls as come in simultaneously, unlike a live receptionist model limited by staffed capacity." },
  { q: "Does Answering Legal do live conflict-checking?", a: "Yes, Answering Legal's receptionists are trained specifically to screen for conflicts as part of legal intake, a capability Callacy doesn't offer by default." },
  { q: "Does Callacy offer legal-specific receptionists like Answering Legal?", a: "No, Callacy is a general-purpose AI front desk rather than a legal-only specialist, though it can handle routine intake for law firms alongside other industries." },
  { q: "Is Answering Legal a good fit for a solo law firm?", a: "It depends on call volume and intake complexity. Public reviews note that minimum monthly commitments can leave smaller firms paying for minutes they don't fully use." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Answering Legal's figures reflect publicly available and independently reported pricing information and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsAnsweringLegal() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs Answering Legal: Compared (2026)",
    description:
      "See exactly what you'll pay with Callacy vs Answering Legal — flat pricing vs per-minute billing, setup time, and features side by side.",
    canonical: "https://callacy.com/comparison/callacy-vs-answering-legal",
  });

  // Callacy shown at its $89 Starter tier; Answering Legal steps up through its
  // legal-specialist minute buckets as monthly call volume (and minutes) climb.
  const callacyCost = "89";
  const answeringLegalCost = monthlyCalls <= 100 ? "200+" : monthlyCalls <= 300 ? "300+" : "500+";

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-answering-legal-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Answering Legal</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-3xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Answering Legal:</span>
              <span className="block text-brand-600">Instant AI Coverage vs a Legal-Only Human Specialist</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Answering Legal has built its business exclusively around law firm intake, with receptionists trained on
              legal terminology and conflict screening, backed by tight native integration with Clio, MyCase, and
              Lawmatics. That specialization comes wrapped in per-minute billing, with plans typically starting in the
              low hundreds monthly and effective per-minute costs in the $1.50 to $3 range. Callacy is built
              differently: a complete AI front desk priced by the minute at a fraction of that entry cost, with quoting
              and invoicing generated directly from the call.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-answering-legal" title="Callacy vs Answering Legal" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-answering-legal" title="Callacy vs Answering Legal" heading="Share this page" />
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
                    <span className="px-3 py-2">Answering Legal</span>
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
                    Our editorial team compared Answering Legal's published minute-bucket pricing and overage structure
                    against Callacy's minute-based tiers and included front-desk functionality. Callacy stands out for
                    concurrent call handling and a considerably lower entry cost. Answering Legal's strength is deep
                    legal-specific training and native Clio, MyCase, and Lawmatics integration for firms that need
                    exactly that.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Answering Legal" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Answering Legal's entire business is built around one thing: legal intake, done by humans trained specifically for it. That's a real advantage for firms handling sensitive, high-stakes matters. But it comes at a price built around per-minute billing, with entry commitments typically in the low hundreds monthly and per-minute rates that can run $1.50 to $3 depending on the bucket. Callacy answers every caller instantly, including several at once, and its Starter plan costs meaningfully less while including quoting and invoicing built directly into the call.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses, including many law firms with routine intake needs, that want calls answered instantly at any volume, without a per-minute meter running or a multi-day scripted onboarding process.</p>
          <p><b className="text-gray-900 dark:text-white">Answering Legal may be worth considering</b> for firms handling high-value PI or mass-tort work where a legally trained human voice and live conflict-checking on every call genuinely justify the premium.</p>
          <p>The real question is whether your intake needs legal-trained human judgment on every single call, or fast, scalable coverage that handles routine intake reliably at a fraction of the cost.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Answering Legal is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Answering Legal" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="AI front desk" name="Callacy — A Front Desk Built for Volume and Speed, Not a Per-Minute Meter"
            intro="Callacy answers every caller instantly, including several at once, then qualifies, books, and can generate a quote or invoice from the call, all across published minute-based tiers."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Legal-only human receptionists" name="Answering Legal — Legal-Only Human Receptionists With Per-Minute Billing"
            intro="Answering Legal specializes exclusively in law firm intake, with U.S.-based receptionists trained on legal terminology and conflict screening, billed through tiered minute buckets with per-minute overage."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Business owners kept describing the same problem in different words. A plumber loses jobs he can't answer on a job site. A dental office watches calls go to voicemail during a full day. A solo attorney misses weekend intake requests. Every missed call walked straight to a competitor, and most couldn't justify a low-hundreds monthly minimum with per-minute overage risk just to fix it.</p>
          <p>Callacy answers with natural, unscripted conversation, not a menu. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from what was said on the call. That's the front desk part. Most answering services stop at the message or the transfer.</p>
          <p>Its Natural Language Workflow Automation lets a business describe a process in plain English, like what should happen after a missed call, and Callacy turns it into a live, multi-step workflow with calls, scheduling, follow-ups, and CRM updates. No developer needed. Setup takes about 30 minutes with a guided prompt generator, and most businesses go live the same day, without days of scripted intake build-out. Agencies can also access a white-label option at the Enterprise tier.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built to be a general-purpose AI front desk, so it's worth knowing where Answering Legal's legal-only specialization might genuinely fit better.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Live human conflict-checking on every call" body="Answering Legal's receptionists are trained specifically to screen for conflicts as part of legal intake. Callacy can capture information and escalate when needed, but doesn't offer that same legal-trained conflict-screening judgment by default." />
          <MiniPoint n={2} title="Bar rules or malpractice carrier requirements mandating human intake" body="Some practice areas or insurance requirements specifically call for human-handled intake on certain matter types. Callacy is AI-first and isn't built to satisfy that specific regulatory requirement." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses, including law firms with routine intake, wanting instant, concurrent AI coverage at a lower cost. It's less suited to firms whose primary requirement is human conflict-checking or a regulatory mandate for human intake.</p>
      </Section>

      {/* ── WHAT IS ANSWERING LEGAL ──────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Answering Legal?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Answering Legal is a live receptionist service built exclusively for law firms, with U.S.-based receptionists trained on legal intake terminology and conflict-screening questions rather than general business call handling. It's been an established player in the legal-intake category since 2013, with tight native integration into Clio, MyCase, and Lawmatics that drops captured leads directly into a firm's existing case management workflow.</p>
          <p>Its pricing is structured around tiered minute buckets rather than a single flat rate, with quotes typically customized after a discovery call. Independent reviews report starting commitments in the low hundreds per month, with effective per-minute costs generally falling in the $1.50 to $3 range depending on bucket size. Spam and wrong-number calls count toward the billable minute total rather than being excluded, and onboarding involves building out scripted intake and conflict-check language over several days rather than a quick self-serve setup.</p>
        </div>
        <SuitedList title="Answering Legal is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Answering Legal's current minute-bucket pricing and overage rates directly with the provider, since quotes are typically customized after a discovery call.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Answering Legal</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Answering Legal can be a strong fit for firms handling high-value, sensitive intake where legal-trained human judgment and live conflict-checking genuinely matter. It becomes a harder case for smaller firms or those with routine intake wanting predictable, lower-cost coverage.</p>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Answering Legal" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Answering Legal</th>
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
                <th className="px-4 py-3 font-semibold">Answering Legal</th>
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
            Answering Legal's specialization is genuine and narrow: it exists solely to handle legal intake, with
            receptionists trained specifically on conflict screening and terminology that a general answering service
            wouldn't replicate. That focus is priced accordingly, with per-minute billing that runs $1.50 to $3
            depending on bucket size, and public reviews specifically noting that minimum commitments can leave smaller
            firms paying for capacity they don't fully use. Callacy answers every caller instantly, including several at
            once, and bundles quoting, invoicing, and follow-up automation into the same system, at meaningfully lower
            cost. Firms with high-value, sensitive intake and a genuine need for human conflict-checking may still find
            Answering Legal the right fit. Firms with routine intake, or businesses outside legal entirely, will
            generally find Callacy's cost and concurrency the more practical starting point.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Included Front-Desk Automation vs Legal-Specialist Per-Minute Billing" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare the Real Entry Cost, Not Just the Specialization", d: "Answering Legal's quotes typically start in the low hundreds monthly, considerably more than Callacy's Starter tier, before factoring in per-minute overage on longer intake calls." },
            { t: "Longer Calls Cost More Under Per-Minute Billing", d: "Because Answering Legal bills by the minute, a detailed, complex intake call costs meaningfully more than a short one, even though both represent the same kind of lead." },
            { t: "Verify Current Rates", d: "Plan pricing, minute buckets, and overage rates can change for either provider. Confirm current details directly on each pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Answering Legal Model</th>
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
              <p className="mt-3 font-display text-3xl font-extrabold text-brand-700 dark:text-brand-400">${callacyCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Minute-based tiered plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89/month (Starter, 500 minutes covers this volume)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Starter tier includes quoting and invoicing automation by default.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Answering Legal (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Per-minute legal</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">${answeringLegalCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Legal-specialist minute bucket with overage</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Low hundreds/month or more, depending on average intake call length</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Longer, detailed intake calls push real cost higher under per-minute billing.</dd></div>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Never Sends a Second Caller to Voicemail?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Answering Legal's legal-trained receptionists offer real specialization, but per-minute billing, minute
            buckets, and days of scripted onboarding add real cost and friction. Callacy answers every caller instantly,
            including several at once, then handles qualification, booking, quoting, and invoicing as one connected
            process, at a meaningfully lower cost.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Unlimited concurrent call handling", "500 minutes included on the Starter tier at $89/month", "Quote, invoice, and appointment automation included across plans", "About 30 minutes to get set up and live", "Published, predictable pricing you can compare directly"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Answering Legal: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="Instant AI Coverage vs a Legal-Only Human Specialist" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Answering Legal solve intake in very different ways. Answering Legal's entire business is built around legal-trained human receptionists and live conflict-checking, a real advantage for firms handling high-value, sensitive matters, but priced through per-minute billing that runs $1.50 to $3 depending on bucket size. Callacy is a complete AI front desk that answers every caller instantly, including several at once, and automates quoting, invoicing, and follow-up as part of the same system, at meaningfully lower cost.</p>
          <p>Choose Callacy when you want instant, unlimited-concurrency coverage with automation built in, whether you're a law firm with routine intake or a business in any other service industry. Choose Answering Legal when legal-trained human conflict-checking is a genuine, non-negotiable requirement and your conversion economics justify premium per-minute rates.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: estimate your real monthly call volume and average call length, then price both models against that number rather than the specialization alone.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best complete AI front desk for instant, concurrent call handling with automation included.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Answering Legal</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for firms specifically needing legal-trained human conflict-checking on every call.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-answering-legal" />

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
