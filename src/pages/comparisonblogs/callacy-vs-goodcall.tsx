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

const PUBLISHED = "21 July 2026";
const AUTHOR = "Callacy Editorial";

const HERO_PILLS = [
  "Customer Caps vs Minute-Based Pricing",
  "Front Desk vs Answering Tool",
  "Per-Agent Cost at Scale",
  "Bilingual & Compliance Coverage",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "AI phone agent, per-agent pricing" },
  { label: "Billing", callacy: "Published minute-based tiers", other: "Per-agent with unique-customer caps" },
  { label: "Setup", callacy: "About 30 minutes", other: "No-code setup, form and flow configuration" },
];

const CALLACY_BEST = [
  "Businesses that don't want a monthly unique-customer ceiling",
  "Teams that want quoting and invoicing generated from the call",
  "Owners who want one plan, not per-agent pricing across locations",
];
const OTHER_BEST = [
  "Larger enterprises needing human QA review on every call",
  "Businesses with unlimited minutes as a hard requirement",
  "Teams comfortable with per-agent, per-location pricing",
];

const CALLACY_HIGHLIGHTS = [
  "No unique-customer cap or per-caller overage fee",
  "Quote and invoice automation included across plans",
  "Natural Language Workflow Automation for follow-ups and CRM updates",
  "Published pricing from pay-as-you-go through Enterprise",
  "White-label option available for agencies at the Enterprise tier",
];
const OTHER_HIGHLIGHTS = [
  "Unlimited minutes included on every plan",
  "Unique-customer caps ranging from 100 to 500 depending on tier",
  "Human QA review included",
  "$0.50 overage fee per customer beyond the plan limit",
  "No-code setup with custom forms and logic flows",
];

const CALLACY_SUITED = [
  "Businesses that don't want a unique-customer ceiling on their plan",
  "Teams that want quoting and invoicing handled inside the call",
  "Owners who want one predictable plan, not per-agent, per-location billing",
  "Companies expecting caller volume to grow with marketing or seasonality",
  "Agencies wanting a white-label phone AI product for their clients",
];
const OTHER_SUITED = [
  "Larger enterprises wanting human QA review on every call",
  "Businesses with unlimited minutes as a strict requirement",
  "Teams comfortable with per-agent, per-location billing",
  "Companies with a predictable, capped number of unique monthly callers",
  "Buyers wanting no-code form and logic-flow configuration",
];

const OTHER_LIMITATIONS = [
  {
    title: "Unique-customer caps limit growth, not minutes",
    body: "Goodcall bundles unlimited minutes, but the real ceiling is unique customers per month. Starter caps usage at 100, with a $0.50 fee for every additional customer.",
    example: "A campaign bringing in 150 callers creates overage fees on 50 of them even when total minutes are not the constraint.",
    takeaway: "Growth becomes a billing event rather than something the plan simply absorbs.",
  },
  {
    title: "Multi-location businesses pay per agent, per site",
    body: "Goodcall's pricing is structured per agent, so businesses operating across several locations pay the plan fee separately for each one.",
    example: "A business with three locations on Growth pays three separate monthly fees rather than one plan covering all sites.",
    takeaway: "The real cost for multi-location operators is higher than the advertised single-agent price.",
  },
  {
    title: "Starting price undersells the real entry cost",
    body: "At $79 per month for 100 unique customers and one form and logic flow, Starter is thin for a business expecting steady growth.",
    example: "A business growing past 100 unique callers must absorb overages or move to the $129 Growth tier.",
    takeaway: "The advertised starting price reflects a narrow slice of real usage.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 AI Call Handling", callacy: "yes", other: "yes" },
  { feature: "Unique Customer Cap", callacy: "None", other: "100–500 depending on tier" },
  { feature: "Overage Fee", callacy: "Per-minute, gradual", other: "$0.50 per customer over cap" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "CRM Integration", callacy: "Professional tier+", other: "Basic to advanced by tier" },
  { feature: "Human QA Review", callacy: "Escalation available", other: "yes" },
  { feature: "Multi-Location Pricing", callacy: "Single plan, no per-location fee", other: "Per-agent, per-location" },
  { feature: "Starting Price", callacy: "$89/month (Starter, 500 min)", other: "$79/month (per agent, 100 customer cap)" },
];

