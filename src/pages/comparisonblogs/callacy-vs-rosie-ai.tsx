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
  "Answering vs Front-Office Management",
  "Plan Tiers & Feature Gating",
  "Pricing Transparency",
  "Setup Simplicity",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Tiered AI answering plans" },
  { label: "Billing", callacy: "Predictable, all-inclusive", other: "Plan-based, feature-gated" },
  { label: "Setup", callacy: "Minutes", other: "Minutes" },
];

const CALLACY_BEST = [
  "Businesses that want booking and call handling included from day one, not gated behind a higher tier",
  "Owners who don't want to manage a separate stack of integrations for basic front-desk tasks",
  "Teams that want one predictable price for the full set of front-office functions",
];
const OTHER_BEST = [
  "Businesses that only need entry-level call answering and message-taking",
  "Teams comfortable starting small and upgrading plans as needs grow",
  "Owners prioritizing the lowest possible starting monthly price",
];

const CALLACY_HIGHLIGHTS = [
  "Appointment booking and call handling included by default",
  "No feature-gating behind higher-priced tiers",
  "Runs as one connected system — no integration stack required",
  "Flat, predictable pricing",
  "Fast, self-serve setup",
];
const OTHER_HIGHLIGHTS = [
  "Entry-tier plan focused on call answering and messaging",
  "Appointment booking and transfers require a higher plan tier",
  "\"Unlimited minutes\" positioning, with enterprise-contract terms for high-volume use",
  "General small-business focus rather than industry-specific",
  "Monthly billing structure",
];

const CALLACY_SUITED = [
  "Businesses that want booking and call handling included, not tier-gated",
  "Owners who don't want to assemble a stack of integrations for basic functions",
  "Teams that want one predictable price covering the full front-office workflow",
  "Companies that want fast, self-serve setup without a plan-selection process",
  "Businesses that want consistent front-desk behavior without managing separate tools",
  "Owners who'd rather have one system do the job than coordinate several",
];
const OTHER_SUITED = [
  "Businesses that only need basic call answering and message-taking",
  "Teams comfortable starting on a lower tier and upgrading later",
  "Owners prioritizing the lowest advertised monthly starting price",
  "Businesses without an immediate need for appointment booking",
  "General small businesses without industry-specific call-handling needs",
  "Teams willing to negotiate enterprise terms if volume grows significantly",
];

