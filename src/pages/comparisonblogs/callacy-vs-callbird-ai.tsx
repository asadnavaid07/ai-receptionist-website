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
  "Call Limits vs Minute Allowances",
  "Front Desk vs Answering Tool",
  "Feature Gating by Tier",
  "Workflow Automation",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "Tiered AI call answering" },
  { label: "Billing", callacy: "Published minute-based tiers", other: "Published call-based tiers with overage" },
  { label: "Setup", callacy: "About 30 minutes", other: "Configuration required, more involved at higher tiers" },
];

const CALLACY_BEST = [
  "Businesses that want quoting, invoicing, and booking handled inside the call, not as separate steps",
  "Teams that want workflows built by describing them in plain English",
  "Owners who want published, minute-based pricing they can compare directly",
];
const OTHER_BEST = [
  "Larger organizations with complex, multi-department call routing needs",
  "Businesses that specifically value CallBird's longer market presence",
  "Teams with budget for premium tier pricing and dedicated account support",
];

const CALLACY_HIGHLIGHTS = [
  "Quote, invoice, and appointment automation included across every plan",
  "Natural Language Workflow Automation for multi-step follow-ups and CRM updates",
  "Published pricing from pay-as-you-go through Enterprise",
  "About 30-minute setup with no developer needed",
  "White-label option available for agencies at the Enterprise tier",
];
const OTHER_HIGHLIGHTS = [
  "Three tiers: Starter, Professional, and Enterprise",
  "Call limits by tier, with overage fees on Starter and Professional",
  "Bilingual support reserved for the Enterprise tier",
  "CRM integration depth improves at higher tiers",
  "No built-in spam filtering disclosed at any tier",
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
  "Larger organizations with complex, multi-department routing requirements",
  "Businesses that specifically value dedicated account management",
  "Teams needing enterprise-level CRM integrations and custom workflows",
  "Companies with budget flexibility where cost isn't the primary factor",
  "Multi-location franchises with established vendor relationships",
  "Businesses comfortable with call-limit tiers and moving up as volume grows",
];

