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
  "Dedicated AI vs Metered Credits",
  "Per-User vs Flat Pricing",
  "Front Desk vs Phone System",
  "Real Cost of AI Answering",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Business phone system with AI agent add-on" },
  { label: "Billing", callacy: "Published minute-based tiers, no per-user cost", other: "Per-user subscription plus AI credit tiers" },
  { label: "Setup", callacy: "About 30 minutes", other: "Platform configuration, per-user onboarding" },
];

const CALLACY_BEST = [
  "Businesses that want AI answering as the core product, not a credit-limited extra",
  "Teams that don't want per-user pricing scaling their bill",
  "Owners who want quoting and invoicing generated from the call",
];
const OTHER_BEST = [
  "Teams ready to replace their phone system with unlimited US/Canada calling",
  "Businesses wanting native HubSpot or Salesforce integration",
  "Teams needing desktop and mobile calling apps alongside AI",
];

const CALLACY_HIGHLIGHTS = [
  "No per-user pricing; cost doesn't scale with headcount",
  "Quote and invoice automation included across plans",
  "Natural Language Workflow Automation for follow-ups and CRM updates",
  "Published pricing from pay-as-you-go through Enterprise",
  "White-label option available for agencies at the Enterprise tier",
];
const OTHER_HIGHLIGHTS = [
  "Starter plan at $19/user/month, unlimited US/CA calling",
  "Sona AI agent includes 1,000 free credits, about 10 calls",
  "AI call summaries and transfers require the $33/user/month Business plan",
  "Native HubSpot and Salesforce integration on Business plan",
  "No HIPAA compliance advertised, no bilingual AI capability confirmed",
];

const CALLACY_SUITED = [
  "Businesses that want AI answering as the core product, not a limited trial",
  "Teams that want quoting and invoicing handled inside the call",
  "Teams that don't want per-user costs scaling with headcount",
  "Owners who want quoting and invoicing handled inside the call",
  "Companies that don't want to migrate their phone system to get AI answering",
  "Agencies wanting a white-label phone AI product for their clients",
];
const OTHER_SUITED = [
  "Teams ready to replace their phone system with unlimited US/CA calling",
  "Businesses wanting native HubSpot or Salesforce integration",
  "Teams needing desktop and mobile calling apps for daily use",
  "Companies wanting call analytics and IVR phone menus",
  "Businesses comfortable paying separately for AI usage beyond free credits",
];

