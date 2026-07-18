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
  "Pricing Transparency",
  "Conversational AI Quality",
  "Workflow Automation",
  "Setup & Agency Use",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Conversational AI phone agent with workflow automation", other: "AI platform for closing and support" },
  { label: "Billing", callacy: "Published tiered plans", other: "Not publicly disclosed" },
  { label: "Setup", callacy: "Around 30 minutes", other: "Not publicly disclosed" },
];

const CALLACY_BEST = [
  "Businesses that want to see exact pricing and feature tiers before signing up",
  "Teams that want a phone agent to also handle quoting, invoicing, and workflow automation",
  "Agencies wanting a white-label option with published Enterprise-tier terms",
];
const OTHER_BEST = [
  "Your business specifically wants an AI positioned around closing sales, not just answering calls",
  "You're comfortable requesting pricing and feature details directly rather than comparing published plans",
  "You have existing infrastructure Avoca is already known to integrate with",
];

const CALLACY_HIGHLIGHTS = [
  "Published pricing from pay-as-you-go through Enterprise",
  "Natural Language Workflow Automation for calls, scheduling, and CRM updates",
  "Roughly 30-minute setup with no developer required",
  "Quote, invoice, and appointment automation included across plans",
  "White-label option available for agencies at the Enterprise tier",
];
const OTHER_HIGHLIGHTS = [
  "Positioned around sales closing and customer support",
  "Operates 24/7 according to its own marketing",
  "Pricing model not publicly disclosed",
  "Feature specifics (integrations, compliance, languages) largely undisclosed",
  "Direct inquiry likely required to evaluate fit",
];

const CALLACY_SUITED = [
  "Businesses that want to compare real pricing and features before committing",
  "Teams that want quoting, invoicing, and booking handled inside the same call",
  "Owners who want to describe a process once and have it automated, rather than configuring it manually",
  "Agencies wanting a white-label phone AI product to offer clients",
  "Businesses in trades, healthcare, real estate, and similar service industries",
  "Teams that want measurable outcomes like fewer missed calls and more booked appointments",
];
const OTHER_SUITED = [
  "Businesses comfortable requesting pricing and specifications directly rather than comparing published plans",
  "Teams specifically drawn to Avoca's sales-and-support-focused positioning",
  "Buyers who prioritize a guided sales conversation over self-serve comparison",
  "Businesses that don't need publicly confirmed compliance or integration detail upfront",
  "Organizations willing to evaluate fit through direct demos rather than published documentation",
];

