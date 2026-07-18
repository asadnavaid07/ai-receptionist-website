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
  "Ready-Made vs Build-Your-Own",
  "Technical Skill Required",
  "Pricing at Real Usage",
  "Setup Time",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete, ready-to-use front desk", other: "Voice AI development platform" },
  { label: "Billing", callacy: "Predictable, all-inclusive", other: "Tiered, minute-based with overage" },
  { label: "Setup", callacy: "Minutes", other: "Hours to days, technical configuration" },
];

const CALLACY_BEST = [
  "Business owners who want calls answered without any setup or coding",
  "Teams without dedicated technical staff to manage a platform",
  "Owners who want appointment booking and CRM sync working immediately",
];
const OTHER_BEST = [
  "Agencies and developers building custom voice AI products",
  "Teams that want granular control over call flows and prompts",
  "Businesses with technical staff available to configure and maintain the system",
];

const CALLACY_HIGHLIGHTS = [
  "No technical skill required to get started",
  "Pre-configured for real business conversations",
  "Flat, predictable pricing with no per-minute overage",
  "Booking and CRM sync included natively",
  "Live in minutes, not days",
];
const OTHER_HIGHLIGHTS = [
  "Deep customization of call flows and logic",
  "Multi-language support for global use cases",
  "Workflow automation tools for complex integrations",
  "Requires configuration before it can handle real calls",
  "Minute-based pricing with overage charges once limits are reached",
];

const CALLACY_SUITED = [
  "Business owners who want an AI receptionist working the same day",
  "Teams without a developer or technical staff member on hand",
  "Companies that want booking and CRM updates included, not configured",
  "Owners who want predictable pricing without tracking usage",
  "Businesses that prefer a finished solution over a customizable toolkit",
  "Teams that want consistent call handling without ongoing maintenance",
];
const OTHER_SUITED = [
  "Agencies building voice AI solutions for multiple clients",
  "Developers who want to design custom call flows and prompts",
  "Businesses needing multi-language support for varied caller bases",
  "Teams with the technical capacity to configure and debug the platform",
  "Companies building something beyond a standard receptionist",
  "Buyers comfortable with usage-based, minute-limited pricing",
];

