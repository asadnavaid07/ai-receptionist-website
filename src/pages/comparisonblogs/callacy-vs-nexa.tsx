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

const PUBLISHED = "17 July 2026";
const AUTHOR = "Callacy Editorial";

const HERO_PILLS = [
  "AI Front Desk vs Human Call Center",
  "Pricing & Minute Caps",
  "Setup & Consistency",
  "Coverage & Concurrency",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Human call center" },
  { label: "Billing", callacy: "Predictable", other: "Minute-based, overage exposure" },
  { label: "Setup", callacy: "Minutes", other: "1–2 weeks (scripting, training)" },
];

const CALLACY_BEST = [
  "Businesses that want one system to answer, qualify, book, and follow up — with nothing extra to integrate",
  "Teams that get multiple calls at once and can't afford queueing or voicemail",
  "Owners who want predictable pricing without contracts or minute tracking",
];
const OTHER_BEST = [
  "Businesses with a specific mandate for human-operator handling",
  "Teams with budget for minute-based, contract-backed pricing",
  "Situations requiring HIPAA-compliant human call handling",
];

const CALLACY_HIGHLIGHTS = [
  "Handles calls, booking, and CRM updates natively — no stack of add-on integrations required",
  "Unlimited concurrent call handling",
  "Flat, predictable pricing with no per-minute charges",
  "Instant setup, no scripting or training period",
  "No contracts",
];
const OTHER_HIGHLIGHTS = [
  "Live human operators for every call",
  "Minute-based plans starting in the low hundreds per month",
  "Overage fees apply once plan minutes are exceeded",
  "Setup involves scripting and operator training (1–2 weeks)",
  "Contract commitment typically required",
];

const CALLACY_SUITED = [
  "Businesses that want a single system handling calls, booking, and CRM — not a stack of integrations",
  "Teams that receive simultaneous calls and can't afford queueing",
  "Owners who want to avoid minute tracking, overage fees, and contracts",
  "Companies wanting to go live quickly without a scripting or training period",
  "Businesses that want consistent call handling every time, day or night",
  "Teams that would rather scale automatically than manage staffing",
];
const OTHER_SUITED = [
  "Businesses with a specific requirement for human-operator judgment",
  "Industries with regulated or highly sensitive call content",
  "Teams with budget to support minute-based, contract-backed pricing",
  "Businesses needing HIPAA-compliant human call handling",
  "Companies willing to invest 1–2 weeks in script development before launch",
  "Clients who explicitly require speaking with a human every time",
];

