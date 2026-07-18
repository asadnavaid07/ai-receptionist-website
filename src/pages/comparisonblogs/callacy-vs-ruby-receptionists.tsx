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
  "Live Human vs AI Front Desk",
  "Per-Minute Cost Exposure",
  "Concurrent Call Capacity",
  "Included vs Add-On Features",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Live human receptionist service" },
  { label: "Billing", callacy: "Published minute-based tiers", other: "Per-minute plans with overage" },
  { label: "Setup", callacy: "About 30 minutes", other: "Days to weeks, onboarding required" },
];

const CALLACY_BEST = [
  "Businesses that get multiple calls at once and can't afford a caller going to voicemail",
  "Teams that want quoting, invoicing, and booking automated inside the call",
  "Owners who want predictable, published pricing instead of per-minute overage risk",
];
const OTHER_BEST = [
  "Businesses that specifically require a live human voice on every call",
  "Law firms needing native integration with legal CRMs like Clio or Rocket Matter",
  "Teams with budget for premium per-minute pricing and optional add-ons",
];

const CALLACY_HIGHLIGHTS = [
  "Unlimited concurrent call handling, no caller waits behind another",
  "Quote, invoice, and appointment automation included across plans",
  "Natural Language Workflow Automation for multi-step follow-ups",
  "Published pricing from pay-as-you-go through Enterprise",
  "About 30-minute setup, live the same day",
];
const OTHER_HIGHLIGHTS = [
  "Live human receptionists for every answered call",
  "Entry plan starts around $250/month for 50 minutes",
  "24/7 coverage and bilingual support available as paid extras",
  "Native integration with legal CRMs like Clio and Rocket Matter",
  "Optional add-ons for outbound calling, payment collection, and live chat",
];

const CALLACY_SUITED = [
  "Businesses that receive multiple calls at once and can't risk a caller reaching voicemail",
  "Teams that want quoting and invoicing generated directly from the call",
  "Owners who want to build follow-up workflows without configuring separate tools",
  "Companies that want bilingual handling without paying for a separate add-on tier",
  "Agencies wanting a white-label phone AI product for their own clients",
  "Businesses that want predictable, published pricing instead of steep overage exposure",
];
const OTHER_SUITED = [
  "Businesses that specifically require a live human voice on every call",
  "Law firms needing native integration with legal CRMs like Clio, Rocket Matter, or MyCase",
  "Teams that want optional add-ons like outbound calling or payment collection",
  "Businesses with budget for premium per-minute pricing and 24/7 or bilingual add-ons",
  "Companies wanting human-staffed live chat bundled alongside phone answering",
  "Buyers who prioritize brand recognition and an established live-answering provider",
];

