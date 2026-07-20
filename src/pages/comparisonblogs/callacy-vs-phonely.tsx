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
  "Tier Jumps vs Gradual Scaling",
  "Spam Handling",
  "Bilingual Access",
  "Front Desk vs Answering Tool",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "Complete AI front desk", other: "AI call answering" },
  { label: "Billing", callacy: "Per-minute, published tiers", other: "Per-call, tiered plans" },
  { label: "Setup", callacy: "About 30 minutes", other: "Not publicly disclosed" },
];

const CALLACY_BEST = [
  "Businesses expecting call volume to grow with marketing or seasonality",
  "Teams that want quoting and invoicing generated from the call",
  "Owners who want to avoid a sudden tier-jump price shock",
];
const OTHER_BEST = [
  "Businesses with stable, predictable call volume",
  "Teams that want a longer 14-day trial before committing",
  "Buyers who prioritize detailed call analytics",
];

const CALLACY_HIGHLIGHTS = [
  "Minute-based tiers that scale gradually with growth",
  "Quote and invoice automation included across plans",
  "Natural Language Workflow Automation for follow-ups and CRM updates",
  "Published pricing from pay-as-you-go through Enterprise",
  "White-label option for agencies at the Enterprise tier",
];
const OTHER_HIGHLIGHTS = [
  "Starter plan capped at a limited number of calls per month",
  "Sharp price increase moving from Starter to Professional",
  "Customizable AI response scripts",
  "Multilingual support on higher tiers",
  "14-day free trial, no card required",
];

const CALLACY_SUITED = [
  "Businesses expecting call volume to grow over time",
  "Teams that want quoting and invoicing handled inside the call",
  "Owners who want workflows described once and automated",
  "Agencies wanting a white-label phone AI product",
  "Businesses in trades, healthcare, real estate, and similar service industries",
];
const OTHER_SUITED = [
  "Businesses with stable call volume unlikely to exceed 50 calls a month",
  "Teams that want a longer trial period before committing",
  "Businesses wanting detailed, script-level control over AI responses",
  "Buyers who value a polished analytics dashboard",
  "Companies comfortable paying extra for bilingual support on lower tiers",
];

