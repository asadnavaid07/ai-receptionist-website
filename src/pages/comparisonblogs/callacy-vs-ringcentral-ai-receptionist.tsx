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

const PUBLISHED = "22 July 2026";
const AUTHOR = "Callacy Editorial";

const HERO_PILLS = [
  "Dedicated Front Desk vs Enterprise Add-On",
  "Minute Allowance & Overage",
  "Language Depth vs Front-Desk Depth",
  "Setup Without a Platform Switch",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Add-on feature inside a UCaaS platform" },
  { label: "Billing", callacy: "Published minute-based tiers", other: "Minute allowance with steep overage" },
  { label: "Setup", callacy: "About 30 minutes", other: "Standalone or bundled with RingEX" },
];

const CALLACY_BEST = [
  "Businesses that want calls answered without adopting a UCaaS platform",
  "Teams that want quoting and invoicing generated from the call",
  "Owners who want a workable minute allowance without steep overage exposure",
];
const OTHER_BEST = [
  "Mid-market businesses with multi-site call routing needs",
  "Teams needing native HubSpot, Zoho, or Salesforce integration",
  "Businesses already running on RingCentral's phone system",
];

const CALLACY_HIGHLIGHTS = [
  "500 minutes included on the Starter tier at $89/month",
  "Quote and invoice automation included across plans",
  "Natural Language Workflow Automation for follow-ups and CRM updates",
  "Published pricing from pay-as-you-go through Enterprise",
  "White-label option available for agencies at the Enterprise tier",
];
const OTHER_HIGHLIGHTS = [
  "100 minutes included at $59/month, $0.50/min overage",
  "Support for 8+ languages including French, German, and Italian",
  "Native CRM integrations with HubSpot, Zoho, and Salesforce",
  "Multi-site support with location-aware call routing",
  "Works via call forwarding or SIP with any existing phone system",
];

const CALLACY_SUITED = [
  "Businesses that want calls answered without adopting a larger UCaaS platform",
  "Teams that want quoting and invoicing handled inside the call",
  "Owners who want a workable minute allowance without steep overage risk",
  "Companies that don't need to bundle their entire phone system to get AI answering",
  "Agencies wanting a white-label phone AI product for their clients",
];
const OTHER_SUITED = [
  "Mid-market and enterprise businesses needing multi-site support",
  "Teams needing 6+ languages beyond English and Spanish",
  "Businesses wanting native HubSpot, Zoho, or Salesforce integration",
  "Companies already using or considering RingCentral's phone system",
  "Organizations needing unlimited AI receptionists across departments",
];

