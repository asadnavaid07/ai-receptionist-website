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
  "Minute Buckets vs Scalable Pricing",
  "Concurrent Call Capacity",
  "Trade Software Integration",
  "Setup Speed",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Live human answering service" },
  { label: "Billing", callacy: "Published minute-based tiers", other: "Monthly minute packages, per-minute overage" },
  { label: "Setup", callacy: "About 30 minutes", other: "Days to weeks, script onboarding" },
];

const CALLACY_BEST = [
  "Businesses that get multiple calls at once and can't afford one going unanswered",
  "Teams that want quoting and invoicing generated inside the call",
  "Owners who want minute-based pricing without steep overage exposure",
];
const OTHER_BEST = [
  "Larger trade businesses with multi-technician dispatch rotations",
  "Teams needing native ServiceTitan, Housecall Pro, or Jobber integration",
  "Businesses requiring a live human on every emergency call",
];

const CALLACY_HIGHLIGHTS = [
  "Unlimited concurrent call handling",
  "500 minutes included on the Starter tier for $89/month",
  "Quote and invoice automation included across plans",
  "Natural Language Workflow Automation for follow-ups",
  "About 30-minute setup, live the same day",
];
const OTHER_HIGHLIGHTS = [
  "Live human receptionists on every call",
  "Entry plans starting around $259–$349/month for 200–300 minutes",
  "Native integration with ServiceTitan, Housecall Pro, Jobber, Acuity",
  "Live on-call dispatch respecting technician rotation",
  "90-day minimum contract on most plans",
];

const CALLACY_SUITED = [
  "Businesses that want quoting, invoicing, and booking handled inside the call itself",
  "Teams that want to describe a workflow in plain English instead of configuring it manually",
  "Owners who want to compare published, minute-based pricing before committing",
  "Companies that want measurable outcomes like fewer missed calls and more booked appointments",
  "Agencies wanting a white-label phone AI product for their own clients",
  "Businesses in trades, healthcare, real estate, and similar service-driven industries",
];
const OTHER_SUITED = [
  "Larger trade businesses with multi-technician dispatch needs",
  "Teams requiring native ServiceTitan or Housecall Pro integration",
  "Businesses needing live human judgment on every emergency call",
  "Companies wanting bundled live chat alongside phone answering",
  "Buyers with budget for premium per-minute pricing and setup fees",
];