const SIDE_BY_SIDE = [
  { cat: "Growth Ceiling", callacy: "None, scales by minute", other: "Capped at 100–500 unique customers", fit: "Callacy for growing caller volume" },
  { cat: "Overage Structure", callacy: "Gradual per-minute rate", other: "Flat $0.50 per customer over cap", fit: "Callacy for predictable scaling" },
  { cat: "Multi-Location Cost", callacy: "Single plan covers the business", other: "Per-agent fee at each location", fit: "Callacy for multi-site operators" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Human QA Review", callacy: "Escalation, not routine review", other: "Included as a core feature", fit: "Goodcall for compliance-heavy calls" },
  { cat: "Unlimited Minutes", callacy: "Not the pricing basis", other: "Included on every plan", fit: "Goodcall if minutes matter more than customer count" },
  { cat: "Setup Style", callacy: "Natural language, no forms to build", other: "No-code forms and logic flows", fit: "Depends on configuration preference" },
  { cat: "Best-Fit Buyer", callacy: "Businesses expecting caller growth", other: "Enterprises wanting QA review at fixed volume", fit: "Depends on growth trajectory" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "$79/month per agent, 100 unique customers included" },
  { factor: "Growth ceiling", callacy: "None, scales by minutes used", other: "100–500 unique customers depending on tier" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "$0.50 per customer beyond the plan cap" },
  { factor: "Multi-location cost", callacy: "Single plan covers the business", other: "Separate per-agent fee at each location" },
  { factor: "Best value fit", callacy: "Businesses expecting caller growth or multiple locations", other: "Fixed-volume enterprises wanting bundled human QA review" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you don't want a customer ceiling",
    body: "You don't want a plan that charges more the moment your marketing starts working.",
    points: ["Your caller volume is likely to grow over time", "You don't want to track unique-customer counts against a plan limit", "You want quoting and invoicing generated during the call"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you operate multiple locations",
    body: "You want one plan to cover your business, not a separate agent fee per site.",
    points: ["You run more than one location", "You want predictable, published pricing across your whole operation", "You're an agency interested in a white-label option"],
  },
  {
    brand: "other" as const,
    title: "Choose Goodcall if human QA review is a core requirement",
    body: "Your business needs a person checking call quality as part of the service, not just an escalation option.",
    points: ["Compliance requirements call for routine human review", "Your unique-customer volume is stable and predictable", "Unlimited minutes matter more than customer-count flexibility"],
  },
  {
    brand: "other" as const,
    title: "Choose Goodcall if you're a single-location enterprise with steady volume",
    body: "Your customer count rarely fluctuates and unlimited minutes fit your actual usage pattern.",
    points: ["You operate from a single location", "Your monthly unique-customer count stays within a predictable range", "No-code form and logic-flow configuration fits your team's workflow"],
  },
];

const FAQS = [
  { q: "Is Goodcall cheaper than Callacy?", a: "It depends on your caller volume and number of locations. Goodcall's Starter plan starts at $79/month, but caps at 100 unique customers, with $0.50 overage per additional caller. Callacy's Starter plan is $89/month for 500 minutes with no customer-count ceiling." },
  { q: "What happens if I exceed Goodcall's unique customer cap?", a: "Goodcall charges $0.50 per additional unique customer once a plan's monthly limit is exceeded." },
  { q: "Does Callacy cap the number of unique customers it can serve?", a: "No. Callacy scales by minutes used rather than capping unique callers, so there's no customer-count ceiling to monitor." },
  { q: "Does Goodcall charge extra for multiple business locations?", a: "Yes. Goodcall's pricing is per agent, so a business with several locations pays the plan fee separately at each site." },
  { q: "Can Callacy generate quotes and invoices during a call?", a: "Yes. Quote and invoice automation is included across Callacy's plans, generated from information gathered on the call itself." },
  { q: "Does Goodcall include human review on calls?", a: "Yes. Goodcall includes human QA review as part of its offering. Callacy doesn't provide routine review of every call, though it can escalate calls to a human when needed." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Goodcall's figures reflect publicly available plan information and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsGoodcall() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Goodcall: Which AI Receptionist Scales Better?",
    description:
      "Goodcall caps unique callers and bills per agent. Callacy scales by minutes with no cap. Compare pricing, features, and setup to find the right fit.",
    canonical: "https://callacy.com/comparison/callacy-vs-goodcall",
  });

  // Callacy is shown at its $89 Starter price (covers usage within 500 minutes);
  // Goodcall steps through its published call-based tiers ($49 / $99 / $197).
  const callacyCost = 89;
  const goodcallCost = monthlyCalls <= 100 ? 79 : monthlyCalls <= 250 ? 129 : 249 + Math.max(0, monthlyCalls - 500) * 0.5;

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-goodcall-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* â”€â”€ HERO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Goodcall</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Goodcall:</span>
              <span className="block text-brand-600">Which AI Receptionist Scales Better?</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} Â· By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Goodcall answers calls, handles FAQs, and includes unlimited minutes, but its pricing is structured
              around a monthly cap on unique customers, with overage fees once you exceed it and a separate agent fee
              for every additional location. Callacy takes a different approach: a complete AI front desk priced by
              the minute, with no customer-count ceiling forcing an upgrade the moment your marketing works.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-goodcall" title="Callacy vs Goodcall" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-goodcall" title="Callacy vs Goodcall" heading="Share this page" />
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
                    <span className="px-3 py-2">Goodcall</span>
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
                    Our editorial team compared Goodcall's published per-agent tiers and customer caps against
                    Callacy's minute-based pricing and included front-desk functionality. Callacy stands out for
                    unlimited caller volume without a per-customer overage fee. Goodcall's strength is unlimited
                    bundled minutes and human QA review for compliance-sensitive teams.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ DIRECT ANSWER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Goodcall" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Goodcall bundles unlimited minutes into its plans, but the real constraint isn't minutes; it's unique customers. The Starter plan caps out at 100 unique callers a month, and every caller beyond that costs $0.50 in overage. Callacy doesn't cap unique callers at all, and instead scales by minutes, which tends to track more predictably with actual business growth.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that expect caller volume to grow and don't want a customer-count ceiling dictating when they need to upgrade or start paying overage fees.</p>
          <p><b className="text-gray-900 dark:text-white">Goodcall may be worth considering</b> for larger enterprises that specifically want human QA review on every call and are comfortable with per-agent, per-location pricing.</p>
          <p>The real question is whether your growth should be capped by a customer count or scaled by how much your business actually talks on the phone.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Goodcall is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* â”€â”€ AT A GLANCE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Goodcall" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="Complete front desk" name="Callacy — A Front Desk Without a Customer Ceiling"
            intro="Callacy answers with natural conversation, qualifies the caller, books the appointment, and can build a quote or invoice from the call, with no monthly cap on how many unique customers it can serve."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Per-agent AI phone agent" name="Goodcall — A Per-Agent AI Phone Agent With Customer Caps"
            intro="Goodcall answers calls and handles FAQs with unlimited minutes bundled in, but bills per agent and caps the number of unique customers each plan can serve before overage applies."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* â”€â”€ WHAT IS CALLACY â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Business owners kept describing the same frustration in different words. A plumber loses jobs he can't answer on a job site. A dental office watches new patient calls disappear during a fully booked day. A solo attorney misses weekend intake requests. None of them wanted to think about whether their 101st caller that month would trigger an overage charge.</p>
          <p>Callacy answers with natural, unscripted conversation, not a form-based flow. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from what was discussed on the call, all as one connected action rather than separate steps tracked against a customer counter.</p>
          <p>Its Natural Language Workflow Automation lets a business describe a process in plain English, like what should happen after a missed call, and Callacy turns that into a live, multi-step workflow covering calls, scheduling, follow-ups, and CRM updates. No developer is required to set it up.</p>
          <p>Setup takes about 30 minutes with a guided prompt generator, and most businesses go live the same day. Agencies managing multiple client accounts can also access a white-label option at the Enterprise tier.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built around minute-based pricing with no customer cap, so it's worth knowing where Goodcall's structure might genuinely suit a business better.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Human QA review on every call" body="Goodcall includes human review as part of its offering, which matters for compliance-heavy industries wanting a person checking call quality. Callacy can escalate to a human when needed, but isn't built around routine human QA review of every interaction." />
          <MiniPoint n={2} title="Multi-location enterprises wanting unlimited minutes bundled in" body="Goodcall's per-agent, unlimited-minute structure can work for a large enterprise that wants that specific bundling across many locations, even with the per-agent cost stacking up." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses that want to scale caller volume without hitting a customer ceiling. It's less suited to organizations specifically wanting bundled human QA review as a core, built-in feature.</p>
      </Section>

      {/* â”€â”€ WHAT IS CALLBIRD â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Goodcall?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Goodcall is a no-code AI phone agent that answers calls, handles FAQs, and captures leads, with unlimited minutes bundled into every plan. Setup revolves around custom forms and logic flows rather than a natural-language configuration process, and the platform includes human QA review as part of its offering.</p>
          <p>Its pricing runs per agent, starting at $79/month for the Starter plan, which covers 100 unique customers a month, one form, and one logic flow. Higher tiers raise the customer cap, up to 500 on the Scale plan at $249/month, along with more forms and logic flows. Once a plan's unique-customer limit is exceeded, Goodcall charges $0.50 per additional customer. Businesses operating across multiple locations pay the per-agent fee separately for each one.</p>
          <p>For a business with unlimited minutes as a genuine priority and a predictable, capped customer count, this model can work. For a growing business, the customer cap and per-location agent fee can add up faster than the advertised starting price suggests.</p>
        </div>
        <SuitedList title="Goodcall is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Goodcall's current per-agent pricing, unique-customer caps, and overage rates directly with the provider, since plan structures can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Goodcall</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Goodcall is a reasonable option for enterprises specifically wanting human QA review and unlimited minutes at a predictable, capped customer volume. It becomes a harder fit once customer growth or multiple locations enter the picture.</p>
      </Section>

      {/* â”€â”€ QUICK-SCAN CHECKLIST â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Goodcall" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Goodcall</th>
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
                <th className="px-4 py-3 font-semibold">Goodcall</th>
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
            Goodcall's unlimited minutes sound generous until the real constraint becomes clear: it's not minutes that
            cap you, it's unique customers. A business that grows past its plan's customer ceiling starts paying $0.50
            per additional caller, and multi-location businesses pay the per-agent fee again at every site. Callacy
            sidesteps both issues by scaling on minutes rather than customer count, with a single plan covering the
            business regardless of how many locations it operates. Enterprises specifically wanting Goodcall's built-in
            human QA review may still find that a worthwhile tradeoff. Growing businesses will generally find Callacy's
            structure absorbs expansion more predictably.
          </p>
        </div>
      </Section>

      {/* â”€â”€ PRICING â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="No Customer Ceiling vs Capped Unique Callers" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Unlimited Minutes Isn't the Same as Unlimited Growth", d: "Goodcall's unlimited minutes look appealing, but the unique-customer cap is the real limiting factor, and it's tighter than most businesses expect at the Starter tier." },
            { t: "Multi-Location Costs Compound Fast", d: "Because Goodcall bills per agent, a business expanding to a second or third location effectively multiplies its monthly cost rather than adding a modest per-site fee." },
            { t: "Verify Current Tier Pricing", d: "Plan structures, customer caps, and overage rates can change. Confirm current numbers directly on each pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Goodcall Model</th>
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
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Minute-based tiered plan, no customer cap</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89/month (Starter, if usage stays within 500 minutes)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Includes quoting, invoicing, and appointment automation by default.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Goodcall (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Per-agent pricing</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${goodcallCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Per-agent plan with unique-customer cap</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">$129/month (Growth, 250-customer cap) if callers stay under the limit</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">If unique customers exceed 250, $0.50 overage fees apply on top of the base price.</dd></div>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Doesn't Cap Your Growth?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Goodcall bundles unlimited minutes, but caps unique customers per month and charges $0.50 for every caller
            beyond that, with a separate agent fee for every additional location. Callacy scales by minutes with no
            customer ceiling, and handles the entire front-desk job, including quoting, invoicing, and automated
            follow-up, all at published pricing that doesn't punish growth.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["No unique-customer cap or per-caller overage fee", "One plan covers your business, no per-location agent fee", "Quote, invoice, and appointment automation included across plans", "About 30 minutes to get set up and live", "White-label option available for agencies"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Goodcall: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="No Customer Ceiling vs Capped Growth With Bundled Minutes" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Goodcall both answer calls with AI, but they scale in very different directions. Goodcall bundles unlimited minutes but caps unique customers per month, charging overage fees once that cap is exceeded and a separate agent fee for every additional location. Callacy scales by minutes used, with no customer ceiling and one plan covering the whole business, while also building quoting and invoicing directly into the call.</p>
          <p>Choose Callacy when you want a front desk that absorbs caller growth without a customer-count penalty. Choose Goodcall when human QA review and unlimited minutes are genuine priorities and your customer volume and location count stay predictable.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: project your unique monthly callers and location count six months out, then check whether Goodcall's cap and per-agent fees would still make sense at that number.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best front desk with no customer ceiling and quoting built in.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Goodcall</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for enterprises wanting bundled human QA review at a fixed, predictable volume.</p>
          </div>
        </div>
      </Section>

      {/* â”€â”€ OTHER COMPARISONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <OtherComparisons current="callacy-vs-goodcall" />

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

