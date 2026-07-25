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
  "Boutique Human Service vs AI Front Desk",
  "Per-Minute Billing Exposure",
  "Payment Collection & Outbound Calling",
  "Setup Speed",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Boutique live reception for legal and professional services" },
  { label: "Billing", callacy: "Published minute-based tiers", other: "Minute packages with per-minute overage" },
  { label: "Setup", callacy: "About 30 minutes", other: "Manual script build-out with account team" },
];

const CALLACY_BEST = [
  "Businesses that get multiple calls at once and can't afford one going unanswered",
  "Teams that want quoting and invoicing generated inside the call",
  "Firms that can automate routine intake and escalate true priorities to a human",
];
const OTHER_BEST = [
  "Firms wanting a live human voice on every intake call as a non-negotiable",
  "Businesses needing receptionists to collect payments over the phone",
  "Practices deeply invested in Clio, MyCase, or Lawmatics workflows",
];

const CALLACY_HIGHLIGHTS = [
  "Unlimited concurrent call handling",
  "500 minutes included on the Starter tier at $89/month",
  "Quote and invoice automation included across plans",
  "Natural Language Workflow Automation for follow-ups",
  "About 30-minute setup, live the same day",
];
const OTHER_HIGHLIGHTS = [
  "Entry plans starting in the low hundreds monthly; verify current tiers",
  "Native integration with Clio, MyCase, and Lawmatics",
  "Bilingual English/Spanish receptionists on standard plans",
  "Receptionists can collect payments and place outbound follow-up calls",
  "24/7/365 live coverage with a consistent named-team feel",
];

const CALLACY_SUITED = [
  "Businesses that receive multiple calls at once during busy periods",
  "Teams that want quoting and invoicing handled inside the call",
  "Solo and small firms watching cost-per-call carefully",
  "Companies that want fast setup without a manual onboarding process",
  "Businesses in trades, healthcare, real estate, and similar service industries",
];
const OTHER_SUITED = [
  "Firms wanting a live human voice on every intake call",
  "Businesses needing receptionists who can collect payments over the phone",
  "Practices requiring outbound follow-up calls placed on their behalf",
  "Firms deeply invested in Clio, MyCase, or Lawmatics workflows",
  "Buyers comfortable paying premium per-minute rates for boutique service",
];

