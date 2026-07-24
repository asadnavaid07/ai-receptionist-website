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

const PUBLISHED = "24 July 2026";
const AUTHOR = "Callacy Editorial";

const HERO_PILLS = [
  "Dedicated Human Team vs AI Front Desk",
  "Entry-Tier Cost",
  "Overage Exposure",
  "Setup & Onboarding Speed",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Dedicated-team live receptionist service" },
  { label: "Billing", callacy: "Published minute-based tiers", other: "Tiered minute plans, dedicated-team allocation" },
  { label: "Setup", callacy: "About 30 minutes", other: "Dedicated-team onboarding, scripts built manually" },
];

const CALLACY_BEST = [
  "Businesses that get multiple calls at once and can't afford one going unanswered",
  "Teams that want quoting and invoicing generated inside the call",
  "Owners who don't want to commit to a mid-to-high-hundreds monthly minimum",
];
const OTHER_BEST = [
  "Established firms with stable scripts and high call volume",
  "Businesses in high-value practice areas like PI, M&A, or estate planning",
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
  "Entry plans typically in the mid-to-high hundreds monthly for ~100 minutes",
  "Same dedicated team of 5–7 receptionists on every call",
  "Bilingual English/Spanish receptionists on standard plans",
  "Native integration with Clio, Salesforce, and Zapier",
  "AI Receptionist available as a separate paid add-on",
];

const CALLACY_SUITED = [
  "Businesses that receive multiple calls at once during busy periods",
  "Teams that want quoting and invoicing handled inside the call",
  "Owners who don't want a premium monthly minimum for basic coverage",
  "Companies that want fast setup without dedicated-team onboarding",
  "Businesses in trades, healthcare, real estate, and similar service industries",
];
const OTHER_SUITED = [
  "Established firms with stable scripts and consistent call volume",
  "Businesses in high-value practice areas like PI, M&A, or estate planning",
  "Teams requiring outbound follow-up calls placed on their behalf",
  "Law firms and professional services wanting native Clio integration",
  "Buyers comfortable paying a premium for a dedicated small human team",
];