const OTHER_LIMITATIONS = [
  {
    title: "Call limits are tighter than they first appear",
    body: "The Starter plan includes 50 calls per month, which for a moderately busy business can be reached well before the month ends. Overage charges apply once that limit is exceeded, and even the Professional tier's 300-call allowance can run out during a genuinely busy season.",
    example: "A small contractor receiving a steady stream of inquiries can exceed the Starter plan's 50-call allowance within the first couple of weeks of the month.",
    takeaway: "Businesses with fluctuating or growing call volume should size their plan carefully rather than defaulting to the entry tier.",
  },
  {
    title: "Bilingual support is reserved for the highest tier",
    body: "CallBird gates bilingual call handling behind its Enterprise plan, meaning a business that wants to serve Spanish-speaking callers has to commit to the top pricing tier just for that capability.",
    example: "A business serving a bilingual customer base has no bilingual option available on the Starter or Professional plans at all.",
    takeaway: "For businesses where language coverage matters, this significantly raises the real cost of getting started.",
  },
  {
    title: "No spam filtering disclosed at any tier",
    body: "Publicly available information doesn't indicate that CallBird includes spam call detection or filtering on any of its plans, including Enterprise.",
    example: "A business fielding a mix of genuine leads and robocalls has no built-in way to filter out the junk calls before they consume staff attention or plan minutes.",
    takeaway: "Businesses that deal with frequent spam calls should confirm directly whether CallBird has added this capability.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 AI Call Answering", callacy: "yes", other: "yes" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Lead Qualification", callacy: "yes", other: "Basic on Starter, fuller on higher tiers" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "CRM Integration", callacy: "Professional tier+", other: "Basic to advanced by tier" },
  { feature: "Bilingual Support", callacy: "Configurable", other: "Enterprise tier only" },
  { feature: "Spam Blocking", callacy: "Not disclosed", other: "Not disclosed at any tier" },
  { feature: "Published Pricing", callacy: "yes", other: "yes" },
  { feature: "White-Label / Agency Option", callacy: "Enterprise tier", other: "Not publicly confirmed" },
];

const SIDE_BY_SIDE = [
  { cat: "Core Model", callacy: "Complete front desk", other: "Tiered call answering", fit: "Callacy for full functionality" },
  { cat: "Entry-Tier Volume", callacy: "500 minutes/month (Starter)", other: "50 calls/month (Starter)", fit: "Depends on call length and volume" },
  { cat: "Bilingual Access", callacy: "Configurable, not tier-locked", other: "Enterprise tier only", fit: "Callacy" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Workflow Automation", callacy: "Natural language builder included", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "CRM Depth", callacy: "Included from Professional tier", other: "Scales with tier", fit: "Depends on plan" },
  { cat: "Agency / White-Label", callacy: "Available at Enterprise", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Enterprise Account Support", callacy: "Available at Enterprise", other: "Established, dedicated support", fit: "CallBird for existing relationships" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "$49/month, 50 calls included" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "$99/month, 300 calls included" },
  { factor: "Higher-tier pricing", callacy: "$249/month, 1,800 minutes included", other: "$197/month, unlimited calls" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "Applies on Starter and Professional, none on Enterprise" },
  { factor: "Bilingual access", callacy: "Configurable across plans", other: "Enterprise tier only" },
  { factor: "Best value fit", callacy: "Businesses wanting a complete front desk at published, scaling pricing", other: "Larger organizations needing enterprise account relationships" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want a complete front desk, not just answering",
    body: "You want quoting, invoicing, and booking handled inside the call, along with workflows you can describe in plain English rather than configure manually.",
    points: ["Quote and invoice automation matters to your workflow", "You want to build follow-up automation without a developer", "Published, minute-based pricing helps you plan your budget"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if bilingual support shouldn't cost extra",
    body: "You don't want to pay for the top tier of a platform just to serve non-English-speaking callers.",
    points: ["You serve a bilingual customer base", "You want language handling available without an Enterprise-only paywall", "You'd rather compare real numbers across tiers than negotiate custom pricing"],
  },
  {
    brand: "other" as const,
    title: "Choose CallBird AI if you need established enterprise relationships",
    body: "Your organization has complex routing needs and values a vendor with a longer track record among larger clients.",
    points: ["Multi-department call routing is a core requirement", "Dedicated account management matters more than published self-serve pricing", "Your budget supports premium Enterprise-tier pricing"],
  },
  {
    brand: "other" as const,
    title: "Choose CallBird AI if you're a multi-location franchise with existing vendor ties",
    body: "You may already have relationships or workflows built around CallBird's platform.",
    points: ["You need custom workflows and API access at the Enterprise level", "Cost isn't the primary decision factor for your organization", "You're comfortable with call-limit tiers and moving up as volume grows"],
  },
];

const FAQS = [
  { q: "Is CallBird AI more expensive than Callacy?", a: "It depends on the tier and your call volume. CallBird's Starter plan is priced lower than Callacy's Starter plan but includes far fewer calls (50 versus 500 minutes), and CallBird's bilingual support requires its $197/month Enterprise tier, which changes the real comparison for many businesses." },
  { q: "Does CallBird AI include bilingual support on its lower tiers?", a: "No, bilingual support is only available on CallBird's Enterprise plan. Callacy offers configurable language handling without requiring the top-tier plan." },
  { q: "Does Callacy handle quoting and invoicing, not just answering calls?", a: "Yes, quote and invoice automation is included across Callacy's plans, generated directly from information gathered during the call." },
  { q: "What happens if I exceed my plan's call or minute limit?", a: "On CallBird, overage charges apply on the Starter and Professional tiers once the call limit is reached. On Callacy, overage is billed at $0.12 per minute on Starter and $0.10 per minute on Professional, with Enterprise offering unlimited minutes." },
  { q: "Does CallBird AI offer spam call filtering?", a: "Publicly available information doesn't confirm spam filtering on any CallBird tier." },
  { q: "Can Callacy build custom workflows without a developer?", a: "Yes, Callacy's Natural Language Workflow Automation lets you describe a process in plain English and have it built into a live, multi-step workflow involving calls, scheduling, follow-ups, and CRM updates." },
  { q: "How accurate is the pricing in this comparison?", a: "Figures reflect publicly available pricing for both providers as of mid-2026. Tier structures and rates can change, so verify current details directly with each provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsCallBirdAi() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. CallBird AI: AI Phone Answering Service Compared",
    description:
      "Comparing Callacy and CallBird AI? See how Callacy's complete front desk with quoting, invoicing, and workflow automation compares to CallBird's tiered call plans.",
    canonical: "https://callacy.com/comparison/callacy-vs-callbird-ai",
  });

  // Callacy is shown at its $89 Starter price (covers usage within 500 minutes);
  // CallBird steps through its published call-based tiers ($49 / $99 / $197).
  const callacyCost = 89;
  const callbirdCost = monthlyCalls <= 50 ? 49 : monthlyCalls <= 300 ? 99 : 197;

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-callbird-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs CallBird AI</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. CallBird AI:</span>
              <span className="block text-brand-600">A Complete Front Desk vs Tiered Call Answering</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              CallBird AI answers calls using a tiered plan structure built around monthly call limits, with bilingual
              support reserved for its top Enterprise tier. Callacy takes a different approach entirely. It isn't just
              an AI receptionist that picks up the phone; it's a complete front desk that answers, qualifies, books,
              quotes, invoices, and automates the follow-up work around each call, without needing a stack of separate
              tools bolted on. This guide compares both platforms in detail.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-callbird-ai" title="Callacy vs CallBird AI" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-callbird-ai" title="Callacy vs CallBird AI" heading="Share this page" />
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
                    <span className="px-3 py-2">CallBird AI</span>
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
                    Our editorial team compared CallBird's published call limits and tier gating against Callacy's
                    minute-based tiers and included front-desk functionality. Callacy stands out for bundling quoting,
                    invoicing, and workflow automation into a single system. CallBird's strength is its established
                    presence with larger enterprise clients.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs CallBird AI" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The core difference between Callacy and CallBird AI isn't just pricing; it's what each platform is actually built to do. CallBird answers calls, capped by a monthly call limit that scales with your plan tier, with several capabilities reserved for higher-priced plans. Callacy is built as a complete front desk from the ground up, meaning the AI doesn't just answer and take a message. It qualifies the caller, books the appointment, generates the quote or invoice if needed, and can trigger a multi-step follow-up workflow automatically.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses that want a single system to handle the full front-desk job, including quoting, invoicing, and workflow automation, without needing to configure separate integrations to get there.</p>
          <p><b className="text-gray-900 dark:text-white">CallBird AI may be worth considering</b> for larger organizations that specifically need established enterprise relationships, complex multi-department call routing, or dedicated account management, and have the budget to support premium tier pricing.</p>
          <p>Ultimately, the right choice depends on whether you want a system built to run your front desk end to end, or a call-answering tool with features that unlock as you move up in price.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="CallBird AI is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs CallBird AI" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="Complete front desk" name="Callacy — A Complete Front Desk, Not Just a Call Answering Tool"
            intro="Callacy handles the entire front-desk workflow inside one system. It answers with natural, unscripted conversation, qualifies the caller, books the appointment, and can generate a quote or invoice directly from what was discussed on the call, all without a separate integration stack."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Tiered call answering" name="CallBird AI — Tiered Call Answering With Feature Gating"
            intro="CallBird AI offers AI-powered phone answering across three published tiers, with call volume, bilingual support, and CRM depth scaling as businesses move to higher-priced plans."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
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
          <MiniPoint n={1} title="Minute allowances still apply outside the Enterprise tier" body="Only the Enterprise plan includes unlimited minutes. Businesses with very high call volume on the Starter or Professional tiers should compare their expected usage against the included allowance and overage rate before choosing a plan." />
          <MiniPoint n={2} title="Not structured around dedicated multi-department routing" body="Callacy is built for a business's front desk as a whole, rather than complex routing across many internal departments. Larger organizations with that specific requirement should evaluate whether Callacy's structure fits their internal call-routing needs." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses that want the full front-desk job automated and clearly priced. It's less suited to large, multi-department operations that need highly specialized internal routing logic.</p>
      </Section>

      {/* ── WHAT IS CALLBIRD ─────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is CallBird AI?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>CallBird AI is an AI answering platform offering phone coverage across three published tiers: Starter, Professional, and Enterprise. Each tier includes a set monthly call allowance, with per-call overage charges applying on the Starter and Professional plans once that allowance is exceeded. The Enterprise tier removes call limits and overage fees, and is the only tier where bilingual support is available.</p>
          <p>CallBird's core capabilities include AI call answering, appointment booking, and lead qualification, described as basic on the Starter plan and more complete at Professional and above. CRM integration also scales by tier, with more advanced functionality available as businesses move up in price. CallBird has an established presence in the market and relationships with larger enterprise clients, which can be an advantage for organizations with complex account-management needs.</p>
        </div>
        <SuitedList title="CallBird AI is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify CallBird AI's current tier pricing, call limits, and overage rates directly with the provider, since plan structures can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of CallBird AI</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">CallBird AI can be a reasonable option for larger organizations with established enterprise needs and budget to match. It becomes a harder case for smaller businesses that want bilingual support, spam filtering, and predictable call handling without reaching the top tier.</p>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs CallBird AI" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">CallBird AI</th>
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
                <th className="px-4 py-3 font-semibold">CallBird AI</th>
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
            The comparison between Callacy and CallBird AI comes down to how much of the front-desk job each platform
            actually handles. CallBird answers and books calls competently, but bilingual support sits behind its most
            expensive tier, and its published materials don't confirm quoting, invoicing, or workflow automation as
            part of the offering. Callacy builds those functions in from the start, treating the phone call as the
            beginning of a broader workflow rather than the whole job. Businesses that specifically need CallBird's
            enterprise relationships and multi-department routing may still find that a reasonable trade-off, but for
            most growing service businesses, Callacy's included functionality closes gaps that CallBird's tiered
            structure leaves open.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Included Front-Desk Functions vs Tiered Call Limits" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare What Each Tier Actually Includes", d: "CallBird's entry price looks approachable, but bilingual support and deeper CRM functionality require moving up considerably. Callacy's tiers scale by minutes rather than gating core functions behind the top plan." },
            { t: "Overage Structures Differ", d: "Both platforms apply per-minute or per-call overage on their lower tiers, but Callacy's overage rate decreases as you move up in plan (from $0.12/min on Starter to $0.10/min on Professional), while CallBird's overage applies until you reach its uncapped Enterprise tier." },
            { t: "Verify Current Tier Pricing", d: "Plan structures, minute or call allowances, and overage rates can change for either provider. Confirm current numbers directly on each pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">CallBird AI Model</th>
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
              <p className="mt-3 font-display text-3xl font-extrabold text-brand-700 dark:text-brand-400">~${callacyCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Minute-based tiered plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89/month (Starter, if usage stays within 500 minutes)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Starter tier includes quoting, invoicing, and appointment automation by default.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">CallBird AI (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Call-based tiers</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">~${callbirdCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Call-based tiered plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">$99/month (Professional, 300-call allowance)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Professional tier still excludes bilingual support, reserved for the $197/month Enterprise plan.</dd></div>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Does More Than Answer the Phone?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            CallBird AI answers and books calls, but bilingual support sits behind its most expensive tier, and
            quoting, invoicing, and workflow automation aren't confirmed features on any plan. Callacy handles the
            entire front-desk job inside one system, from answering through quoting, invoicing, and multi-step
            follow-up automation, at published pricing you can compare before you commit.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Quote, invoice, and appointment automation included across plans", "Natural Language Workflow Automation, no developer required", "Published, minute-based pricing from pay-as-you-go through Enterprise", "About 30 minutes to get set up and live", "White-label option available for agencies"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs CallBird AI: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="A Complete Front Desk vs Tiered Call Answering" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and CallBird AI both use AI to handle inbound calls, but they're built around different ideas of what that job includes. CallBird answers and books calls competently across three published tiers, with bilingual support and deeper CRM functionality reserved for its highest-priced plan. Callacy treats the call as the start of a broader workflow, including quoting, invoicing, and automated follow-up, all included across its plans and priced by the minute rather than gated by tier.</p>
          <p>Choose Callacy when you want a complete front desk, published pricing, and language support that isn't locked to the most expensive plan. Choose CallBird AI when your organization specifically needs its enterprise account relationships and complex multi-department routing, and budget isn't the deciding factor.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: list what your front desk actually needs to do beyond answering the phone, then check which provider includes those functions at the tier you'd realistically pay for.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best complete front desk with quoting, invoicing, and automation included at published pricing.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> CallBird AI</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for larger organizations needing enterprise account relationships and complex routing.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-callbird-ai" />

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