const OTHER_LIMITATIONS = [
  {
    title: "Sona AI's free tier covers almost nothing",
    body: "The 1,000 free credits included on the Starter plan translate to roughly 10 calls, which for most businesses is exhausted within the first day or two of real usage.",
    example: "A business fielding even a modest number of daily calls burns through Sona's free credits well before the end of its first week.",
    takeaway: "Beyond that, AI usage moves into paid credit tiers stacked on top of the per-user subscription.",
  },
  {
    title: "Core AI features require the pricier Business plan",
    body: "Call summaries and call transfers, both fairly basic expectations for an AI answering feature, aren't available on Quo's Starter plan and require upgrading to Business at $33/user/month.",
    example: "A team of three that wants AI call summaries pays the Business rate across all three seats just to get a feature many competitors include by default.",
    takeaway: "The advertised Starter price undersells what it actually costs to get a functional AI answering setup.",
  },
  {
    title: "AI credit costs stack on top of per-user fees",
    body: "Beyond the free tier, Sona AI usage is billed through separate credit packages, from $25/month for about 40 calls to $199/month for around 600, in addition to the underlying per-user subscription.",
    example: "A team of three paying $33/user/month for Business, plus a $199/month AI credit tier for real call volume, faces a combined monthly cost well beyond the advertised starting price.",
    takeaway: "The real cost of meaningful AI call answering on Quo compounds quickly once both layers are added together.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "AI Answering Included as Core Product", callacy: "yes", other: "Limited free tier, then metered credits" },
  { feature: "Per-User Pricing", callacy: "Not required", other: "$19–$47/user/month" },
  { feature: "AI Call Summaries", callacy: "yes", other: "Business plan required ($33/user/mo)" },
  { feature: "Call Transfers", callacy: "yes", other: "Business plan required" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "HIPAA Compliance", callacy: "Not disclosed", other: "Not advertised" },
  { feature: "Bilingual Support", callacy: "Configurable", other: "Not confirmed" },
  { feature: "CRM Integration", callacy: "Professional tier+", other: "HubSpot, Salesforce (Business plan)" },
  { feature: "Starting Price", callacy: "$89/month (Starter, 500 min)", other: "$19/user/month (Starter, ~10 AI calls free)" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Product Focus", callacy: "Dedicated AI front desk", other: "Phone system, AI as supplementary feature", fit: "Callacy for AI-first buyers" },
  { cat: "Real AI Usage Included", callacy: "500 minutes on Starter", other: "~10 calls free, then metered credits", fit: "Callacy by a wide margin" },
  { cat: "AI Summaries & Transfers", callacy: "Included on every plan", other: "Requires Business tier ($33/user/mo)", fit: "Callacy" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Pricing Basis", callacy: "Minutes used, no per-user cost", other: "Per user plus separate AI credit tiers", fit: "Callacy for cost predictability" },
  { cat: "Unlimited Calling (US/CA)", callacy: "Not core to product", other: "yes", fit: "Quo" },
  { cat: "Native CRM Integration", callacy: "General, Professional tier+", other: "HubSpot, Salesforce (Business plan)", fit: "Quo for those specific tools" },
  { cat: "Best-Fit Buyer", callacy: "Businesses wanting AI answering as the product", other: "Teams replacing their phone system entirely", fit: "Depends on core need" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "$19/user/month, ~10 AI calls free" },
  { factor: "AI usage cost", callacy: "Included in plan price", other: "$25–$199/month in separate credit tiers" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "$33/user/month (Business), still requires AI credits for volume" },
  { factor: "Best value fit", callacy: "Businesses wanting AI answering included, no per-user cost", other: "Teams replacing their phone system, using AI as a secondary feature" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want AI answering as the actual product",
    body: "You don't want a phone system where the AI is a limited trial you outgrow in days.",
    points: ["You want real minute allowances, not 10 free calls", "You want AI summaries and transfers included, not gated to a higher tier", "You want quoting and invoicing generated during the call"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you don't want per-user costs plus metered AI",
    body: "Your bill shouldn't multiply by team size and then multiply again for AI usage.",
    points: ["You want one predictable price, not two stacked pricing layers", "Quote and invoice automation matters to your workflow", "You're an agency interested in a white-label option"],
  },
  {
    brand: "other" as const,
    title: "Choose Quo if you're ready to replace your phone system",
    body: "You want unlimited calling, messaging, and AI under one platform.",
    points: ["Unlimited US/Canada calling is a core need", "You want native HubSpot or Salesforce integration", "Desktop and mobile calling apps matter to your team's daily workflow"],
  },
  {
    brand: "other" as const,
    title: "Choose Quo if AI is a nice-to-have, not your main requirement",
    body: "Your primary need is a full phone system, with AI answering as a bonus feature.",
    points: ["You're comfortable paying separately for meaningful AI usage", "Call analytics and IVR phone menus matter to your operation", "You're budgeting for both per-user fees and AI credit tiers"],
  },
];

const FAQS = [
  { q: "How much does Quo's AI agent actually cost?", a: "Quo's Sona AI agent includes 1,000 free credits, roughly 10 calls, on the Starter plan. Beyond that, businesses pay for separate AI credit tiers ranging from $25/month for about 40 calls to $199/month for around 600 calls, on top of the per-user subscription fee." },
  { q: "Is Quo cheaper than Callacy?", a: "Quo's advertised $19/user/month looks lower, but that price includes only about 10 AI calls. Once real AI usage and features like call summaries and transfers are factored in, the combined per-user and credit-tier cost often exceeds Callacy's flat pricing." },
  { q: "Is Quo HIPAA compliant?", a: "No, Quo doesn't advertise HIPAA compliance. Callacy's HIPAA status also isn't publicly confirmed, so healthcare-adjacent businesses should verify directly with either provider." },
  { q: "Does Quo support Spanish-speaking callers?", a: "Public information doesn't confirm bilingual AI capabilities for Quo's Sona agent. Callacy's language handling is configurable but not confirmed at a specific breadth either." },
  { q: "What is Quo formerly known as?", a: "Quo was formerly known as OpenPhone before rebranding." },
  { q: "Do I need Quo if I already have a phone system?", a: "Not necessarily. If you just want AI to answer calls on your existing number, Callacy is built for that specific purpose without requiring a phone system migration." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Quo's figures reflect publicly available plan and credit-tier information and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsQuo() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Quo: AI Front Desk vs Metered AI Credits",
    description:
      "Quo's Sona AI gives you ~10 free calls, then metered credits on top of per-user fees. Callacy includes real minutes with no per-user cost. Compare pricing.",
    canonical: "https://callacy.com/comparison/callacy-vs-quo",
  });

  // Callacy is shown at its $89 Starter price (covers usage within 500 minutes);
  const quoCost = 232;

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-quo-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* â”€â”€ HERO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Quo</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Quo:</span>
              <span className="block text-brand-600">AI Front Desk vs Metered AI Credits</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} Â· By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Quo, formerly OpenPhone, is a business phone system with an AI agent called Sona built in, but that AI
              only comes with 1,000 free credits, roughly 10 calls, before you're paying extra on top of an already
              per-user subscription. Callacy is a dedicated AI front desk, not a phone system with AI tacked on, priced
              by the minute with no per-user cost and no separate credit tier just to keep the AI answering calls.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-quo" title="Callacy vs Quo" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-quo" title="Callacy vs Quo" heading="Share this page" />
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
                    <span className="px-3 py-2">Quo</span>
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
                    Our editorial team compared Quo per-user pricing and Sona AI credit structure against Callacy's
                    minute-based tiers and included front-desk functionality. Callacy stands out for businesses that just
                    need AI to answer their calls without a phone system migration. Quo's strength is a full-featured
                    business phone system for teams ready to consolidate calling, messaging, and CRM tools.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ DIRECT ANSWER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Quo" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Quo's Sona AI agent starts with just 1,000 free credits, which works out to roughly 10 calls, and beyond that, businesses move into paid credit tiers that stack on top of the per-user subscription fee. Callacy doesn't ration AI answering behind a credit system at all. Its plans include real minute allowances as the core product, not a bonus feature layered onto a phone system subscription.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want AI answering as the actual product, with a workable minute allowance and no per-user cost multiplying the bill as the team grows.</p>
          <p><b className="text-gray-900 dark:text-white">Quo may be worth considering</b> for teams ready to replace their entire phone system and specifically want unlimited US/Canada calling and native HubSpot or Salesforce integration alongside the AI agent.</p>
          <p>The real question is whether AI answering is the product you're buying, or a limited add-on inside a phone system you'd be adopting anyway.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Quo is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* â”€â”€ AT A GLANCE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Quo" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="Dedicated AI front desk" name="Callacy — AI Answering as the Product, Not a Credit-Limited Extra"
            intro="Callacy answers with natural conversation, qualifies the caller, books the appointment, and can build a quote or invoice from the call, with real minute allowances included as the core plan rather than a bonus feature that runs out fast."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Business phone system" name="Quo — A Business Phone System With a Metered AI Agent"
            intro="Quo is a full phone system, formerly OpenPhone, offering unlimited US and Canada calling and messaging, with the Sona AI agent available on a limited free tier before requiring paid credit packages."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* â”€â”€ WHAT IS CALLACY â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Business owners kept describing the same frustration in different words. A plumber loses jobs he can't answer on a job site. A dental office watches new patient calls go to voicemail during a fully booked day. A solo attorney misses weekend intake requests. None of them wanted to buy a phone system with a limited AI trial bolted on.</p>
          <p>Callacy answers with natural, unscripted conversation, not a scripted flow. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from what was discussed on the call, all inside that same interaction rather than a separate step managed elsewhere.</p>
          <p>Its Natural Language Workflow Automation lets a business describe a process in plain English, like what should happen after a missed call, and Callacy turns that into a live, multi-step workflow covering calls, scheduling, follow-ups, and CRM updates. No developer required to set it up.</p>
          <p>Setup takes about 30 minutes with a guided prompt generator, and most businesses go live the same day without needing to migrate their existing phone number. Agencies managing multiple client accounts can also access a white-label option at the Enterprise tier.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built as a dedicated AI front desk, so it's worth knowing where Quo's full phone-system approach might genuinely suit a business better.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Not built to replace your entire phone system" body="Quo bundles unlimited US and Canada calling, messaging, and desktop and mobile apps into one platform. Callacy focuses on AI call answering and doesn't aim to replace your team's day-to-day dialer." />
          <MiniPoint n={2} title="No native HubSpot or Salesforce integration confirmed" body="Quo offers native CRM integration with HubSpot and Salesforce on its Business plan. Callacy connects through general CRM integrations at the Professional tier and above, which may not match that specific native depth." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses that want AI answering without adopting a new phone system. It's not built to replace a full business phone platform with unified calling, messaging, and native CRM tools.</p>
      </Section>

      {/* â”€â”€ WHAT IS CALLBIRD â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Quo?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Quo, formerly known as OpenPhone, is a business phone system offering unlimited calling and messaging across the US and Canada, along with desktop and mobile apps for making and receiving calls. Its AI agent, called Sona, answers calls and is included on the Starter plan, but only with 1,000 free credits, roughly 10 calls, before further usage requires a paid credit package.</p>
          <p>Pricing starts at $19 per user per month for the Starter plan. Getting AI call summaries and call transfers, however, requires upgrading to the $33/user/month Business plan, and native HubSpot or Salesforce integration is also reserved for that tier. Beyond the free credits, Sona AI usage is billed through separate credit tiers ranging from $25/month for about 40 calls up to $199/month for around 600 calls, stacked on top of the per-user subscription fee.</p>
          <p>Quo doesn't advertise HIPAA compliance, and public information doesn't confirm bilingual AI capabilities, though the platform's calling and messaging features are otherwise full-featured for teams that want a complete phone system.</p>
        </div>
        <SuitedList title="Quo is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Quo's current per-user pricing, Sona AI credit tiers, and which plan unlocks call summaries and transfers directly with the provider, since plan structures can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Quo</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Quo can be a strong fit for teams wanting a complete phone system with AI as a supplementary feature. It becomes a harder case for a business that wants AI answering as the primary product without layering per-user fees and metered credits on top of each other.</p>
      </Section>

      {/* â”€â”€ QUICK-SCAN CHECKLIST â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Quo" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Quo</th>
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
                <th className="px-4 py-3 font-semibold">Quo</th>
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
            Quo's core strength is being a genuinely complete phone system: unlimited US and Canada calling, desktop
            and mobile apps, and native CRM integrations for teams ready to consolidate everything under one vendor.
            But its AI agent, Sona, is a secondary feature with a free tier that barely covers a couple of days of real
            calls, and meaningful usage requires stacking a metered credit tier on top of an already per-user
            subscription. Callacy treats AI answering as the actual product, with real minute allowances included from
            the Starter tier and no per-user cost multiplying the bill. Teams specifically wanting a unified phone
            system with AI as one of several features will likely find Quo's bundle appealing. Businesses that want AI
            answering to actually work without hitting a credit wall in the first week will typically find Callacy the
            more direct fit.
          </p>
        </div>
      </Section>

      {/* â”€â”€ PRICING â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Included AI Minutes vs Metered Credits on Top of Per-User Fees" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare the Real Cost of Getting AI to Actually Answer Calls", d: "Quo's $19/user/month Starter price includes only about 10 AI calls before credits run out. Getting meaningful AI usage means adding a credit tier, and getting summaries or transfers means upgrading to Business at $33/user/month." },
            { t: "Per-User Costs Multiply, Then AI Credits Stack on Top", d: "A team of three on Quo's Business plan pays $99/month in subscription fees alone, before any AI credit tier is added for real call volume." },
            { t: "Verify Current Rates", d: "Plan pricing, per-user rates, and AI credit tiers can change. Confirm current numbers directly on each pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Quo Model</th>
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
                <span className="font-bold text-gray-900 dark:text-white">Quo (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Minute allowance + overage</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${quoCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Per-user subscription plus metered AI credits</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">$33/user/month (Business, for summaries/transfers) plus a $199/month AI credit tier for this volume</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">At this call volume, the AI credit tier alone can exceed Callacy's full plan price.</dd></div>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk Where AI Answering Is the Actual Product?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Quo's Sona AI agent gives you about 10 free calls before you're buying credit packages on top of an already
            per-user phone system subscription. Callacy includes real minute allowances as the core plan, with no
            per-user cost and no separate credit tier standing between you and AI that actually answers your calls.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Real minute allowances included, not a 10-call free trial", "No per-user pricing, regardless of team size", "Quote, invoice, and appointment automation included across plans", "About 30 minutes to get set up and live", "White-label option available for agencies"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Quo: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="AI Answering as the Product vs an AI Add-On With Metered Credits" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Quo take fundamentally different approaches to AI call answering. Quo is a genuinely complete phone system, formerly OpenPhone, with unlimited US and Canada calling and native CRM integrations, but its Sona AI agent is a secondary feature limited to about 10 free calls before requiring metered credit packages stacked on top of an already per-user subscription. Callacy is built as a dedicated AI front desk where answering, qualifying, booking, and quoting are the core product, with real minute allowances included and no per-user pricing.</p>
          <p>Choose Callacy when you want AI answering to actually work without hitting a credit wall, and without your bill multiplying by team size. Choose Quo when you're ready to replace your entire phone system and see AI as a supplementary feature alongside unlimited calling and CRM integration.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: check how many real calls Quo's free AI credits would cover for your business, then compare the cost of the credit tier you'd actually need against Callacy's included minute allowance.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best dedicated AI front desk with real minutes included, no per-user cost.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Quo</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for teams replacing their phone system who see AI as a secondary feature.</p>
          </div>
        </div>
      </Section>

      {/* â”€â”€ OTHER COMPARISONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <OtherComparisons current="callacy-vs-quo" />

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