const OTHER_LIMITATIONS = [
  {
    title: "Entry-tier pricing is a real commitment",
    body: "Abby Connect's published entry plans typically start in the mid-to-high hundreds monthly for around 100 minutes, a considerably higher starting cost than AI-first alternatives, and public reviews cite this minimum as high relative to call volume for smaller firms.",
    example: "A smaller firm with modest, variable call volume can find the entry-tier minimum expensive relative to how many calls it actually generates in a typical month.",
    takeaway: "The dedicated-team model is priced as a premium service from the first tier, not something you grow into gradually.",
  },
  {
    title: "Spam and wrong-number calls still consume paid minutes",
    body: "Unlike platforms that exclude junk calls from billing, Abby Connect's minute-plan model counts spam and wrong-number calls toward the same billable allowance as genuine leads.",
    example: "A business fielding a mix of real inquiries and spam can burn through its plan minutes faster than expected, purely from calls that were never going to convert.",
    takeaway: "The real, usable minute count ends up smaller than the plan number suggests.",
  },
  {
    title: "AI Receptionist is a bolt-on, not the core product",
    body: "Abby Connect offers an AI Receptionist option, but it's sold as a separate paid add-on layered underneath the human-team model, rather than being built AI-first from the ground up.",
    example: "A business wanting AI-first automation with quoting or invoicing generated from the call would find that outside Abby Connect's core dedicated-team offering.",
    takeaway: "Businesses specifically wanting AI-native functionality should weigh this structural difference carefully.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 Coverage", callacy: "yes", other: "Extended hours; verify 24/7 by tier" },
  { feature: "Concurrent Call Handling", callacy: "Unlimited", other: "Limited by dedicated-team availability" },
  { feature: "Bilingual Support", callacy: "Configurable", other: "English/Spanish, standard plans" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Spam Handling", callacy: "Not disclosed", other: "Counts toward paid minutes" },
  { feature: "CRM Integration", callacy: "Professional tier+", other: "Clio, Salesforce, Zapier" },
  { feature: "Outbound Calling", callacy: "Not built for this", other: "Available" },
  { feature: "Starting price", callacy: "$89/month (Starter, 500 min)", other: "Mid-to-high hundreds/month (~100 min)" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Model", callacy: "Complete AI front desk", other: "Dedicated-team live receptionist service", fit: "Depends on requirement" },
  { cat: "Entry-Tier Volume", callacy: "500 minutes for $89/month", other: "~100 minutes for mid-to-high hundreds/month", fit: "Callacy for cost and volume" },
  { cat: "Concurrency", callacy: "Unlimited simultaneous calls", other: "Limited by dedicated-team size", fit: "Callacy for spikes" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Setup Speed", callacy: "About 30 minutes", other: "Dedicated-team onboarding", fit: "Callacy" },
  { cat: "Legal CRM Integration", callacy: "Not specialized", other: "Native Clio, Salesforce", fit: "Abby Connect for legal practices" },
  { cat: "Outbound Calling", callacy: "Not built for this", other: "Available", fit: "Abby Connect" },
  { cat: "Human Familiarity", callacy: "Escalation available", other: "Same 5–7 receptionists every call", fit: "Abby Connect for deep familiarity" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "Mid-to-high hundreds/month for ~100 minutes" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "$599/month for 200 minutes" },
  { factor: "Higher-tier pricing", callacy: "$249/month, 1,800 minutes included", other: "$1,380/month for 500 minutes" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "Roughly $2.76–$3.29/min depending on plan" },
  { factor: "Spam handling", callacy: "Not disclosed", other: "Counts toward paid minutes" },
  { factor: "Best value fit", callacy: "Businesses wanting complete automation at predictable, scaling pricing", other: "Established firms wanting a dedicated small human team" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if simultaneous calls are a real risk",
    body: "You don't want a second caller left waiting because the first call is still in progress.",
    points: ["Multiple callers can hit your line at once", "You want every call answered instantly", "A mid-to-high-hundreds monthly minimum doesn't fit your budget"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want quoting and follow-up automated",
    body: "You want the call itself to move a lead forward, not just generate a message.",
    points: ["Quote and invoice automation should happen during the call", "You want fast, self-serve setup instead of dedicated-team onboarding", "You'd rather avoid per-minute overage risk"],
  },
  {
    brand: "other" as const,
    title: "Choose Abby Connect if deep human familiarity matters",
    body: "Some callers specifically value speaking with the same small team every time.",
    points: ["Your business is established with stable, predictable call scripts", "You're in a high-value practice area where a premium human voice drives conversion", "You're comfortable paying for dedicated human capacity"],
  },
  {
    brand: "other" as const,
    title: "Choose Abby Connect if outbound follow-up calling is a real need",
    body: "You want receptionists placing calls on your behalf, not just answering inbound ones.",
    points: ["Outbound calling on your behalf matters to your workflow", "You want native Clio or Salesforce integration", "Your call volume justifies the premium monthly minimum"],
  },
];

const FAQS = [
  { q: "Is Abby Connect more expensive than Callacy?", a: "Yes, considerably, for comparable call volume. Abby Connect's entry plans typically start in the mid-to-high hundreds per month for around 100 minutes, while Callacy's Starter plan is $89 per month for 500 minutes." },
  { q: "Does Abby Connect count spam calls toward my paid minutes?", a: "Yes, according to publicly available information, spam and wrong-number calls count toward Abby Connect's billable minute allowance rather than being filtered out for free." },
  { q: "Can Callacy handle more than one call at the same time?", a: "Yes, Callacy answers as many calls as come in simultaneously, unlike a dedicated-team model where availability depends on the small assigned receptionist group." },
  { q: "Does Abby Connect offer an AI Receptionist like Callacy?", a: "Yes, but as a separate paid add-on layered underneath the human-team model, rather than being the core, AI-first product the way Callacy is built." },
  { q: "Does Callacy offer live human receptionists like Abby Connect?", a: "Callacy can escalate a call to your own team when needed, but it's built as an AI-first front desk rather than a dedicated small human team by default." },
  { q: "Is Abby Connect a good fit for a law firm?", a: "Abby Connect's native Clio and Salesforce integration, along with its dedicated-team model, can be a meaningful advantage for legal practices with established, stable intake scripts." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Abby Connect's figures reflect publicly available plan information and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsAbbyConnect() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Abby Connect (2026): AI Front Desk vs Dedicated Team",
    description:
      "Abby Connect's dedicated-team plans start in the mid-to-high hundreds/mo for ~100 minutes. Callacy includes 500 minutes from $89/mo. Compare pricing.",
    canonical: "https://callacy.com/comparison/callacy-vs-abby-connect",
  });

  // Callacy shown at its $89 Starter tier; Abby Connect steps up through its
  // dedicated-team minute plans as monthly call volume (and minutes) climb.
  const callacyCost = "89";
  const abbyCost = monthlyCalls <= 100 ? "599" : monthlyCalls <= 300 ? "599+" : "1,380+";

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-abby-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Abby Connect</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Abby Connect:</span>
              <span className="block text-brand-600">AI Front Desk vs a Dedicated Human Team</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Abby Connect's defining feature is its dedicated-team model, the same small group of five to seven named
              receptionists handling every call so they genuinely learn your business over time. That consistency comes
              at a premium price, with entry plans typically starting in the mid-to-high hundreds monthly for around 100
              minutes. Callacy takes a fundamentally different approach: a complete AI front desk priced by the minute,
              with quoting and invoicing built into the call, at a fraction of that entry cost.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-abby-connect" title="Callacy vs Abby Connect" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-abby-connect" title="Callacy vs Abby Connect" heading="Share this page" />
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
                    <span className="px-3 py-2">Abby Connect</span>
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
                    Our editorial team compared Abby Connect's published entry-tier pricing and per-minute overage rates
                    against Callacy's minute-based tiers and included front-desk functionality. Callacy stands out for
                    concurrent call handling and built-in quoting at a considerably lower entry price. Abby Connect's
                    strength is a small, consistent human team that develops real familiarity with a business over time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Abby Connect" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Abby Connect's dedicated-team model is a genuine differentiator: the same five to seven receptionists answer your calls, learning your business in a way a rotating pool never quite matches. But that consistency comes at a real cost, entry plans typically starting in the mid-to-high hundreds monthly for around 100 minutes, with per-minute overage on top. Callacy answers every caller instantly, including several at once, and its Starter plan costs a fraction of that entry price while including far more usable minutes.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want calls answered instantly at any volume, without a mid-to-high-hundreds monthly commitment or the risk of paying for human capacity they may not always use.</p>
          <p><b className="text-gray-900 dark:text-white">Abby Connect may be worth considering</b> for established firms with stable scripts and high-value conversion economics, where a familiar human voice on every call genuinely justifies the premium.</p>
          <p>The real question is whether your business needs the same small human team learning it over time, or fast, scalable, automated coverage at a fraction of the cost.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Abby Connect is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Abby Connect" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="AI front desk" name="Callacy — A Front Desk Built for Real Call Volume, Not a Premium Minimum"
            intro="Callacy answers every caller instantly, including several at once, then qualifies, books, and can generate a quote or invoice from the call, all across published minute-based tiers."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Dedicated human team" name="Abby Connect — A Dedicated Small Human Team, Premium Priced"
            intro="Abby Connect assigns the same five to seven named receptionists to every call, billed through tiered monthly minute plans with dedicated-team allocation and per-minute overage."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Business owners kept describing the same problem in different words. A plumber loses jobs he can't answer on a job site. A dental office watches calls go to voicemail during a full day. A solo attorney misses weekend intake requests. Every missed call walked straight to a competitor, and most of them couldn't justify a mid-to-high-hundreds monthly minimum just to fix it.</p>
          <p>Callacy answers with natural, unscripted conversation, not a menu. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from what was said on the call. That's the front desk part. Most answering services stop at the message or the transfer.</p>
          <p>Its Natural Language Workflow Automation lets a business describe a process in plain English, like what should happen after a missed call, and Callacy turns it into a live, multi-step workflow with calls, scheduling, follow-ups, and CRM updates. No developer needed. Setup takes about 30 minutes with a guided prompt generator, and most businesses go live the same day. Agencies can also access a white-label option at the Enterprise tier.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built to be an AI-first front desk, so it's worth knowing where Abby Connect's dedicated-team model might genuinely fit better.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="The same small human team learning your business over time" body="Abby Connect's core differentiator is genuine familiarity built by a consistent group of five to seven receptionists. Callacy can escalate to a human when needed, but doesn't offer that same deepening familiarity as the default experience." />
          <MiniPoint n={2} title="Outbound follow-up calling on your behalf" body="Abby Connect's receptionists can place outbound calls for follow-up. Callacy is inbound-focused and isn't built around outbound calling as a core capability." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses wanting instant, concurrent AI coverage at a fraction of the cost. It's less suited to businesses whose primary requirement is a dedicated human team developing deep familiarity, or outbound calling on their behalf.</p>
      </Section>

      {/* ── WHAT IS ABBY CONNECT ─────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Abby Connect?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Abby Connect is a live virtual receptionist service built around a dedicated-team model: rather than routing calls through a large, rotating pool of agents, the same small group of five to seven named receptionists handles every call for a given business, developing real familiarity over time. It has a strong reputation across legal, professional services, and SMB categories, with bilingual English/Spanish coverage on standard plans and native integration with Clio, Salesforce, and Zapier.</p>
          <p>Its pricing runs through tiered monthly minute plans. Entry plans typically start in the mid-to-high hundreds per month for roughly 100 minutes, according to Abby Connect's published pricing, with the dedicated-team model and bilingual coverage built in from that entry tier. Per-minute overage applies once the allowance is used, and spam or wrong-number calls count toward the billable minute total rather than being filtered out for free. An AI Receptionist option exists as a separate paid add-on layered underneath the human team, rather than being the core product.</p>
        </div>
        <SuitedList title="Abby Connect is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Abby Connect's current entry-tier pricing, minute allowances, and overage rates directly with the provider, since tiered plans can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Abby Connect</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Abby Connect can be a strong fit for established firms that specifically want a small, familiar human team and have the call volume and conversion economics to justify the premium. It becomes a harder case for smaller or newer businesses that want predictable, lower-cost coverage without a mid-to-high-hundreds monthly minimum.</p>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Abby Connect" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Abby Connect</th>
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
                <th className="px-4 py-3 font-semibold">Abby Connect</th>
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
            Abby Connect's dedicated-team model is a genuine strength for the right buyer: the same small group of
            receptionists handling every call builds a level of familiarity that a larger, rotating pool struggles to
            match. That value is priced accordingly, with entry plans in the mid-to-high hundreds monthly for a
            relatively modest minute allowance, and public reviews specifically flag that minimum as steep for
            lower-volume firms. Callacy answers every caller instantly, including several at once, and bundles quoting,
            invoicing, and follow-up automation into the same system, all at a fraction of Abby Connect's entry cost.
            Established firms with the volume and conversion economics to justify a premium human team may still find
            Abby Connect worth it. Most growing or smaller businesses will find Callacy's cost and concurrency the more
            practical starting point.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Included Front-Desk Automation vs a Premium Dedicated-Team Minimum" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare the Real Entry Cost, Not Just the Concept", d: "Abby Connect's entry plans typically start in the mid-to-high hundreds monthly for around 100 minutes, a considerably higher commitment than Callacy's Starter tier for meaningfully more usable minutes." },
            { t: "Overage and Spam Handling Both Matter", d: "Per-minute overage applies once Abby Connect's plan minutes are used, and spam or wrong-number calls count toward that same allowance rather than being filtered out." },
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
                <th className="px-4 py-3 font-semibold">Abby Connect Model</th>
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
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89/month (Starter, 500 minutes covers this volume)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Starter tier includes quoting and invoicing automation by default.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Abby Connect (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Dedicated-team minutes</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">${abbyCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Dedicated-team minute plan with overage</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">$599/month (200-minute tier) or higher, depending on average call length</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Real cost climbs quickly once plan minutes are exceeded, at $2.76–$3.29/min overage.</dd></div>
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
            Abby Connect's dedicated small team offers genuine familiarity, but entry plans typically start in the
            mid-to-high hundreds monthly for around 100 minutes, with per-minute overage and spam calls counting against
            that allowance. Callacy answers every caller instantly, including several at once, then handles
            qualification, booking, quoting, and invoicing as one connected process, at a fraction of that entry cost.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Unlimited concurrent call handling", "500 minutes included on the Starter tier at $89/month", "Quote, invoice, and appointment automation included across plans", "About 30 minutes to get set up and live", "Published, predictable pricing you can compare directly"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Abby Connect: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="Instant AI Coverage vs a Premium Dedicated Human Team" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Abby Connect solve the missed-call problem in very different ways. Abby Connect's dedicated-team model, the same five to seven receptionists on every call, offers genuine familiarity that matters for established firms in high-value practice areas. Still, it comes with a premium entry-tier minimum and per-minute overage that add up fast. Callacy is a complete AI front desk that answers every caller instantly, including several at once. It automates quoting, invoicing, and follow-up as part of the same system, all at a fraction of the cost.</p>
          <p>Choose Callacy when you want instant, unlimited-concurrency coverage with automation built in and no premium monthly minimum. Choose Abby Connect when a small, dedicated human team building real familiarity is a genuine priority, and your conversion economics justify the cost.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: estimate your real monthly call volume, including how often calls might overlap, then price both models against that number rather than the concept of the service alone.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best complete AI front desk for instant, concurrent call handling with automation included.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Abby Connect</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for established firms wanting a premium, dedicated small human team.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-abby-connect" />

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
