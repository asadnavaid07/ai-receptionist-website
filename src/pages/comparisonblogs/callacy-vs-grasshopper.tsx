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

const PUBLISHED = "20 July 2026";
const AUTHOR = "Callacy Editorial";

const HERO_PILLS = [
  "Answering vs Forwarding",
  "Lead Capture Reality",
  "After-Hours Coverage",
  "Cost Per Answered Call",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Virtual phone system with voicemail" },
  { label: "Billing", callacy: "Published minute-based tiers", other: "Flat monthly plan plus add-on fees" },
  { label: "Setup", callacy: "About 30 minutes", other: "Number forwarding, no AI configuration" },
];

const CALLACY_BEST = [
  "Businesses that lose real leads when calls go unanswered",
  "Teams that want appointments booked automatically, not left as a voicemail",
  "Owners who want quoting and invoicing generated from the call",
];
const OTHER_BEST = [
  "Solo owners who can personally answer nearly every call",
  "Businesses that only need a professional number and simple forwarding",
  "Teams comfortable with voicemail as their after-hours fallback",
];

const CALLACY_HIGHLIGHTS = [
  "Answers with natural conversation, not a menu or greeting",
  "Appointment booking and lead capture on every call, not just voicemails",
  "Quote and invoice automation included across plans",
  "Bilingual and spam-handling capability built in",
  "Published pricing from pay-as-you-go through Enterprise",
];
const OTHER_HIGHLIGHTS = [
  "Professional business number and unlimited user extensions",
  "Call forwarding to your cell or office line",
  "Voicemail with transcription and business texting",
  "Basic auto-attendant (\"press 1 for sales\")",
  "Add-on fees for call blasting, extra extensions, and extra numbers",
];

const CALLACY_SUITED = [
  "Businesses where a missed call regularly means a lost customer",
  "Teams that want appointments booked live, not left as voicemail",
  "Owners who want quoting handled during the call itself",
  "Companies needing genuine after-hours and emergency call coverage",
  "Agencies wanting a white-label AI phone product for their clients",
];
const OTHER_SUITED = [
  "Solo operators who can personally answer nearly every call",
  "Businesses that just need a professional number and basic forwarding",
  "Teams comfortable relying on voicemail after hours",
  "Companies wanting simple auto-attendant menu routing",
  "Buyers prioritizing a long-established, straightforward phone system",
];

