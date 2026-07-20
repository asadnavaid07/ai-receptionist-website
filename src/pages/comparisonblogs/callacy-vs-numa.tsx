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
  "Industry Fit",
  "Pricing Transparency",
  "Front Desk vs Messaging Platform",
  "Setup & Verification",
];

const SCORE_ROWS = [
  { label: "Model", callacy: "General-purpose AI front desk", other: "Dealership-focused voice and messaging" },
  { label: "Billing", callacy: "Published tiered plans", other: "Quote-based, not publicly listed" },
  { label: "Setup", callacy: "About 30 minutes", other: "Varies by dealership systems integration" },
];

const CALLACY_BEST = [
  "Businesses outside the automotive dealership space",
  "Teams that want published pricing before requesting a quote",
  "Owners who want quoting, invoicing, and booking handled inside the call",
];
const OTHER_BEST = [
  "You operate an automotive dealership specifically",
  "Compatibility with dealership management systems is a core requirement",
  "You're prepared to validate implementation and pricing through a sales process",
];

const CALLACY_HIGHLIGHTS = [
  "Published pricing from pay-as-you-go through Enterprise",
  "Quote and invoice automation included across plans",
  "Natural Language Workflow Automation for follow-ups and CRM updates",
  "About 30-minute setup with no developer needed",
  "Not built around any single industry's specialized systems",
];
const OTHER_HIGHLIGHTS = [
  "Purpose-built for automotive dealership workflows",
  "Voice and messaging integrated, not treated separately",
  "Pricing not publicly listed; requires a direct quote",
  "Fit depends on compatibility with your dealership management systems",
  "Onboarding and implementation terms vary by scope",
];

const CALLACY_SUITED = [
  "Businesses outside specialized industry software ecosystems like dealership management systems",
  "Teams that want quoting and invoicing generated directly from the call",
  "Owners who want published pricing before starting a sales conversation",
  "Companies in trades, healthcare, real estate, and other general service industries",
  "Agencies wanting a white-label phone AI product for their clients",
];
const OTHER_SUITED = [
  "Automotive dealerships specifically",
  "Businesses where dealership-specific workflows are a core requirement",
  "Teams needing compatibility with existing dealership management systems",
  "Buyers who want one vendor covering both voice and messaging for dealership use",
  "Organizations prepared to validate pricing and terms through a sales process rather than a published page",
];

const OTHER_LIMITATIONS = [
  {
    title: "Pricing requires a direct quote",
    body: "Unlike platforms with published tiers, Numa's cost isn't available without contacting the company, which adds a step for businesses trying to budget before engaging a sales process.",
    example: "A business comparing several AI phone platforms can't include Numa in a straightforward price comparison without first requesting a custom quote.",
    takeaway: "This makes early-stage evaluation slower than comparing published pricing pages directly.",
  },
  {
    title: "Built around a single industry vertical",
    body: "Numa's positioning is specifically dealership-focused, which is a strength for automotive businesses but means it isn't designed as a general-purpose receptionist for other industries.",
    example: "A plumbing business or dental office evaluating Numa would be looking at a product built around workflows that don't match their own.",
    takeaway: "Businesses outside the automotive dealership space are unlikely to find Numa's core positioning relevant to their needs.",
  },
  {
    title: "Fit depends heavily on system compatibility",
    body: "Numa's usefulness to a dealership depends on whether it supports the specific dealership management systems already in place, which needs to be confirmed directly rather than assumed.",
    example: "A dealership using a particular DMS platform needs to verify Numa's compatibility with that exact system before committing.",
    takeaway: "This verification step is essential and can't be skipped based on general product marketing alone.",
  },
];

