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

const PUBLISHED = "16 July 2026";
const AUTHOR = "Callacy Editorial";

const HERO_PILLS = [
  "App Experience vs Full Workflow",
  "Pricing at Real Usage",
  "Voice & Team Features",
  "Automation Depth",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "App-first AI receptionist" },
  { label: "Billing", callacy: "Published minute-based tiers", other: "Flat monthly, tiered by plan" },
  { label: "Setup", callacy: "About 30 minutes", other: "Call forwarding setup, app-based" },
];

const CALLACY_BEST = [
  "Businesses that want quoting, invoicing, and booking generated directly from the call",
  "Teams that want follow-up workflows built by describing them in plain English",
  "Owners comparing published, minute-based pricing across clear tiers",
];
const OTHER_BEST = [
  "Businesses that want a dedicated app experience with a large voice library",
  "Small teams wanting a straightforward shared Teams plan",
  "Owners prioritizing call recordings and transcripts as part of a mobile-first workflow",
];

const CALLACY_HIGHLIGHTS = [
  "Quote, invoice, and appointment automation included across plans",
  "Natural Language Workflow Automation for multi-step follow-ups",
  "Published, minute-based pricing from pay-as-you-go through Enterprise",
  "White-label option for agencies at the Enterprise tier",
  "Roughly 30-minute setup, no developer required",
];
const OTHER_HIGHLIGHTS = [
  "20+ voice options on the Solo plan",
  "Call recordings and transcripts built into the app workflow",
  "Teams plan with shared numbers, routing, and dashboard",
  "Straightforward call-forwarding setup",
  "Flat monthly pricing at $49.99/month for Solo",
];

const CALLACY_SUITED = [
  "Businesses that want the call to result in a completed action, not just a summary",
  "Teams that want workflows described once, in plain English, rather than configured manually",
  "Owners who want to compare published, minute-based pricing directly",
  "Agencies wanting a white-label AI phone product for their own clients",
  "Businesses in trades, healthcare, real estate, and similar service industries",
  "Teams that want measurable results like fewer missed calls and more booked jobs",
];
const OTHER_SUITED = [
  "Solo operators who want a dedicated receptionist app experience",
  "Businesses that want to choose from a larger voice library",
  "Small teams wanting a straightforward shared Teams plan",
  "Owners who value call recordings and transcripts as part of the app itself",
  "Businesses testing the caller experience closely before committing",
  "Teams comfortable with flat monthly billing rather than minute-based tiers",
];