const OTHER_LIMITATIONS = [
  {
    title: "Core front-desk features sit behind a higher tier",
    body: "Appointment booking and call transfers — functions most businesses consider basic front-desk requirements — aren't included on the entry plan. Getting them means moving up to a substantially higher-priced tier.",
    example: "A small contractor who signs up expecting to book appointments through the AI may find that capability isn't available until upgrading to the Scale plan.",
    takeaway: "The advertised entry price doesn't reflect the cost of a fully functional front desk.",
  },
  {
    title: "\"Unlimited minutes\" comes with a volume caveat",
    body: "While Rosie AI markets unlimited minutes, businesses with genuinely high call volume can be routed toward enterprise contract terms rather than the standard published pricing.",
    example: "A growing business that scales past typical usage may find its account moved toward custom enterprise pricing instead of staying on the advertised plan.",
    takeaway: "\"Unlimited\" is worth clarifying directly with Rosie AI before assuming it applies at any volume.",
  },
  {
    title: "General-purpose focus, not industry-specific",
    body: "Rosie AI is built for small businesses broadly, without the specialized call-handling trained for specific industries like trades, contracting, or field services.",
    example: "A plumbing or HVAC business with emergency-call nuances and quoting-specific questions may find a general-purpose tool less tailored to those scenarios.",
    takeaway: "Businesses in specialized trades should evaluate how well the AI handles industry-specific call types before committing.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "AI Call Answering", callacy: "yes", other: "yes" },
  { feature: "Appointment Booking", callacy: "Included by default", other: "Higher tier required" },
  { feature: "Call Transfers", callacy: "Included by default", other: "Higher tier required" },
  { feature: "CRM / Record Keeping", callacy: "Native", other: "Varies by plan" },
  { feature: "Flat, All-Inclusive Pricing", callacy: "yes", other: "no" },
  { feature: "No Integration Stack Required", callacy: "yes", other: "partial" },
  { feature: "High-Volume Predictability", callacy: "yes", other: "Enterprise-contract caveat" },
  { feature: "Industry-Specific Handling", callacy: "Configurable", other: "General small-business focus" },
  { feature: "Fast Self-Serve Setup", callacy: "yes", other: "yes" },
  { feature: "Contract Required", callacy: "no", other: "Enterprise terms at high volume" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Model", callacy: "Complete front desk", other: "Tiered AI answering", fit: "Callacy for full functionality" },
  { cat: "Booking & Transfers", callacy: "Included by default", other: "Gated to higher tier", fit: "Callacy" },
  { cat: "Pricing Transparency", callacy: "Flat, all-inclusive", other: "Feature-gated by plan", fit: "Callacy" },
  { cat: "High-Volume Handling", callacy: "Predictable flat pricing", other: "Enterprise-contract caveat", fit: "Callacy" },
  { cat: "Integration Requirements", callacy: "Minimal — native front desk", other: "May require add-ons for full function", fit: "Callacy for simplicity" },
  { cat: "Industry Specialization", callacy: "Configurable to business needs", other: "General small-business focus", fit: "Depends on use case" },
  { cat: "Entry-Level Price Point", callacy: "Flat rate covers full function", other: "Lower entry price, limited function", fit: "Depends on priority" },
  { cat: "Best-Fit Buyer", callacy: "Businesses wanting full front-office automation", other: "Businesses needing basic answering only", fit: "Depends on requirement" },
];

const PRICING_ROWS = [
  { factor: "Pricing model", callacy: "Flat, all-inclusive front-desk price", other: "Tiered plans with feature gating" },
  { factor: "Entry-level fee", callacy: "Predictable flat fee, full functionality", other: "Lower entry price, answering only" },
  { factor: "Cost of full functionality", callacy: "Same flat price", other: "Requires upgrading to higher tier" },
  { factor: "High-volume risk", callacy: "Low — flat pricing", other: "Enterprise-contract terms possible" },
  { factor: "Best value fit", callacy: "Businesses wanting complete front-office automation", other: "Businesses needing basic answering only" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want a real front desk, not just an answering tool",
    body: "You want booking, call handling, and record-keeping working together from day one — not gated behind an upgrade.",
    points: ["Appointment booking is a must-have, not a future add-on", "You don't want to manage separate integrations for core functions", "Predictable, all-inclusive pricing matters"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want to avoid tier-hopping",
    body: "You'd rather have one plan that covers the full workflow than start small and upgrade later to unlock features you likely need anyway.",
    points: ["You know you'll need booking and call transfers eventually", "You want to avoid comparing feature lists across multiple tiers", "Fast setup with full functionality matters"],
  },
  {
    brand: "other" as const,
    title: "Choose Rosie AI if you only need basic call answering right now",
    body: "Your current need is simply making sure calls get answered and messages get taken — nothing more complex yet.",
    points: ["Booking and transfers aren't needed immediately", "You want the lowest possible starting price", "You're comfortable upgrading tiers later if needs grow"],
  },
  {
    brand: "other" as const,
    title: "Choose Rosie AI if you're a general small business without specialized needs",
    body: "You don't need industry-specific call handling and just want broad, general-purpose AI answering.",
    points: ["Your calls are simple and don't require trade-specific context", "You're fine with a monthly billing structure", "You want to test a lower tier before committing further"],
  },
];

const FAQS = [
  { q: "Does Rosie AI include appointment booking on its base plan?", a: "No. Appointment booking and call transfers are part of Rosie AI's higher-priced Scale plan, not the entry-level Professional plan. Callacy includes booking and call handling by default at its standard price." },
  { q: "Is Rosie AI's \"unlimited minutes\" really unlimited?", a: "Rosie AI advertises unlimited minutes, but high-volume usage can be routed toward custom enterprise-contract terms rather than the standard published pricing. Confirm current terms directly with Rosie AI." },
  { q: "What makes Callacy a \"front desk\" rather than just an answering tool?", a: "Callacy combines call answering, lead qualification, appointment booking, and record-keeping into one connected system, rather than treating booking and transfers as separate, higher-tier features." },
  { q: "Is Rosie AI cheaper than Callacy?", a: "Rosie AI's entry plan has a lower starting price, but it doesn't include booking or transfers. Once you compare the Rosie AI tier that includes those features, the price gap narrows or reverses depending on your needs." },
  { q: "Does Callacy require connecting outside booking or CRM tools?", a: "No. Callacy's booking and record-keeping functions are native to the platform, so there's no separate integration required to get standard front-desk functionality." },
  { q: "Is Rosie AI built for a specific industry?", a: "No, Rosie AI is designed as a general small-business tool rather than one specialized for a particular vertical like trades or field services." },
  { q: "How accurate is the pricing in this comparison?", a: "Figures reflect publicly available pricing as of mid-2026. Rates and plan structures can change, so verify current pricing directly with each provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsRosieAi() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Rosie AI: Complete Front Desk vs Tiered Plans (2026)",
    description:
      "Comparing Callacy and Rosie AI? See how Callacy's all-inclusive front desk compares to Rosie AI's tiered plans, where booking and transfers cost extra.",
    canonical: "https://callacy.com/comparison/callacy-vs-rosie-ai",
  });

  // Both are plan-based; Rosie needs the Scale tier for booking/transfer parity,
  // and very high volume can move accounts to enterprise terms.
  const callacyCost = 209;
  const rosieCost = 149;
  const rosieEnterprise = monthlyCalls > 300;

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-rosie-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Rosie AI</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Rosie AI:</span>
              <span className="block text-brand-600">The Difference Between Answering Calls and Managing Your Front Office</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Rosie AI positions itself as an affordable AI receptionist for small businesses, with a starting
              monthly plan that looks approachable on paper. But answering the phone is only one piece of running a
              front office; booking appointments, transferring calls, and keeping records straight are usually where
              the real work happens. This guide compares Rosie AI's tiered plan structure with Callacy's approach as
              a complete, self-contained front desk.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-rosie-ai" title="Callacy vs Rosie AI" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-rosie-ai" title="Callacy vs Rosie AI" heading="Share this page" />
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
                    <span className="px-3 py-2">Rosie AI</span>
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
                    Our editorial team compared Rosie AI's published plan tiers and feature gates against Callacy's
                    all-in-one front-desk model. Callacy stands out for including core front-office functions by
                    default; Rosie AI can work well for businesses that only need basic call answering at the entry
                    tier.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Rosie AI" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The real question isn't just "which one answers calls better"; it's whether you want an answering tool or an actual front office. Rosie AI answers calls well at its entry price, but appointment booking and call transfers — arguably the two things a front desk exists to do — sit behind a higher-priced tier. Callacy includes them from the start, as part of one connected system rather than a feature you unlock later.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want answering, booking, call handling, and record-keeping working together out of the box, without needing to upgrade plans or connect outside tools to get standard front-desk functionality.</p>
          <p><b className="text-gray-900 dark:text-white">Rosie AI is generally better</b> for businesses that only need basic call answering and message-taking, and don't currently need booking or transfer capability built in.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Rosie AI is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Rosie AI" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" name="Callacy — A Complete Front Desk, Not Just an Answering Tool"
            intro="Designed to run your entire front office — not just pick up the phone. Answering, lead qualification, appointment booking, and call handling are all part of the same system."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" name="Rosie AI — Tiered AI Answering Plans"
            intro="AI-powered call answering starting at an entry-level monthly price, with core front-desk features like appointment booking and call transfers reserved for a higher-priced plan tier."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy isn't built to be an AI receptionist that answers the phone and hands everything else back to you. It's built to be a complete front desk — the kind of system a business would traditionally need a person, a booking tool, and a CRM to replicate, all working together automatically.</p>
          <p>That distinction is the point. Many AI answering tools treat booking, transfers, and record-keeping as premium add-ons or separate integrations you have to configure. Callacy treats them as the job. It answers the call, qualifies the caller, books the appointment directly into your calendar, and keeps the record as one continuous action, not a chain of separate tools.</p>
          <p>Because it operates this way, there's no plan-tier decision to make about which front-desk features you actually get. The functions a front desk is supposed to perform are simply part of what Callacy does.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm Callacy's current plan details and included functionality directly on the pricing page, since specifics can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built to be a full front desk, so it's worth understanding where a simpler, answering-only tool might still make sense.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Built for full front-office needs, not just message-taking" body="If your only requirement is basic call answering and message delivery — no booking, no ongoing record-keeping — a lighter, single-purpose tool may feel like more than you need." />
          <MiniPoint n={2} title="Not structured around a low-tier entry option" body="Callacy doesn't separate its front-desk functions into a cheaper, stripped-down tier. Businesses that specifically want to start at the lowest possible price point with only answering, and add functionality later, may prefer a tiered model instead." />
        </div>
      </Section>

      {/* ── WHAT IS ROSIE AI ─────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Rosie AI?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Rosie AI is an AI receptionist platform aimed at small businesses, with a tiered plan structure. Its entry-level Professional plan focuses on core call-answering functionality at an accessible monthly price, positioned as a straightforward way to stop missing calls without a large investment.</p>
          <p>Features like appointment booking and call transfers, however, are reserved for Rosie AI's higher-priced Scale plan — a jump that can put essential front-desk functionality out of reach for solopreneurs and small contractors who signed up expecting an all-in-one solution. Rosie AI also advertises "unlimited minutes," though high-volume usage can push accounts toward enterprise-contract terms rather than staying on the standard published pricing.</p>
          <p>Rosie AI is a general small-business tool rather than one built around a specific vertical, which can be an advantage for broad applicability but means less industry-specific handling out of the box compared to specialized platforms.</p>
        </div>
        <SuitedList title="Rosie AI is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Rosie AI's current plan tiers, feature gating, and enterprise-contract terms directly with Rosie AI, since pricing and feature availability by tier can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Rosie AI</h3>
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
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Rosie AI" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Rosie AI</th>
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
                <th className="px-4 py-3 font-semibold">Rosie AI</th>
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
            The core distinction between Callacy and Rosie AI is what's actually included at the price you're paying.
            Rosie AI's entry tier is an affordable way to stop missing calls, but the features most businesses
            associate with an actual front desk — booking, transfers — require moving up to a considerably higher
            tier. Callacy doesn't split its functionality across tiers; the full front-office workflow is part of the
            base experience. Businesses should map the features they'll actually need against each provider's real,
            functional price — not just the lowest advertised number.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="All-Inclusive Front Desk vs Tiered Feature Gating" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare the Tier With the Features You Need", d: "Rosie AI's lowest published price reflects answering only. The tier that includes booking and transfers is priced considerably higher — that's the number to compare against a full-service alternative." },
            { t: "\"Unlimited\" Doesn't Always Mean Unlimited", d: "High-volume businesses on Rosie AI's unlimited-minutes plan may be moved to custom enterprise pricing, which changes the real cost picture at scale." },
            { t: "Verify Current Tier Pricing", d: "Plan structures and feature gating can change. Confirm current details directly on each provider's pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Rosie AI Model</th>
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
                <span className="font-bold text-gray-900 dark:text-white">Rosie AI (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Scale tier</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${rosieCost}+<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                Reaching feature parity with Callacy requires the higher-priced Scale tier.
                {rosieEnterprise && " At this volume, accounts may be moved to enterprise-contract terms."}
              </p>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Doesn't Require an Upgrade to Actually Work?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Rosie AI's entry plan answers calls, but booking and transfers — the functions that make it an actual
            front desk — sit behind a much higher tier. Callacy includes the whole workflow from the start:
            answering, booking, call handling, and record-keeping, all at one flat, predictable price.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Appointment booking and call handling included by default", "No feature-gating behind a higher tier", "No integration stack required for core functions", "Flat, predictable pricing at any call volume", "Fast, self-serve setup"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Rosie AI: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="A Front Desk vs. A Tiered Answering Tool" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Rosie AI both use AI to answer calls, but they solve different problems. Rosie AI is a tiered answering tool — affordable for basic call handling at the entry level, with real front-desk functionality like booking and transfers reserved for a higher tier. Callacy is a complete front desk from the outset, combining answering, booking, and record-keeping into one system at one flat price.</p>
          <p>Choose Callacy when you want the full front-office job done without upgrading plans or connecting extra tools. Choose Rosie AI when your current need is simple call answering and you're comfortable adding functionality — and the cost — later.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: list the front-desk functions your business actually needs today, then check which tier of each provider genuinely covers them — not just the lowest advertised price.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best complete front desk for businesses that want everything included.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Rosie AI</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best entry-level option for businesses needing basic call answering only.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-rosie-ai" />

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
        {tone === "callacy" ? "Full front desk" : "Tiered answering"}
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