const OTHER_LIMITATIONS = [
  {
    title: "The entry plan covers very little call volume",
    body: "At roughly 50 minutes per month, Ruby's cheapest plan can be exhausted by just one or two calls a day. A single call running past the allowance triggers a steep per-minute overage charge that can add up quickly.",
    example: "One unusually long call beyond the plan's included minutes can add close to a hundred dollars in overage on its own, depending on the rate applied.",
    takeaway: "Businesses with any real call volume should plan around a higher-minute tier from the start rather than the advertised entry price.",
  },
  {
    title: "Spam and wrong-number calls still cost you",
    body: "Unlike platforms that filter out junk calls automatically, Ruby counts spam and wrong-number calls toward the paid minute allowance, meaning time and money go toward calls that were never going to become business anyway.",
    example: "A business fielding a mix of genuine leads and robocalls can see its included minutes disappear faster than expected, driven partly by calls that never should have counted.",
    takeaway: "This makes the real, usable minute allowance smaller than the number on the plan suggests.",
  },
  {
    title: "Only one caller can be helped at a time",
    body: "Because Ruby's receptionists handle one call each, a second caller dialing in while the first is already on the line has no guarantee of being answered live, and may be routed to voicemail during busy periods.",
    example: "A marketing push or a busy Monday morning that generates several calls in quick succession can mean some callers simply don't get through to a live person.",
    takeaway: "For businesses with unpredictable call spikes, this concurrency limit is a real constraint.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 Coverage", callacy: "yes", other: "Available as a paid add-on" },
  { feature: "Concurrent Call Handling", callacy: "Unlimited", other: "One call per receptionist" },
  { feature: "Bilingual Support", callacy: "Configurable", other: "Available as a paid add-on" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Spam Filtering", callacy: "Not disclosed", other: "Spam calls count toward paid minutes" },
  { feature: "CRM Integration", callacy: "Professional tier+", other: "3 native integrations (legal-focused)" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Published Pricing", callacy: "yes", other: "yes" },
  { feature: "Setup Time", callacy: "About 30 minutes", other: "Days to weeks" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Model", callacy: "Complete AI front desk", other: "Live human receptionist service", fit: "Depends on requirement" },
  { cat: "Entry-Tier Volume", callacy: "500 minutes/month (Starter)", other: "About 50 minutes/month", fit: "Callacy for real volume" },
  { cat: "Concurrency", callacy: "Unlimited simultaneous calls", other: "One call per receptionist", fit: "Callacy for spikes" },
  { cat: "24/7 and Bilingual Access", callacy: "Included, no add-on required", other: "Typically paid add-ons", fit: "Callacy" },
  { cat: "Spam Handling", callacy: "Not disclosed", other: "Counts toward paid minutes", fit: "Callacy, generally" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Legal CRM Integration", callacy: "Not specialized", other: "Native Clio, Rocket Matter, MyCase", fit: "Ruby for legal practices" },
  { cat: "Human Judgment on Every Call", callacy: "Escalation available", other: "Native on every call", fit: "Ruby" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "About $250/month for 50 minutes" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "$395–$720/month for 100–200 minutes" },
  { factor: "Higher-tier pricing", callacy: "$249/month, 1,800 minutes included", other: "$1,725/month for 500 minutes" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "Roughly $3.45–$9.75/min depending on plan" },
  { factor: "24/7 and bilingual access", callacy: "Included, no add-on required", other: "Typically billed as separate add-ons" },
  { factor: "Best value fit", callacy: "Businesses wanting complete automation at predictable, scaling pricing", other: "Businesses needing a live human voice with legal CRM integration" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if simultaneous calls are a real risk",
    body: "You don't want a second caller going to voicemail just because the first call is still in progress.",
    points: ["Multiple callers can hit your line at once during busy periods", "You want every call answered instantly, without exception", "Predictable, published pricing matters more than a live human voice on every call"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want quoting and follow-up automated",
    body: "You want the call itself to move a lead forward, not just generate a message for someone to act on later.",
    points: ["Quote and invoice automation should happen during the call", "You want workflows built by describing them in plain English", "You'd rather not pay extra for 24/7 or bilingual coverage"],
  },
  {
    brand: "other" as const,
    title: "Choose Ruby Receptionists if a live human voice is non-negotiable",
    body: "Some callers specifically expect and value speaking with a real person, and that matters enough to justify premium pricing.",
    points: ["Your clients specifically request human receptionists", "You're a law firm needing native Clio or Rocket Matter integration", "Your call volume is low enough to fit comfortably within a minute allowance"],
  },
  {
    brand: "other" as const,
    title: "Choose Ruby Receptionists if you want optional human-staffed add-ons",
    body: "You want the option to bundle outbound calling, payment collection, or live chat alongside phone answering.",
    points: ["Outbound calling on your behalf is a genuine need", "Payment collection during calls matters to your workflow", "You're comfortable managing per-minute costs and optional add-on fees"],
  },
];

const FAQS = [
  { q: "Is Ruby Receptionists more expensive than Callacy?", a: "Generally, yes, for comparable usable call volume. Ruby's entry plan costs around $250 per month for roughly 50 minutes, and that allowance can shrink further since spam and wrong-number calls count against it. Callacy's Starter plan is $89 per month for 500 minutes, with quoting and invoicing automation included." },
  { q: "Does Ruby count spam calls toward my paid minutes?", a: "Yes, according to publicly available information, spam and wrong-number calls use up Ruby's paid minute allowance rather than being filtered out for free." },
  { q: "Can Callacy handle more than one call at the same time?", a: "Yes, Callacy is built to answer multiple callers simultaneously, unlike a live receptionist model where only one call can be handled per receptionist at a time." },
  { q: "Does Ruby include 24/7 coverage and bilingual support in its base price?", a: "Typically no. These are commonly available as separate paid add-ons rather than included features on Ruby's standard plans. Callacy includes both without requiring an add-on." },
  { q: "Does Callacy offer live human receptionists like Ruby?", a: "Callacy can escalate a call to your own team when needed, but it's built as an AI-first front desk rather than a live human receptionist service by default." },
  { q: "Is Ruby a good fit for law firms?", a: "Ruby does offer native integration with legal CRMs like Clio, Rocket Matter, and MyCase, which can be a meaningful advantage for legal practices with existing workflows built around those tools." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Ruby's figures reflect publicly available plan and overage information and should be confirmed directly with Ruby, as usage-based pricing can shift." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsRubyReceptionists() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Ruby Receptionists: AI vs Human Front Desk",
    description:
      "Comparing Callacy and Ruby Receptionists? See how Callacy's complete AI front desk compares to Ruby's premium per-minute live human answering service.",
    canonical: "https://callacy.com/comparison/callacy-vs-ruby-receptionists",
  });

  // Callacy shown at its $89 Starter tier; Ruby steps up through its premium
  // per-minute human plans as monthly call volume (and minutes) climb.
  const callacyCost = "89";
  const rubyCost = monthlyCalls <= 50 ? "250" : monthlyCalls <= 150 ? "395–720" : "1,725+";

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-ruby-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Ruby Receptionists</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Ruby Receptionists:</span>
              <span className="block text-brand-600">Instant AI Coverage vs Premium Live Human Answering</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Ruby Receptionists has built a strong reputation on live, U.S.-based human receptionists, and that human
              touch genuinely matters for some businesses. But Ruby's pricing is built around a small monthly minute
              allowance billed at a steep per-minute rate, with extras like 24/7 coverage and bilingual support often
              carrying their own added cost. Callacy takes a fundamentally different approach as a complete AI front
              desk that answers, qualifies, books, quotes, and automates the follow-up work, all without a per-minute
              meter running in the background.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-ruby-receptionists" title="Callacy vs Ruby Receptionists" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-ruby-receptionists" title="Callacy vs Ruby Receptionists" heading="Share this page" />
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
                    <span className="px-3 py-2">Ruby</span>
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
                    Our editorial team compared Ruby's published minute plans and per-minute overage rates against
                    Callacy's minute-based tiers and included front-desk functionality. Callacy stands out for
                    concurrent call handling and built-in workflow automation. Ruby's strength is genuine live human
                    interaction for callers who specifically want to speak with a person.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Ruby Receptionists" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The core tradeoff between Callacy and Ruby comes down to what kind of coverage your business actually needs. Ruby offers real human receptionists answering your calls, which some callers value highly, but that comes with a small starting minute allowance, a steep per-minute overage rate once you exceed it, and a structure where even spam and wrong-number calls quietly use up paid minutes. Callacy is built as a complete AI front desk that answers every caller instantly, including simultaneous callers, and handles the booking, quoting, and follow-up work that a live receptionist would otherwise need to do manually.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want every call answered the moment it comes in, regardless of how many callers dial in at once, without paying a premium per-minute rate or losing paid minutes to spam calls.</p>
          <p><b className="text-gray-900 dark:text-white">Ruby Receptionists may be worth considering</b> for businesses with a genuine, ongoing need for a live human voice on every call and a budget built around premium per-minute pricing for that experience.</p>
          <p>Ultimately, the right choice depends on whether your priority is instant, unlimited-concurrency coverage at predictable pricing, or a live human voice at a cost that scales sharply with call volume.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Ruby Receptionists is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Ruby Receptionists" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="AI front desk" name="Callacy — A Complete Front Desk Built Around Concurrency and Automation"
            intro="Callacy answers every call the instant it comes in, including several at once, then handles qualification, booking, quoting, and invoicing as one connected process, all across published, minute-based pricing tiers."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Live human receptionists" name="Ruby Receptionists — Live Human Receptionists at Premium Per-Minute Rates"
            intro="Ruby provides U.S.-based live receptionists who answer calls under your business's name, with pricing built around a monthly minute allowance and a per-minute rate for anything beyond it."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy was built after hearing the same story from hundreds of business owners in different words. A plumber loses three jobs in one afternoon because he can't answer the phone on a job site. A dental office watches new patient calls go to voicemail during a fully booked Tuesday. A solo attorney misses weekend consultation requests. In every case, the business wasn't careless; it was simply too busy doing the work to catch the phone, and every missed call walked straight to a competitor.</p>
          <p>Unlike a live receptionist who can only take one call at a time, Callacy answers as many calls as come in simultaneously, so a busy morning never means a second caller gets sent to voicemail. It doesn't rely on scripts either. The AI listens, understands context, and handles interruptions the way an experienced receptionist would, then moves the conversation forward into qualification, appointment booking, and, when relevant, quoting or invoicing directly from what was discussed on the call.</p>
          <p>What sets Callacy apart from a simple answering tool is its Natural Language Workflow Automation. A business can describe a process in plain English, such as how a missed call should be followed up or what should happen after a lead is captured, and Callacy turns that into a live, multi-step workflow involving calls, scheduling, follow-ups, and CRM updates, with no developer required. Setup typically takes about 30 minutes, and most businesses are live the same day, a sharp contrast to the days-to-weeks onboarding process common with live receptionist services.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built to be a complete, AI-driven front desk, so it's worth understanding where a live human receptionist service might still be the right call.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="No live human voice on every call by design" body="Callacy can escalate to your team when a call genuinely needs a human, but it isn't built around a live receptionist answering by default. Businesses with a hard requirement that every caller speak with a real person should weigh this directly." />
          <MiniPoint n={2} title="Minute allowances still apply outside Enterprise" body="Only Callacy's Enterprise tier includes unlimited minutes. Businesses with very high call volume on the Starter or Professional plans should compare their expected usage against the included allowance and overage rate before committing." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses that want instant, concurrent call handling with automation built in. It's less suited to businesses whose primary requirement is a live human voice answering every single call by default.</p>
      </Section>

      {/* ── WHAT IS RUBY ─────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Ruby Receptionists?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Ruby Receptionists is a live answering service built on U.S.-based human receptionists who answer calls under your business's greeting, take messages, and can handle basic scheduling and screening. The company has served a large customer base for years, positioning the human touch as its primary differentiator over AI-based alternatives.</p>
          <p>Ruby's pricing is structured around a monthly minute allowance rather than a flat rate. The entry plan starts around $250 per month for roughly 50 minutes of receptionist time, which works out to a high effective per-minute cost. Once that allowance is used, overage charges apply at a steep per-minute rate, and unlike some competitors, calls from spam numbers and wrong numbers also count against the paid minute allowance rather than being filtered out for free. Coverage outside standard business hours and bilingual support are typically available as separate paid add-ons rather than included in the base plan, and receptionists can only handle one call at a time, meaning a second simultaneous caller may be routed to voicemail during busy periods.</p>
        </div>
        <SuitedList title="Ruby Receptionists is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Ruby's current plan pricing, per-minute overage rates, and add-on costs for 24/7 coverage and bilingual support directly with Ruby, since usage-based plans can shift the real monthly cost quickly.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Ruby Receptionists</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Ruby Receptionists is a solid option for businesses that specifically want a live human voice and can plan their budget around per-minute pricing. It becomes a harder fit for businesses with variable or simultaneous call volume that want predictable costs.</p>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Ruby Receptionists" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Ruby Receptionists</th>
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
                <th className="px-4 py-3 font-semibold">Ruby Receptionists</th>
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
            The comparison between Callacy and Ruby ultimately comes down to concurrency and cost predictability versus
            the value of a live human voice. Ruby's receptionists offer genuine human interaction, which matters for
            businesses where that personal touch drives conversions, but the model is constrained by the fact that only
            one caller can be helped at a time, and features like 24/7 coverage and bilingual support typically cost
            extra on top of an already premium per-minute rate. Callacy answers every caller instantly, including
            several at once, and builds quoting, invoicing, and follow-up automation into the same system, all at
            published pricing that scales by minute rather than by add-on. Businesses that specifically need Ruby's
            legal CRM integrations or live human judgment on every call may still find it the right fit, but for most
            growing service businesses, Callacy closes gaps that Ruby's structure leaves open.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Included Front-Desk Automation vs Premium Per-Minute Human Time" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare Real Usable Minutes, Not Just the Plan Number", d: "Ruby's advertised minute allowance shrinks in practice once spam and wrong-number calls are counted against it. Callacy's minute allowances apply to genuine call handling without that same erosion." },
            { t: "Add-On Costs Change the Real Price", d: "Ruby's base plan often doesn't include 24/7 coverage or bilingual support, both of which can carry additional monthly fees. Callacy includes these as part of its standard plans." },
            { t: "Verify Current Rates", d: "Plan pricing, minute allowances, and add-on costs can change for either provider. Confirm current details directly on each pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Ruby Receptionists Model</th>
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
              <p className="mt-3 font-display text-3xl font-extrabold text-brand-700 dark:text-brand-400">${callacyCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Minute-based tiered plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89–$249/month depending on total minutes used</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Starter or Professional tier covers this volume, including quoting and invoicing automation.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Ruby Receptionists (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Per-minute human</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">${rubyCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Premium per-minute human plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">$395–$720/month or more, before 24/7 or bilingual add-ons</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Real cost climbs quickly once minutes, overage, and add-ons are factored in.</dd></div>
              </dl>
            </div>
          </div>
          <p className="mt-4 text-[11px] text-gray-400">Estimates modeled from publicly available pricing as of mid-2026 for budgeting purposes only. Verify current rates with each provider.</p>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Never Sends a Second Caller to Voicemail?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Ruby's live receptionists offer a genuine human touch, but they can only handle one call at a time, and
            features like 24/7 coverage and bilingual support often carry their own added cost on top of an already
            premium per-minute rate. Callacy answers every caller instantly, including several at once, then handles
            qualification, booking, quoting, and invoicing as one connected process, all at published, predictable
            pricing.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Unlimited concurrent call handling", "24/7 coverage and bilingual handling included, not billed separately", "Quote, invoice, and appointment automation included across plans", "About 30 minutes to get set up and live", "Published, minute-based pricing you can compare directly"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Ruby Receptionists: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="Instant AI Coverage vs Premium Live Human Answering" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Ruby Receptionists solve the missed-call problem in very different ways. Ruby offers genuine live human receptionists, which matters for businesses where that personal touch is essential, but the model is built around a limited minute allowance, steep per-minute overage, one-call-at-a-time capacity, and add-on pricing for coverage many businesses would expect included. Callacy is a complete AI front desk that answers every caller instantly, including several at once, and automates quoting, invoicing, and follow-up as part of the same system, all at published, predictable pricing.</p>
          <p>Choose Callacy when you want instant, unlimited-concurrency coverage with automation built in and no surprise add-on fees. Choose Ruby Receptionists when a live human voice on every call is a genuine requirement and your call volume fits comfortably within a premium per-minute budget.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: estimate your real monthly call volume, including how often calls might overlap, then price both models against that number rather than the advertised entry price.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best complete AI front desk for instant, concurrent call handling with automation included.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Ruby Receptionists</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for businesses that require a genuine live human voice on every call.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-ruby-receptionists" />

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
