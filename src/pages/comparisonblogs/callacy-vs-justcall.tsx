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
  "Dedicated AI vs Paid Add-On",
  "Per-User vs Flat Pricing",
  "Front Desk vs Sales Dialer Platform",
  "Setup Speed",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Sales phone platform with AI add-on" },
  { label: "Billing", callacy: "Published minute-based tiers, no per-user minimum", other: "Per-user subscription plus per-minute AI charge" },
  { label: "Setup", callacy: "About 30 minutes", other: "Platform configuration, multi-user setup" },
];

const CALLACY_BEST = [
  "Solo operators and small teams without a per-user minimum",
  "Businesses that want AI answering included, not billed per minute on top",
  "Teams that want quoting and invoicing generated from the call",
];
const OTHER_BEST = [
  "Sales teams needing power dialers and outbound calling automation",
  "Businesses requiring deep native CRM integrations like Salesforce CTI",
  "Teams wanting AI coaching and call scoring for rep performance",
];

const CALLACY_HIGHLIGHTS = [
  "No per-user minimum, priced for solo operators and small teams",
  "AI answering included, no per-minute surcharge on top of a base plan",
  "Quote and invoice automation included across plans",
  "Natural Language Workflow Automation for follow-ups and CRM updates",
  "About 30-minute setup, live the same day",
];
const OTHER_HIGHLIGHTS = [
  "Per-user pricing starting at $29/user/month, 2-user minimum",
  "AI Voice Agent costs an additional $0.99/minute",
  "100+ native CRM integrations including Salesforce CTI",
  "Power and predictive dialers for outbound sales",
  "HIPAA compliance only on the custom-priced Business tier",
];

const CALLACY_SUITED = [
  "Solo operators and small teams without a minimum user requirement",
  "Businesses that want AI answering included in the price, not a metered add-on",
  "Teams that want quoting and invoicing handled inside the call",
  "Owners who want a dedicated front desk, not a full sales platform to configure",
  "Businesses in trades, healthcare, real estate, and similar service-driven industries",
];
const OTHER_SUITED = [
  "Sales teams needing power or predictive dialers for outbound calling",
  "Businesses requiring deep native CRM integrations like Salesforce CTI",
  "Teams wanting AI coaching, call scoring, and real-time agent assist",
  "Companies needing local phone numbers across 70+ countries",
  "Organizations with 10+ users where HIPAA compliance is required",
];

