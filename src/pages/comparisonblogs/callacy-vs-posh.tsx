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
  "Live Human vs AI Front Desk",
  "Entry-Tier Minute Buckets",
  "Spam Handling",
  "Front Desk vs Answering Service",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Live human receptionist service" },
  { label: "Billing", callacy: "Published minute-based tiers", other: "Tiered minute buckets with overage" },
  { label: "Setup", callacy: "About 30 minutes", other: "Manual script onboarding with account team" },
];

const CALLACY_BEST = [
  "Businesses that get multiple calls at once and can't afford one going unanswered",
  "Teams that want quoting and invoicing generated inside the call",
  "Owners who want predictable minute-based pricing without overage anxiety",
];
const OTHER_BEST = [
  "Businesses wanting a small, consistent human team on every call",
  "Law firms needing native Clio or Lawmatics integration",
  "Teams needing outbound follow-up calls placed on their behalf",
];

const CALLACY_HIGHLIGHTS = [
  "Unlimited concurrent call handling",
  "500 minutes included on the Starter tier at $89/month",
  "Quote and invoice automation included across plans",
  "Natural Language Workflow Automation for follow-ups",
  "About 30-minute setup, live the same day",
];
const OTHER_HIGHLIGHTS = [
  "Entry plans starting roughly $60–$100/month for a small minute bucket",
  "Bilingual English/Spanish receptionists on standard plans",
  "24/7/365 live coverage including weekends and holidays",
  "Native CRM integration for legal (Clio, Lawmatics) and general business (Salesforce, Zapier)",
  "Outbound follow-up calling placed on your behalf",
];

const CALLACY_SUITED = [
  "Businesses that receive multiple calls at once during busy periods",
  "Teams that want quoting and invoicing handled inside the call",
  "Owners who want a workable minute allowance without steep overage jumps",
  "Companies that want fast setup without manual script onboarding",
  "Businesses in trades, healthcare, real estate, and similar service industries",
];
const OTHER_SUITED = [
  "Businesses wanting a small, consistent human receptionist team",
  "Law firms needing native Clio or Lawmatics integration",
  "Teams requiring outbound follow-up calls placed on their behalf",
  "Businesses handling emotionally sensitive intake where a human voice matters",
  "Buyers comfortable trading higher per-minute cost for consistent human coverage",
];