const OTHER_LIMITATIONS = [
  {
    title: "Minute-based pricing gets expensive fast",
    body: "Entry plans include a limited number of monthly minutes, with overage billed per minute once that cap is hit. A single unusually long call can add a noticeable amount to the bill on its own.",
    example: "A handful of longer-than-average calls in a busy week can push a business well past its included minute allowance, triggering meaningful overage charges.",
    takeaway: "Businesses with variable call length or volume carry real budget risk with a minute-based model.",
  },
  {
    title: "Concurrency is limited by operator availability",
    body: "Human receptionists can only handle one call at a time. During peak hours, additional callers may face hold times or be routed to voicemail.",
    example: "Multiple callers reaching out at once during a busy period can mean some are left waiting, unlike a software-based system that answers every caller simultaneously.",
    takeaway: "For businesses with call spikes, human-operator capacity is a real constraint.",
  },
  {
    title: "Setup and consistency depend on scripting and training",
    body: "Getting a Nexa team fully up to speed on your business takes scripting and training time, and quality can vary somewhat operator to operator even with a script in place.",
    example: "A script change — a new promotion, new hours, a new service — needs to be communicated and retrained across the operator team, rather than updated instantly.",
    takeaway: "Businesses that iterate quickly on their offerings should factor in this retraining lag.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 Coverage", callacy: "yes", other: "Minutes-limited" },
  { feature: "Concurrent Call Handling", callacy: "Unlimited", other: "Limited by operator availability" },
  { feature: "Appointment Booking", callacy: "Native, included", other: "Limited integrations" },
  { feature: "CRM Updates", callacy: "Native, included", other: "Select integrations" },
  { feature: "Flat, Predictable Pricing", callacy: "yes", other: "no" },
  { feature: "Contract Required", callacy: "no", other: "yes" },
  { feature: "Setup Time", callacy: "Minutes", other: "1–2 weeks" },
  { feature: "Bilingual Support", callacy: "yes", other: "yes" },
  { feature: "HIPAA Compliance", callacy: "no", other: "yes" },
  { feature: "Call Transcripts", callacy: "yes", other: "Basic reporting" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Model", callacy: "Complete AI front desk", other: "Human call center", fit: "Depends on requirement" },
  { cat: "Pricing", callacy: "Flat, predictable", other: "Minute-based with overage", fit: "Callacy for predictability" },
  { cat: "Concurrency", callacy: "Unlimited simultaneous calls", other: "Limited by staffing", fit: "Callacy for spikes" },
  { cat: "Setup Speed", callacy: "Minutes", other: "1–2 weeks", fit: "Callacy" },
  { cat: "Contract", callacy: "None", other: "Typically required", fit: "Callacy" },
  { cat: "Integration Needs", callacy: "Native front desk, minimal integration required", other: "Select CRM integrations", fit: "Callacy for simplicity" },
  { cat: "Human Judgment", callacy: "Escalation available", other: "Native on every call", fit: "Nexa" },
  { cat: "Regulated/HIPAA Calls", callacy: "Not supported", other: "Supported", fit: "Nexa" },
];

const PRICING_ROWS = [
  { factor: "Pricing model", callacy: "Flat monthly front-desk price", other: "Minute-based plan with overage exposure" },
  { factor: "Entry-level fee", callacy: "Predictable flat fee", other: "Plan pricing starting in the low hundreds/month" },
  { factor: "Usage risk", callacy: "Low — flat pricing", other: "High once included minutes are exceeded" },
  { factor: "Overage risk", callacy: "None", other: "Per-minute overage charges" },
  { factor: "Contract", callacy: "Not required", other: "Typically required" },
  { factor: "Best value fit", callacy: "Businesses wanting a complete automated front desk", other: "Businesses requiring human-operator judgment" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want a complete front desk without staffing overhead",
    body: "You want answering, booking, and CRM updates handled in one place, without assembling separate integrations or managing a human staffing schedule.",
    points: ["You want one system, not a stack of connected tools", "Predictable flat pricing matters more than per-minute billing", "You don't want a contract commitment"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if concurrent calls or fast setup matter",
    body: "Peak-hour call spikes shouldn't mean hold times, and you don't want to spend one to two weeks on scripting before going live.",
    points: ["Multiple callers can hit your line at once", "You want to be live in minutes, not weeks", "Consistency matters more than variability between operators"],
  },
  {
    brand: "other" as const,
    title: "Choose Nexa if human-operator judgment is a hard requirement",
    body: "Some calls genuinely need a human voice — sensitive intake, nuanced negotiation, or regulated interactions.",
    points: ["Your industry mandates human call handling", "You need HIPAA-compliant call support", "Budget supports minute-based, contract-backed pricing"],
  },
  {
    brand: "other" as const,
    title: "Choose Nexa if your clients specifically expect a human",
    body: "Some client bases will only accept speaking with a live person, regardless of how capable an AI system is.",
    points: ["Client expectations require a human voice every time", "You're comfortable with a 1–2 week script-and-train setup", "Call volume is stable enough to plan around a minute allowance"],
  },
];

const FAQS = [
  { q: "Is Nexa more expensive than Callacy?", a: "Nexa's plans are minute-based, typically starting in the low hundreds per month for a limited number of minutes, with per-minute overage charges once that allowance is exceeded. Callacy uses flat, predictable pricing that doesn't change with call volume or call length." },
  { q: "Does Callacy require me to connect separate booking and CRM tools?", a: "No. Callacy is built as a complete front desk — answering, lead qualification, appointment booking, and CRM updates all happen natively inside the platform, without needing to assemble a separate integration stack." },
  { q: "Can Callacy handle multiple calls at the same time?", a: "Yes. As a software-based system, Callacy answers every caller instantly, even when several calls come in simultaneously — unlike a human-operator model limited by staff availability." },
  { q: "Does Callacy offer HIPAA-compliant call handling like Nexa?", a: "No. Callacy is not HIPAA compliant and shouldn't be used for protected health information. Nexa may be the better fit for businesses with that specific regulatory requirement." },
  { q: "How long does setup take with each provider?", a: "Callacy can typically be live within minutes. Nexa's setup generally involves one to two weeks of script development and operator training before going live." },
  { q: "Does Nexa charge for calls that go over the plan's minutes?", a: "Yes, Nexa applies a per-minute overage charge once a plan's included minutes are used up." },
  { q: "Is there a contract requirement?", a: "Callacy doesn't require a contract. Nexa's plans typically involve a contract commitment — confirm current terms directly with Nexa." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsNexa() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Nexa: AI Front Desk vs Human Call Center (2026)",
    description:
      "Comparing Callacy and Nexa? See how Callacy's complete AI front desk compares to Nexa's minute-based human call center on pricing, setup, and coverage.",
    canonical: "https://callacy.com/comparison/callacy-vs-nexa",
  });

  // Callacy flat vs Nexa minute-based human labour — modeled from published pricing.
  const callacyCost = 209;
  const nexaLow = Math.round(150 + monthlyCalls * 1.0);
  const nexaHigh = Math.round(150 + monthlyCalls * 2.33);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-nexa-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Nexa</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Nexa:</span>
              <span className="block text-brand-600">100% Call Coverage Without the Staffing Headaches</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Nexa is one of the largest human answering services in the country, built on trained operators
              following custom scripts. Callacy takes a fundamentally different approach: instead of routing your
              calls to a rotating pool of human agents billed by the minute, it functions as a complete AI front
              desk — answering, qualifying, booking, and following up without the staffing costs, contracts, or
              minute anxiety that come with a traditional call center.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-nexa" title="Callacy vs Nexa" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-nexa" title="Callacy vs Nexa" heading="Share this page" />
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
                    <span className="px-3 py-2">Nexa</span>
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
                    Our editorial team reviewed Nexa's published plan pricing, minute allowances, and overage rates
                    against Callacy's flat-rate front-desk model. Callacy wins on cost predictability, concurrency,
                    and setup speed; Nexa's strength is human-operator judgment for businesses that specifically
                    require it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Nexa" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The choice between Callacy and Nexa comes down to a bigger question than pricing: do you want a human call center billed by the minute, or a complete AI front desk that handles the whole call-to-booking workflow on its own?</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want every call answered instantly, including several at once, without watching a minute meter, managing a contract, or stitching together separate tools for booking and CRM updates. Callacy is built as a full front desk, so there's no need to bolt on extra integrations just to get basic front-desk functions working.</p>
          <p><b className="text-gray-900 dark:text-white">Nexa is generally better</b> for businesses with a specific, ongoing requirement for human operators — such as certain regulated intake scenarios — and the budget to support minute-based, contract-backed pricing.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Nexa is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Nexa" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" name="Callacy — Complete AI Front Desk"
            intro="Not just an AI receptionist that answers calls — a full front-desk system. Answering, lead qualification, appointment booking, and CRM updates all happen inside one platform."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" name="Nexa — Human Call Center Service"
            intro="A traditional call center staffed by trained human operators who follow custom scripts, billed on a minute-based plan structure with overage charges once included minutes are used."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy is built to be a complete front desk, not just a call-answering add-on. Where many AI receptionist tools require you to connect a separate booking tool, a separate CRM integration, and a separate notification system, Callacy handles all of it natively — answering the call, qualifying the lead, booking the appointment directly into your calendar, and logging the interaction, all inside one platform.</p>
          <p>That "front desk, not just a receptionist" distinction matters because it removes a layer of setup complexity most AI answering tools leave on the business owner's plate. There's no integration stack to assemble and maintain — Callacy already does the job a front desk is supposed to do.</p>
          <p>Because it's software, Callacy also handles concurrent calls without the queueing or availability limits a human-operator model runs into, and it does so at a flat, predictable price rather than a per-minute or per-call rate.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm Callacy's current plan details and included usage directly on the pricing page, since specifics can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built as a complete automated front desk, so it's worth understanding where a human-operator model like Nexa's might still be the better call.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="No live human operator on every call" body="Callacy can escalate a call to your team when it genuinely needs a human, but it isn't a human call center by design. Businesses with a hard requirement for a human voice on every single interaction should weigh this directly." />
          <MiniPoint n={2} title="Not built for HIPAA-regulated call handling" body="Callacy is not HIPAA compliant and shouldn't be used to handle protected health information. General tasks like scheduling and office-hours questions are fine, but clinical or patient-record calls need a compliant human-operator solution." />
        </div>
      </Section>

      {/* ── WHAT IS NEXA ─────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Nexa?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Nexa is a large, established human answering service serving industries like legal, healthcare, home services, and real estate. Trained receptionists answer calls on custom scripts built for your business, with plans priced by monthly minute allowance.</p>
          <p>Nexa's entry-level plans typically start in the low hundreds of dollars per month for a limited number of included minutes, with per-minute overage charges once that allowance is exceeded. Setup involves building and refining call scripts with the Nexa team, which generally takes one to two weeks before going live, and plans typically require a contract commitment.</p>
          <p>Nexa's core appeal is the human element — real people handling calls with judgment and empathy that scripted or AI systems can't fully replicate, which matters most for businesses with sensitive or highly nuanced calls.</p>
        </div>
        <SuitedList title="Nexa is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Nexa's current plan pricing, included minutes, overage rates, and contract terms directly with Nexa, since minute-based plans can shift the real monthly cost quickly.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Nexa</h3>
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
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Nexa" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Nexa</th>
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
                <th className="px-4 py-3 font-semibold">Nexa</th>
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
            The clearest way to frame Callacy versus Nexa is automation-first versus people-first. Nexa's value is
            real human judgment on every call, which matters for businesses with regulated or highly sensitive
            interactions, but that value comes with minute-based billing, contract commitments, and staffing-driven
            concurrency limits. Callacy is built as a complete front desk from the ground up, so businesses aren't
            left assembling separate booking and CRM tools around a basic answering service, and every caller gets
            answered instantly, even several at once, at one flat price.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Flat Front-Desk Pricing vs Minute-Based Human Labor" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Entry Price Isn't the Real Cost", d: "Nexa's published starting price covers a limited number of minutes. Real monthly cost depends heavily on actual call volume and length once overage applies." },
            { t: "Overage Adds Up Quickly", d: "Per-minute overage charges mean a single busy week or a handful of longer calls can meaningfully raise the bill beyond the base plan price." },
            { t: "Verify Current Terms", d: "Plan pricing, minute allowances, and contract terms can change. Confirm current details directly on each provider's pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Nexa Model</th>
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
                <span className="font-bold text-gray-900 dark:text-white">Nexa (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Minute-based + overage</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${nexaLow}–${nexaHigh}+<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">Minute-based billing means longer or more frequent calls raise the total beyond the base plan.</p>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Answers Every Call — Instantly?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Nexa's human operators are billed by the minute and limited by staffing availability during busy periods.
            Callacy is a complete AI front desk that answers every caller, including several at once, books the
            appointment, and updates your CRM automatically — all at one flat, predictable price with no contract.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Unlimited concurrent call handling", "Flat monthly pricing, no per-minute overage", "Native booking and CRM updates — no integration stack required", "Live in minutes, not weeks", "No contracts"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Nexa: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="Complete AI Front Desk vs Human Call Center" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Nexa solve the missed-call problem in fundamentally different ways. Callacy is a complete AI front desk — answering, qualifying, booking, and updating your CRM natively, without a stack of integrations, at one flat and predictable price. Nexa is a traditional human call center, offering real operator judgment for businesses that specifically need it, billed on a minute-based structure with overage exposure and contract commitments.</p>
          <p>Choose Callacy when you want a full front desk that scales instantly, handles simultaneous calls, and costs the same every month. Choose Nexa when human-operator judgment is a non-negotiable requirement and your business can support minute-based, contract-backed pricing.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: map your actual call volume, length, and concurrency needs, then compare that reality against both models — not just the advertised starting price.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best complete AI front desk for predictable, all-inclusive coverage.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Nexa</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best human call center option for businesses that require live operators.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-nexa" />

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

function GlanceCard({ tone, name, intro, items }: { tone: "callacy" | "other"; name: string; intro: string; items: string[] }) {
  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
      <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${tone === "callacy" ? "bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-400" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"}`}>
        {tone === "callacy" ? <Zap className="h-3 w-3" /> : <UserCheck className="h-3 w-3" />}
        {tone === "callacy" ? "AI front desk" : "Human call center"}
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
