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
  "Included vs Gated Features",
  "Minute Caps & Overages",
  "Multi-Channel vs Focused Automation",
  "Setup & Cost at Scale",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Native, complete front desk", other: "Multi-channel platform, tiered gating" },
  { label: "Billing", callacy: "Flat, predictable", other: "Minute-capped, tier-gated" },
  { label: "Setup", callacy: "Minutes", other: "Minutes (multi-channel config takes longer)" },
];

const CALLACY_BEST = [
  "Businesses that want booking, CRM sync, and bilingual handling included at one flat price",
  "Teams that don't need chatbots or web voicebots and just want calls handled well",
  "Owners who want predictable costs without watching a minute allowance",
];
const OTHER_BEST = [
  "Businesses that want to choose between multiple AI voice models",
  "Teams that want a large voice library for brand customization",
  "Businesses that specifically need multi-channel tools (chat, forms, outbound) alongside phone answering",
];

const CALLACY_HIGHLIGHTS = [
  "Booking and CRM sync included at the base price",
  "Bilingual handling included, not tier-restricted",
  "Flat, predictable pricing regardless of call volume",
  "No multi-channel add-ons to configure or ignore",
  "Fast, self-serve setup",
];
const OTHER_HIGHLIGHTS = [
  "Choice of AI models (GPT-4, Claude, Grok) and 100+ voice options",
  "Multi-channel tools: chatbot, web voicebot, form capture",
  "Minute allowance scales by tier (200 minutes on Starter)",
  "Booking workflows and non-English support require Growth tier or above",
  "Zapier/API integrations reserved for Enterprise",
];

const CALLACY_SUITED = [
  "Businesses that want booking and bilingual support included, not gated",
  "Teams that don't need multi-channel tools they'd rarely configure or use",
  "Owners who want one flat price instead of comparing tier-by-tier feature lists",
  "Companies that want CRM updates handled natively, without extra setup",
  "Businesses that want fast, self-serve setup with full functionality from day one",
  "Teams that prioritize predictable pricing over customizable voice/model options",
];
const OTHER_SUITED = [
  "Businesses that want to select between multiple AI voice models",
  "Teams that value a large voice library for brand matching",
  "Businesses wanting multi-channel tools (chat, voicebot, forms) from one vendor",
  "Companies with budget to reach the Growth or Enterprise tier for full functionality",
  "Teams that need higher minute allowances built into a single plan",
  "Businesses with dedicated staff to configure multi-channel features",
];