const OTHER_LIMITATIONS = [
  {
    title: "Entry-tier minutes run out fast",
    body: "The Intro plan includes about 200 minutes for $259 a month, roughly six minutes of coverage a day. A busy week with several longer calls can trigger overage charges of $1.70 to $2.00 per minute quickly.",
    example: "A single busy week of 10-minute calls can add $200 or more in overage on top of the base monthly fee.",
    takeaway: "Real call volume often costs meaningfully more than the advertised entry price.",
  },
  {
    title: "Only one caller can be helped at a time",
    body: "Because AnswerForce uses live receptionists, a second caller dialing in while the first is on the line has no guarantee of an immediate live answer.",
    example: "A busy Monday morning with several calls arriving close together can mean some callers wait or reach voicemail.",
    takeaway: "For businesses with unpredictable spikes, this concurrency limit is a real constraint.",
  },
  {
    title: "Setup and contract terms add friction",
    body: "Script and dispatch-rule onboarding takes days to weeks, setup fees apply on lower tiers, and most plans require a 90-day minimum commitment before you can cancel.",
    example: "A business wanting to test the service quickly has to commit to weeks of onboarding and a 90-day term before knowing if it's the right fit.",
    takeaway: "This is a heavier commitment than a self-serve AI platform requires.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 Coverage", callacy: "yes", other: "Included, premium priced" },
  { feature: "Concurrent Call Handling", callacy: "Unlimited", other: "Limited by staff availability" },
  { feature: "Bilingual Support", callacy: "Configurable", other: "Extra charge" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Live On-Call Dispatch", callacy: "Escalation available", other: "Rotation-based" },
  { feature: "Native Trade Software Integration", callacy: "General CRM connections", other: "ServiceTitan, Housecall Pro, Jobber, Acuity" },
  { feature: "Setup Fee", callacy: "Not required", other: "$75–$99 on lower tiers" },
  { feature: "Contract Minimum", callacy: "None", other: "90 days on most plans" },
  { feature: "Setup Time", callacy: "About 30 minutes", other: "Days to weeks" },
];

const SIDE_BY_SIDE = [
  { cat: "Entry-Tier Volume", callacy: "500 minutes/month (Starter, $89)", other: "~200 minutes/month ($259–$349)", fit: "Callacy for real volume" },
  { cat: "Concurrency", callacy: "Unlimited simultaneous calls", other: "One call per receptionist", fit: "Callacy for spikes" },
  { cat: "Overage Rate", callacy: "$0.12/min (Starter)", other: "$1.70–$2.00/min", fit: "Callacy" },
  { cat: "Contract Terms", callacy: "None required", other: "90-day minimum", fit: "Callacy" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Trade Software Dispatch", callacy: "Escalation available", other: "Native, rotation-based", fit: "AnswerForce" },
  { cat: "Setup Speed", callacy: "About 30 minutes", other: "Days to weeks", fit: "Callacy" },
  { cat: "Best-Fit Buyer", callacy: "Businesses wanting fast, predictable AI coverage", other: "Larger trade shops needing live dispatch", fit: "Depends on team size" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "$259–$349/month, 200–300 minutes included" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "$359–$649/month, 300–500 minutes" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "$1.70–$2.00/min" },
  { factor: "Setup fee", callacy: "None", other: "$75–$99 on lower tiers" },
  { factor: "Best value fit", callacy: "Businesses wanting predictable, scalable pricing", other: "Larger trade shops needing live dispatch" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if simultaneous calls are a real risk",
    body: "You don't want a second caller left waiting because the first call is still in progress.",
    points: ["Multiple callers can hit your line at once", "You want every call answered instantly", "Predictable pricing matters more than a live human on every call"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want quoting and follow-up automated",
    body: "You want the call itself to move a lead forward, not just generate a message.",
    points: ["Quote and invoice automation should happen during the call", "You want to avoid setup fees and contract minimums", "Fast setup matters more than script-based onboarding"],
  },
  {
    brand: "other" as const,
    title: "Choose AnswerForce if live dispatch across technicians is essential",
    body: "Your business runs a multi-tech rotation and needs live human judgment on every emergency call.",
    points: ["You need calls dispatched to specific on-call technicians", "You're deeply integrated with ServiceTitan, Housecall Pro, or Jobber", "Budget supports premium per-minute pricing"],
  },
  {
    brand: "other" as const,
    title: "Choose AnswerForce if you want bundled live chat",
    body: "You want live human-staffed chat alongside phone answering from the same vendor.",
    points: ["Live chat support matters alongside call answering", "You're comfortable with a 90-day minimum commitment", "Your call volume justifies the premium minute-bucket pricing"],
  },
];

const FAQS = [
  { q: "Is AnswerForce more expensive than Callacy?", a: "Generally, yes, for comparable call volume. AnswerForce's entry plan runs $259–$349 a month for around 200–300 minutes, with overage at $1.70–$2.00 per minute. Callacy's Starter plan is $89 a month for 500 minutes, with overage at $0.12 per minute." },
  { q: "Does AnswerForce charge a setup fee?", a: "Yes, on its lower tiers, AnswerForce charges $75–$99 in setup fees. Callacy doesn't require a setup fee." },
  { q: "Can Callacy handle multiple calls at the same time like a large receptionist team?", a: "Yes, Callacy answers as many calls as come in simultaneously, unlike a live receptionist model limited to one call per available agent." },
  { q: "Does AnswerForce require a contract?", a: "Yes, most AnswerForce plans carry a 90-day minimum commitment. Callacy doesn't require a contract." },
  { q: "Does Callacy integrate with ServiceTitan or Housecall Pro like AnswerForce?", a: "AnswerForce offers native integration with ServiceTitan, Housecall Pro, Jobber, and Acuity. Callacy connects through general CRM integrations at the Professional tier and above; direct trade-software integrations should be confirmed for your specific stack." },
  { q: "Does AnswerForce include bilingual support in its base price?", a: "No, bilingual support is billed as an extra charge on AnswerForce. Callacy's language handling is configurable without a separate add-on fee." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. AnswerForce's figures reflect publicly available plan information and should be confirmed directly with the provider, as minute-bucket pricing can shift." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsAnswerForce() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. AnswerForce: AI Front Desk vs Live Dispatch (2026)",
    description:
      "Comparing Callacy and AnswerForce? See how Callacy's complete AI front desk compares to AnswerForce's premium per-minute live human answering service.",
    canonical: "https://callacy.com/comparison/callacy-vs-answerforce",
  });

  // Callacy is shown at its $89 Starter price (covers usage within 500 minutes);
  const callacyCost = 89;
  const answerforceCost = monthlyCalls <= 100 ? 349 : monthlyCalls <= 200 ? 499 : 649;

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-answerforce-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* â”€â”€ HERO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs AnswerForce</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. AnswerForce:</span>
              <span className="block text-brand-600">AI Front Desk vs Live Dispatch</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} Â· By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              AnswerForce is a well-known live answering service, built on human receptionists who dispatch calls, book
              appointments, and integrate deeply with trade software like ServiceTitan and Housecall Pro. That's real
              value for the right buyer. But the pricing runs in the low-to-mid hundreds monthly for a small minute
              bucket, with per-minute overage once you exceed it. Callacy takes a different path: a complete AI front
              desk that answers, qualifies, books, and quotes, priced by the minute at a fraction of AnswerForce's entry cost.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-answerforce" title="Callacy vs AnswerForce" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-answerforce" title="Callacy vs AnswerForce" heading="Share this page" />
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
                    <span className="px-3 py-2">AnswerForce</span>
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
                    Our editorial team compared AnswerForce's published minute-bucket pricing and overage rates against
                    Callacy's minute-based tiers and included front-desk functionality. Callacy stands out for concurrent
                    call handling and built-in automation. AnswerForce's strength is deep dispatch integration for trade
                    businesses already running ServiceTitan or Jobber.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ DIRECT ANSWER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs AnswerForce" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>AnswerForce sells small minute buckets at a high monthly price, then charges a steep per-minute rate once you go over. Its entry plan gives roughly 200 minutes for $349 a month, about six minutes of coverage a day before overage kicks in. Callacy's Starter plan includes 500 minutes for $89 a month, and answers as many calls as come in at once, something a live receptionist model can't do.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want real call volume covered without watching a minute meter, plus quoting and booking automated inside the call itself.</p>
          <p><b className="text-gray-900 dark:text-white">AnswerForce may be worth considering</b> for larger trade businesses that specifically need live human dispatch tied to technician rotation and deep native integration with tools like ServiceTitan.</p>
          <p>The real question is whether your business needs a human on every call and can absorb the per-minute cost, or wants instant, unlimited-concurrency coverage at predictable pricing.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="AnswerForce is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* â”€â”€ AT A GLANCE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs AnswerForce" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="AI front desk" name="Callacy â€” A Front Desk Built for Real Call Volume"
            intro="Callacy answers every caller instantly, including several at once, then qualifies, books, and can generate a quote or invoice from the call, all across published minute-based tiers."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Live human dispatch" name="AnswerForce â€” Live Human Dispatch With Minute Buckets"
            intro="AnswerForce provides live receptionists who answer calls, schedule appointments, and dispatch technicians, billed through monthly minute packages with overage once the bucket runs out."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* â”€â”€ WHAT IS CALLACY â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy exists because business owners kept describing the same problem in different words. A plumber loses jobs because he can't answer the phone on a job site. A dental office watches new patient calls go to voicemail during a fully booked day. A solo attorney misses weekend consultation requests. The common thread was always the same: too busy doing the work to catch every call, and every missed call walking straight to a competitor.</p>
          <p>Callacy is built as a genuine front desk, not a call-answering add-on. The AI listens and responds using natural conversation rather than scripts or menus, so callers don't feel like they're navigating a phone tree. Beyond answering, it qualifies the lead, books the appointment directly into your calendar, and can build a quote or invoice from the information gathered on the call itself. What makes this different from stitching together separate booking and CRM tools is Callacy's Natural Language Workflow Automation. A business can describe a process in plain English, such as what should happen after a missed call or how a lead should be followed up, and Callacy turns that description into a live, multi-step workflow involving calls, scheduling, follow-ups, and CRM updates. There's no developer required and no separate automation platform to configure.</p>
          <p>Setup typically takes about 30 minutes using a guided prompt generator, and most businesses go live the same day. For agencies, Callacy also offers a white-label option at the Enterprise tier, letting them manage multiple client accounts and set their own pricing under their own brand.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built to be a complete front desk with published, minute-based pricing, so it's worth understanding where a different structure might suit a business better.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Complex multi-technician dispatch" body="AnswerForce's live dispatch respects technician rotation rules across larger trade teams. Callacy can escalate calls, but isn't built around multi-tech rotation logic the way AnswerForce is." />
          <MiniPoint n={2} title="Deep native ServiceTitan integration" body="Businesses already running heavily inside ServiceTitan, Housecall Pro, or Jobber may find AnswerForce's native integration a smoother fit than a general CRM connection." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses wanting instant, concurrent AI coverage at predictable pricing. It's less suited to larger trade operations whose workflow depends on live human dispatch across a technician rotation.</p>
      </Section>

      {/* â”€â”€ WHAT IS CALLBIRD â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is AnswerForce?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>AnswerForce is a live answering service built on human receptionists, positioned around 24/7 coverage, appointment scheduling, and lead qualification. It has a long history serving HVAC, plumbing, electrical, and restoration businesses, with native dispatch integration for tools like ServiceTitan, Housecall Pro, Jobber, and Acuity.</p>
          <p>Its pricing runs through monthly minute packages. Entry plans start around $259 to $349 a month for roughly 200 to 300 minutes, with per-minute overage of $1.70 to $2.00 once that allowance is used. Setup fees of $75 to $99 apply on lower tiers, and most plans carry a 90-day minimum commitment. Bilingual support is billed as an extra charge rather than included.</p>
        </div>
        <SuitedList title="AnswerForce is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify AnswerForce's current tier pricing, overage rates, and setup fees directly with the provider, since minute-bucket plans can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of AnswerForce</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">AnswerForce is a strong option for larger trade operations that specifically need live dispatch and deep software integration. It becomes a harder fit for smaller businesses that want predictable pricing without minute-bucket anxiety.</p>
      </Section>

      {/* â”€â”€ QUICK-SCAN CHECKLIST â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs AnswerForce" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">AnswerForce</th>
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
                <th className="px-4 py-3 font-semibold">AnswerForce</th>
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
            AnswerForce's core strength is genuine live human dispatch tied to technician rotation, which matters for
            larger trade operations running deep inside ServiceTitan or Jobber. That value comes at a real cost: small
            minute buckets, steep overage rates, setup fees, and a 90-day commitment. Callacy answers instantly, including
            several calls at once, and bundles quoting, invoicing, and workflow automation into the same system at a
            fraction of AnswerForce's entry price. Businesses with complex multi-tech dispatch needs may still lean toward
            AnswerForce. Most growing service businesses will find Callacy's pricing and concurrency the more practical fit.
          </p>
        </div>
      </Section>

      {/* â”€â”€ PRICING â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Minute-Based Automation vs Premium Minute Buckets" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare Real Usable Minutes Against the Sticker Price", d: "AnswerForce's $259–$349 entry plans cover only 200–300 minutes, about six to ten minutes a day, before overage applies at $1.70–$2.00 per minute." },
            { t: "Setup Fees and Contract Terms Add Real Cost", d: "AnswerForce charges $75–$99 in setup fees on lower tiers and requires a 90-day minimum. Callacy has no setup fee and no contract requirement." },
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
                <th className="px-4 py-3 font-semibold">AnswerForce Model</th>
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
                <span className="font-bold text-gray-900 dark:text-white">AnswerForce (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Live minute buckets</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${answerforceCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Live human minute-bucket plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">$349–$649/month, plus likely overage during busy periods</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Real cost climbs quickly once base minutes are exceeded.</dd></div>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Never Sends a Second Caller to Voicemail?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            AnswerForce's live receptionists offer real human judgment, but small minute buckets, steep overage rates,
            and a 90-day commitment add real cost and friction. Callacy answers every caller instantly, including
            several at once, then handles qualification, booking, quoting, and invoicing as one connected process.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Unlimited concurrent call handling", "500 minutes included on the Starter tier, no setup fee", "Quote, invoice, and appointment automation included across plans", "No contract minimum, cancel anytime", "About 30 minutes to get set up and live"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs AnswerForce: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="Scalable AI Automation vs Premium Live Dispatch" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and AnswerForce solve the missed-call problem in very different ways. AnswerForce offers genuine live human dispatch with deep trade-software integration, which matters for larger operations running complex technician rotations, but it comes with small-minute buckets, steep overage rates, setup fees, and a 90-day commitment. Callacy answers every caller instantly, including several at once, and builds quoting, invoicing, and follow-up automation into the same system, all at published, predictable pricing with no contract.</p>
          <p>Choose Callacy when you want scalable, concurrent AI coverage without minute-bucket anxiety or long-term commitments. Choose AnswerForce when live human dispatch across a technician rotation is a genuine operational requirement, and your budget supports premium per-minute pricing.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: estimate your real monthly call minutes, including how often calls might overlap, then price both models against that number rather than the advertised entry price.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best complete front desk with quoting, invoicing, and automation included at published pricing.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> AnswerForce</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for larger trade businesses needing live dispatch and deep software integration.</p>
          </div>
        </div>
      </Section>

      {/* â”€â”€ OTHER COMPARISONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <OtherComparisons current="callacy-vs-answerforce" />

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