const OTHER_LIMITATIONS = [
  {
    title: "The entry plan is a sandbox, not a production tool",
    body: "Synthflow's Starter plan is priced to look accessible, but its minute allowance and configuration limits make it more suitable for testing than for handling actual business call volume at scale.",
    example: "A business expecting the Starter plan to cover real day-to-day call answering may find its minute allowance exhausted quickly once genuine call volume begins.",
    takeaway: "Businesses planning to use Synthflow for production call handling should budget for the Pro tier from the outset, not the advertised Starter price.",
  },
  {
    title: "Meaningful setup and technical skill are required",
    body: "Getting a working voice agent on Synthflow means designing call flows, writing prompts, and configuring integrations manually. This is a genuine strength for developers, but a real barrier for business owners without technical experience.",
    example: "A contractor without development experience may need to hire outside help just to get a basic call flow functioning properly.",
    takeaway: "The platform assumes a level of technical comfort that most small business owners simply don't have.",
  },
  {
    title: "Even the Pro tier carries minute limits and overage risk",
    body: "Moving up to Synthflow's Pro plan increases the monthly cost substantially, but doesn't remove usage limits. Per-minute overage charges still apply once the included allowance is used.",
    example: "A business with a busy month can exceed even the Pro plan's higher minute allowance and incur additional per-minute charges on top of the base fee.",
    takeaway: "Higher-tier pricing reduces the risk of hitting limits but doesn't eliminate it.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "Ready to Use Out of the Box", callacy: "yes", other: "Requires configuration" },
  { feature: "Technical Skill Required", callacy: "None", other: "Moderate to high" },
  { feature: "Appointment Booking", callacy: "Included natively", other: "Requires manual setup" },
  { feature: "CRM Sync", callacy: "Included natively", other: "Requires manual integration" },
  { feature: "Flat, Predictable Pricing", callacy: "yes", other: "no" },
  { feature: "Pre-Trained for Business Calls", callacy: "yes", other: "Built by the user" },
  { feature: "Custom Call Flow Design", callacy: "no", other: "Full workflow builder" },
  { feature: "Multi-Language Support", callacy: "Bilingual included", other: "Extensive, configurable" },
  { feature: "Setup Time", callacy: "Minutes", other: "Hours to days" },
  { feature: "Built for Agency Reselling", callacy: "no", other: "yes" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Purpose", callacy: "Ready-made front desk", other: "Voice AI development platform", fit: "Depends on buyer type" },
  { cat: "Setup Requirement", callacy: "None, works immediately", other: "Manual configuration required", fit: "Callacy for speed" },
  { cat: "Technical Skill Needed", callacy: "None", other: "Moderate to high", fit: "Callacy for non-technical owners" },
  { cat: "Pricing Structure", callacy: "Flat, all-inclusive", other: "Tiered with minute overage", fit: "Callacy for predictability" },
  { cat: "Call Flow Customization", callacy: "Standard, pre-built", other: "Fully customizable", fit: "Synthflow for builders" },
  { cat: "Multi-Language Depth", callacy: "Bilingual included", other: "Extensive, configurable", fit: "Synthflow for global use cases" },
  { cat: "Agency or Reselling Use", callacy: "Not designed for this", other: "Built for this", fit: "Synthflow" },
  { cat: "Best-Fit Buyer", callacy: "Business owners wanting immediate results", other: "Developers and agencies building custom agents", fit: "Depends on need" },
];

const PRICING_ROWS = [
  { factor: "Pricing model", callacy: "Flat monthly front-desk price", other: "Tiered, minute-based with overage" },
  { factor: "Entry-level fee", callacy: "Predictable flat fee", other: "Low sandbox-level entry price" },
  { factor: "Production-ready cost", callacy: "Same flat price", other: "Requires Pro tier for real usage" },
  { factor: "Overage risk", callacy: "None", other: "Applies on every tier" },
  { factor: "Setup cost (time and skill)", callacy: "None required", other: "Meaningful time and technical skill required" },
  { factor: "Best value fit", callacy: "Business owners wanting immediate results", other: "Developers and agencies building custom agents" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want a receptionist working today",
    body: "You don't want to design a call flow, write a prompt, or configure integrations. You want the phone answered properly, starting now.",
    points: ["No technical staff available to build or maintain a platform", "You want appointment booking and CRM sync working immediately", "Predictable pricing matters more than deep customization"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you're not building a voice AI product",
    body: "You're a business owner who needs a front desk, not a developer building a custom AI agent for resale.",
    points: ["You just need calls answered, qualified, and booked", "You don't need multi-language configuration beyond standard bilingual support", "You'd rather not manage minute allowances or overage risk"],
  },
  {
    brand: "other" as const,
    title: "Choose Synthflow AI if you're building a custom voice agent",
    body: "You or your team want full control over call flow logic, prompts, and behavior.",
    points: ["You have development resources to design and maintain the system", "You need deep, configurable multi-language support", "You're comfortable with usage-based pricing and overage charges"],
  },
  {
    brand: "other" as const,
    title: "Choose Synthflow AI if you're an agency reselling voice AI",
    body: "You want to build voice AI agents for multiple clients under one platform.",
    points: ["You're building a product or service around the platform itself", "Custom workflow automation is a core requirement", "Budget supports Pro-tier pricing for production use"],
  },
];

const FAQS = [
  { q: "Is Synthflow AI harder to set up than Callacy?", a: "Yes. Synthflow requires designing call flows, writing prompts, and configuring integrations manually, which typically takes hours to days depending on complexity. Callacy is ready to use immediately, with no configuration required." },
  { q: "Is Synthflow's Starter plan enough for real business use?", a: "Generally not. The Starter plan functions more as a testing sandbox with limited minutes. Most businesses handling real call volume would need the higher-priced Pro tier." },
  { q: "Does Callacy require any coding or technical skill?", a: "No. Callacy is designed to work out of the box for business owners without development experience, unlike Synthflow, which is built for technical users." },
  { q: "Does Synthflow AI charge per minute?", a: "Yes, Synthflow applies minute-based pricing with overage charges once a plan's included minutes are exceeded, on every tier including Pro." },
  { q: "Is Callacy suitable for agencies building voice AI products?", a: "No. Callacy is built as a complete front desk for a single business, not as a development platform for building or reselling custom voice agents. Synthflow is designed for that use case." },
  { q: "Does Callacy include appointment booking and CRM sync by default?", a: "Yes, both are included natively as part of the standard front-desk workflow, with no additional configuration needed." },
  { q: "How accurate is the pricing in this comparison?", a: "Figures reflect publicly available pricing as of mid-2026. Tier structures and pricing can change, so verify current details directly with each provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsSynthflowAi() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Synthflow AI: Which Is Better in 2026?",
    description:
      "Comparing Callacy and Synthflow AI? See how Callacy's ready-to-use front desk compares to Synthflow's build-your-own voice AI development platform.",
    canonical: "https://callacy.com/comparison/callacy-vs-synthflow-ai",
  });

  // Callacy flat vs Synthflow Pro tier + per-minute overage — modeled from published pricing.
  const callacyCost = 209;
  const synthflowCost = 375 + Math.max(0, monthlyCalls - 150) * 0.9;

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-synthflow-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Synthflow AI</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Synthflow AI:</span>
              <span className="block text-brand-600">Which Is the Best Voice AI Agent for Your Business?</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Synthflow AI is a genuinely capable voice AI platform, built for developers and agencies who want to
              design custom phone agents from scratch. That flexibility is valuable for the right buyer, but most
              small businesses don't want to build an AI agent. They want one that already works. This guide compares
              Callacy's ready-made front desk approach with Synthflow's developer-first platform.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-synthflow-ai" title="Callacy vs Synthflow AI" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-synthflow-ai" title="Callacy vs Synthflow AI" heading="Share this page" />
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
                    <span className="px-3 py-2">Synthflow AI</span>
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
                    Our editorial team reviewed Synthflow's published tier structure, minute allowances, and technical
                    requirements against Callacy's ready-to-use, all-inclusive front-desk model. Callacy stands out for
                    requiring no configuration or technical skill. Synthflow's strength is deep customization for teams
                    that specifically want to build their own call flows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Synthflow AI" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The real question isn't which platform has better AI. It's whether you want a finished product or a toolkit for building one. Synthflow gives you the pieces to construct a custom voice AI agent, complete with workflow builders and prompt configuration. Callacy gives you a front desk that's already built and ready to answer calls the moment you connect it.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for business owners who want an AI receptionist working today, without writing prompts, designing call flows, or maintaining a technical configuration over time.</p>
          <p><b className="text-gray-900 dark:text-white">Synthflow AI is generally better</b> for developers and agencies who want to build fully custom voice AI agents, whether for their own use or for reselling to clients, and who have the technical capacity to design and maintain those workflows.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Synthflow AI is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Synthflow AI" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" name="Callacy — A Front Desk That's Ready From the Start"
            intro="A complete AI front desk designed to work immediately, with no coding, no prompt writing, and no workflow builder required. Answering, lead qualification, booking, and CRM updates are already built in."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" name="Synthflow AI — A Platform for Building Custom Voice Agents"
            intro="A development platform that lets technical users design their own AI phone agents, with tools for workflow automation, prompt engineering, and multi-language configuration."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy is built on a simple premise. A small business owner shouldn't need to learn a development platform just to have their phone answered properly. It functions as a complete front desk, handling call answering, lead qualification, appointment booking, and CRM updates as one connected process, with nothing to configure before it can start working.</p>
          <p>This matters because many voice AI tools on the market are actually development platforms first and receptionists second. They offer real power for the right technical buyer, but that power comes with a learning curve most business owners don't have time for. Callacy skips that step entirely. There's no call flow to design and no prompt to write. The front desk is already built.</p>
          <p>Because it's a finished product rather than a toolkit, Callacy is also priced predictably. There's no minute meter to watch and no overage fee to plan around, regardless of how the platform is actually used day to day.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm Callacy's current plan details and included functionality directly on the pricing page, since specifics can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built to be ready-to-use, so it's worth understanding where a build-your-own platform like Synthflow might genuinely be the better tool.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Not designed for custom call flow building" body="Callacy doesn't offer a workflow builder or prompt-engineering interface. Businesses or agencies that specifically want to design their own custom call logic from the ground up will find a development platform better suited to that goal." />
          <MiniPoint n={2} title="Not aimed at reselling or multi-client deployment" body="Callacy is built for a single business's front desk, not as infrastructure for an agency building and reselling voice AI agents to multiple clients." />
        </div>
      </Section>

      {/* ── WHAT IS SYNTHFLOW ────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Synthflow AI?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Synthflow AI is a voice AI development platform aimed at developers and agencies who want to build custom phone agents. It provides the underlying tools, including workflow automation, prompt configuration, and multi-language support, needed to design a voice AI agent from scratch.</p>
          <p>Its pricing reflects that development-first positioning. The entry-level Starter plan is priced as an accessible way to begin testing the platform, but functions more as a limited sandbox than a production-ready tool for handling real business call volume. Reaching a plan capable of supporting meaningful call volume typically means moving to the Pro tier, which carries a considerably higher monthly price and still includes minute limits with per-minute overage charges once that allowance is exceeded.</p>
          <p>For agencies and technical teams that want full control over how a voice AI agent behaves, this structure makes sense. The platform is designed to be built upon, not used immediately out of the box.</p>
        </div>
        <SuitedList title="Synthflow AI is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Synthflow's current tier pricing, minute allowances, and overage rates directly with Synthflow, since usage-based plans can shift the real cost as call volume grows.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Synthflow AI</h3>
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
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Synthflow AI" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Synthflow AI</th>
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
                <th className="px-4 py-3 font-semibold">Synthflow AI</th>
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
            The clearest way to frame Callacy against Synthflow AI is finished product versus development toolkit.
            Synthflow offers real depth for technical users who want to design their own call flows, prompts, and
            integrations, and that flexibility genuinely matters for agencies building custom voice AI products.
            Callacy is built for the opposite use case. It's meant to work the moment it's connected, with no
            configuration, no prompt writing, and no minute tracking. Businesses should be honest about which category
            they actually fall into before choosing.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="All-Inclusive Flat Rate vs Tiered Development Platform" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "The Starter Tier Rarely Covers Real Usage", d: "Synthflow's entry price is built around testing and light experimentation, not sustained business call volume. Comparing it directly to a production-ready tool understates the real cost." },
            { t: "Overage Applies Even at Higher Tiers", d: "Moving up to a higher plan increases the minute allowance but doesn't remove per-minute overage charges once that allowance is used." },
            { t: "Verify Current Tier Pricing", d: "Plan structures, minute limits, and overage rates can change. Confirm current details directly on each provider's pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Synthflow AI Model</th>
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
                <span className="font-bold text-gray-900 dark:text-white">Synthflow AI (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Pro tier + overage</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${Math.round(synthflowCost)}+<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">Production-level usage typically requires the Pro tier, and overage charges apply once minutes are exceeded.</p>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Works Without Any Setup?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Synthflow AI is a capable platform for developers who want to build their own voice agent, but it requires
            real technical skill and time before it can handle actual business calls. Callacy is a complete front desk
            that's ready the moment you connect it, with no coding, no prompt writing, and no configuration required.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Answers calls immediately, with no setup process", "Appointment booking and CRM sync included natively", "Flat, predictable pricing with no per-minute overage", "No technical skill or development resources needed", "Pre-trained for real business conversations"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Synthflow AI: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="Ready-Made Front Desk vs Custom-Built Voice Agent" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Synthflow AI serve fundamentally different buyers. Synthflow is a genuinely powerful development platform for building custom voice AI agents, best suited to developers and agencies with the technical capacity to design and maintain their own call flows. Callacy is a complete, ready-to-use front desk built for business owners who want their calls answered, qualified, and booked without any setup process.</p>
          <p>Choose Callacy when you want a working solution today, without writing prompts or managing a technical platform. Choose Synthflow AI when your goal is to build a fully custom voice AI product and you have the resources to do it.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: decide honestly whether your business needs a finished front desk or the tools to build one, then compare each option against that specific need rather than the advertised entry price.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best ready-to-use front desk for business owners who want results immediately.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Synthflow AI</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best development platform for agencies and developers building custom voice agents.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-synthflow-ai" />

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
        {tone === "callacy" ? "Ready to use" : "Build your own"}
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