const OTHER_LIMITATIONS = [
  {
    title: "The published price is notably higher for a solo plan",
    body: "At $49.99 per month, Clara Solo runs about $599.88 per year. That's a meaningful annual cost for a business whose main need is reliable missed-call answering rather than a full app experience.",
    example: "A solo tradesperson comparing tools primarily on cost may find Clara's Solo plan priced well above simpler alternatives that cover the same core answering functionality.",
    takeaway: "Businesses should weigh whether the app polish justifies the price gap against more focused competitors.",
  },
  {
    title: "Team pricing isn't published",
    body: "Unlike the Solo plan, Clara's Teams pricing requires contacting sales directly. This makes it harder for a growing business to budget ahead of time or compare Clara against a competitor's published multi-user pricing.",
    example: "A small business planning to add a second or third team member to shared call handling can't get an exact cost estimate without a sales conversation first.",
    takeaway: "Businesses expecting to scale into a Teams plan should request pricing early in the evaluation process.",
  },
  {
    title: "The call stops at a summary, not a completed action",
    body: "Clara answers well and delivers a clear summary of who called and why, but public information doesn't indicate that Clara generates quotes, invoices, or triggers multi-step follow-up workflows on its own.",
    example: "A business that wants a quote automatically drafted from a call about a repair job would still need to build that step manually after receiving Clara's summary.",
    takeaway: "For businesses that want the call to result in a finished action, this is a meaningful gap to plan around.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "Answers Missed Calls", callacy: "yes", other: "yes" },
  { feature: "Works With Call Forwarding", callacy: "yes", other: "yes" },
  { feature: "Spam Filtering", callacy: "Not disclosed", other: "yes" },
  { feature: "Call Summaries", callacy: "yes", other: "yes" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Call Recordings / Transcripts", callacy: "Not disclosed", other: "Solo and above" },
  { feature: "Voice Options", callacy: "Configurable", other: "20+ voices (Solo)" },
  { feature: "Published Team Pricing", callacy: "yes", other: "Not published (contact sales)" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Model", callacy: "Complete front desk workflow", other: "App-first call answering", fit: "Depends on priority" },
  { cat: "Entry Pricing", callacy: "$89/month, 500 minutes (Starter)", other: "$49.99/month, flat (Solo)", fit: "Depends on volume and needs" },
  { cat: "Quote & Invoice Automation", callacy: "Included", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Workflow Automation", callacy: "Natural language, multi-step", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Voice Customization", callacy: "Standard, configurable", other: "Large selectable library", fit: "Clara" },
  { cat: "Recordings & Transcripts", callacy: "Not disclosed", other: "Included on Solo", fit: "Clara" },
  { cat: "Team/Multi-User Pricing", callacy: "Published across all tiers", other: "Not published (sales contact)", fit: "Callacy for transparency" },
  { cat: "Agency / White-Label", callacy: "Available at Enterprise", other: "Not publicly confirmed", fit: "Callacy" },
];

const PRICING_ROWS = [
  { factor: "Entry-level pricing", callacy: "$0.25/min pay-as-you-go, or $89/month Starter", other: "$49.99/month flat (Solo)" },
  { factor: "Annualized entry cost", callacy: "Around $1,068/year (Starter, full usage)", other: "$599.88/year (Solo)" },
  { factor: "Included automation", callacy: "Quote, invoice, appointment automation", other: "Appointment capture, summaries" },
  { factor: "Team/multi-user pricing", callacy: "Published (Professional, Enterprise)", other: "Not published (contact sales)" },
  { factor: "Best value fit", callacy: "Businesses wanting a complete workflow at published pricing", other: "Businesses wanting an app-first solo experience" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want the call to finish the job",
    body: "You want a quote drafted, an invoice generated, or a follow-up triggered automatically, not just a summary to act on later.",
    points: ["Quote and invoice automation during the call matters to you", "You want workflows built by describing them, not configuring them", "Published pricing across every tier helps you plan ahead"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you're scaling toward a team or agency use case",
    body: "You want to know exact pricing as you grow, without needing a sales call to get a number.",
    points: ["You expect to need CRM integration or workflow automation soon", "You're an agency interested in white-label deployment", "Predictable, published pricing matters more than app polish"],
  },
  {
    brand: "other" as const,
    title: "Choose Clara AI Receptionist if you want a dedicated app experience",
    body: "You value having a receptionist tool that feels like its own polished product, with recordings and voice options built in.",
    points: ["A large voice library is a genuine priority", "Call recordings and transcripts inside the app matter to your workflow", "You're a solo operator comfortable with flat monthly pricing"],
  },
  {
    brand: "other" as const,
    title: "Choose Clara AI Receptionist if a simple Teams plan fits your size",
    body: "You have a small team that just needs shared numbers and routing without complex workflow needs.",
    points: ["Your team is small enough that a straightforward Teams plan covers it", "You're comfortable requesting a custom quote for that tier", "App-based call summaries and dashboards meet your needs as-is"],
  },
];

const FAQS = [
  { q: "Is Clara AI Receptionist more expensive than Callacy?", a: "It depends on the plan and how it's used. Clara Solo is $49.99/month flat, around $599.88 annually. Callacy's Starter tier is $89/month for 500 minutes, but includes quoting, invoicing, and workflow automation that aren't confirmed features of Clara's published plans." },
  { q: "Does Clara generate quotes or invoices from a call?", a: "Public information about Clara doesn't confirm this capability. Callacy includes quote and invoice automation as a standard part of its plans." },
  { q: "Does Callacy offer a large voice library like Clara?", a: "No, Callacy offers a configurable voice rather than a large selectable library. Clara Solo includes more than 20 voice options." },
  { q: "Is Clara's Teams pricing published?", a: "No, Clara's Teams plan requires contacting sales for pricing. Callacy publishes pricing across all tiers, including Professional and Enterprise." },
  { q: "Does Callacy include call recordings and transcripts?", a: "This isn't publicly detailed on Callacy's side the way it is for Clara, which includes recordings and transcripts on its Solo plan. Confirm current availability directly with Callacy." },
  { q: "Can Callacy build automated follow-up workflows?", a: "Yes, Callacy's Natural Language Workflow Automation lets you describe a process in plain English and have it built into a live, multi-step workflow involving calls, scheduling, follow-ups, and CRM updates." },
  { q: "How accurate is the pricing in this comparison?", a: "Figures reflect publicly available pricing for both providers as of mid-2026. Rates and plan details can change, so verify current pricing directly with each provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsClaraAiReceptionist() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Clara AI Receptionist: AI Phone System Compared",
    description:
      "Comparing Callacy and Clara AI Receptionist? See how Callacy's complete front desk with quoting, invoicing, and automation compares to Clara's app-first experience.",
    canonical: "https://callacy.com/comparison/callacy-vs-clara-ai-receptionist",
  });

  // Both providers use flat pricing here, so neither figure changes with volume:
  // Callacy at its $89 Starter tier, Clara at its $49.99 Solo plan.
  const callacyCost = "89";
  const claraCost = "49.99";

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-clara-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Clara AI Receptionist</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Clara AI Receptionist:</span>
              <span className="block text-brand-600">A Complete Front Desk vs. an App-First Receptionist</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR} Team</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Clara AI Receptionist is built around a polished mobile app experience, with a large voice library and a
              dedicated Teams plan for shared call handling. Callacy takes a different starting point. Rather than being
              an app that answers calls well, it's a complete front desk that answers, qualifies, books, quotes,
              invoices, and automates the follow-up work, all inside one system. This guide compares both in detail
              across pricing, features, and real fit.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-clara-ai-receptionist" title="Callacy vs Clara AI Receptionist" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-clara-ai-receptionist" title="Callacy vs Clara AI Receptionist" heading="Share this page" />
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
                    <span className="px-3 py-2">Clara</span>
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
                    Our editorial team compared Clara's published Solo plan pricing and app features against Callacy's
                    tiered pricing and included workflow automation. Callacy stands out for handling quoting,
                    invoicing, and follow-up automation natively. Clara's strength is its polished app experience and
                    voice customization for businesses that value that interface.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Clara AI Receptionist" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Clara and Callacy both solve the same starting problem: a call comes in while you're busy, and without something answering it, that lead is gone. Where they diverge is in what happens after the call is answered. Clara focuses on delivering that experience through a well-built app, with voice options, recordings, and a clean mobile workflow. Callacy focuses on what the call actually leads to, treating it as the first step in a workflow that can include booking, quoting, invoicing, and automated follow-up.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want the call itself to trigger real next steps, like a quote or a booked appointment, without needing to manage that separately after the AI hands off a summary.</p>
          <p><b className="text-gray-900 dark:text-white">Clara AI Receptionist is generally better</b> for businesses that specifically value a dedicated receptionist app experience, a large voice library, and a straightforward Teams plan for shared call handling across a small staff.</p>
          <p>Ultimately, the right choice depends on whether you want an app that answers calls well, or a system that turns each call into a completed business action.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Clara AI Receptionist is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Clara AI Receptionist" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="Complete front desk" name="Callacy — A Front Desk Built Around What Happens After the Call"
            intro="Callacy answers with natural conversation, then carries the interaction forward. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from what the caller said, without a separate app or integration needed to finish the job."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="App-first receptionist" name="Clara AI Receptionist — An App-First Receptionist Experience"
            intro="Clara is built around a polished mobile app, offering call forwarding, spam filtering, call summaries, and appointment capture, with a large voice library and a dedicated Teams plan for shared use."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy is an AI-powered phone answering platform built to replace the unpredictability of usage-based receptionist billing. It answers calls, qualifies leads, books appointments directly into your calendar, and syncs details into your CRM, without charging extra every time a feature gets used.</p>
          <p>The platform is built around the idea that a busy month shouldn't mean a surprise invoice. Whether call volume is light or heavy, the price stays predictable, which makes budgeting straightforward for owners who don't want to track per-call meters.</p>
          <p>Beyond answering, Callacy can also build a quote or invoice directly from the details gathered on the call, and its Natural Language Workflow Automation lets you describe a process in plain English, such as what should happen after a missed call, and have it built into a live, multi-step workflow involving scheduling, follow-ups, and CRM updates.</p>
          <p>Callacy also escalates to a human when a call genuinely needs one, so businesses aren't forced to choose between full automation and having an option for complex conversations.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built to carry a call through to a completed action, so it's worth noting where an app-first experience like Clara's might be the better match.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="No large selectable voice library" body="Callacy doesn't offer a menu of 20+ voices to choose from. Businesses that specifically want to fine-tune the receptionist's voice as a brand decision may prefer a platform built around that kind of customization." />
          <MiniPoint n={2} title="Not built as a dedicated mobile app experience" body="Callacy is a phone system with workflow automation at its core, not a standalone receptionist app with its own interface for browsing recordings and transcripts. Businesses that specifically want that app-first feel should weigh this directly." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses that want each call to drive a real outcome, like a booking or a quote. It's less suited to businesses whose main priority is a polished, voice-customizable app interface.</p>
      </Section>

      {/* ── WHAT IS CLARA ────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Clara AI Receptionist?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Clara AI Receptionist is an app-first AI receptionist aimed at solo operators and small teams. It answers forwarded calls, filters spam, sends call summaries, and captures appointment requests, all through a mobile app designed to feel like a dedicated receptionist tool rather than a broader business platform.</p>
          <p>Clara's Solo plan is priced at $49.99 per month, working out to roughly $599.88 annually. That plan includes access to more than 20 voice options, along with call recordings and transcripts inside the app. For businesses with more than one person handling calls, Clara also offers a Teams plan with shared numbers, call routing, a shared dashboard, and email summaries, though pricing for that tier requires contacting sales directly rather than being published.</p>
          <p>Clara's core feature set overlaps significantly with most AI receptionist tools: missed call answering, call forwarding compatibility, spam filtering, and appointment capture are all included on Solo. Where Clara differentiates itself is polish: the app experience, the voice selection, and the recording and transcript workflow feel more built out than a bare-bones answering tool.</p>
        </div>
        <SuitedList title="Clara AI Receptionist is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Clara's current Solo and Teams pricing, along with what's included at each tier, directly with the provider, since Teams pricing isn't published and plan details can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Clara AI Receptionist</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Clara AI Receptionist is a solid option for businesses that want a well-built app experience with voice customization. It's a harder fit for businesses that want the call itself to produce a quote, invoice, or automated next step.</p>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Clara AI Receptionist" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Clara AI Receptionist</th>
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
                <th className="px-4 py-3 font-semibold">Clara AI Receptionist</th>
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
            The clearest way to frame Callacy against Clara is finished action versus finished summary. Clara is
            genuinely well-built as an app, with a strong voice library and a recording workflow that makes for a
            pleasant caller and owner experience. But its public materials stop at answering, summarizing, and
            capturing appointment requests. Callacy carries the interaction further, using the same call to generate a
            quote, an invoice, or a multi-step follow-up workflow without extra manual work. For businesses that mainly
            want a well-designed answering app, Clara's polish is a real advantage. For businesses that want the call
            to directly produce business outcomes, Callacy's built-in automation closes a gap Clara's published
            feature set doesn't address.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Minute-Based Tiers vs Flat App Pricing" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare Annual Cost, Not Just the Monthly Number", d: "Clara's Solo plan at $49.99/month works out to roughly $599.88 annually. Callacy's Starter tier at $89/month with 500 minutes included runs about $1,068 annually, but includes quoting, invoicing, and workflow automation that Clara's published materials don't confirm." },
            { t: "Team Pricing Requires a Sales Call on Clara's Side", d: "Callacy publishes pricing straight through Enterprise, while Clara's Teams plan requires contacting sales for a quote, making direct budget comparison harder for growing teams." },
            { t: "Verify Current Pricing on Both Platforms", d: "Plan structures and pricing can change. Confirm current numbers directly on each provider's pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Clara AI Receptionist Model</th>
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
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89/month (Starter, if usage stays within 500 minutes)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Includes quoting, invoicing, and appointment automation by default.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Clara AI Receptionist (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Flat monthly</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">${claraCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Flat monthly, Solo tier</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">$49.99/month (Solo, flat regardless of volume)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Flat price covers answering and summaries; workflow automation not confirmed.</dd></div>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Receptionist That Finishes the Job, Not Just Answers the Call?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Clara AI Receptionist delivers a polished app experience with voice options and call summaries, but its
            published materials stop short of generating quotes, invoices, or automated follow-up workflows. Callacy
            carries every call further, turning the conversation into a booked appointment, a drafted quote, or a
            triggered workflow, all included at published, minute-based pricing.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Quote, invoice, and appointment automation included across plans", "Natural Language Workflow Automation, no developer required", "Published pricing from pay-as-you-go through Enterprise", "About 30 minutes to get set up and live", "White-label option available for agencies"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Clara AI Receptionist: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="A Complete Workflow vs a Polished Answering App" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Clara AI Receptionist both address the core problem of missed calls, but they differ in how they do so. Clara is a well-designed app that answers calls, filters spam, and summarizes calls, backed by a large voice library and a Teams plan for shared use. Callacy goes further, using the same call to generate a quote, book an appointment, or trigger a multi-step follow-up workflow automatically, all at published, minute-based pricing.</p>
          <p>Choose Callacy when you want the call to end in a completed action, not just a summary you still have to act on. Choose Clara AI Receptionist when a polished app experience, voice customization, and recordings matter more to you than automated quoting or workflow building.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: think about what actually happens after a call ends today, then check which platform gets you closer to that outcome automatically, rather than which one just answers the phone more elegantly.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best complete front desk that turns calls into finished actions, not just summaries.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Clara AI Receptionist</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best app-first experience for solo operators who value voice customization and recordings.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-clara-ai-receptionist" />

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