const OTHER_LIMITATIONS = [
  {
    title: "Minute allowance runs out faster than expected",
    body: "The Starter plan's 200 monthly minutes translate to roughly 40–65 calls at typical call lengths — often just one or two calls a day before overage applies.",
    example: "A moderately busy week of calls can consume a meaningful share of the monthly minute allowance well before the month is over.",
    takeaway: "Businesses with even moderate call volume should model minute usage carefully against the Starter tier before committing.",
  },
  {
    title: "Core front-desk functions are tier-gated",
    body: "Booking workflows and non-English language support aren't included on the Starter plan; both require upgrading to the Growth tier, a substantial price increase.",
    example: "A business expecting the AI to book appointments directly finds that capability isn't active until moving to a higher-priced plan.",
    takeaway: "The functions most likely to matter for a \"front desk\" aren't part of the entry price.",
  },
  {
    title: "Integrations and call history have their own limits",
    body: "Zapier and API integrations are reserved for the Enterprise tier, and call log retention is capped at 50 or 100 calls depending on the plan, rather than kept indefinitely.",
    example: "A business wanting to connect its CRM automatically, or look back at older call records, may find both restricted outside the top-tier plan.",
    takeaway: "Workflow automation and historical record-keeping come at an added cost beyond the base plans.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "AI Call Answering", callacy: "yes", other: "yes" },
  { feature: "Appointment Booking", callacy: "Included", other: "Growth tier required" },
  { feature: "Bilingual Support", callacy: "Included", other: "Growth tier required" },
  { feature: "CRM / Integration Sync", callacy: "Native", other: "Enterprise tier required" },
  { feature: "Flat, Predictable Pricing", callacy: "yes", other: "no" },
  { feature: "Unlimited-Style Call Handling", callacy: "yes", other: "no" },
  { feature: "Call Log Retention", callacy: "Ongoing", other: "Capped (50–100 calls)" },
  { feature: "Multi-Channel Tools (Chat/Voicebot)", callacy: "no", other: "yes" },
  { feature: "Multiple AI Model Options", callacy: "no", other: "yes" },
  { feature: "100+ Voice Options", callacy: "no", other: "yes" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Model", callacy: "Focused, complete front desk", other: "Multi-channel, model-customizable platform", fit: "Depends on need" },
  { cat: "Booking Availability", callacy: "Included at base price", other: "Requires Growth tier", fit: "Callacy" },
  { cat: "Bilingual Support", callacy: "Included", other: "Requires Growth tier", fit: "Callacy" },
  { cat: "Integration Access", callacy: "Native, included", other: "Requires Enterprise tier", fit: "Callacy" },
  { cat: "Minute Handling", callacy: "Flat pricing, no cap anxiety", other: "200 min on Starter, overage risk", fit: "Callacy" },
  { cat: "Call Log Retention", callacy: "Ongoing", other: "Capped by tier", fit: "Callacy" },
  { cat: "Voice/Model Customization", callacy: "Standard voice", other: "100+ voices, multiple AI models", fit: "My AI Front Desk" },
  { cat: "Multi-Channel Reach", callacy: "Phone-focused", other: "Chat, voicebot, forms included", fit: "My AI Front Desk" },
];

const PRICING_ROWS = [
  { factor: "Pricing model", callacy: "Flat, all-inclusive front-desk price", other: "Tiered plans with minute caps and feature gates" },
  { factor: "Entry-level fee", callacy: "Predictable flat fee, full functionality", other: "Higher Starter price, limited functionality" },
  { factor: "Cost of full functionality", callacy: "Same flat price", other: "Requires Growth or Enterprise tier" },
  { factor: "Minute/usage risk", callacy: "Low — flat pricing", other: "Moderate to high — 200 min cap on Starter" },
  { factor: "Best value fit", callacy: "Businesses wanting a complete front desk included", other: "Businesses wanting voice/model customization and multi-channel tools" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want the full front desk included, not gated",
    body: "You want booking, bilingual handling, and CRM sync as part of your base plan — not a reason to upgrade later.",
    points: ["Appointment booking should work from day one", "You serve non-English-speaking callers and don't want to pay extra for it", "Predictable, flat pricing matters more than tier customization"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you don't need multi-channel tools",
    body: "Your business needs calls answered and booked, not chatbots or voicebots you'd rarely configure.",
    points: ["You want a focused tool, not an all-in-one platform with unused features", "You'd rather avoid managing minute allowances and overage risk", "Simplicity and predictability matter more than customization depth"],
  },
  {
    brand: "other" as const,
    title: "Choose My AI Front Desk if voice and AI model choice matter to you",
    body: "You want to select between different AI models and a wide voice library to match your brand precisely.",
    points: ["Voice customization is a priority", "You want to compare AI model behavior (GPT-4, Claude, Grok)", "You're comfortable managing tier-based feature access"],
  },
  {
    brand: "other" as const,
    title: "Choose My AI Front Desk if you want multi-channel tools bundled in",
    body: "You want chat, voicebot, and form-based lead capture alongside phone answering from one vendor.",
    points: ["Multi-channel reach is a genuine business need", "You have the budget and setup time for higher tiers", "You expect to grow into Enterprise-level integrations eventually"],
  },
];

const FAQS = [
  { q: "Does My AI Front Desk include appointment booking on its base plan?", a: "No. Booking workflows are reserved for My AI Front Desk's Growth tier and above. Callacy includes appointment booking at its standard price." },
  { q: "Is My AI Front Desk's bilingual support included on every plan?", a: "No, non-English support requires the Growth tier or higher on My AI Front Desk. Callacy includes bilingual handling by default." },
  { q: "How many minutes does My AI Front Desk include on its cheapest plan?", a: "The Starter plan includes 200 minutes per month, which can translate to as few as one or two calls a day depending on call length." },
  { q: "Does Callacy limit how many calls I can retain in my history?", a: "No, Callacy doesn't cap call log retention the way My AI Front Desk does (50 calls on Starter, 100 on Growth)." },
  { q: "Does Callacy offer multiple AI voice models like My AI Front Desk?", a: "No. Callacy focuses on a consistent, reliable voice experience rather than offering a selectable library of AI models and 100+ voices." },
  { q: "Are Zapier or CRM integrations included with My AI Front Desk?", a: "Zapier and API integrations are reserved for My AI Front Desk's Enterprise tier. Callacy includes CRM sync natively without requiring a top-tier plan." },
  { q: "How accurate is the pricing in this comparison?", a: "Figures reflect publicly available pricing as of mid-2026. Tier structures and pricing can change, so verify current details directly with each provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsMyAiFrontDesk() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. My AI Front Desk: Complete Comparison (2026)",
    description:
      "Comparing Callacy and My AI Front Desk? See how Callacy's included-by-default front desk compares to tiered plans where booking, bilingual support, and integrations cost extra.",
    canonical: "https://callacy.com/comparison/callacy-vs-my-ai-front-desk",
  });

  // Both plan-based; My AI Front Desk needs Growth for booking/bilingual parity,
  // and the Starter tier's 200-minute cap bites at moderate volume.
  const callacyCost = 209;
  const otherCost = 149;
  const overStarterCap = monthlyCalls > 65; // ~200 min at typical call length

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-myafd-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs My AI Front Desk</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. My AI Front Desk:</span>
              <span className="block text-brand-600">Complete Comparison (2026)</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              My AI Front Desk carries the name of exactly what small businesses are looking for, but the name and
              the included feature set don't always match. Minute allowances are capped by tier, and several
              functions a front desk is expected to handle sit behind higher-priced plans. This guide compares that
              structure with Callacy, where the full front-desk workflow is part of the base experience rather than
              something to unlock.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-my-ai-front-desk" title="Callacy vs My AI Front Desk" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-my-ai-front-desk" title="Callacy vs My AI Front Desk" heading="Share this page" />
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
                    <span className="px-3 py-2">My AI Front Desk</span>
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
                    Our editorial team reviewed My AI Front Desk's published tier structure, minute allowances, and
                    feature gates against Callacy's included-by-default model. Callacy stands out for bundling core
                    front-desk functions at one price; My AI Front Desk's strength is its range of voice and AI-model
                    options for businesses that want that level of customization.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs My AI Front Desk" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>My AI Front Desk offers something genuinely useful — a choice of AI models and a large voice library — but its plan structure separates minute allowance, bilingual support, and integrations across three pricing tiers. What a business actually gets depends heavily on which tier they land on, and moving up gets expensive quickly. Callacy doesn't split its functionality this way; the core front-desk job is included at one price, regardless of tier.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want appointment booking, CRM updates, and multilingual handling included from the start, without needing to reach a higher-priced tier or manage a multi-channel setup they may not use.</p>
          <p><b className="text-gray-900 dark:text-white">My AI Front Desk is generally better</b> for businesses that specifically want to choose between different AI voice models, need a large voice library, or want multi-channel tools like chatbots and web voicebots bundled alongside phone answering.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="My AI Front Desk is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs My AI Front Desk" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" name="Callacy — A Front Desk by Function, Not Just by Name"
            intro="Handles the full front-desk workflow — answering, qualifying, booking, and CRM updates — as one included experience, without splitting core functions across pricing tiers."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" name="My AI Front Desk — Multi-Channel Platform with Tiered Features"
            intro="Pairs phone answering with chatbots, web voicebots, and form submissions, offering a wide choice of AI voice models with several core capabilities gated to its Growth and Enterprise tiers."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy is built around a simple idea: a front desk should do the job of a front desk without requiring a business to figure out which pricing tier unlocks which function. Answering the call, qualifying the lead, booking the appointment, and updating your CRM all happen as one connected process — included, not tiered.</p>
          <p>This matters most when comparing against platforms named after the front-desk concept but structured so that the actual front-desk functions — booking, multilingual support, integrations — are reserved for higher-priced plans. Callacy skips that structure entirely. There's one experience, and it includes the full workflow from the start.</p>
          <p>Callacy also isn't built to bundle in channels most trades and service businesses won't use, like web chatbots or voicebots. It's focused on doing the core job — phone-based lead capture and booking — well, without extra configuration overhead.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm Callacy's current plan details and included functionality directly on the pricing page, since specifics can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built to be a complete, focused front desk, so it's worth understanding where a broader multi-channel platform might suit a different kind of business.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="No AI model or large voice library selection" body="Callacy doesn't offer a menu of AI models or a library of 100+ voices to choose from. Businesses that specifically want that level of customization may find a platform built around those options more appealing." />
          <MiniPoint n={2} title="Not built as a multi-channel platform" body="Callacy focuses on phone-based front-desk functions rather than bundling in web chatbots, voicebots, or form capture. Businesses that specifically want those channels unified under one vendor should weigh that directly." />
        </div>
      </Section>

      {/* ── WHAT IS MY AI FRONT DESK ─────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is My AI Front Desk?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>My AI Front Desk is an AI receptionist platform built around customization and multi-channel reach, offering a choice between several AI models and a large library of voice options, alongside phone answering, web chatbots, voicebots, and form-based lead capture.</p>
          <p>Its pricing is structured across three tiers. The Starter plan includes 200 minutes per month at a higher starting price than many single-purpose AI answering tools, but reserves appointment booking workflows and non-English support for the Growth tier, and limits Zapier or API integrations to the Enterprise tier. Call log retention is also capped — at 50 calls on Starter, 100 on Growth — rather than retained indefinitely.</p>
          <p>For businesses that specifically value choice — in voice, in AI model, in channel — this structure can be a genuine advantage. For businesses that just want calls answered, booked, and logged without managing tier upgrades, the gating can mean paying more to get functions that are standard elsewhere.</p>
        </div>
        <SuitedList title="My AI Front Desk is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify My AI Front Desk's current tier pricing, minute allowances, and feature gating directly with the provider, since plan structures and limits can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of My AI Front Desk</h3>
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
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs My AI Front Desk" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">My AI Front Desk</th>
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
                <th className="px-4 py-3 font-semibold">My AI Front Desk</th>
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
            The comparison between Callacy and My AI Front Desk comes down to included versus optional. My AI Front
            Desk offers real depth in customization — voice selection, AI model choice, multi-channel reach — but the
            functions most businesses expect from a front desk by default (booking, bilingual support, integrations)
            sit behind tier upgrades that add up quickly. Callacy takes the opposite approach: the core front-desk
            workflow is included at one flat price, with no tier ladder to climb to get standard functionality.
            Businesses that want customization options may lean toward My AI Front Desk; businesses that want the
            essentials included without upgrading typically find Callacy the more direct fit.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Included-by-Default vs Tiered Feature Gating" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare the Tier That Actually Fits Your Needs", d: "My AI Front Desk's Starter price doesn't include booking or bilingual support; the tier that does is priced considerably higher, and that's the number worth comparing." },
            { t: "Minute Caps Change the Real Cost", d: "A 200-minute allowance can be consumed quickly by even moderate call volume, pushing usage into overage territory or a higher tier faster than expected." },
            { t: "Verify Current Tier Pricing", d: "Plan structures, minute allowances, and gated features can change. Confirm current details directly on each provider's pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">My AI Front Desk Model</th>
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
                <span className="font-bold text-gray-900 dark:text-white">My AI Front Desk (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Growth tier</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${otherCost}+<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <p className="mt-2 text-xs leading-relaxed text-gray-600 dark:text-gray-400">
                Reaching feature parity with Callacy requires moving off the Starter tier.
                {overStarterCap && " At this volume you'd also exceed Starter's 200-minute allowance."}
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Includes the Front-Desk Functions?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            My AI Front Desk gates booking, bilingual support, and integrations behind higher-priced tiers, meaning
            the entry price doesn't reflect what most businesses actually need. Callacy includes the complete
            front-desk workflow — answering, booking, bilingual handling, and CRM sync — at one flat, predictable
            price from day one.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Appointment booking and bilingual support included by default", "No tier upgrades required for core functionality", "Flat, predictable pricing at any call volume", "CRM sync included, no Enterprise tier needed", "Fast, self-serve setup"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs My AI Front Desk: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="What's Included vs What You Choose" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and My AI Front Desk take different approaches to the same goal. My AI Front Desk offers meaningful customization — AI model choice, a large voice library, and multi-channel tools — but core front-desk functions like booking, bilingual support, and integrations are reserved for higher-priced tiers. Callacy includes that same core workflow at one flat price, without a tier ladder to climb.</p>
          <p>Choose Callacy when you want the essential front-desk job — answering, booking, bilingual handling, and CRM sync — included from the start. Choose My AI Front Desk when voice/model customization or multi-channel tools are genuine priorities, and your budget supports reaching the tier that unlocks them.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: list the specific functions your business needs today, then check which tier of each provider actually includes them — not just the advertised starting price.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best complete front desk with core functions included by default.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> My AI Front Desk</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for businesses wanting AI model and voice customization at higher tiers.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-my-ai-front-desk" />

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
        {tone === "callacy" ? "Included by default" : "Tiered platform"}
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