const OTHER_LIMITATIONS = [
  {
    title: "The entry minute allowance is thin, and overage is steep",
    body: "The standalone plan includes just 100 minutes for $59/month, and once that's used, overage runs $0.50 per minute billed in 30-second increments, a rate that compounds quickly.",
    example: "A business handling a moderate volume of calls in a busy week can exceed 100 minutes fast, and even 20 extra minutes adds $10 in overage charges on top of the base fee.",
    takeaway: "Real call volume often costs meaningfully more than the advertised entry price suggests.",
  },
  {
    title: "It's an add-on, not a dedicated product",
    body: "AI Receptionist exists inside RingCentral's larger UCaaS ecosystem, which means businesses evaluating it are also implicitly evaluating whether they want RingCentral's broader phone system, even when using the standalone option.",
    example: "A small business that just wants AI call answering may find itself navigating a platform built primarily for enterprise unified communications.",
    takeaway: "Businesses without a broader UCaaS need may find the product heavier than what they're actually looking for.",
  },
  {
    title: "No confirmed quoting, invoicing, or workflow automation",
    body: "RingCentral's public feature list covers routing, CRM integration, and calendar booking, but doesn't confirm quote generation, invoicing, or a natural-language workflow builder as part of the AI Receptionist offering.",
    example: "A business wanting the AI to generate a quote directly from a call would need a separate tool or manual process to do it.",
    takeaway: "Businesses wanting that functionality included should confirm directly with RingCentral.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "Starting Minutes", callacy: "500 min/month (Starter)", other: "100 min/month" },
  { feature: "Overage Rate", callacy: "$0.12/min (Starter)", other: "$0.50/min" },
  { feature: "Appointment Booking", callacy: "yes", other: "Google Calendar, Outlook" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Multilingual Support", callacy: "Configurable", other: "8+ languages" },
  { feature: "Native CRM Integration", callacy: "Professional tier+", other: "HubSpot, Zoho, Salesforce" },
  { feature: "Multi-Site Support", callacy: "Not core to product", other: "yes" },
  { feature: "Requires a Platform Switch", callacy: "No", other: "Standalone or bundled with RingEX" },
  { feature: "Starting Price", callacy: "$89/month (Starter, 500 min)", other: "$59/month (100 min included)" },
];

const SIDE_BY_SIDE = [
  { cat: "Entry Minute Allowance", callacy: "500 minutes for $89/month", other: "100 minutes for $59/month", fit: "Callacy for real usage" },
  { cat: "Overage Exposure", callacy: "$0.12/min, gradual", other: "$0.50/min, compounds fast", fit: "Callacy" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Workflow Automation", callacy: "Natural language builder included", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Language Depth", callacy: "Configurable", other: "8+ languages, confirmed", fit: "RingCentral for global reach" },
  { cat: "Native CRM Integration", callacy: "General, Professional tier+", other: "HubSpot, Zoho, Salesforce", fit: "RingCentral for sales-heavy stacks" },
  { cat: "Multi-Site Routing", callacy: "Not core to product", other: "yes (location-aware)", fit: "RingCentral for multi-site operations" },
  { cat: "Platform Independence", callacy: "Fully standalone", other: "Add-on inside UCaaS platform", fit: "Callacy for simplicity" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "$59/month, 100 minutes included" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "$69/month bundled with RingEX, still 100 min" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "$0.50/min, billed in 30-second increments" },
  { factor: "Platform requirement", callacy: "Standalone, no platform switch needed", other: "Standalone add-on or bundled with RingEX" },
  { factor: "Best value fit", callacy: "Businesses wanting a dedicated front desk with workable minutes", other: "Mid-market businesses needing multilingual and multi-site coverage" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you just want calls answered, not a new platform",
    body: "You don't want to adopt or evaluate a broader UCaaS system just to get AI answering.",
    points: ["You want a dedicated product, not an add-on inside something larger", "You want a workable minute allowance without steep overage risk", "You want quoting and invoicing generated during the call"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if your call volume is real, not occasional",
    body: "You want an entry tier that covers actual business usage, not a thin allowance.",
    points: ["100 minutes wouldn't realistically cover your monthly call volume", "You want predictable, published pricing without a $0.50/min surprise", "You're an agency interested in a white-label option"],
  },
  {
    brand: "other" as const,
    title: "Choose RingCentral if you need deep multilingual coverage",
    body: "Your caller base spans several languages beyond English and Spanish.",
    points: ["You need support for French, German, Italian, or Portuguese", "Multi-site, location-aware call routing matters to your operation", "You want native HubSpot, Zoho, or Salesforce integration"],
  },
  {
    brand: "other" as const,
    title: "Choose RingCentral if you already run on their platform",
    body: "You're already using or planning to adopt RingCentral's broader phone system.",
    points: ["Bundling AI Receptionist with RingEX simplifies your vendor stack", "You're a mid-market or enterprise business with multiple locations", "Unlimited AI receptionists across departments fit your structure"],
  },
];

const FAQS = [
  { q: "Is RingCentral AI Receptionist more expensive than Callacy?", a: "For comparable call volume, generally yes. RingCentral's standalone plan is $59/month for 100 minutes with $0.50/min overage. Callacy's Starter plan is $89/month for 500 minutes with $0.12/min overage, which covers considerably more real usage before overage applies." },
  { q: "Do I need to switch to RingCentral's phone system to use AI Receptionist?", a: "No, RingCentral AI Receptionist can work standalone via call forwarding or SIP, though it also bundles with RingCentral's RingEX phone system for businesses wanting a unified platform." },
  { q: "Does Callacy support as many languages as RingCentral?", a: "RingCentral confirms support for 8 or more languages, including French, German, Italian, and Portuguese. Callacy's language handling is configurable but not confirmed at that same breadth." },
  { q: "Can Callacy generate quotes and invoices during a call?", a: "Yes. Quote and invoice automation is included across Callacy's plans, generated from information gathered on the call itself." },
  { q: "Does RingCentral AI Receptionist integrate with Salesforce?", a: "Yes, RingCentral offers native CRM integrations with HubSpot, Zoho, and Salesforce. Callacy connects through general CRM integrations at the Professional tier and above." },
  { q: "What happens if I exceed RingCentral's 100-minute allowance?", a: "Overage is billed at $0.50 per minute in 30-second increments, which can add up quickly for businesses with real call volume." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. RingCentral's figures reflect publicly available plan information and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsRingCentralAiReceptionist() {
  const [monthlyCalls, setMonthlyCalls] = useState(100);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. RingCentral AI Receptionist (2026): Pricing Compared",
    description:
      "RingCentral bills $0.50/min overage past 100 minutes. Callacy includes 500 minutes at a lower price. Compare pricing, features, and setup before you choose.",
    canonical: "https://callacy.com/comparison/callacy-vs-ringcentral-ai-receptionist",
  });

  // Callacy is shown at its $89 Starter price (covers usage within 500 minutes);
  const estimatedMinutes = monthlyCalls * 2;
  const ringcentralCost = 59 + Math.max(0, estimatedMinutes - 100) * 0.5;

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-ringcentral-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* â”€â”€ HERO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs RingCentral AI Receptionist</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. RingCentral AI Receptionist:</span>
              <span className="block text-brand-600">Pricing Compared</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} Â· By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              RingCentral AI Receptionist is an add-on feature inside a much larger unified communications platform,
              priced with a small minute allowance and a steep per-minute overage once you exceed it. Callacy is built
              as a dedicated AI front desk from the ground up, not a feature bolted onto enterprise phone infrastructure,
              and it doesn't require adopting a broader UCaaS system just to get calls answered.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-ringcentral-ai-receptionist" title="Callacy vs RingCentral AI Receptionist" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-ringcentral-ai-receptionist" title="Callacy vs RingCentral AI Receptionist" heading="Share this page" />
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
                    <span className="px-3 py-2">RingCentral AI Receptionist</span>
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
                    Our editorial team compared RingCentral's published minute allowance and overage rate against
                    Callacy's minute-based tiers and included front-desk functionality. Callacy stands out for businesses
                    that just want calls answered without adopting a larger communications platform. RingCentral's
                    strength is deep language coverage and native CRM integrations for mid-market and multi-site operations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ DIRECT ANSWER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs RingCentral AI Receptionist" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>RingCentral AI Receptionist answers calls competently, but it's fundamentally an add-on to a much bigger UCaaS product, with a small 100-minute allowance and a $0.50-per-minute overage rate that kicks in fast for any real call volume. Callacy is the product itself, not a feature layered onto enterprise phone infrastructure, with a Starter tier that includes five times the minutes at a lower entry price.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that just want their calls answered, qualified, booked, and quoted, without needing to adopt or already run on a larger communications platform.</p>
          <p><b className="text-gray-900 dark:text-white">RingCentral may be worth considering</b> for mid-market or multi-site businesses that specifically need deep language coverage, native CRM integrations, or are already running their phone system on RingCentral.</p>
          <p>The real question is whether you need a dedicated front desk or an AI feature inside a platform you're already committed to, or considering committing to.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="RingCentral AI Receptionist is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* â”€â”€ AT A GLANCE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs RingCentral AI Receptionist" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="Dedicated front desk" name="Callacy — A Dedicated Front Desk, Not a Platform Add-On"
            intro="Callacy answers with natural conversation, qualifies the caller, books the appointment, and can build a quote or invoice from the call, standing on its own rather than existing as a feature inside a larger phone system."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Enterprise UCaaS add-on" name="RingCentral AI Receptionist — An AI Add-On Inside an Enterprise UCaaS Platform"
            intro="RingCentral AI Receptionist answers calls, routes by name or department, and integrates with major CRMs, available as a standalone add-on or bundled with RingCentral's broader RingEX phone system."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* â”€â”€ WHAT IS CALLACY â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Business owners kept describing the same frustration in different words. A plumber loses jobs he can't answer on a job site. A dental office watches new patient calls go to voicemail during a fully booked day. A solo attorney misses weekend intake requests. None of them wanted to adopt an entire enterprise communications platform just to get their phone answered properly.</p>
          <p>Callacy answers with natural, unscripted conversation, not a routing menu. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from what was discussed on the call, all inside that same interaction rather than as a separate step handled elsewhere.</p>
          <p>Its Natural Language Workflow Automation lets a business describe a process in plain English, like what should happen after a missed call, and Callacy turns that into a live, multi-step workflow covering calls, scheduling, follow-ups, and CRM updates. No developer required to set it up.</p>
          <p>Setup takes about 30 minutes with a guided prompt generator, and most businesses go live the same day, without needing to switch or bundle their existing phone system. Agencies managing multiple client accounts can also access a white-label option at the Enterprise tier.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built as a standalone front desk, so it's worth knowing where RingCentral's platform-integrated approach might genuinely suit a business better.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Deep multilingual coverage beyond bilingual" body="RingCentral supports 8+ languages including French, German, Italian, and Portuguese. Callacy's language handling is configurable but not confirmed at that same breadth, so businesses with a genuinely multilingual caller base should compare both directly." />
          <MiniPoint n={2} title="Native CRM integrations with major sales platforms" body="RingCentral offers direct integrations with HubSpot, Zoho, and Salesforce. Callacy connects through general CRM integrations at the Professional tier and above, which may not match that specific native depth for sales-heavy operations." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses that want a dedicated front desk without a platform commitment. It's less suited to multi-site, multilingual operations that specifically want native integration inside an existing enterprise communications system.</p>
      </Section>

      {/* â”€â”€ WHAT IS CALLBIRD â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is RingCentral AI Receptionist?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>RingCentral AI Receptionist is an AI-powered call answering add-on inside RingCentral's broader unified communications platform. It answers calls, routes them by name, department, or location, and integrates with major CRM platforms for lead capture, and can be deployed standalone through call forwarding or SIP, or bundled with RingCentral's full RingEX phone system.</p>
          <p>Pricing starts at $59/month for the standalone AIR Everywhere plan, which includes 100 minutes. Beyond that allowance, overage is billed at $0.50 per minute in 30-second increments, a rate that adds up quickly for any business with real call volume. A bundled option combining AI Receptionist with the RingEX phone system runs $69/month total. Additional minute bundles are available for businesses needing more coverage.</p>
          <p>The platform's real strength shows up in coverage depth: support for 8 or more languages, unlimited AI receptionists per account for multiple departments, multi-site routing with location-aware responses, and native integrations with HubSpot, Zoho, and Salesforce.</p>
        </div>
        <SuitedList title="RingCentral AI Receptionist is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify RingCentral's current minute allowances, overage rates, and bundle pricing directly with the provider, since UCaaS plan structures can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of RingCentral AI Receptionist</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">RingCentral AI Receptionist is a strong option for mid-market businesses that need multilingual coverage, CRM depth, and multi-site routing. It becomes a harder fit for a small business that just wants calls answered without the overage risk or the weight of a larger platform.</p>
      </Section>

      {/* â”€â”€ QUICK-SCAN CHECKLIST â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs RingCentral AI Receptionist" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">RingCentral AI Receptionist</th>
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
                <th className="px-4 py-3 font-semibold">RingCentral AI Receptionist</th>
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
            RingCentral AI Receptionist has genuine strengths for the right buyer: deep language coverage, native
            integrations with major CRMs, and multi-site routing that a growing enterprise with multiple locations would
            actually use. But those strengths come wrapped inside a platform built primarily for enterprise unified
            communications, with a thin 100-minute entry allowance and a steep $0.50-per-minute overage rate. Callacy is
            the product itself rather than a feature inside something larger, with five times the entry-tier minutes at
            a lower starting price and no platform commitment required. Mid-market businesses with multi-site,
            multilingual needs may find RingCentral's depth worth the tradeoff. Most small and growing businesses will
            find Callacy simpler to adopt and less expensive to actually use.
          </p>
        </div>
      </Section>

      {/* â”€â”€ PRICING â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Workable Minutes vs a Thin Allowance With Steep Overage" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare Real Usable Minutes Against the Sticker Price", d: "RingCentral's $59/month entry price covers only 100 minutes, less than a busy week's worth of calls for many businesses, before the steep overage rate kicks in." },
            { t: "Overage Rates Differ Sharply", d: "RingCentral's $0.50-per-minute overage rate is more than four times Callacy's Starter-tier rate, meaning a busy month will cost considerably more once the base allowance runs out." },
            { t: "Verify Current Pricing", d: "Plan pricing, minute allowances, and overage rates can change for either provider. Confirm current numbers directly on each pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">RingCentral AI Receptionist Model</th>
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
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89/month (Starter, 500 minutes covers this volume)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Starter tier includes quoting and invoicing automation by default.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">RingCentral AI Receptionist (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Minute allowance + overage</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${ringcentralCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Minute allowance with steep overage</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">$59/month base, plus overage once past 100 minutes, likely $75–$100+ depending on call length</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Real cost climbs quickly past the 100-minute allowance at $0.50/min.</dd></div>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Doesn't Require Adopting a New Platform?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            RingCentral AI Receptionist works well as an add-on inside a broader UCaaS system. Still, its 100-minute
            allowance and $0.50-per-minute overage add up fast, and it means engaging with a platform built for enterprise
            communications. Callacy is a dedicated front desk with five times the entry-tier minutes, no platform
            commitment, and built-in quoting and invoicing.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["500 minutes included on the Starter tier, no platform switch required", "$0.12/min overage, a fraction of RingCentral's rate", "Quote, invoice, and appointment automation included across plans", "About 30 minutes to get set up and live", "White-label option available for agencies"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs RingCentral AI Receptionist: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="A Dedicated Front Desk vs an Enterprise Platform Add-On" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and RingCentral AI Receptionist both use AI to answer calls, but they exist in different worlds. RingCentral AI Receptionist is a feature inside a much larger unified communications platform, with real strength in language depth and native CRM integrations for mid-market and multi-site operations, but a thin entry-tier minute allowance and a steep overage rate. Callacy is a dedicated front desk from the ground up, with five times the entry-tier minutes, a lower overage rate, and quoting and invoicing built into the call, with no platform commitment required.</p>
          <p>Choose Callacy when you want calls answered, qualified, and booked without adopting a larger communications platform or absorbing steep overage costs. Choose RingCentral when multilingual coverage, native CRM integrations, and multi-site routing are genuine priorities for a mid-market or enterprise operation.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: estimate your real monthly call minutes, then check whether RingCentral's 100-minute allowance and $0.50/min overage rate would still make financial sense at that number.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best dedicated AI front desk with workable minutes and no platform commitment.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> RingCentral AI Receptionist</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for mid-market businesses needing multilingual coverage and native CRM integration.</p>
          </div>
        </div>
      </Section>

      {/* â”€â”€ OTHER COMPARISONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <OtherComparisons current="callacy-vs-ringcentral-ai-receptionist" />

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