const OTHER_LIMITATIONS = [
  {
    title: "Entry-tier minute buckets are small relative to the price",
    body: "Posh's entry plans start around $60 to $100 a month for a limited minute allowance, a meaningfully higher starting cost than many AI-first alternatives for a comparable or smaller amount of coverage.",
    example: "A business with a modest but steady call volume can find itself in overage territory well before the month is over, even on Posh's lowest published tier.",
    takeaway: "The real monthly cost often runs higher than the advertised entry price suggests.",
  },
  {
    title: "Spam and wrong-number calls can still consume paid minutes",
    body: "Unlike platforms that exclude junk calls from billing, Posh's minute-bucket model means spam and wrong-number calls can eat into the same allowance as genuine leads.",
    example: "A business fielding a mix of real inquiries and spam can burn through its bucket faster than expected, purely from calls that were never going to convert.",
    takeaway: "This makes the real, usable minute count smaller than the plan number suggests.",
  },
  {
    title: "Onboarding is manual, not self-serve",
    body: "Getting live with Posh means working through script development and routing setup with the account team, rather than a quick, self-guided configuration process.",
    example: "A business wanting to launch the same day it signs up may find the onboarding timeline slower than expected compared to instant AI setup.",
    takeaway: "Teams that want to move fast should factor this onboarding time into their decision.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 Coverage", callacy: "yes", other: "yes" },
  { feature: "Concurrent Call Handling", callacy: "Unlimited", other: "Limited by staffed capacity" },
  { feature: "Bilingual Support", callacy: "Configurable", other: "English/Spanish, standard plans" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Spam Handling", callacy: "Not disclosed", other: "Can consume paid minutes" },
  { feature: "CRM Integration", callacy: "Professional tier+", other: "Clio, Lawmatics, Salesforce" },
  { feature: "Outbound Calling", callacy: "Not built for this", other: "yes" },
  { feature: "Starting Price", callacy: "$89/month (Starter, 500 min)", other: "~$60–$100/month (small minute bucket)" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Model", callacy: "Complete AI front desk", other: "Live human receptionist service", fit: "Depends on requirement" },
  { cat: "Entry-Tier Volume", callacy: "500 minutes for $89/month", other: "Small bucket for ~$60–$100/month", fit: "Callacy for more usable minutes" },
  { cat: "Concurrency", callacy: "Unlimited simultaneous calls", other: "Limited by staffed capacity", fit: "Callacy for spikes" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Setup Speed", callacy: "About 30 minutes", other: "Manual script onboarding", fit: "Callacy" },
  { cat: "Legal CRM Integration", callacy: "Not specialized", other: "Native Clio, Lawmatics", fit: "Posh for legal practices" },
  { cat: "Outbound Calling", callacy: "Not built for this", other: "yes", fit: "Posh" },
  { cat: "Human Relationship", callacy: "Escalation available", other: "Familiar, consistent team", fit: "Posh for a personal touch" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "Roughly $60–$100/month for a small minute bucket" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "Higher-volume tiers with a lower effective per-minute rate" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "Per-minute overage applies once bucket is used, rate not published" },
  { factor: "Spam handling", callacy: "Not disclosed", other: "Can consume paid minutes" },
  { factor: "Best value fit", callacy: "Businesses wanting complete automation at predictable, scaling pricing", other: "Businesses wanting a small, consistent human receptionist team" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if simultaneous calls are a real risk",
    body: "You don't want a second caller left waiting because the first call is still in progress.",
    points: ["Multiple callers can hit your line at once", "You want every call answered instantly", "Predictable pricing matters more than a small, dedicated human team"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want quoting and follow-up automated",
    body: "You want the call itself to move a lead forward, not just generate a message.",
    points: ["Quote and invoice automation should happen during the call", "You want fast, self-serve setup instead of manual script onboarding", "You'd rather avoid watching a minute bucket"],
  },
  {
    brand: "other" as const,
    title: "Choose Posh if a consistent human relationship matters",
    body: "Some callers specifically value speaking with the same small group of people every time.",
    points: ["Your clients specifically value a consistent human voice", "You're a law firm needing native Clio or Lawmatics integration", "Your call volume fits comfortably within a premium minute bucket"],
  },
  {
    brand: "other" as const,
    title: "Choose Posh if outbound follow-up calling is a real need",
    body: "You want receptionists placing calls on your behalf, not just answering inbound ones.",
    points: ["Outbound calling on your behalf matters to your workflow", "You handle emotionally sensitive intake where human tone matters", "You're comfortable with per-minute pricing and manual onboarding"],
  },
];

const FAQS = [
  { q: "Is Posh more expensive than Callacy?", a: "Generally, yes, for comparable call volume. Posh's entry plans start around $60 to $100 a month for a relatively small minute bucket, while Callacy's Starter plan is $89 a month for 500 minutes." },
  { q: "Does Posh count spam calls toward my paid minutes?", a: "Publicly available information doesn't confirm that Posh excludes spam or wrong-number calls from its billed minute allowance, unlike some competitors." },
  { q: "Can Callacy handle more than one call at the same time?", a: "Yes, Callacy answers as many calls as come in simultaneously, unlike a live receptionist model where availability depends on staffed capacity." },
  { q: "Does Posh offer outbound calling like some AI platforms don't?", a: "Yes, Posh receptionists can place outbound follow-up calls on your behalf. Callacy is inbound-focused and isn't built around outbound calling as a core feature." },
  { q: "Does Callacy offer live human receptionists like Posh?", a: "Callacy can escalate a call to your own team when needed, but it's built as an AI-first front desk rather than a live human receptionist service by default." },
  { q: "Is Posh a good fit for a solo law firm?", a: "Posh's native Clio and Lawmatics integration can be a meaningful advantage for legal practices with existing workflows built around those tools." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Posh figures reflect publicly available plan information and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsPosh() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Posh: AI Front Desk vs Live Receptionist",
    description:
      "Posh live receptionists start around $60–$100/mo for a small minute bucket. Callacy includes 500 minutes plus quoting and invoicing. Compare pricing.",
    canonical: "https://callacy.com/comparison/callacy-vs-posh",
  });

  // Callacy is shown at its $89 Starter price (covers usage within 500 minutes);
  const poshCost = 100;

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-posh-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* â”€â”€ HERO â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Posh</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Posh:</span>
              <span className="block text-brand-600">AI vs. Live Virtual Receptionist Service</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} Â· By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Posh is a live virtual receptionist service known for a small, consistent team feel, real people, and
              answering calls with a smaller receptionist pool than larger competitors. That human touch comes at a
              cost structure built around small minute buckets starting around $60 to $100 a month, with per-minute
              overage once you exceed them. Callacy takes a different approach entirely, a complete AI front desk that
              answers, qualifies, books, and quotes, priced by the minute with room to actually use it.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-posh" title="Callacy vs Posh" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-posh" title="Callacy vs Posh" heading="Share this page" />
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
                    <span className="px-3 py-2">Posh</span>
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
                    Our editorial team compared Posh published entry-tier pricing and per-minute overage structure against
                    Callacy's minute-based tiers and included front-desk functionality. Callacy stands out for concurrent
                    call handling and built-in automation at a lower entry price. Posh's strength is a small, consistent
                    receptionist team for businesses where that personal relationship matters.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* â”€â”€ DIRECT ANSWER â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Posh" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Posh offers something real: a small, consistent receptionist team that larger live-answering competitors don't always replicate. But that comes wrapped in small entry-tier minute buckets, roughly $60 to $100 a month for a limited allowance, with per-minute overage once you go over. Callacy answers every caller instantly, including several at once, and its Starter plan includes far more usable minutes at a comparable or lower entry price, while also generating quotes and invoices directly from the call.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want calls answered instantly regardless of volume, without watching a minute bucket or paying a premium for live human coverage.</p>
          <p><b className="text-gray-900 dark:text-white">Posh may be worth considering</b> for businesses where a consistent, familiar human voice on every call matters more than cost predictability or concurrent call handling.</p>
          <p>The real question is whether your priority is a familiar human relationship or fast, scalable, automated coverage that doesn't run out mid-month.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Posh is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* â”€â”€ AT A GLANCE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Posh" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="Complete AI front desk" name="Callacy — A Front Desk Built for Real Call Volume"
            intro="Callacy answers every caller instantly, including several at once, then qualifies, books, and can generate a quote or invoice from the call, all across published minute-based tiers."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Live human receptionists" name="Posh — Live Human Receptionists With Per-Minute Buckets"
            intro="Posh provides live receptionists from a smaller, more consistent team than larger competitors, billed through tiered monthly minute plans with overage once the bucket runs out."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* â”€â”€ WHAT IS CALLACY â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Business owners kept describing the same problem in different words. A plumber loses jobs he can't answer on a job site. A dental office watches calls go to voicemail during a full day. A solo attorney misses weekend intake requests. Every missed call walked straight to a competitor, and none of them had time to watch a minute counter while it happened.</p>
          <p>Callacy answers with natural, unscripted conversation, not a menu. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from what was said on the call. That's the front desk part. Most answering services stop at the message or the transfer.</p>
          <p>Its Natural Language Workflow Automation lets a business describe a process in plain English, like what should happen after a missed call, and Callacy turns that into a live, multi-step workflow covering calls, scheduling, follow-ups, and CRM updates. No developer required to set it up.</p>
          <p>Setup takes about 30 minutes with a guided prompt generator. Most businesses go live the same day. Agencies can also access a white-label option at the Enterprise tier.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built to be an AI-first front desk, so it's worth knowing where Posh's live human model might genuinely fit better.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="A consistent, familiar human voice on every call" body="Posh's core appeal is a smaller, consistent receptionist pool that feels less like a call center. Callacy can escalate to a human when needed, but doesn't offer a familiar-team relationship as the default experience." />
          <MiniPoint n={2} title="Outbound follow-up calling on your behalf" body="Posh receptionists can place outbound calls for follow-up. Callacy is inbound-focused and isn't built around outbound calling as a core capability." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses wanting instant, concurrent AI coverage with automation built in. It's less suited to businesses whose primary requirement is a consistent human relationship or outbound calling on their behalf.</p>
      </Section>

      {/* â”€â”€ WHAT IS CALLBIRD â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Posh?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Posh is a live virtual receptionist service positioned as a smaller-scale alternative to larger answering companies like Ruby or AnswerForce, with a limited receptionist pool designed to feel more consistent than a rotating call center. It offers 24/7/365 live coverage, bilingual English/Spanish receptionists on standard plans, and native CRM integration for both legal practices (Clio, Lawmatics) and general businesses (Salesforce, Zapier).</p>
          <p>Its pricing runs through tiered monthly minute plans. Entry plans start roughly in the $60 to $100 range for a relatively small minute bucket, with per-minute overage applying once that allowance is used. Effective per-minute cost decreases at higher-volume tiers, but overage and spam-call consumption can still push the bill up unexpectedly. Onboarding involves working directly with Posh's account team to build out scripts and routing rules, a more manual process than a self-serve setup.</p>
        </div>
        <SuitedList title="Posh is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Posh's current entry-tier pricing, minute allowances, and overage rates directly with the provider, since tiered minute plans can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Posh</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Posh can be a strong fit for businesses that specifically want a familiar, human-led experience and are willing to pay a premium for it. It becomes a harder case for businesses that want fast setup, predictable costs, and coverage that scales without overage risk.</p>
      </Section>

      {/* â”€â”€ QUICK-SCAN CHECKLIST â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Posh" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Posh</th>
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
                <th className="px-4 py-3 font-semibold">Posh</th>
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
            Posh's real strength is genuine: a smaller, more consistent receptionist pool that feels more like an
            extension of your team, which matters for businesses where that personal relationship drives trust and
            conversion. That value comes at a real cost, though: small entry-tier minute buckets starting around $60 to
            $100 a month, per-minute overage, and manual onboarding. Callacy answers every caller instantly, including
            several at once, and bundles quoting, invoicing, and follow-up automation into the same system at a comparable
            or lower entry price. Businesses that specifically need Posh's consistent human team or legal CRM integrations
            may still find it the right fit. Most growing service businesses will find Callacy's concurrency and included
            automation close real gaps.
          </p>
        </div>
      </Section>

      {/* â”€â”€ PRICING â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Included Front-Desk Automation vs Live Human Per-Minute Buckets" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare Real Usable Minutes, Not Just the Sticker Price", d: "Posh's entry plans cover a relatively small minute bucket for $60 to $100 a month, and spam or wrong-number calls can quietly erode that allowance further." },
            { t: "Overage and Spam Both Add Real Cost", d: "Per-minute overage applies once the bucket is used, and unlike platforms that filter spam for free, Posh's minute consumption isn't confirmed to exclude junk calls." },
            { t: "Verify Current Rates", d: "Plan pricing, minute allowances, and overage rates can change for either provider. Confirm current details directly on each pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Posh Model</th>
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
                <span className="font-bold text-gray-900 dark:text-white">Posh (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Minute allowance + overage</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${poshCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Tiered minute bucket with overage</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">$100+/month, likely into overage territory depending on bucket size</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Real cost climbs quickly once the entry-tier bucket is exceeded.</dd></div>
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
            Posh's small, consistent receptionist team offers a genuine human touch, but small entry-tier minute buckets
            and per-minute overage add real cost, and setup runs through manual script onboarding. Callacy answers every
            caller instantly, including several at once, then handles qualification, booking, quoting, and invoicing as
            one connected process, all at published, predictable pricing.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Unlimited concurrent call handling", "500 minutes included on the Starter tier", "Quote, invoice, and appointment automation included across plans", "About 30 minutes to get set up and live", "Published, predictable pricing you can compare directly"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Posh: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="Instant AI Coverage vs Consistent Live Human Answering" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Posh solve the missed-call problem in very different ways. Posh offers a genuinely consistent, small-team live receptionist experience, which matters for businesses where that personal relationship drives conversion, but the model comes with small entry-tier minute buckets, per-minute overage, and manual onboarding. Callacy is a complete AI front desk that answers every caller instantly, including several at once, and automates quoting, invoicing, and follow-up as part of the same system, all at published, predictable pricing.</p>
          <p>Choose Callacy when you want instant, unlimited-concurrency coverage with automation built in and no overage anxiety. Choose Posh when a consistent, small human team is a genuine priority, and your call volume fits comfortably within a premium minute bucket.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: estimate your real monthly call volume, including how often calls might overlap, then price both models against that number rather than the advertised entry price.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best complete AI front desk for instant, concurrent call handling with automation included.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Posh</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for businesses wanting a small, consistent human receptionist team.</p>
          </div>
        </div>
      </Section>

      {/* â”€â”€ OTHER COMPARISONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <OtherComparisons current="callacy-vs-posh" />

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