const OTHER_LIMITATIONS = [
  {
    title: "Pricing isn't published anywhere",
    body: "Unlike most AI phone platforms that list starting prices and tier structures openly, Avoca's cost isn't available without contacting the company directly.",
    example: "A business trying to budget for an AI phone solution has no way to compare Avoca's cost against alternatives without first going through a sales conversation.",
    takeaway: "This adds a step to the evaluation process that transparent-pricing competitors don't require.",
  },
  {
    title: "Several standard features aren't publicly confirmed",
    body: "Capabilities like call screening and routing, bilingual support, instant call summaries, and no-code configuration aren't confirmed in public materials, which makes it difficult to know what's actually included without directly asking.",
    example: "A business wanting bilingual call handling has no way to confirm whether Avoca supports it before starting a sales conversation.",
    takeaway: "Buyers should request a documented feature list rather than relying on general platform descriptions.",
  },
  {
    title: "Human escalation appears limited to a business's own team",
    body: "Public information indicates Avoca doesn't offer its own built-in human support layer, escalating instead to a client's own customer service team if one is staffed.",
    example: "A business without its own support staff on standby may not have a fallback option if a call genuinely needs human handling.",
    takeaway: "Businesses that want a built-in escalation path, not just their own team as the fallback, should clarify this directly with Avoca.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "Published Pricing", callacy: "yes", other: "Not disclosed" },
  { feature: "Conversational, Non-Scripted AI", callacy: "yes", other: "Not publicly detailed" },
  { feature: "Appointment Booking", callacy: "yes", other: "Per Avoca's positioning" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "CRM Integrations", callacy: "Professional tier+", other: "Not publicly confirmed" },
  { feature: "Bilingual Support", callacy: "Configurable", other: "Not publicly confirmed" },
  { feature: "Human Escalation", callacy: "To your team", other: "Client's own staffed team, if available" },
  { feature: "White-Label / Agency Option", callacy: "Enterprise tier", other: "Not publicly confirmed" },
  { feature: "Setup Time", callacy: "About 30 minutes", other: "Not publicly disclosed" },
];

const SIDE_BY_SIDE = [
  { cat: "Pricing Transparency", callacy: "Fully published tiers", other: "Not disclosed", fit: "Callacy" },
  { cat: "Conversational Quality", callacy: "Natural, context-aware, no scripts", other: "Not publicly detailed", fit: "Callacy for confirmed detail" },
  { cat: "Workflow Automation", callacy: "Natural language, multi-step", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Setup Speed", callacy: "About 30 minutes", other: "Not publicly disclosed", fit: "Callacy for known timeline" },
  { cat: "Human Escalation", callacy: "Built-in path to your team", other: "Depends on client's own staffing", fit: "Callacy for clarity" },
  { cat: "Agency / White-Label", callacy: "Available at Enterprise tier", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Sales-Focused Positioning", callacy: "Broad, service-business focused", other: "Explicitly built around closing deals", fit: "Depends on priority" },
  { cat: "Evaluation Method", callacy: "Compare published plans directly", other: "Requires direct sales conversation", fit: "Depends on preference" },
];

const PRICING_ROWS = [
  { factor: "Pricing model", callacy: "Published tiered plans, pay-as-you-go option available", other: "Not publicly disclosed" },
  { factor: "Entry-level fee", callacy: "$0.25/min pay-as-you-go, or $89/month Starter with 500 minutes included", other: "Not publicly disclosed" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "Not publicly disclosed" },
  { factor: "Contract requirement", callacy: "Not required, cancel anytime", other: "Not publicly disclosed" },
  { factor: "Best value fit", callacy: "Businesses wanting to compare exact costs upfront", other: "Businesses comfortable requesting a custom quote" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want to see real numbers before committing",
    body: "You'd rather compare exact pricing tiers and features on a page than start with a sales call to learn the basics.",
    points: ["Published pricing matters to your evaluation process", "You want to know minute allowances and overage rates upfront", "You want measurable outcomes data to reference"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if quoting, invoicing, or workflow automation matter",
    body: "You want the phone agent to do more than answer, including handling quotes, invoices, and multi-step processes described in plain English.",
    points: ["Quote and invoice automation during the call is a priority", "You want to build workflows without a developer", "You're an agency interested in a white-label option"],
  },
  {
    brand: "other" as const,
    title: "Consider Avoca if its specific sales-closing positioning appeals to you",
    body: "Your business is specifically drawn to how Avoca frames its role in closing deals, and you're willing to evaluate details directly.",
    points: ["You're comfortable with a discovery-call-driven sales process", "Avoca's stated focus aligns closely with your specific use case", "You don't need published pricing to begin evaluating a vendor"],
  },
  {
    brand: "other" as const,
    title: "Consider Avoca if you already use tools it's known to work with",
    body: "If your business has existing infrastructure specifically compatible with Avoca, a direct conversation may clarify fit faster than a published comparison can.",
    points: ["You have specific integration requirements to confirm directly", "You want a tailored proposal rather than a standard tier", "Custom terms matter more to you than a published price list"],
  },
];

const FAQS = [
  { q: "Why doesn't Avoca publish its pricing?", a: "That detail isn't available publicly at the time of this review. Businesses interested in Avoca's pricing would need to contact the company directly for a quote." },
  { q: "Does Callacy have published pricing I can compare?", a: "Yes. Callacy publishes pay-as-you-go, Starter, Professional, and Enterprise pricing with specific minute allowances and overage rates on its pricing page." },
  { q: "Does Avoca offer human escalation like Callacy?", a: "Public information indicates Avoca can escalate to a client's own staffed customer service team if one exists, rather than offering a built-in human support layer of its own." },
  { q: "Can Callacy handle more than just answering calls?", a: "Yes. Callacy includes appointment booking, lead qualification, and quote and invoice automation, along with Natural Language Workflow Automation for building multi-step processes." },
  { q: "Is Avoca's feature set confirmed publicly?", a: "Not in detail. Capabilities such as bilingual support, call screening, and CRM integrations aren't confirmed in Avoca's public materials as of this review." },
  { q: "Does Callacy offer a white-label option for agencies?", a: "Yes, Callacy's Enterprise tier includes a white-label option for agencies managing multiple client accounts under their own brand." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Avoca's pricing is not publicly available and could not be verified or estimated for this comparison." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsAvoca() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Avoca: AI Phone Assistant Comparison (2026)",
    description:
      "Comparing Callacy and Avoca? See Callacy's published pricing and workflow automation features next to what's publicly known about Avoca's AI phone platform.",
    canonical: "https://callacy.com/comparison/callacy-vs-avoca",
  });

  // Callacy has published tiers; Avoca's pricing is undisclosed, so only Callacy
  // can be estimated. Scales smoothly across the ~$89 (Starter) to ~$249
  // (Professional) band as call volume rises; Avoca can't be estimated at all.
  const callacyCost = Math.round(89 + (monthlyCalls / 500) * (249 - 89));

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-avoca-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Avoca</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Avoca:</span>
              <span className="block text-brand-600">Published Pricing vs an Undisclosed Model</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Avoca positions itself as an AI platform that helps businesses close deals and support customers
              around the clock, but very little about how it actually works is available publicly. This comparison
              looks at Callacy's conversational AI phone agent, its published pricing tiers, and its workflow
              automation tools next to what's actually known about Avoca.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-avoca" title="Callacy vs Avoca" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-avoca" title="Callacy vs Avoca" heading="Share this page" />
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
                    <span className="px-3 py-2">Avoca</span>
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
                    Our editorial team compared Callacy's published pricing, feature tiers, and customer outcomes
                    against what Avoca discloses publicly. Callacy stands out for pricing transparency and
                    natural-language workflow building. Avoca's actual capabilities are difficult to evaluate since
                    most feature and pricing details aren't published.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Avoca" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The clearest difference between Callacy and Avoca isn't a feature comparison; it's a transparency comparison. Callacy publishes its pricing tiers, minute allowances, and feature breakdown openly, so a business can evaluate the actual cost and capability before signing up. Avoca's pricing model, feature set, and integrations are largely undisclosed publicly, which makes a direct side-by-side harder to build with confidence.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want to see exact pricing, minute allowances, and feature tiers before committing, along with a phone agent built specifically around natural conversation and workflow automation.</p>
          <p><b className="text-gray-900 dark:text-white">Avoca may be worth evaluating</b> directly if a business is specifically drawn to its stated 24/7 sales and support positioning, though the lack of public pricing and feature detail means most of that evaluation would need to happen through a direct sales conversation.</p>
          <p>Ultimately, the right choice depends heavily on how much a business values being able to compare real numbers upfront versus requesting a quote and going through discovery calls.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Avoca may be worth evaluating if:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Avoca" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="Conversational AI agent" name="Callacy — Conversational AI Phone Agent With Published Pricing"
            intro="Callacy answers calls with natural, unscripted conversation, books appointments, qualifies leads, and can build multi-step workflows described in plain English, all across clearly published pricing tiers."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="AI platform" name="Avoca — AI Platform for Closing and Support"
            intro="Avoca is described as a platform that uses AI to help businesses close deals and support customers continuously, though public detail on how it handles specific call scenarios, integrations, and pricing is limited."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy was built after speaking with hundreds of business owners who described the same problem in different words: too busy running the business to catch every call, and every missed call walking straight to a competitor. The result is a conversational AI phone agent that doesn't rely on scripts or decision trees. It listens, understands context, handles interruptions, and responds the way an experienced receptionist would. Beyond answering, Callacy books appointments, qualifies leads, and can be set up to handle quoting and invoicing directly from a call. Its Natural Language Workflow Automation lets a business describe a process in plain English and have Callacy turn it into a live, multi-step workflow involving calls, scheduling, follow-ups, and CRM updates, without needing a developer to build it.</p>
          <p>Setup is designed to take about 30 minutes using a guided prompt generator, and most businesses are live the same day. For agencies, Callacy also offers a white-label option at the Enterprise tier, letting them manage multiple client accounts and set their own pricing under their own brand.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built around transparent, tiered pricing and natural-language automation, so it's worth noting where that model might not be the right match.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Minute allowances still apply outside Enterprise" body="Only the Enterprise tier includes unlimited minutes. Businesses with very high call volume on lower tiers should model their expected usage against the Starter or Professional allowances and overage rates before choosing a plan." />
          <MiniPoint n={2} title="Not built around undisclosed custom sales engagements" body="Callacy's pricing is published and standardized. Businesses that specifically want a fully custom, sales-led engagement with negotiated terms outside the published tiers would need to inquire about Enterprise pricing directly." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses that want to see real numbers and compare plans directly. It's less suited to buyers who prefer an entirely custom, discovery-call-driven sales process for every account.</p>
      </Section>

      {/* ── WHAT IS AVOCA ────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Avoca?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Avoca is described publicly as an AI platform that helps businesses close deals and support customers around the clock. Beyond that positioning statement, most of the specifics that typically matter in a buying decision, including pricing structure, starting price, per-call or per-minute costs, contract terms, and setup fees, are not publicly disclosed.</p>
          <p>The same is true for many individual capabilities. Public information doesn't confirm whether Avoca offers bilingual support, call screening and prioritization, instant call summaries, AI voice customization, Zapier or Make integrations, no-code configuration, or Slack and Teams connectivity. This doesn't necessarily mean these capabilities are absent, only that they aren't confirmed in publicly available material at the time of this review. For a business evaluating Avoca, this generally means pricing and detailed feature confirmation would need to happen through a direct conversation with Avoca's sales team rather than through published materials.</p>
        </div>
        <SuitedList title="Avoca is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Because pricing, contract terms, and much of Avoca's feature set are not publicly disclosed, confirm all details directly with Avoca before making a purchasing decision. Treat any third-party comparison of undisclosed items as provisional until verified.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Avoca (Based on Publicly Available Information)</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Avoca may be a reasonable option for businesses willing to evaluate it through direct conversation. It's a harder case for buyers who want to self-serve a comparison using published pricing and documented features.</p>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Avoca" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Avoca</th>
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
                <th className="px-4 py-3 font-semibold">Avoca</th>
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
            The most significant difference between Callacy and Avoca isn't a specific feature; it's how much either
            company shows you before you talk to sales. Callacy publishes its pricing tiers, minute allowances, and
            feature breakdown in detail, and backs that up with measurable customer outcomes like reduced missed calls
            and increased booked appointments. Avoca's public materials focus on positioning rather than specifics,
            describing what it aims to do without confirming how it does it or what it costs. Businesses that value
            being able to self-serve a comparison will generally find Callacy easier to evaluate. Businesses
            comfortable working through a discovery process may still find Avoca worth a direct conversation.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Published Tiers vs an Undisclosed Model" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Callacy's Tiers Are Fully Published", d: "From pay-as-you-go through Enterprise, Callacy lists exact monthly prices, minute allowances, and overage rates, so a business can estimate its real cost before signing up." },
            { t: "Avoca's Pricing Requires Direct Contact", d: "No starting price, per-call rate, or contract terms are published for Avoca, which means cost comparison isn't possible without a sales conversation." },
            { t: "Verify Current Details Either Way", d: "Published pricing can still change over time. Confirm current numbers directly on each provider's pricing page, or through direct contact where pricing isn't public." },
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
                <th className="px-4 py-3 font-semibold">Avoca Model</th>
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
                <span className="rounded bg-brand-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Published tiers</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-brand-700 dark:text-brand-400">~${callacyCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Published tiered plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89–$249/month depending on minute volume and features needed</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Starter or Professional tier likely covers this volume, with CRM integrations available on Professional.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Avoca (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Not disclosed</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">N/A<span className="text-sm font-medium text-gray-400"> — quote required</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Not publicly disclosed</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Unknown, requires direct quote</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">No published data available to estimate cost at this volume.</dd></div>
              </dl>
            </div>
          </div>
          <p className="mt-4 text-[11px] text-gray-400">Estimates modeled from publicly available pricing as of mid-2026 for budgeting purposes only. Avoca's pricing is not publicly available and cannot be estimated. Verify current rates with each provider.</p>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for an AI Phone Agent With Pricing You Can Actually See?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Avoca's pricing and much of its feature set aren't publicly available, which means most of the evaluation
            work happens after you've already reached out. Callacy publishes its plans, minute allowances, and feature
            tiers openly, and backs them with real customer outcomes, so you can compare the real cost and capability
            before you ever request a demo.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Published pricing from pay-as-you-go through Enterprise", "Natural Language Workflow Automation included", "Quote, invoice, and appointment automation across plans", "About 30 minutes to get set up and live", "White-label option available for agencies"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Avoca: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="Transparent Plans vs an Undisclosed Model" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Avoca take very different approaches to how they present themselves to potential buyers. Callacy publishes its pricing tiers, minute allowances, and feature breakdown openly, alongside measurable outcomes like reduced missed calls and increased booked appointments. Avoca's public materials describe its positioning around closing deals and supporting customers, but leave pricing and most feature specifics undisclosed.</p>
          <p>Choose Callacy when you want to evaluate real numbers and documented features before committing to a demo or sales call. Choose Avoca only after a direct conversation confirms the pricing, integrations, and capabilities your business actually needs, since that information isn't available publicly.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: try to answer your five most important buying questions using only each company's public materials. However many you can answer tells you how much homework is left before you can make a confident decision.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best transparent option for businesses that want to compare real pricing and features upfront.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Avoca</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best evaluated directly for businesses drawn to its sales-closing positioning.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-avoca" />

      {/* ── DISCLOSURE ───────────────────────────────────────────────────── */}
      <section className="bg-white px-4 py-8 dark:bg-black">
        <div className="mx-auto max-w-5xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-gray-500">
            <span>{PUBLISHED} · {AUTHOR}</span>
            <a href="/comparison" className="font-semibold text-brand-600 hover:text-brand-700">← Back to Comparisons</a>
          </div>
          <p className="border-t border-gray-100 pt-4 text-[10px] leading-relaxed text-gray-400 dark:border-gray-900">
            Pricing and features reflect publicly available information as of mid-2026 and may change. Avoca's pricing
            and much of its feature set are not publicly disclosed; details attributed to Avoca reflect its public
            positioning only. This comparison is for informational purposes only — verify current rates and terms
            directly with each provider before purchasing. All trademarks belong to their respective owners.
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