const OTHER_LIMITATIONS = [
  {
    title: "Per-minute billing makes costs unpredictable",
    body: "Lex Reception charges by the minute, with effective rates generally around $2 to $3 depending on bucket size, meaning longer, more detailed calls directly increase the bill.",
    example: "For a single-attorney firm, the effective cost-per-call under this model can approach what a part-time human intake employee would cost.",
    takeaway: "Firms handling nuanced or lengthy intake conversations carry real budget exposure.",
  },
  {
    title: "Spam and wrong-number calls still consume paid minutes",
    body: "Unlike platforms that exclude junk calls from billing, Lex Reception's minute-package model counts spam and wrong-number calls toward the same allowance as genuine leads.",
    example: "A firm fielding a mix of real prospective clients and spam or solicitor calls can burn through its package faster than expected.",
    takeaway: "The real, usable minute count ends up smaller than the plan number suggests.",
  },
  {
    title: "Onboarding is manual, and minimums can outpace usage",
    body: "Getting live with Lex Reception means working through script build-out and CRM mapping with the account team, and public reviews specifically note that per-minute pricing with monthly minimums can add up fast for lower-volume firms.",
    example: "A smaller firm with modest, variable call volume may find itself paying for a minute package sized well above its actual monthly intake.",
    takeaway: "Firms should size their commitment carefully against real call patterns before signing up.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 Coverage", callacy: "yes", other: "yes" },
  { feature: "Concurrent Call Handling", callacy: "Unlimited", other: "Limited by staffed capacity" },
  { feature: "Bilingual Support", callacy: "Configurable", other: "English/Spanish, standard plans" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Spam Handling", callacy: "Not disclosed", other: "Counts toward paid minutes" },
  { feature: "Legal CRM Integration", callacy: "Not specialized", other: "Clio, MyCase, Lawmatics" },
  { feature: "Payment Collection", callacy: "Not built for this", other: "Over the phone" },
  { feature: "Starting price", callacy: "$89/month (Starter, 500 min)", other: "Low hundreds/month (custom tiers)" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Model", callacy: "Complete AI front desk", other: "Boutique live reception service", fit: "Depends on requirement" },
  { cat: "Entry-Tier Volume", callacy: "500 minutes for $89/month", other: "Low hundreds/month, effective $2–$3/min", fit: "Callacy for cost predictability" },
  { cat: "Concurrency", callacy: "Unlimited simultaneous calls", other: "Limited by staffed capacity", fit: "Callacy for spikes" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Setup Speed", callacy: "About 30 minutes", other: "Manual script build-out", fit: "Callacy" },
  { cat: "Legal CRM Integration", callacy: "Not specialized", other: "Native Clio, MyCase, Lawmatics", fit: "Lex Reception for legal practices" },
  { cat: "Payment Collection", callacy: "Not built for this", other: "Over the phone", fit: "Lex Reception" },
  { cat: "Human Relationship", callacy: "Escalation available", other: "Consistent, named-team feel", fit: "Lex Reception for a personal touch" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "Low hundreds/month, effective $2–$3/min" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "Larger minute packages, higher monthly commitment" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "Roughly $2–$3/min depending on package" },
  { factor: "Spam handling", callacy: "Not disclosed", other: "Counts toward paid minutes" },
  { factor: "Best value fit", callacy: "Businesses wanting complete automation at predictable, scaling pricing", other: "Firms wanting a consistent, boutique human team" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if simultaneous calls are a real risk",
    body: "You don't want a second caller left waiting because the first call is still in progress.",
    points: ["Multiple callers can hit your line at once", "You want every call answered instantly", "A multi-hundred-dollar monthly minimum doesn't fit your budget"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want quoting and follow-up automated",
    body: "You want the call itself to move a lead forward, not just generate a message.",
    points: ["Quote and invoice automation should happen during the call", "You want fast, self-serve setup instead of manual script build-out", "You'd rather avoid per-minute overage risk"],
  },
  {
    brand: "other" as const,
    title: "Choose Lex Reception if a consistent human relationship matters",
    body: "Some callers specifically value speaking with the same small, familiar team every time.",
    points: ["Your clients specifically value a live human voice", "You're a firm needing native Clio, MyCase, or Lawmatics integration", "Your call volume fits comfortably within a premium minute package"],
  },
  {
    brand: "other" as const,
    title: "Choose Lex Reception if payment collection or outbound calling matters",
    body: "You want receptionists doing more than just answering the phone.",
    points: ["Payment collection over the phone is a real need", "Outbound follow-up calling on your behalf matters to your workflow", "You're comfortable with per-minute pricing and manual onboarding"],
  },
];

const FAQS = [
  { q: "Is Lex Reception more expensive than Callacy?", a: "Generally, yes, for comparable call volume. Lex Reception's entry plans typically start in the low hundreds monthly with effective rates around $2 to $3 per minute, while Callacy's Starter plan is $89 a month for 500 minutes." },
  { q: "Does Lex Reception count spam calls toward my paid minutes?", a: "Yes, based on publicly available information, spam and wrong-number calls count toward Lex Reception's billable minute total rather than being filtered out for free." },
  { q: "Can Callacy handle more than one call at the same time?", a: "Yes, Callacy answers as many calls as come in simultaneously, unlike a live receptionist model limited by staffed capacity." },
  { q: "Does Lex Reception collect payments over the phone like Callacy?", a: "Lex Reception receptionists can collect payments during a call, a capability Callacy doesn't offer by default since it's built around answering, booking, and generating quotes and invoices rather than processing live payments." },
  { q: "Does Callacy offer live human receptionists like Lex Reception?", a: "Callacy can escalate a call to your own team when needed, but it's built as an AI-first front desk rather than a boutique live receptionist service by default." },
  { q: "Is Lex Reception a good fit for a solo law firm?", a: "It depends on call volume and budget. Public reviews note that per-minute pricing with monthly minimums can add up fast for lower-volume firms, so the effective cost-per-call is worth calculating carefully." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Lex Reception's figures reflect publicly available and independently reported pricing information and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsLexReception() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Lex Reception: Compare (2026)",
    description:
      "Lex Reception's per-minute rates run $2–$3/min with monthly minimums. Callacy includes 500 minutes flat from $89/mo. Compare pricing and features.",
    canonical: "https://callacy.com/comparison/callacy-vs-lex-reception",
  });

  // Callacy shown at its $89 Starter tier; Lex Reception steps up through its
  // boutique minute packages as monthly call volume (and minutes) climb.
  const callacyCost = "89";
  const lexCost = monthlyCalls <= 100 ? "200+" : monthlyCalls <= 300 ? "400+" : "600+";

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-lex-reception-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Lex Reception</span>
            </div>

            <h1 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Lex Reception:</span>
              <span className="block text-brand-600">Instant AI Coverage vs a Boutique Human Team</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Lex Reception has built a strong reputation for high-touch, human-first service in legal and professional
              services, with a small-team feel and tight native integration into Clio, MyCase, and Lawmatics. That
              reputation comes wrapped in per-minute billing, with entry plans typically in the low hundreds monthly and
              effective rates running $2 to $3 a minute. Callacy takes a different path: a complete AI front desk priced
              by the minute at a fraction of that entry cost, with quoting and invoicing built directly into the call.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-lex-reception" title="Callacy vs Lex Reception" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-lex-reception" title="Callacy vs Lex Reception" heading="Share this page" />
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
                    <span className="px-3 py-2">Lex Reception</span>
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
                    Our editorial team compared Lex Reception's published entry-tier pricing and per-minute overage
                    structure against Callacy's minute-based tiers and included front-desk functionality. Callacy stands
                    out for concurrent call handling and a considerably lower entry cost. Lex Reception's strength is a
                    consistent, high-touch human team for firms where that relationship genuinely drives conversion.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Lex Reception" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Lex Reception's reputation is built on high-touch, human-first service, a small, consistent team answering calls for law firms and professional services with genuine care. That quality comes at a real price: entry plans typically starting in the low hundreds monthly, with effective per-minute rates of $2 to $3 depending on bucket size. Callacy answers every caller instantly, including several at once, and its Starter plan costs meaningfully less while including quoting and invoicing generated directly from the call.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want calls answered instantly at any volume, without a multi-hundred-dollar monthly minimum or per-minute overage risk eating into a busy month's budget.</p>
          <p><b className="text-gray-900 dark:text-white">Lex Reception may be worth considering</b> for firms where a live human voice on every single call is non-negotiable, and where payment collection or outbound follow-up calling matters as a core capability.</p>
          <p>The real question is whether your intake needs a consistent human relationship on every call, or fast, scalable coverage that handles routine intake reliably at a fraction of the cost.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Lex Reception is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Lex Reception" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="AI front desk" name="Callacy — A Front Desk Built for Volume, Not a Per-Minute Meter"
            intro="Callacy answers every caller instantly, including several at once, then qualifies, books, and can generate a quote or invoice from the call, all across published minute-based tiers."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Boutique human reception" name="Lex Reception — Boutique Live Reception for Legal and Professional Services"
            intro="Lex Reception provides live receptionists with a small-team, high-touch feel for law firms and professional services, billed through tiered monthly minute packages with per-minute overage."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Business owners kept describing the same problem in different words. A plumber loses jobs he can't answer on a job site. A dental office watches calls go to voicemail during a full day. A solo attorney misses weekend intake requests. Every missed call walked straight to a competitor, and most couldn't justify a multi-hundred-dollar monthly minimum with per-minute overage risk just to fix it.</p>
          <p>Callacy answers with natural, unscripted conversation, not a menu. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from what was said on the call. That's the front desk part. Most answering services stop at the message or the transfer.</p>
          <p>Its Natural Language Workflow Automation lets a business describe a process in plain English, like what should happen after a missed call, and Callacy turns it into a live, multi-step workflow with calls, scheduling, follow-ups, and CRM updates. No developer needed. Setup takes about 30 minutes with a guided prompt generator, and most businesses go live the same day, without a manual script build-out process. Agencies can also access a white-label option at the Enterprise tier.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built to be an AI-first front desk, so it's worth knowing where Lex Reception's boutique human model might genuinely fit better.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="A consistent, live human voice on every call" body="Lex Reception's core appeal is a small, named-team feel that builds real familiarity over time. Callacy can escalate to a human when needed, but doesn't offer that same consistent human relationship as the default experience." />
          <MiniPoint n={2} title="Payment collection and outbound calling as core features" body="Lex Reception receptionists can collect payments over the phone and place outbound follow-up calls. Callacy is inbound-focused and isn't built around payment processing or outbound calling as core capabilities." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses wanting instant, concurrent AI coverage at a fraction of the cost. It's less suited to firms whose primary requirement is a consistent human relationship, payment collection, or outbound calling.</p>
      </Section>

      {/* ── WHAT IS LEX RECEPTION ────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Lex Reception?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Lex Reception is a live virtual reception service built for law firms and professional services, known for a boutique, high-touch approach with a small, consistent receptionist team rather than a large rotating pool. It offers tight native integration with Clio, MyCase, and Lawmatics for direct lead drop-in, along with bilingual English/Spanish coverage on standard plans and 24/7/365 live human coverage.</p>
          <p>Its pricing runs through multi-tier monthly minute packages, with entry plans publicly listed in the low hundreds per month and effective per-minute rates generally falling around $2 to $3 depending on bucket size. Spam and wrong-number calls count toward the billable minute total rather than being excluded, and onboarding involves manual script build-out and CRM mapping with the account team rather than a self-serve setup process.</p>
        </div>
        <SuitedList title="Lex Reception is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Lex Reception's current minute-package pricing and overage rates directly with the provider, since tiered plans can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Lex Reception</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Lex Reception can be a strong fit for firms that specifically want a consistent, boutique human team and have the call volume and conversion economics to justify the premium. It becomes a harder case for smaller firms or those wanting predictable, lower-cost coverage.</p>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Lex Reception" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Lex Reception</th>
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
                <th className="px-4 py-3 font-semibold">Lex Reception</th>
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
            Lex Reception's real strength is a genuinely boutique, human-first experience, a small, consistent team that
            firms in legal and professional services often value for its familiarity and care. That value is priced
            accordingly, with entry-tier costs several multiples higher than AI-first alternatives and effective
            per-minute rates that can rival a part-time employee's cost for a solo-attorney firm. Callacy answers every
            caller instantly, including several at once, and bundles quoting, invoicing, and follow-up automation into
            the same system, at meaningfully lower cost. Firms with the volume and conversion economics to justify a
            boutique human team may still find Lex Reception worth it. Most growing or cost-conscious firms will find
            Callacy's pricing and concurrency the more practical starting point.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Included Front-Desk Automation vs Boutique Per-Minute Billing" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare the Real Entry Cost, Not Just the Reputation", d: "Lex Reception's entry plans typically start in the low hundreds monthly, several multiples higher than Callacy's Starter tier, before factoring in per-minute overage on longer calls." },
            { t: "Overage and Spam Handling Both Add Real Cost", d: "Per-minute overage applies once Lex Reception's package minutes are used, and spam or wrong-number calls count toward that same allowance rather than being filtered out." },
            { t: "Verify Current Rates", d: "Plan pricing, minute packages, and overage rates can change for either provider. Confirm current details directly on each pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Lex Reception Model</th>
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
                <span className="font-bold text-gray-900 dark:text-white">Lex Reception (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Per-minute boutique</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">${lexCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Boutique minute package with overage</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Low hundreds/month or more, depending on average call length</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Real cost climbs quickly once package minutes are exceeded, at $2–$3/min overage.</dd></div>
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
            Lex Reception's boutique, high-touch receptionists offer a genuine human relationship, but entry-tier
            pricing is several multiples higher than AI alternatives, and per-minute overage adds real cost. Callacy
            answers every caller instantly, including several at once, then handles qualification, booking, quoting, and
            invoicing as one connected process, at a meaningfully lower cost.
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Lex Reception: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="Instant AI Coverage vs a Boutique Human Team" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Lex Reception solve the missed-call problem in very different ways. Lex Reception offers a genuinely high-touch, boutique human experience, a small, consistent team that firms in legal and professional services often value, but the model comes with entry-tier pricing several multiples higher than AI alternatives, per-minute overage, and manual onboarding. Callacy is a complete AI front desk that answers every caller instantly, including several at once, and automates quoting, invoicing, and follow-up as part of the same system, at meaningfully lower cost.</p>
          <p>Choose Callacy when you want instant, unlimited-concurrency coverage with automation built in and no premium monthly minimum. Choose Lex Reception when a consistent, boutique human team is a genuine priority, and your call volume and conversion economics justify the cost.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: estimate your real monthly call volume, including how often calls might overlap, then price both models against that number rather than the reputation alone.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best complete AI front desk for instant, concurrent call handling with automation included.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Lex Reception</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for law firms and professional services wanting a consistent, high-touch human team.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-lex-reception" />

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