const OTHER_LIMITATIONS = [
  {
    title: "The Starter-to-Professional jump is steep",
    body: "Crossing 50 calls a month forces an upgrade from about $33/month to about $100/month, roughly tripling the bill overnight, often right when a marketing push is working.",
    example: "A business running a successful ad campaign that pushes call volume past 50 a month sees its answering-service cost jump sharply in the same month it's winning more business.",
    takeaway: "Growth becomes a pricing penalty rather than something the plan absorbs smoothly.",
  },
  {
    title: "Spam calls aren't filtered or excluded",
    body: "Unlike platforms that exclude junk calls from the billed total, Phonely's plans don't appear to filter spam, so robocalls and wrong numbers consume the same call allowance as real leads.",
    example: "A business receiving a mix of genuine inquiries and spam can burn through its Starter allowance faster than expected, purely from calls that were never going to convert.",
    takeaway: "This makes the real, usable call count smaller than the plan number suggests.",
  },
  {
    title: "Bilingual support costs extra on the entry tier",
    body: "Spanish and English support isn't included on Phonely's Starter plan, requiring an additional cost to add it.",
    example: "A business serving Spanish-speaking customers on the Starter plan has to pay above the advertised price just to handle those calls properly.",
    takeaway: "The real entry cost is higher than advertised for bilingual businesses.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "24/7 AI Call Handling", callacy: "yes", other: "yes" },
  { feature: "Billing Model", callacy: "Per-minute", other: "Per-call, tiered" },
  { feature: "Appointment Booking", callacy: "yes", other: "yes" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Spam Filtering", callacy: "Not disclosed", other: "Not included" },
  { feature: "Bilingual Support", callacy: "Configurable", other: "Extra cost on Starter" },
  { feature: "Analytics Dashboard", callacy: "yes", other: "Detailed" },
  { feature: "Pricing Jump Between Tiers", callacy: "Gradual", other: "Sharp (Starter to Professional)" },
  { feature: "Free Trial", callacy: "1 month free (capped 90 min)", other: "14 days" },
];

const SIDE_BY_SIDE = [
  { cat: "Growth Pricing", callacy: "Scales gradually by minute", other: "Jumps sharply past 50 calls", fit: "Callacy for growing businesses" },
  { cat: "Entry-Tier Volume", callacy: "500 minutes/month (Starter)", other: "50 calls/month (Starter)", fit: "Depends on call length" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Workflow Automation", callacy: "Natural language builder included", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Spam Handling", callacy: "Not disclosed", other: "Not filtered", fit: "Neither confirmed strong" },
  { cat: "Bilingual Access", callacy: "Configurable, not tier-locked", other: "Extra cost on Starter", fit: "Callacy" },
  { cat: "Trial Length", callacy: "1 month, capped at 90 minutes", other: "14 days", fit: "Depends on preference" },
  { cat: "Analytics Depth", callacy: "Included", other: "Detailed, tier-dependent", fit: "Phonely for deep reporting" },
];

const PRICING_ROWS = [
  { factor: "Entry-level option", callacy: "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", other: "About $33/month, 50 calls included" },
  { factor: "Mid-tier pricing", callacy: "$89/month, 500 minutes included", other: "About $100/month, unlimited calls (Professional)" },
  { factor: "Higher-tier pricing", callacy: "$249/month, 1,800 minutes included", other: "Business tier, roughly $250+/month" },
  { factor: "Overage/scaling model", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "Hard tier jump, no gradual overage" },
  { factor: "Bilingual access", callacy: "Configurable across plans", other: "Extra cost on Starter" },
  { factor: "Best value fit", callacy: "Businesses expecting call volume to grow", other: "Businesses with flat, low call volume" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you expect call volume to grow",
    body: "You don't want a good marketing month to trigger a sudden price jump.",
    points: ["Your call volume is likely to increase over time", "You want pricing that scales gradually, not in steep tiers", "You want quoting and invoicing generated during the call"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want a real front desk, not just answering",
    body: "You want the AI to move a lead forward, not just log a message.",
    points: ["Quote and invoice automation matters to your workflow", "You're an agency interested in a white-label option", "You'd rather avoid extra bilingual fees"],
  },
  {
    brand: "other" as const,
    title: "Choose Phonely if your call volume is flat and predictable",
    body: "Your Starter-tier call count isn't likely to grow past the cap anytime soon.",
    points: ["You consistently receive fewer than 50 calls a month", "You want a longer 14-day trial before committing", "Detailed call analytics matter to your evaluation"],
  },
  {
    brand: "other" as const,
    title: "Choose Phonely if script-level control matters to you",
    body: "You want fine-grained customization over exactly how the AI responds.",
    points: ["Custom scripts are a priority", "You're comfortable paying extra for bilingual support if needed", "Multilingual coverage on higher tiers fits your plans"],
  },
];

const FAQS = [
  { q: "Is Phonely cheaper than Callacy?", a: "At very low call volume, Phonely's Starter plan can look cheaper on paper. But once volume crosses 50 calls a month, Phonely's price roughly triples when moving to Professional, while Callacy's pricing scales more gradually by the minute." },
  { q: "Does Phonely filter spam calls?", a: "Publicly available information doesn't indicate that Phonely excludes spam calls from its billed call count on Starter or Professional plans." },
  { q: "Does Callacy include bilingual support at no extra cost?", a: "Callacy's language handling is configurable across plans without a separate bilingual upgrade fee, unlike Phonely's Starter tier, which charges extra for it." },
  { q: "Can Callacy generate quotes and invoices during a call?", a: "Yes, quote and invoice automation is included across Callacy's plans, generated from information gathered on the call itself." },
  { q: "What happens if I exceed Phonely's Starter call limit?", a: "Crossing the 50-call limit requires upgrading to the Professional plan, which costs roughly three times more per month." },
  { q: "Does Phonely offer a longer free trial than Callacy?", a: "Yes, Phonely offers a 14-day trial with no credit card. Callacy offers one month free, capped at 90 minutes of usage." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Phonely's figures reflect publicly available plan information and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsPhonely() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Phonely: AI Phone Assistant for Small Businesses (2026)",
    description:
      "Comparing Callacy and Phonely? See how Callacy's gradually scaling front desk with quoting and invoicing compares to Phonely's steep per-call tier jumps.",
    canonical: "https://callacy.com/comparison/callacy-vs-phonely",
  });

  // Callacy shown at its $89 Starter tier; Phonely steps hard from Starter (~$33,
  // capped at 50 calls) to Professional (~$100) and then its Business tier.
  const callacyCost = "89";
  const phonelyCost = monthlyCalls <= 50 ? "33" : monthlyCalls <= 400 ? "100" : "250+";

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-phonely-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Phonely</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Phonely:</span>
              <span className="block text-brand-600">Gradual Scaling vs a Steep Growth Penalty</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Phonely is a capable AI answering service with solid voice quality and a detailed analytics dashboard.
              But its tiered pricing punishes growth. Once you outgrow the entry tier, the next plan can mean a steep
              price jump overnight. Callacy scales by the minute instead and goes beyond answering by handling
              quoting, invoicing, and workflow automation in the same call.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-phonely" title="Callacy vs Phonely" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-phonely" title="Callacy vs Phonely" heading="Share this page" />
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
                    <span className="px-3 py-2">Phonely</span>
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
                    Our editorial team compared Phonely's published tier structure against Callacy's minute-based
                    pricing and included front-desk functionality. Callacy stands out for gradual scaling and built-in
                    automation. Phonely's strength is its analytics dashboard and longer free trial.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Phonely" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The biggest difference is how each service handles growth. Phonely's Starter plan caps the number of calls, and exceeding that cap forces a jump to a much pricier tier. Callacy's minute-based tiers scale more gradually, and even before that, Callacy handles more than answering. It qualifies leads, books appointments, and can generate a quote or invoice from the call itself.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses expecting call volume to grow, since Phonely's tier jump can turn a good marketing month into a much more expensive one.</p>
          <p><b className="text-gray-900 dark:text-white">Phonely may be worth considering</b> for businesses that want a longer trial period and value a polished analytics dashboard, with call volume unlikely to grow much beyond the entry tier.</p>
          <p>The right choice depends on how confident you are that your call volume will stay flat.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Phonely is best for:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Phonely" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="Gradual-scaling front desk" name="Callacy — A Front Desk That Scales Gradually"
            intro="Callacy answers with natural conversation, qualifies the caller, books the appointment, and can build a quote or invoice from the call, with usage priced by the minute across published tiers."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Tiered call answering" name="Phonely — Tiered AI Answering With a Steep Growth Cliff"
            intro="Phonely answers calls with configurable scripts and detailed analytics, billed across tiers that jump sharply once a business outgrows its starting plan."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy exists because business owners kept describing the same problem. A plumber loses jobs he can't answer on a job site. A dental office watches calls go to voicemail during a full day. A solo attorney misses weekend intake requests. Every missed call walked straight to a competitor.</p>
          <p>Callacy answers with natural, unscripted conversation, not a menu. It qualifies the lead, books the appointment, and can generate a quote or invoice directly from what was said on the call. That's the front desk part. Most AI answering tools stop at the message.</p>
          <p>Its Natural Language Workflow Automation lets a business describe a process in plain English, like what should happen after a missed call, and Callacy turns it into a live, multi-step workflow with calls, scheduling, follow-ups, and CRM updates. No developer needed.</p>
          <p>Setup takes about 30 minutes with a guided prompt generator. Most businesses go live the same day. Agencies can also access a white-label option at the Enterprise tier.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built around gradual, minute-based scaling and full front-desk automation, so it's worth knowing where Phonely's model might suit a business better.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Wants the longest possible trial" body="Phonely's 14-day trial gives more time to test call quality before deciding. Callacy's trial is one month but capped at 90 minutes of usage." />
          <MiniPoint n={2} title="Values a dedicated analytics dashboard" body="Phonely is known for detailed call analytics on its higher tiers. Callacy includes analytics too, but businesses specifically prioritizing deep call-level reporting should compare both directly." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for businesses that want automation built in and pricing that scales gradually. It's less relevant for businesses purely optimizing for the longest trial window or the deepest analytics suite.</p>
      </Section>

      {/* ── WHAT IS PHONELY ──────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Phonely?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Phonely is an AI answering service offering call handling, appointment scheduling, customizable AI scripts, and a detailed analytics dashboard, with multilingual support available on higher tiers.</p>
          <p>Its pricing is tiered by call volume. The Starter plan runs about $33/month for 50 calls, and the Professional plan jumps to about $100/month for unlimited calls, a roughly three-times price increase the moment a business outgrows the Starter cap. Spam calls aren't filtered or excluded from the Starter or Professional call count, and bilingual support carries an extra cost on the Starter tier.</p>
          <p>Phonely does offer a 14-day free trial with no credit card required, longer than many competitors, and its customizable scripts give businesses fine-grained control over how the AI responds in specific scenarios.</p>
        </div>
        <SuitedList title="Phonely is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Verify Phonely's current tier pricing, spam handling, and bilingual costs directly with the provider, since call-based plans can change.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Phonely</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Phonely is a reasonable option for businesses with flat, predictable call volume that want a long trial and detailed analytics. It becomes a harder fit the moment call volume grows past the Starter cap.</p>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Phonely" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Phonely</th>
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
                <th className="px-4 py-3 font-semibold">Phonely</th>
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
            Phonely's biggest weakness is structural. Its Starter plan is priced attractively, but the jump to
            Professional once a business crosses 50 calls is steep enough to feel like a penalty for growth. Its
            analytics and script customization are genuine strengths for businesses that stay within a predictable
            call range. Callacy avoids the tier-jump problem by scaling per minute, and builds quoting, invoicing, and
            workflow automation into the same system rather than leaving them to third-party tools. Businesses with
            flat, low call volume may find Phonely's trial and analytics appealing. Businesses expecting growth
            typically find Callacy's pricing model less risky.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Gradual Scaling vs a Steep Tier Jump" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Compare What Happens When You Grow, Not Just the Starting Price", d: "Phonely's Starter plan looks affordable until call volume crosses 50 a month, at which point the cost roughly triples when moving to Professional." },
            { t: "Overage and Tier Structure Differ", d: "Callacy's overage is a per-minute rate that decreases at higher tiers. Phonely's model is a hard tier jump rather than a gradual overage rate." },
            { t: "Verify Current Tier Pricing", d: "Plan structures and rates can change for either provider. Confirm current numbers directly on each pricing page before deciding." },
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
                <th className="px-4 py-3 font-semibold">Phonely Model</th>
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
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Per-minute tiered plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Around $89/month (Starter, if usage stays within 500 minutes)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Starter tier includes quoting and invoicing automation by default.</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 dark:text-white">Phonely (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Per-call tiers</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">${phonelyCost}<span className="text-sm font-medium text-gray-400">/mo</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Per-call tiered plan</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">About $100/month (Professional, required once past 50 calls)</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">Crossing the 50-call Starter cap forces the jump to Professional.</dd></div>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Doesn't Punish You for Growing?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Phonely's Starter plan looks affordable until you cross 50 calls a month, then the price roughly triples.
            Callacy scales gradually by the minute and handles the entire front-desk job, including quoting,
            invoicing, and automated follow-up, at published pricing you can compare directly.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Pricing that scales gradually, no steep tier jumps", "Quote, invoice, and appointment automation included across plans", "Natural Language Workflow Automation, no developer required", "About 30 minutes to get set up and live", "White-label option available for agencies"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Phonely: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="Gradual Scaling vs a Steep Growth Penalty" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Phonely both offer capable AI call answering, but they handle growth very differently. Phonely's Starter plan is attractively priced until a business crosses 50 calls a month, at which point the cost roughly triples. Callacy scales gradually by the minute and builds quoting, invoicing, and workflow automation directly into the call, going beyond basic answering into full front-desk functionality.</p>
          <p>Choose Callacy when you expect call volume to grow and want a system that does more than take a message. Choose Phonely when your call volume is flat, predictable, and unlikely to exceed the Starter tier's cap.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: project your call volume six months out, then check whether either plan's tier structure would still make sense at that number.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best gradually-scaling front desk with quoting, invoicing, and automation included.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Phonely</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for low-volume businesses with flat, predictable call counts.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-phonely" />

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