const OTHER_LIMITATIONS = [
  {
    title: "AI answering is billed on top of a per-user platform fee",
    body: "The AI Voice Agent isn't included in the base subscription. A business pays at least $58/month for the 2-user minimum, then $0.99 per minute for the AI to actually answer calls.",
    example: "A small business using the AI Voice Agent for a modest volume of calls each month can see costs climb quickly once the per-minute AI charge is added to the base per-user fee.",
    takeaway: "The advertised per-user price doesn't reflect what it costs to actually get AI call answering running.",
  },
  {
    title: "HIPAA compliance requires a 10-user minimum",
    body: "Businesses needing HIPAA compliance can only access it on JustCall's custom-priced Business tier, which requires at least 10 users, out of reach for most small practices.",
    example: "A small healthcare-adjacent business needing HIPAA compliance would need to commit to a 10-user plan regardless of actual team size.",
    takeaway: "This makes compliance inaccessible for solo or small-team healthcare-adjacent businesses.",
  },
  {
    title: "Built for sales teams, not dedicated call answering",
    body: "JustCall's core strength is outbound sales tooling, power dialers, coaching, and call scoring. A business that just wants inbound calls answered ends up paying for a broader platform than it needs.",
    example: "A solo contractor who only wants missed calls answered still has to buy into a 2-user minimum sales platform to access the AI feature at all.",
    takeaway: "Businesses without sales-team needs are paying for capability they won't use.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "AI Call Answering Included in Base Price", callacy: "yes", other: "Metered add-on, $0.99/min" },
  { feature: "Per-User Minimum", callacy: "None", other: "2-user minimum" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "HIPAA Compliance", callacy: "Not disclosed", other: "Business tier only, 10-user minimum" },
  { feature: "CRM Integrations", callacy: "Professional tier+", other: "100+ native, including Salesforce CTI" },
  { feature: "Outbound Power/Predictive Dialer", callacy: "Not built for this", other: "Pro and SalesPro tiers" },
  { feature: "Bilingual/Multilingual Support", callacy: "Configurable", other: "14 languages (AI Voice Agent)" },
  { feature: "Setup Time", callacy: "About 30 minutes", other: "Platform configuration required" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Product", callacy: "Dedicated AI front desk", other: "Sales phone platform, AI as add-on", fit: "Depends on need" },
  { cat: "AI Answering Cost", callacy: "Included in plan price", other: "$0.99/min on top of subscription", fit: "Callacy for cost clarity" },
  { cat: "Entry Cost", callacy: "$89/month, 500 minutes, no user minimum", other: "$58/month (2-user min) plus AI add-on", fit: "Callacy for solo/small teams" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Outbound Dialing", callacy: "Not built for this", other: "Power and predictive dialers", fit: "JustCall" },
  { cat: "CRM Depth", callacy: "General integrations, Professional tier+", other: "100+ native, including Salesforce CTI", fit: "JustCall for sales stacks" },
  { cat: "HIPAA Access", callacy: "Not disclosed", other: "Business tier only, 10-user minimum", fit: "Neither ideal for small HIPAA needs" },
  { cat: "Best-Fit Buyer", callacy: "Solo operators and small teams wanting calls answered", other: "Sales teams needing dialers and CRM depth", fit: "Depends on team size and use case" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "$29/user/month, 2-user minimum ($58/mo base)" },
  { factor: "AI answering cost", callacy: "Included in plan price", other: "$0.99/minute, billed on top of subscription" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "$49/user/month (Pro), still plus AI add-on" },
  { factor: "HIPAA access", callacy: "Not disclosed", other: "Business tier only, 10-user minimum, custom pricing" },
  { factor: "Best value fit", callacy: "Businesses wanting AI answering included, no per-user cost", other: "Sales teams needing dialers and deep CRM integration" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you just want calls answered well",
    body: "You don't want to buy a sales platform to get AI call answering.",
    points: ["You're a solo operator or small team without a user minimum requirement", "You want AI answering included in the price, not billed per minute separately", "You want quoting and invoicing generated during the call"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want a real front desk, not a sales dialer",
    body: "Your priority is inbound calls handled properly, not outbound sales tooling.",
    points: ["Quote and invoice automation matters to your workflow", "You want workflows automated without configuring a broader platform", "Predictable, published pricing helps you plan your budget"],
  },
  {
    brand: "other" as const,
    title: "Choose JustCall if you run outbound sales at volume",
    body: "Your team needs power dialers and predictive dialing for outbound calling campaigns.",
    points: ["Outbound calling automation is a core requirement", "You need AI coaching and call scoring for rep performance", "Deep native Salesforce CTI integration matters to your stack"],
  },
  {
    brand: "other" as const,
    title: "Choose JustCall if you need a full communication platform",
    body: "You want calling, SMS, and CRM integrations unified in one sales-focused system.",
    points: ["You're managing a team of 2 or more from day one", "You need local numbers across 70+ countries", "Budget supports both the per-user subscription and the AI add-on cost"],
  },
];

const FAQS = [
  { q: "Does JustCall's AI Voice Agent cost extra on top of the subscription?", a: "Yes, JustCall charges $0.99 per minute for the AI Voice Agent, in addition to the per-user subscription fee, which starts at $29/user/month with a 2-user minimum." },
  { q: "Can I use JustCall's AI without the 2-user minimum?", a: "No, JustCall requires at least 2 users on its Team plan, which means solo operators pay for two seats even if only one person uses the platform." },
  { q: "Is JustCall HIPAA compliant?", a: "Only on its custom-priced Business tier, which requires a 10-user minimum. Callacy's HIPAA status isn't publicly confirmed and should be verified directly if that's a requirement." },
  { q: "Does Callacy include AI answering in its base price?", a: "Yes, Callacy's plans include AI call answering as the core product, with no separate per-minute charge for the AI itself." },
  { q: "Does JustCall support outbound sales dialing?", a: "Yes, JustCall offers power and predictive dialers on its Pro and SalesPro tiers, built for outbound sales calling at volume. Callacy is inbound-focused and isn't built for this use case." },
  { q: "Can Callacy generate quotes and invoices during a call?", a: "Yes, quote and invoice automation is included across Callacy's plans, generated from information gathered on the call itself." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. JustCall's figures reflect publicly available plan and add-on pricing and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsJustCall() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. JustCall: AI Front Desk vs Sales Phone Platform",
    description:
      "Comparing Callacy and JustCall? See how Callacy's included AI front desk compares to JustCall's per-user platform with AI Voice Agent as a paid add-on.",
    canonical: "https://callacy.com/comparison/callacy-vs-justcall",
  });

  // Callacy is shown at its $89 Starter price (covers usage within 500 minutes);
  const callacyCost = 89;
  const justcallCost = 58 + Math.round(monthlyCalls * 0.99);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-justcall-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* â”€â”€ HERO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs JustCall</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. JustCall:</span>
              <span className="block text-brand-600">AI Front Desk vs Sales Phone Platform</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} Â· By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              JustCall is a full sales communication platform, built around dialers, SMS, and CRM integrations, with an
              AI Voice Agent available as a paid add-on billed per minute on top of a per-user subscription. Callacy is
              a different kind of product entirely. It's a complete AI front desk, priced by the minute with no per-user
              minimum, built to answer, qualify, book, and quote without requiring a sales-team platform underneath it.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-justcall" title="Callacy vs JustCall" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-justcall" title="Callacy vs JustCall" heading="Share this page" />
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
                    <span className="px-3 py-2">JustCall</span>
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
                    Our editorial team compared JustCall's per-user pricing and AI Voice Agent add-on rate against
                    Callacy's minute-based tiers and included front-desk functionality. Callacy stands out for small teams
                    that just need calls answered. JustCall's strength is its full sales dialer and CRM platform for larger
                    outbound sales teams.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ DIRECT ANSWER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs JustCall" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The core difference is what each product is actually built to be. JustCall is a sales phone system first, with power dialers, call scoring, and 100+ CRM integrations, and its AI Voice Agent sits on top as a $0.99-per-minute add-on with a 2-user minimum subscription underneath it. Callacy is purpose-built as an AI front desk from the ground up, with no per-user pricing and no separate charge for the AI actually answering calls.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that just want calls answered, qualified, and booked, without paying a per-user platform fee plus a per-minute AI surcharge on top of it.</p>
          <p><b className="text-gray-900 dark:text-white">JustCall may be worth considering</b> for sales teams that specifically need power dialers, outbound calling at scale, and deep CRM integrations like Salesforce CTI as their primary use case.</p>
          <p>The right choice depends on whether you need a full sales communication platform or a dedicated front desk that answers your calls well.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="JustCall is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* â”€â”€ AT A GLANCE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs JustCall" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="Dedicated AI front desk" name="Callacy: A Dedicated Front Desk, Not a Sales Platform"
            intro="Callacy answers with natural conversation, qualifies the caller, books the appointment, and can build a quote or invoice from the call, with AI answering included in the price rather than billed separately."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Sales phone platform" name="JustCall: A Sales Phone Platform With AI as a Paid Add-On"
            intro="JustCall is a full business phone and sales communication platform, with an AI Voice Agent available as an add-on charged per minute on top of a per-user subscription."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* â”€â”€ WHAT IS CALLACY â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Business owners kept describing the same problem in different words. A plumber loses jobs he can't answer on a job site. A dental office watches calls go to voicemail during a full day. A solo attorney misses weekend intake requests. None of them needed a sales dialer platform; they needed the phone answered properly.</p>
          <p>Callacy answers with natural, unscripted conversation, not a menu. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from what was said on the call. That's the front desk part. A sales platform with an AI add-on still leaves you managing a separate subscription and a per-minute meter for the AI itself.</p>
          <p>Its Natural Language Workflow Automation lets a business describe a process in plain English, like what should happen after a missed call, and Callacy turns it into a live, multi-step workflow with calls, scheduling, follow-ups, and CRM updates. No developer needed.</p>
          <p>Setup takes about 30 minutes with a guided prompt generator. Most businesses go live the same day. Agencies can also access a white-label option at the Enterprise tier.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built to be a dedicated AI front desk, so it's worth knowing where a full sales platform like JustCall might genuinely fit better.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Outbound sales dialing at scale" body="Callacy is inbound-focused. Sales teams needing power or predictive dialers for high-volume outbound calling should look at JustCall's dialer tools directly." />
          <MiniPoint n={2} title="Deep native Salesforce CTI or 100+ CRM connections" body="JustCall offers extensive native CRM integrations built for sales workflows. Callacy connects through general CRM integrations at the Professional tier and above." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses that want calls answered and converted without a sales platform underneath. It's not built to replace a dedicated outbound sales dialer or a Salesforce-centric sales operation.</p>
      </Section>

      {/* â”€â”€ WHAT IS CALLBIRD â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is JustCall?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>JustCall is a full business phone and sales communication platform, offering unlimited inbound and outbound calling, SMS, and over 100 native CRM integrations including Salesforce CTI. Its AI Voice Agent, which answers calls, qualifies leads, and books meetings, is available as an add-on rather than a core part of the base subscription.</p>
          <p>Pricing starts at $29 per user per month with a 2-user minimum, meaning the effective entry cost is at least $58 a month before any AI is involved. Adding the AI Voice Agent costs an additional $0.99 per minute on top of that subscription. Higher tiers unlock power dialers, AI coaching, and call scoring, with HIPAA compliance reserved for the custom-priced Business tier, which carries a 10-user minimum.</p>
          <p>For sales teams that need dialers, coaching tools, and a large CRM integration library, this structure makes sense. For a business that just wants its calls answered by AI, it means paying for a sales platform and then paying again, per minute, for the AI itself.</p>
        </div>
        <SuitedList title="JustCall is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify JustCall's current per-user pricing, AI Voice Agent per-minute rate, and HIPAA tier requirements directly with the provider, since plan structures can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of JustCall</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">JustCall is a strong platform for sales teams that need dialers, coaching, and deep CRM integration. It's a heavier and more expensive path for a business that simply wants its calls answered by AI.</p>
      </Section>

      {/* â”€â”€ QUICK-SCAN CHECKLIST â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs JustCall" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">JustCall</th>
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
        <p className="mt-3 text-[11px] text-gray-400">âœ“ Included Â· Partial/Limited Â· Not disclosed. Pricing and feature details reflect publicly available information as of mid-2026. Verify current details with each provider.</p>
      </Section>

      {/* â”€â”€ SIDE BY SIDE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="Side-by-Side" title="Category-by-Category Comparison" />
        <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Callacy</th>
                <th className="px-4 py-3 font-semibold">JustCall</th>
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
            JustCall's strength is genuine: it's a capable sales communication platform with dialers, coaching, and a large CRM integration library. But its AI Voice Agent isn't the product; it's an add-on layered onto a per-user subscription, which means the real cost of AI call answering is a combination of a platform fee and a per-minute meter. Callacy treats AI answering as the core product, priced flat with no per-user minimum and no separate metering for the AI itself. Sales teams with outbound dialing needs and deep CRM requirements may still find JustCall the right platform. Businesses that just want their calls answered well will generally find Callacy simpler and less expensive to actually use.
          </p>
        </div>
      </Section>

      {/* â”€â”€ PRICING â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Included AI Answering vs a Metered Add-On" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare the Real Cost of Getting AI to Answer Calls", d: " JustCall's $29/user/month price doesn't include AI answering. Add the 2-user minimum and the $0.99/minute AI Voice Agent charge, and the real starting cost is considerably higher than the advertised per-user rate." },
            { t: "No Per-User Minimum on Callacy", d: "Callacy's pricing doesn't scale by number of users, which matters for solo operators who would otherwise be forced into JustCall's 2-user minimum just to access AI answering." },
            { t: "Verify Current Rates", d: "Plan pricing, minute allowances, and overage rates can change for either provider. Confirm current numbers directly on each pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">JustCall Model</th>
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
                <span className="font-bold text-gray-900 dark:text-white">JustCall (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Per-user + AI add-on</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${justcallCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Per-user subscription plus metered AI add-on</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">$58/month (2-user base) plus AI Voice Agent minutes at $0.99/min</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">At this volume, the AI add-on cost alone can exceed Callacy's full plan price.</dd></div>
              </dl>
            </div>
          </div>
          <p className="mt-4 text-[11px] text-gray-400">Estimates modeled from publicly available pricing as of mid-2026 for budgeting purposes only. Verify current rates with each provider.</p>
        </div>
      </Section>

      {/* â”€â”€ WHICH TO CHOOSE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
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

      {/* â”€â”€ CTA â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-red-500 to-pink-600 p-8 text-center md:p-14">
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Doesn't Charge Extra for the AI to Answer?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            JustCall bundles a capable sales platform with dialers and CRM integrations, but its AI Voice Agent is a paid
            add-on at $0.99 per minute on top of a per-user subscription with a 2-user minimum. Callacy is built as a
            dedicated AI front desk from the start, with answering included in the price and no per-user minimum.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["No per-user minimum, priced for solo operators and small teams", "AI answering included, no separate per-minute surcharge", "Quote, invoice, and appointment automation included across plans", "About 30 minutes to get set up and live", "Published, predictable pricing you can compare directly"].map((x) => (
              <span key={x} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0" /> {x}</span>
            ))}
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white px-6 py-3 font-bold text-brand-700 shadow-lg transition hover:bg-white/90">Get Started with Callacy</a>
            <a href="/pricing" className="rounded-lg border border-white/50 bg-white/15 px-6 py-3 font-bold text-white backdrop-blur-sm transition hover:bg-white/25">View Callacy Pricing</a>
          </div>
        </div>
      </Section>

      {/* â”€â”€ FAQ â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="FAQs" title="Callacy vs JustCall: FAQs" />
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

      {/* â”€â”€ FINAL VERDICT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Final Verdict" title="A Dedicated Front Desk vs a Sales Platform With AI Bolted On" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and JustCall serve different kinds of buyers. JustCall is a full sales communication platform, with dialers, coaching, and deep CRM integration, and its AI Voice Agent is a metered add-on layered on top of a per-user subscription. Callacy is built as a dedicated AI front desk from the ground up, with answering, booking, quoting, and invoicing included in the price and no per-user minimum.</p>
          <p>Choose Callacy when you want calls answered and converted without buying into a broader sales platform or paying per minute for the AI on top of a subscription. Choose JustCall when your business runs outbound sales at scale and needs dialers, coaching, and deep CRM integration as the primary use case.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: if your main need is getting calls answered well, compare the total cost of JustCall's subscription plus its AI add-on against Callacy's all-inclusive price, not just the advertised per-user rate.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best dedicated AI front desk with answering included, no per-user cost.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> JustCall</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for sales teams needing dialers, coaching, and deep CRM integration.</p>
          </div>
        </div>
      </Section>

      {/* â”€â”€ OTHER COMPARISONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <OtherComparisons current="callacy-vs-justcall" />

      {/* â”€â”€ DISCLOSURE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="bg-white px-4 py-8 dark:bg-black">
        <div className="mx-auto max-w-5xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-gray-500">
            <span>{PUBLISHED} Â· {AUTHOR}</span>
            <a href="/comparison" className="font-semibold text-brand-600 hover:text-brand-700">â† Back to Comparisons</a>
          </div>
          <p className="border-t border-gray-100 pt-4 text-[10px] leading-relaxed text-gray-400 dark:border-gray-900">
            Pricing and features reflect publicly available information as of mid-2026 and may change. This comparison
            is for informational purposes only â€” verify current rates and terms directly with each provider before
            purchasing. All trademarks belong to their respective owners.
          </p>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}

/* â”€â”€ Small building blocks â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */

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