const OTHER_LIMITATIONS = [
  {
    title: "It doesn't actually answer calls",
    body: "Grasshopper forwards and, when that fails, routes to voicemail. It cannot hold a conversation, answer a caller's question, or take action on their behalf.",
    example: "A caller with an after-hours emergency reaches a recorded greeting instead of a person or system that can respond, gather details, and set expectations.",
    takeaway: "For any caller who won't leave a voicemail, that interaction ends with nothing captured.",
  },
  {
    title: "Most callers won't leave a message at all",
    body: "Widely cited research on caller behavior shows a large majority of people who reach voicemail hang up rather than record a message, particularly when they can easily call a competitor instead.",
    example: "A caller with a burst pipe at 9 PM hears a voicemail greeting, doesn't leave a message, and calls the next plumber on their search results.",
    takeaway: "The lead isn't just delayed, it's typically gone entirely.",
  },
  {
    title: "Core capabilities carry separate add-on costs",
    body: "Features like call blasting, additional extensions, extra phone numbers, and professional voice recordings aren't included in the base plan, adding to the real monthly cost as a business grows.",
    example: "A business needing a couple of extra extensions and a second number ends up paying meaningfully more than the advertised base price.",
    takeaway: "The published starting price understates what a fully equipped setup actually costs.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "Actually Answers Calls", callacy: "yes", other: "Forwards, then voicemail" },
  { feature: "Natural Conversation Handling", callacy: "yes", other: "no" },
  { feature: "Lead Capture on Every Call", callacy: "yes", other: "Only if voicemail is left" },
  { feature: "Appointment Booking", callacy: "yes", other: "Not available" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not available" },
  { feature: "After-Hours Coverage", callacy: "Full AI answering", other: "Voicemail only" },
  { feature: "Spam Filtering", callacy: "Not disclosed", other: "Not available" },
  { feature: "Bilingual Support", callacy: "Configurable", other: "Not confirmed" },
  { feature: "Business Number & Forwarding", callacy: "Available", other: "yes" },
  { feature: "Business Texting", callacy: "Configurable", other: "yes" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Function", callacy: "Answers and converses with callers", other: "Forwards calls, routes misses to voicemail", fit: "Callacy for actual answering" },
  { cat: "Lead Capture Rate", callacy: "Every call handled directly", other: "Only calls where voicemail is left", fit: "Callacy" },
  { cat: "Appointment Booking", callacy: "Included, booked live", other: "Not available", fit: "Callacy" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not available", fit: "Callacy" },
  { cat: "After-Hours Emergency Handling", callacy: "AI answers and responds", other: "Recorded greeting only", fit: "Callacy" },
  { cat: "Add-On Fee Structure", callacy: "Minimal, published tiers", other: "Extensions, numbers, recordings billed separately", fit: "Callacy for cost clarity" },
  { cat: "Business Texting", callacy: "Configurable", other: "Included as a core feature", fit: "Grasshopper" },
  { cat: "Best-Fit Buyer", callacy: "Businesses losing leads to unanswered calls", other: "Owners who answer nearly every call themselves", fit: "Depends on how many calls you actually pick up" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "About $25/month (Solo Plus)" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "Add-ons for extensions and extra numbers layer on top" },
  { factor: "Actual call answering", callacy: "Included on every plan", other: "Not available at any tier" },
  { factor: "Add-on exposure", callacy: "Minimal, published tiers", other: "Call blasting, extensions, extra numbers, recordings billed separately" },
  { factor: "Best value fit", callacy: "Businesses that need calls actually answered and converted", other: "Owners who answer nearly every call personally" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if missed calls are costing you leads",
    body: "You want every call answered and converted, not routed to a recording that most callers skip.",
    points: ["After-hours or job-site calls regularly go unanswered", "Emergency or time-sensitive calls need an immediate response", "You want appointments booked without you being available live"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want a real front desk, not just a number",
    body: "You want the call itself to move a lead forward, including quoting when relevant.",
    points: ["Quote and invoice automation matters to your workflow", "You want lead qualification handled automatically", "You're an agency interested in a white-label option"],
  },
  {
    brand: "other" as const,
    title: "Choose Grasshopper if you answer nearly every call yourself",
    body: "Your business rarely misses a call, and voicemail is a rare backup rather than a common fallback.",
    points: ["You or your team are almost always available to pick up", "You just need a professional number with simple forwarding", "Business texting and basic auto-attendant menus meet your needs"],
  },
  {
    brand: "other" as const,
    title: "Choose Grasshopper if your needs are strictly a phone number",
    body: "You're not looking for call handling, just infrastructure.",
    points: ["You want unlimited extensions for a small team", "Voicemail with transcription is an acceptable fallback", "You don't need appointment booking or lead qualification built in"],
  },
];

const FAQS = [
  { q: "Does Grasshopper use AI to answer calls?", a: "No. Grasshopper is a virtual phone system that forwards calls to your existing phone and routes missed calls to voicemail. It doesn't hold conversations or take action on a caller's behalf." },
  { q: "What happens when I miss a call on Grasshopper?", a: "The caller hears a recorded greeting and can leave a voicemail. Publicly cited research shows most callers who reach voicemail hang up instead of leaving a message." },
  { q: "Can Callacy book appointments the way Grasshopper can't?", a: "Yes, Callacy books appointments directly into your calendar during the call itself. Grasshopper has no appointment booking capability." },
  { q: "Does Grasshopper charge extra for extensions or additional numbers?", a: "Yes, based on publicly available pricing, Grasshopper charges separate add-on fees for extra extensions, additional phone numbers, call blasting, and professional voice recordings." },
  { q: "Is Callacy more expensive than Grasshopper?", a: "Callacy's Starter plan starts higher than Grasshopper's base plan, but Grasshopper doesn't answer calls at all, it only forwards and defaults to voicemail. Callacy includes actual call answering, lead capture, booking, and quoting as part of its price." },
  { q: "Does Callacy offer bilingual support like Grasshopper's texting features?", a: "Callacy's language handling is configurable for call conversations. Grasshopper's bilingual capabilities aren't confirmed publicly beyond its business texting feature." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Grasshopper's figures reflect publicly available plan and add-on pricing and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsGrasshopper() {
  const [monthlyCalls, setMonthlyCalls] = useState(100);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Grasshopper: AI Answering vs Voicemail Forwarding",
    description:
      "Comparing Callacy and Grasshopper? See how Callacy's AI front desk that actually answers calls compares to Grasshopper's virtual number and voicemail system.",
    canonical: "https://callacy.com/comparison/callacy-vs-grasshopper",
  });

  // Callacy shown at its $89 Starter tier. Grasshopper is a flat virtual-number
  // plan (~$25 Solo Plus) that doesn't answer calls, so volume doesn't move it.
  const callacyCost = "89";
  const grasshopperCost = "25";

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-grasshopper-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Grasshopper</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Grasshopper:</span>
              <span className="block text-brand-600">An AI Front Desk vs a Virtual Number With Voicemail</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Grasshopper has served small businesses since 2003 as a virtual phone system, giving you a professional
              number, call forwarding, and voicemail. What it doesn't do is answer the call. When you can't pick up,
              Grasshopper routes the caller to a recording. Callacy is built to actually take the call, hold a real
              conversation, qualify the lead, book the appointment, and even generate a quote, all without a human
              needing to be free at that exact moment.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-grasshopper" title="Callacy vs Grasshopper" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-grasshopper" title="Callacy vs Grasshopper" heading="Share this page" />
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
                    <span className="px-3 py-2">Grasshopper</span>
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
                    Our editorial team compared Grasshopper's published plan and add-on pricing against Callacy's
                    minute-based tiers and included front-desk functionality. Callacy stands out because it actually
                    answers and converses with callers. Grasshopper's strength is its long track record as a
                    straightforward virtual number and forwarding service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Grasshopper" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>This isn't really two AI receptionists competing on price, it's two different categories of product. Grasshopper gives you a business number, forwards calls to your phone, and falls back to voicemail when you can't answer. Most callers who reach voicemail simply hang up rather than leave a message, which means the call, and the lead, is gone. Callacy answers directly, holds a natural conversation, qualifies the caller, and books the appointment on the spot.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that lose revenue every time a call goes unanswered, since it replaces the voicemail moment with an actual working front desk.</p>
          <p><b className="text-gray-900 dark:text-white">Grasshopper may be worth considering</b> if you can personally answer every call yourself and only need a professional number with basic forwarding as a backup.</p>
          <p>The real question isn't which is cheaper; it's whether a missed call should become a lost lead or a captured one.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Grasshopper is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Grasshopper" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="Answers the call" name="Callacy — A Front Desk That Actually Talks to Callers"
            intro="Callacy picks up the call and holds a real, natural conversation instead of routing to a recording, then qualifies the lead, books the appointment, and can generate a quote directly from what was discussed."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Number & voicemail" name="Grasshopper — A Virtual Phone Number With Forwarding and Voicemail"
            intro="Grasshopper provides a professional business number, call forwarding to your existing phone, and voicemail with transcription, along with basic auto-attendant menus."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy started from a pattern that kept repeating across conversations with business owners. A plumber loses jobs because he can't answer the phone on a job site. A dental office watches new patient calls disappear during a fully booked day. A weekend emergency call goes unanswered and the customer just tries the next business on the list. In every version of this story, the call itself wasn't the problem, the silence on the other end was.</p>
          <p>That's the gap Callacy closes. Instead of routing an unanswered call to a recording, Callacy picks it up and has a genuine, natural back-and-forth with the caller, the kind that doesn't feel like a script or a phone tree. From there, it qualifies what the caller needs, books the appointment straight into your calendar, and, when relevant, puts together a quote or invoice based on what was discussed, all inside that same call.</p>
          <p>Beyond individual calls, Callacy's Natural Language Workflow Automation lets you describe a process in plain English, like what should happen the moment a call comes in after hours, and it turns that into a live, multi-step sequence covering calls, scheduling, follow-ups, and CRM updates. No developer required to set it up.</p>
          <p>Getting started takes about 30 minutes with a guided setup flow, and most businesses are answering real calls the same day. Agencies managing multiple client accounts also have access to a white-label version at the Enterprise tier.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built to actually answer and convert calls, so it's worth being clear about where a simpler forwarding setup like Grasshopper's might be all a business needs.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="You personally answer nearly every call already" body="If you rarely miss a call and voicemail almost never gets used, a basic forwarding system may cover your needs without paying for AI conversation handling." />
          <MiniPoint n={2} title="You only need a number and basic routing" body="Some businesses genuinely just want a professional number that rings through to a cell phone with simple menu options, nothing more elaborate." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses actively losing leads to unanswered calls. It's less necessary for a business that already answers almost everything live and just needs a number to route through.</p>
      </Section>

      {/* ── WHAT IS GRASSHOPPER ──────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Grasshopper?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Grasshopper is a virtual phone system that's been serving small businesses since 2003. It provides a professional business number, forwards incoming calls to your cell phone or office line, and captures anything you miss as a voicemail with automatic transcription. It also includes business texting, a basic auto-attendant menu, and mobile and desktop apps for managing the number.</p>
          <p>What Grasshopper does not do is answer the call itself. When you're unavailable, the caller hears a recorded greeting and is prompted to leave a message. Research on caller behavior consistently shows that a large share of callers who reach voicemail simply hang up rather than leave one, meaning that moment often represents a lost lead rather than a captured one.</p>
          <p>Grasshopper's Solo Plus plan runs around $25 a month, with unlimited users included, but several capabilities carry separate add-on fees, including call blasting, additional extensions, extra phone numbers, and professional voice recordings.</p>
        </div>
        <SuitedList title="Grasshopper is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Confirm Grasshopper's current plan pricing and add-on fees for extensions, extra numbers, and voice recordings directly with the provider, since these can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Grasshopper</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Grasshopper works well as a straightforward business phone number for owners who answer nearly everything themselves. It falls short the moment a call needs to be handled by something other than a human who happens to be free.</p>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Grasshopper" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Grasshopper</th>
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
        <p className="mt-3 text-[11px] text-gray-400">✓ Included · Partial/Limited · Not available. Pricing and feature details reflect publicly available information as of mid-2026. Verify current details with each provider.</p>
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
                <th className="px-4 py-3 font-semibold">Grasshopper</th>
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
            The comparison between Callacy and Grasshopper isn't really about which one is a better version of the same
            product, they solve different problems. Grasshopper is a solid, long-standing virtual number and forwarding
            system, and it does that specific job well. But it has no mechanism to actually talk to a caller, which
            means every missed call depends entirely on whether that person is willing to leave a voicemail, and most
            aren't. Callacy replaces that gap with a system that answers, converses naturally, qualifies, books, and
            can quote, turning what would have been a missed call into a captured lead. For a business that already
            answers nearly everything live, Grasshopper's simplicity may be enough. For a business where missed calls
            translate directly into lost revenue, that's the exact scenario Callacy is built to solve.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Answering vs Forwarding Plus Add-Ons" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare the Real Cost of a Fully Equipped Setup", d: "Grasshopper's advertised base price doesn't include extensions, extra numbers, or professional recordings, all of which carry separate fees that add up as a business scales." },
            { t: "Factor In the Cost of Calls That Are Never Captured", d: "A voicemail system has no cost per missed lead on the invoice, but the lost business from callers who hang up rather than leave a message is a real cost that doesn't show up in the pricing table." },
            { t: "Verify Current Pricing", d: "Plan pricing and add-on fees can change for either provider. Confirm current numbers directly on each pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Grasshopper Model</th>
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
              type="range" min={10} max={500} step={10}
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
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Per-minute tiered plan, calls actually answered</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89/month (Starter, if usage stays within 500 minutes)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Every call is answered, qualified, and can result in a booked appointment.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Grasshopper (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Flat plan + add-ons</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">${grasshopperCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Flat monthly plan, calls forwarded or sent to voicemail</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">About $25/month base, more once extensions or extra numbers are added</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Missed calls rely on the caller leaving a voicemail, and most won't.</dd></div>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Actually Picks Up the Phone?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Grasshopper gives you a professional number and forwards calls, but when you can't answer, callers hit a
            recording, and most won't leave a message. Callacy answers directly, holds a real conversation, qualifies
            the lead, books the appointment, and can even generate a quote, turning what used to be a missed call into
            a captured one.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Answers every call with natural conversation, not voicemail", "Appointment booking and lead capture on every call", "Quote and invoice automation included across plans", "Genuine 24/7 and after-hours coverage", "Published, predictable pricing from pay-as-you-go through Enterprise"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Grasshopper: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="An AI Front Desk vs a Virtual Number With Voicemail" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Grasshopper aren't really solving the same problem. Grasshopper is a dependable virtual phone system, giving businesses a professional number, forwarding, and voicemail, but it has no way to actually answer a call when you can't. Callacy is built to pick up that exact moment, answering with natural conversation, qualifying the lead, booking the appointment, and generating a quote when relevant, all without needing a human to be available right then.</p>
          <p>Choose Callacy when missed calls are actively costing you business and you want every caller to reach something that can help them immediately. Choose Grasshopper when you personally answer nearly every call and just need a reliable number with basic forwarding as a backup.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: think back to your last missed call. If it went to voicemail and the caller never left a message, that's the gap Callacy is built to close.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best AI front desk for businesses where missed calls mean lost revenue.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Grasshopper</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for owners who answer nearly every call and just need a number.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-grasshopper" />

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