type CellValue = "yes" | "no" | "partial" | string;
const CHECKLIST: { feature: string; callacy: CellValue; other: CellValue }[] = [
  { feature: "General Small-Business Fit", callacy: "yes", other: "Dealership-specific" },
  { feature: "Published Pricing", callacy: "yes", other: "Not disclosed" },
  { feature: "Appointment Booking", callacy: "yes", other: "Within dealership workflows" },
  { feature: "Quote & Invoice Automation", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Natural Language Workflow Builder", callacy: "yes", other: "Not publicly confirmed" },
  { feature: "Voice + Messaging Together", callacy: "yes", other: "Core dealership feature" },
  { feature: "CRM Integration", callacy: "Professional tier+", other: "Depends on dealership systems" },
  { feature: "HIPAA Compliance", callacy: "Not disclosed", other: "Not publicly confirmed; verify directly" },
  { feature: "White-Label / Agency Option", callacy: "Enterprise tier", other: "Not publicly confirmed" },
  { feature: "Setup Time", callacy: "About 30 minutes", other: "Varies by integration scope" },
];

const SIDE_BY_SIDE = [
  { cat: "Industry Focus", callacy: "General small business, many verticals", other: "Automotive dealerships specifically", fit: "Depends on your industry" },
  { cat: "Pricing Transparency", callacy: "Fully published tiers", other: "Requires custom quote", fit: "Callacy for self-serve comparison" },
  { cat: "Quote & Invoice Automation", callacy: "Included across plans", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Workflow Automation", callacy: "Natural language builder included", other: "Dealership-specific workflows", fit: "Depends on need" },
  { cat: "System Compatibility", callacy: "General CRM and calendar tools", other: "Must match your dealership systems", fit: "Numa for dealership DMS fit" },
  { cat: "Setup Speed", callacy: "About 30 minutes", other: "Varies with integration scope", fit: "Callacy for faster general setup" },
  { cat: "Agency / White-Label", callacy: "Available at Enterprise", other: "Not publicly confirmed", fit: "Callacy" },
  { cat: "Evaluation Method", callacy: "Compare published plans directly", other: "Request quote and validate through sales process", fit: "Depends on preference" },
];

const PRICING_ROWS = [
  { factor: "Pricing model", callacy: "Published tiered plans, pay-as-you-go option available", other: "Custom quote based on dealership scope" },
  { factor: "Entry-level fee", callacy: "$0.25/min pay-as-you-go, or $89/month Starter with 500 minutes included", other: "Not publicly disclosed" },
  { factor: "Overage rate", callacy: "$0.12/min (Starter), $0.10/min (Professional)", other: "Not publicly disclosed" },
  { factor: "Contract requirement", callacy: "Not required, cancel anytime", other: "Confirm directly, terms vary by scope" },
  { factor: "Best value fit", callacy: "General small businesses wanting to compare exact costs upfront", other: "Dealerships needing custom-scoped integration and support" },
];

const CHOOSE_CARDS = [
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you're not an automotive dealership",
    body: "Your business needs a general-purpose phone agent, not one built around dealership management system compatibility.",
    points: ["You operate in trades, healthcare, real estate, or another general service industry", "Published pricing helps you evaluate cost before talking to sales", "You want quoting and invoicing handled inside the call"],
  },
  {
    brand: "callacy" as const,
    title: "Choose Callacy if you want automation without a custom scope",
    body: "You want workflow automation, CRM updates, and follow-ups available by default, not scoped into a custom quote.",
    points: ["Natural Language Workflow Automation fits your process needs", "You want to compare real tier pricing directly", "You're an agency interested in a white-label option"],
  },
  {
    brand: "other" as const,
    title: "Choose Numa if you run an automotive dealership",
    body: "Dealership-specific workflows and system compatibility are central to your evaluation.",
    points: ["You need voice and messaging integrated inside dealership processes", "Compatibility with your dealership management system is a hard requirement", "You're prepared to validate pricing and terms through a sales process"],
  },
  {
    brand: "other" as const,
    title: "Choose Numa if a single vendor for dealership voice and messaging matters",
    body: "You'd rather have one platform covering both channels within your existing dealership workflows.",
    points: ["You want voice and messaging treated as one integrated system", "Your purchase depends on confirmed compatibility with existing tools", "Custom-scoped onboarding and support fit your operation better than a published tier"],
  },
];

const FAQS = [
  { q: "What's the main difference between Callacy and Numa?", a: "Numa is built specifically for automotive dealership voice and messaging workflows. Callacy is a general-purpose AI front desk built for small businesses across many industries, with published pricing and included quoting, invoicing, and workflow automation." },
  { q: "How much does Numa cost?", a: "Numa's pricing isn't publicly listed. Request a quote covering your locations, usage, integrations, onboarding, and support, then compare that full scope against Callacy's published tiers." },
  { q: "Can Callacy work for an automotive dealership?", a: "Callacy can handle general call answering, lead qualification, booking, and follow-up for many types of businesses, but it isn't built around dealership management system compatibility the way Numa is. Dealerships with that specific requirement should verify fit directly." },
  { q: "Is Callacy HIPAA compliant?", a: "No. Callacy is not confirmed HIPAA compliant and shouldn't be used to handle protected health information. Businesses with regulated data requirements should confirm compliance terms directly and consult a qualified adviser." },
  { q: "Does Numa publish its integrations and system compatibility?", a: "Not in detail publicly. Dealerships should confirm directly whether Numa supports the specific dealership management systems they currently use." },
  { q: "Does Callacy include quoting and invoicing during a call?", a: "Yes, quote and invoice automation is included across Callacy's published plans, generated from information gathered on the call itself." },
  { q: "How accurate is the pricing in this comparison?", a: "Callacy's figures reflect its publicly published pricing as of mid-2026. Numa's pricing is not publicly available and should be confirmed directly with the provider." },
];

function MatrixCell({ value }: { value: CellValue }) {
  if (value === "yes") return <Check className="mx-auto h-5 w-5 text-emerald-600" />;
  if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />;
  if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />;
  return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>;
}

export default function CallacyVsNuma() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs. Numa: AI Phone Agent Comparison (2026)",
    description:
      "Comparing Callacy and Numa? See how Callacy's general-purpose front desk with published pricing compares to Numa's dealership-specific voice and messaging platform.",
    canonical: "https://callacy.com/comparison/callacy-vs-numa",
  });

  // Callacy shown at its $89 Starter tier; Numa's pricing is quote-only, so it
  // can't be estimated at any volume.
  const callacyCost = "89";

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="callacy-numa-page min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" />
              <span>Callacy vs Numa</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Numa:</span>
              <span className="block text-brand-600">A General Front Desk vs a Dealership Specialist</span>
            </h1>

            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>

            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Numa is built around a specific use case: automotive dealerships, with voice and messaging working
              together inside dealership-specific workflows. Callacy is built for general small and mid-sized
              businesses that need calls answered, leads qualified, appointments booked, and quotes or invoices
              generated, without requiring specialized dealership systems. This comparison is less about which product
              is universally better and more about which one fits your actual operation.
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
              <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-numa" title="Callacy vs Numa" />
              <SharePost compact url="https://callacy.com/comparison/callacy-vs-numa" title="Callacy vs Numa" heading="Share this page" />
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
                    <span className="px-3 py-2">Numa</span>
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
                    Our editorial team compared Numa's stated dealership-focused positioning against Callacy's
                    published pricing and general-business front-desk functionality. Callacy stands out for pricing
                    transparency and quick setup across many industries. Numa's strength is its dealership-specific
                    workflow integration for automotive businesses.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── DIRECT ANSWER ────────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Numa" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>This comparison comes down to fit more than features. Numa is positioned specifically around automotive dealership customer communication, combining voice and messaging inside dealership-specific workflows. Callacy is a general-purpose AI front desk built for small businesses across trades, healthcare, real estate, and similar service industries, with published pricing you can compare before talking to sales.</p>
          <p><b className="text-gray-900 dark:text-white">Callacy is generally better</b> for businesses outside the automotive dealership space that want a phone agent handling answering, booking, quoting, and invoicing, with pricing published upfront.</p>
          <p><b className="text-gray-900 dark:text-white">Numa may be worth evaluating</b> directly if you specifically run an automotive dealership and need compatibility with dealership management systems as a core requirement.</p>
          <p>The right choice depends heavily on whether your business is a dealership with dealership-specific software needs, or a general small business needing a versatile front desk.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <BestForCard tone="callacy" title="Callacy is best for:" items={CALLACY_BEST} />
          <BestForCard tone="other" title="Numa may be worth considering if:" items={OTHER_BEST} />
        </div>
      </Section>

      {/* ── AT A GLANCE ──────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Numa" />
        <div className="grid gap-5 md:grid-cols-2">
          <GlanceCard tone="callacy" badge="General-purpose front desk" name="Callacy — A Front Desk Built for General Small Business Use"
            intro="Callacy answers calls with natural conversation, qualifies leads, books appointments, and can generate a quote or invoice directly from the call, with published pricing across industries from trades to healthcare to real estate."
            items={CALLACY_HIGHLIGHTS} />
          <GlanceCard tone="other" badge="Dealership platform" name="Numa — Voice and Messaging for Automotive Dealerships"
            intro="Numa combines voice and messaging inside dealership-specific customer service workflows, positioned as a foundational communication layer for automotive dealership operations."
            items={OTHER_HIGHLIGHTS} />
        </div>
      </Section>

      {/* ── WHAT IS CALLACY ──────────────────────────────────────────────── */}
      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Business owners across very different industries kept describing the same problem to the Callacy team. A plumber loses jobs he can't answer on a job site. A dental office watches calls go to voicemail during a full day. A solo attorney misses weekend intake requests. None of these businesses run dealership software, but all of them lose revenue the same way: a call that never gets picked up.</p>
          <p>Callacy answers with natural, context-aware conversation rather than a script or menu, then moves the interaction forward. It qualifies the caller, books the appointment into your calendar, and can build a quote or invoice from what was discussed, all inside the same call rather than as separate follow-up steps.</p>
          <p>Its Natural Language Workflow Automation lets a business describe a process in plain English, such as how a missed call should be followed up, and Callacy turns that into a live, multi-step workflow covering calls, scheduling, follow-ups, and CRM updates. No developer is required to build it.</p>
          <p>Setup typically takes about 30 minutes using a guided prompt generator, and most businesses are live the same day, regardless of industry. Agencies can also access a white-label option at the Enterprise tier to offer the platform under their own brand.</p>
        </div>
        <SuitedList title="Callacy is best suited for:" items={CALLACY_SUITED} tone="callacy" />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Callacy is built as a general-purpose front desk, so it's worth being direct about where a specialized platform like Numa is the more appropriate tool.</p>
        <div className="mt-5 space-y-3">
          <MiniPoint n={1} title="Not built for dealership management system integration" body="Callacy doesn't specialize in automotive dealership workflows or claim compatibility with dealership-specific software. A dealership needing that exact integration should evaluate Numa or a comparable specialized product directly." />
          <MiniPoint n={2} title="Not positioned as a unified voice-and-messaging platform for one vertical" body="Numa's product is built specifically around combining voice and messaging inside dealership customer service. Callacy's messaging capabilities are part of its general workflow automation rather than a dealership-specific communication suite." />
        </div>
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is a strong fit for general small businesses across many industries. It's not the right choice for an automotive dealership whose purchase decision depends on dealership-system compatibility.</p>
      </Section>

      {/* ── WHAT IS NUMA ─────────────────────────────────────────────────── */}
      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Numa?" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Numa is positioned around automotive dealership customer communication, presenting voice as a foundational part of its product alongside messaging rather than as a secondary feature. It's built to work inside dealership-specific workflows rather than as a general small-business receptionist.</p>
          <p>Publicly available information on Numa doesn't include a published price range. Businesses evaluating Numa would need to request a quote covering their specific locations, usage, integrations, onboarding, and support terms, since these vary based on the scope of a dealership's needs.</p>
          <p>For dealerships evaluating Numa, the useful questions are practical ones: whether it supports the dealership systems already in use, which voice, messaging, scheduling, and follow-up capabilities are included in a quoted scope, what onboarding and support terms apply, and how customer data, recordings, and message history are handled.</p>
        </div>
        <SuitedList title="Numa is best suited for:" items={OTHER_SUITED} tone="other" />
        <BuyerNote>Numa's pricing is not publicly disclosed. Request a written quote covering recurring charges, usage limits, setup fees, included locations, integration costs, and contract terms before comparing it against any published alternative.</BuyerNote>

        <h3 className="mt-10 font-display text-xl font-bold tracking-tight">Limitations of Numa (Based on Publicly Available Information)</h3>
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
        <p className="mt-5 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Numa can be a strong fit for automotive dealerships with the right system compatibility and budget for a custom quote. It's not built to serve as a general small-business front desk outside that specific vertical.</p>
      </Section>

      {/* ── QUICK-SCAN CHECKLIST ─────────────────────────────────────────── */}
      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Numa" />
        <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-gray-950 text-white dark:bg-white dark:text-black">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 text-center font-semibold">Callacy</th>
                <th className="px-4 py-3 text-center font-semibold">Numa</th>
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
                <th className="px-4 py-3 font-semibold">Numa</th>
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
            The comparison between Callacy and Numa isn't really about which product is more capable; it's about which
            one was built for your business. Numa's strength is depth within one vertical. Its voice and messaging
            tools are designed specifically around dealership customer service workflows, and that specialization
            matters if you run a dealership with systems Numa is compatible with. Callacy's strength is breadth and
            transparency. It's built to work across trades, healthcare, real estate, and other general service
            industries, with published pricing and included quoting, invoicing, and workflow automation that don't
            require a custom scope to access. A dealership with dealership-specific requirements should evaluate Numa
            directly. Nearly every other small business will find Callacy the more directly comparable option.
          </p>
        </div>
      </Section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Published Tiers vs a Custom Quote" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { t: "Callacy's Tiers Are Fully Published", d: "From pay-as-you-go through Enterprise, Callacy lists exact monthly prices, minute allowances, and overage rates, so a business can estimate its real cost before signing up." },
            { t: "Numa's Pricing Requires a Written Quote", d: "No starting price or fee structure is published for Numa. Comparing costs means requesting a quote that covers your specific locations, usage, integrations, and support needs." },
            { t: "Compare Complete Scope, Not Just a Starting Number", d: "Two plans aren't truly comparable unless they cover the same channels, usage limits, integrations, onboarding, and support. Ask for a full written total from any vendor before deciding." },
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
                <th className="px-4 py-3 font-semibold">Numa Model</th>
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
                <span className="font-bold text-gray-900 dark:text-white">Numa (Est)</span>
                <span className="rounded bg-gray-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">Not disclosed</span>
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-gray-800 dark:text-gray-200">N/A<span className="text-sm font-medium text-gray-400"> — quote required</span></p>
              <dl className="mt-3 space-y-2 text-xs leading-relaxed">
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Model</dt><dd className="text-gray-700 dark:text-gray-300">Custom quote, not publicly disclosed</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Monthly Cost</dt><dd className="text-gray-700 dark:text-gray-300">Unknown, requires a written quote scoped to your dealership</dd></div>
                <div><dt className="font-semibold text-gray-500 dark:text-gray-400">Note</dt><dd className="text-gray-700 dark:text-gray-300">No published data available to estimate cost without contacting Numa directly.</dd></div>
              </dl>
            </div>
          </div>
          <p className="mt-4 text-[11px] text-gray-400">Estimates modeled from publicly available pricing as of mid-2026 for budgeting purposes only. Numa's pricing is not publicly available and cannot be estimated. Verify current rates with each provider.</p>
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
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk Built for Your Business, Not Just One Industry?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Numa is built specifically for automotive dealerships, with pricing available only through a custom quote.
            Callacy is a general-purpose AI front desk that works across trades, healthcare, real estate, and beyond,
            with published pricing and quoting, invoicing, and workflow automation included from the start.
          </p>
          <div className="mx-auto mt-6 grid max-w-md gap-2 text-left text-sm text-white/90">
            {["Published pricing from pay-as-you-go through Enterprise", "Quote, invoice, and appointment automation included across plans", "Natural Language Workflow Automation, no developer required", "Works across industries, not built around one vertical", "About 30 minutes to get set up and live"].map((x) => (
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
        <SectionHead eyebrow="FAQs" title="Callacy vs Numa: FAQs" />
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
        <SectionHead eyebrow="Final Verdict" title="A General Front Desk vs a Dealership Specialist" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>Callacy and Numa aren't really competing for the same buyer. Numa is purpose-built for automotive dealerships, combining voice and messaging inside dealership-specific workflows, with pricing scoped through a direct quote. Callacy is a general-purpose AI front desk that works across trades, healthcare, real estate, and other service industries, with published pricing and quoting, invoicing, and workflow automation included from day one.</p>
          <p>Choose Callacy if you're not an automotive dealership and want a versatile front desk with transparent, published pricing. Choose Numa if you specifically run a dealership and need voice and messaging built around dealership management system compatibility.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The simplest test: if your business isn't an automotive dealership, Numa's core positioning likely isn't built for you. If it is, verify system compatibility and request a full written quote before comparing costs.</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-brand-200 bg-brand-50/40 p-5 dark:border-brand-900/40 dark:bg-brand-950/20">
            <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><ShieldCheck className="h-5 w-5" /> Callacy</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best general-purpose front desk with published pricing across industries.</p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950">
            <p className="flex items-center gap-2 font-bold text-gray-800 dark:text-gray-200"><UserCheck className="h-5 w-5" /> Numa</p>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Best for automotive dealerships needing dealership-specific voice and messaging workflows.</p>
          </div>
        </div>
      </Section>

      {/* ── OTHER COMPARISONS ────────────────────────────────────────────── */}
      <OtherComparisons current="callacy-vs-numa" />

      {/* ── DISCLOSURE ───────────────────────────────────────────────────── */}
      <section className="bg-white px-4 py-8 dark:bg-black">
        <div className="mx-auto max-w-5xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-gray-500">
            <span>{PUBLISHED} · {AUTHOR}</span>
            <a href="/comparison" className="font-semibold text-brand-600 hover:text-brand-700">← Back to Comparisons</a>
          </div>
          <p className="border-t border-gray-100 pt-4 text-[10px] leading-relaxed text-gray-400 dark:border-gray-900">
            Pricing and features reflect publicly available information as of mid-2026 and may change. Numa's pricing
            is not publicly disclosed; details attributed to Numa reflect its public positioning only. This comparison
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
