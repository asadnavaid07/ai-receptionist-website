import { useState, type ReactNode } from "react";
import { Check, ChevronDown, DollarSign, Minus, Scale, ShieldCheck, Sparkles, UserCheck, X, Zap } from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import ExploreAISummary from "@/components/blog/ExploreAISummary";
import SharePost from "@/components/blog/SharePost";
import { useSEO } from "@/lib/seo";
import OtherComparisons from "./other-comparisons";

const PUBLISHED = "21 July 2026";
const AUTHOR = "Callacy Editorial";

const SCORE_ROWS = [
  ["Model", "Complete AI front desk", "Full AI business phone system"],
  ["Billing", "Published minute-based tiers, no per-user cost", "Per-user monthly pricing"],
  ["Setup", "About 30 minutes", "Requires phone system migration"],
];

const CHECKLIST = [
  ["Works With Existing Phone Number", "yes", "Requires system migration"],
  ["Per-User Pricing", "Not required", "yes (14€/user/month)"],
  ["Appointment Booking", "yes (included)", "yes (Business plan only)"],
  ["Quote & Invoice Automation", "yes (included)", "Not publicly confirmed"],
  ["Natural Language Workflow Builder", "yes", "Not publicly confirmed"],
  ["HIPAA Compliance", "Not disclosed", "Not advertised"],
  ["Bilingual Support", "Configurable", "English and French only"],
  ["CRM Integration", "yes (Professional tier+)", "Native HubSpot, QuickBooks"],
  ["International Calling", "Not core to product", "yes (90+ countries)"],
  ["Starting price", "$89/month (Starter, 500 min)", "~$15 USD/user/month (Business, AI included)"],
];

const SIDE_BY_SIDE = [
  ["Core Product", "Dedicated AI front desk layered onto your existing number", "Full phone system with AI as one feature", "Depends on whether you're replacing or adding"],
  ["Pricing Structure", "Minute-based, cost tied to actual usage", "Per-user, cost tied to headcount", "Callacy for small teams with high call volume"],
  ["Quote & Invoice Automation", "Included natively across plans", "Not publicly confirmed", "Callacy for call-to-quote workflows"],
  ["Workflow Automation", "Natural language builder, no developer needed", "Not publicly confirmed", "Callacy for hands-off automation"],
  ["Unified Calling & SMS", "Not the core product", "Unlimited, bundled into every seat", "Allo for teams wanting one unified dialer"],
  ["International Reach", "Not built around this", "90+ countries included", "Allo for businesses calling internationally"],
  ["CRM Depth", "General integrations, Professional tier+", "Native HubSpot, QuickBooks", "Allo for teams standardized on those tools"],
  ["Bilingual Coverage", "Configurable, case by case", "English and French only", "Depends on your caller base's actual language"],
];

const PRICING_ROWS = [
  ["Entry-level option", "$0.25/min pay-as-you-go (1 month free, capped at 90 min)", "14€/user/month (~$15 USD), Business plan required for AI"],
  ["Pricing basis", "Minutes used", "Number of users on the platform"],
  ["Mid-tier pricing", "$89/month, 500 minutes included", "Scales linearly per additional seat added"],
  ["Additional fees", "Overage at $0.12–$0.10/min", "10DLC registration fee, 24€"],
  ["Best value fit", "Small teams or solo operators wanting AI answering without a phone system change", "Teams ready to consolidate calling, SMS, and AI under one platform"],
];

const FAQS = [
  ["Do I need to switch phone systems to use Callacy?", "No, Callacy works alongside your existing business phone number. Allo, by contrast, is built as a full phone system replacement."],
  ["Does Allo's cheaper Starter plan include AI answering?", "No, Allo's AI Receptionist feature is only available on the Business plan. The Starter plan covers basic phone functionality without it."],
  ["Is Callacy's pricing per user like Allo's?", "No, Callacy's pricing is based on minutes used, not the number of users on your team, which can be more predictable for small teams with high call volume."],
  ["Is Allo HIPAA compliant?", "No, Allo doesn't advertise HIPAA compliance. Callacy's HIPAA status also isn't publicly confirmed, so healthcare-adjacent businesses should verify directly with either provider."],
  ["Does Callacy support French like Allo?", "Callacy's language handling is configurable but not confirmed at the same breadth as Allo's English and French support. Neither publicly confirms Spanish support at the same level Allo covers French."],
  ["Can Callacy generate quotes and invoices during a call?", "Yes, quote and invoice automation is included across Callacy's plans, generated from information gathered on the call itself."],
  ["How accurate is the pricing in this comparison?", "Callacy's figures reflect its publicly published pricing as of mid-2026. Allo's figures reflect publicly available plan information and should be confirmed directly with the provider."],
];

export default function CallacyVsAllo() {
  const [monthlyCalls, setMonthlyCalls] = useState(150);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const callacyCost = 89;
  const alloCost = 45;

  useSEO({
    title: "Callacy vs. Allo: AI Receptionist Comparison & Pricing",
    description: "Callacy vs Allo compared: pricing, features, HIPAA, languages & setup. See why Callacy's minute-based AI front desk beats Allo's per-user phone system.",
    canonical: "https://callacy.com/comparison/callacy-vs-allo",
  });

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-[#171717] antialiased selection:bg-brand-500 selection:text-white dark:bg-black dark:text-white">
      <PublicHeader />

      <section className="relative overflow-hidden border-b border-gray-100 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] px-4 pb-20 pt-28 dark:border-gray-900 dark:bg-none">
        <div className="pointer-events-none absolute left-1/2 top-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100/30 blur-3xl" />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-800 shadow-sm">
              <Sparkles className="h-3 w-3 text-brand-600" /> Callacy vs Allo
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block text-gray-900 dark:text-white">Callacy vs. Allo:</span>
              <span className="block text-brand-600">AI Receptionist Comparison & Pricing</span>
            </h1>
            <p className="font-mono text-sm text-gray-500">{PUBLISHED} · By {AUTHOR}</p>
            <p className="max-w-2xl text-base font-light leading-relaxed text-gray-600 dark:text-gray-300 sm:text-lg">
              Allo is a full business phone system, with unlimited calling, SMS, desktop and mobile apps, and an AI receptionist bundled in as one feature among many. Callacy is a different kind of product. It's a complete AI front desk built to answer, qualify, book, and quote, without asking a business to replace its phone system or pay per seat to get there.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button onClick={() => scrollTo("comparison-table")} className="rounded-lg bg-brand-600 px-6 py-3 font-bold text-white shadow-md shadow-brand-200 transition hover:-translate-y-0.5 hover:bg-brand-700">Compare features</button>
              <button onClick={() => scrollTo("pricing-section")} className="rounded-lg border border-gray-200 bg-white px-6 py-3 font-bold text-gray-800 transition hover:border-brand-200 hover:text-brand-700 dark:border-gray-800 dark:bg-gray-950 dark:text-white">Compare pricing</button>
            </div>
             <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <ExploreAISummary compact url="https://callacy.com/comparison/callacy-vs-allo" title="Callacy vs Allo" />
                <SharePost compact url="https://callacy.com/comparison/callacy-vs-allo" title="Callacy vs Allo" heading="Share this page" />
              </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {["Dedicated Front Desk vs Full Phone System", "Per-User vs Minute-Based Pricing", "HIPAA & Language Coverage", "Real Cost of AI Answering"].map((x) => <span key={x} className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300">{x}</span>)}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xl shadow-gray-200/60 dark:border-gray-800 dark:bg-gray-950 dark:shadow-none">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-600">Head-to-head score</p>
              <div className="mt-5 overflow-hidden rounded-xl border border-gray-100 dark:border-gray-800">
                <div className="grid grid-cols-3 bg-gray-50 px-3 py-3 text-xs font-bold dark:bg-gray-900"><span /><span className="text-brand-600">Callacy</span><span>Allo</span></div>
                {SCORE_ROWS.map(([label, callacy, allo]) => <div key={label} className="grid grid-cols-3 gap-2 border-t border-gray-100 px-3 py-3 text-xs dark:border-gray-800"><b>{label}</b><span>{callacy}</span><span className="text-gray-500">{allo}</span></div>)}
              </div>
              <div className="mt-5 rounded-xl bg-brand-50 p-4 text-sm leading-relaxed text-gray-700 dark:bg-brand-950/20 dark:text-gray-300">
                <p className="flex items-center gap-2 font-bold text-brand-700 dark:text-brand-400"><Scale className="h-4 w-4" /> Review Highlights</p>
                <p className="mt-2">Our editorial team compared Allo's per-user phone system pricing against Callacy's minute-based tiers and included front-desk functionality. Callacy stands out for businesses that don't want to replace their phone system just to get AI answering. Allo's strength is unified calling, SMS, and team collaboration for teams ready to switch phone providers entirely.</p>
              </div>
             
            </div>
          </div>
        </div>
      </section>

      <Section>
        <SectionHead eyebrow="Direct Answer" title="Callacy vs Allo" />
        <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          <p>The real question is whether you want to replace your phone system or add AI on top of what you already have. Allo bundles unlimited calling, SMS, shared numbers, and desktop and mobile apps into one per-user platform, with AI receptionist as a single feature inside that package. Callacy is purpose-built as an AI front desk, priced by the minute, that works without requiring a business to migrate its phone infrastructure at all.</p>
          <p>Callacy is generally better for businesses that already have a phone number and just want AI to answer, qualify, and book, without switching providers or paying per user for calling and texting features they may never touch.</p>
          <p>Allo may be worth considering for teams ready to consolidate calling, texting, and AI receptionist into a single platform, particularly those needing international coverage.</p>
          <p className="font-semibold text-gray-900 dark:text-white">The right question isn't which product is better; it's whether your problem is “our calls need better answering” or “we need an entirely new phone system.”</p>
        </div>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <BestFor title="Callacy is best for:" tone="callacy" items={["Businesses keeping their existing number and phone setup", "Teams that don't want per-user costs scaling their bill as headcount grows", "Owners who want quoting and invoicing generated from the call itself"]} />
          <BestFor title="Allo is best for:" tone="other" items={["Teams ready to replace their entire business phone system", "Businesses needing unlimited international calling to 90+ countries", "Companies wanting native HubSpot or QuickBooks integration"]} />
        </div>
      </Section>

      <Section tinted>
        <SectionHead eyebrow="At a Glance" title="Callacy vs Allo" />
        <div className="grid gap-5 md:grid-cols-2">
          <Glance tone="callacy" name="Callacy — An AI Front Desk, Not a Phone System Replacement" intro="Callacy answers with natural conversation, qualifies the caller, books the appointment, and can build a quote or invoice from the call, working alongside your existing phone number instead of replacing it." items={["No per-user pricing; cost doesn't scale with team size", "Quote and invoice automation included across plans", "Natural Language Workflow Automation for follow-ups and CRM updates", "Published pricing from pay-as-you-go through Enterprise", "White-label option for agencies at the Enterprise tier"]} />
          <Glance tone="other" name="Allo — A Full AI Business Phone System" intro="Allo replaces a business's phone system entirely, bundling unlimited calling, business SMS, desktop and mobile apps, and AI receptionist into one per-user platform." items={["Per-user pricing at roughly 14€/month (~$15 USD)", "Unlimited national calling plus international coverage to 90+ countries", "Native HubSpot and QuickBooks integrations", "English and French language support", "Shared phone numbers for team-based call handling"]} />
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Overview" title="What is Callacy?" />
        <TextBlock paragraphs={[
          "Business owners across very different industries kept describing the same frustration. A plumber loses jobs he can't answer on a job site. A dental office watches calls go to voicemail during a fully booked day. A solo attorney misses weekend intake requests. None of them needed a new phone system; they needed the calls they were already getting answered properly.",
          "Callacy answers with natural, context-aware conversation rather than a script or menu. It qualifies the caller, books the appointment directly into the calendar, and can generate a quote or invoice from what was discussed, all inside that same call. That's the front-desk part most answering tools stop short of.",
          "Its Natural Language Workflow Automation lets a business describe a process in plain English, like what should happen after a missed call, and Callacy turns that into a live, multi-step workflow covering calls, scheduling, follow-ups, and CRM updates. No developer is required to build it.",
          "Setup typically takes about 30 minutes using a guided prompt generator, and most businesses go live the same day without touching their existing phone provider. Agencies can also access a white-label option at the Enterprise tier.",
        ]} />
        <Suited title="Callacy is best suited for:" items={["Businesses that want to keep their current phone number and setup", "Teams that don't want per-user costs scaling with headcount", "Owners who want quoting and invoicing handled inside the call", "Companies wanting workflow automation without a developer", "Agencies wanting a white-label phone AI product for their clients"]} />
        <BuyerNote>Confirm current plan minute allowances and overage rates directly on Callacy's pricing page, since specific numbers can be refined over time.</BuyerNote>
        <h3 className="mt-9 font-display text-xl font-bold">Where Callacy May Not Fit</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Callacy is built as a dedicated front desk layered onto your existing setup, so it's worth being clear about where a full phone system replacement like Allo might genuinely be the better call.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Mini n={1} title="Not built to replace your entire phone system" body="Allo bundles unlimited calling, SMS, and desktop and mobile calling apps into one platform. Callacy focuses on AI call answering and doesn't aim to replace your team's day-to-day dialer or messaging app." />
          <Mini n={2} title="No native HubSpot or QuickBooks integration confirmed" body="Allo connects natively with HubSpot and QuickBooks. Callacy's CRM integration is available at the Professional tier and above through general connections, which may not match that specific native depth." />
        </div>
        <p className="mt-5 font-semibold text-gray-900 dark:text-white">Callacy is a strong fit for businesses that want AI answering without switching phone providers. It's not built to replace a full business phone system with unified calling, SMS, and desktop apps.</p>
      </Section>

      <Section tinted>
        <SectionHead eyebrow="Overview" title="What is Allo?" />
        <TextBlock paragraphs={[
          "Allo is a complete AI business phone system, combining unlimited national calling, business SMS, desktop and mobile apps, and an AI receptionist feature into a single per-user platform. It's positioned less as an add-on and more as a full replacement for a business's existing phone infrastructure.",
          "Pricing runs at roughly 14€ per user per month (about $15 USD) on the Business plan, which is required to access the AI Receptionist feature alongside unlimited calling and international coverage to over 90 countries. A separate, cheaper Starter plan exists for basic phone functionality but doesn't include AI Receptionist at all. 10DLC registration, required for US business texting compliance, costs an additional 24€.",
          "Allo supports English and French, with native integrations for HubSpot and QuickBooks, plus shared phone numbers for teams handling the same line collaboratively. HIPAA compliance isn't advertised, so healthcare-adjacent businesses should confirm directly before relying on it for anything involving protected health information.",
        ]} />
        <Suited title="Allo is best suited for:" items={["Teams ready to replace their entire business phone system", "Businesses needing unlimited international calling to 90+ countries", "Companies wanting native HubSpot or QuickBooks integration", "Teams needing shared numbers for collaborative call handling", "Businesses serving French-speaking customers alongside English"]} />
        <BuyerNote>Verify Allo's current per-user pricing, 10DLC registration costs, and which plan tier includes AI Receptionist directly with the provider, since plan structures can change.</BuyerNote>
        <h3 className="mt-9 font-display text-xl font-bold">Limitations of Allo</h3>
        <div className="mt-5 grid gap-4">
          <Limitation n={1} title="AI Receptionist requires the pricier Business plan" body="Allo's cheaper Starter plan covers basic phone functionality but excludes AI Receptionist entirely. Getting AI call answering means committing every user to the Business tier." example="A five-person team that only wants AI answering on its main line still pays the Business-tier rate across all five seats to access the feature at all." takeaway="The advertised entry price doesn't reflect what it actually costs to get AI answering running for a team." />
          <Limitation n={2} title="Per-user pricing scales with headcount, not call volume" body="Allo's cost grows with the number of users on the platform rather than the number of calls answered, which can make it costly for small teams fielding high call volume, or wasteful for larger teams with light phone usage." example="A five-person team paying per seat may be funding AI receptionist access for people who rarely touch the phone at all." takeaway="Businesses should map their real usage pattern against per-user pricing before assuming it's the cheaper model." />
          <Limitation n={3} title="No HIPAA compliance, and language support stops at French" body="Allo doesn't advertise HIPAA compliance, and its language coverage extends to English and French rather than Spanish, which may not match a US business's actual caller base or regulatory needs." example="A healthcare-adjacent business, or one serving Spanish-speaking callers, would need to look elsewhere or confirm workarounds directly." takeaway="These gaps matter most for US-based businesses with bilingual Spanish-speaking callers or compliance requirements." />
        </div>
        <p className="mt-5 font-semibold text-gray-900 dark:text-white">Allo can be a strong fit for teams ready to consolidate their entire phone system into one platform. It becomes a harder case for businesses that just want AI answering added to what they already have, without a per-user cost or a full system migration.</p>
      </Section>

      <Section id="comparison-table">
        <SectionHead eyebrow="Feature Matrix" title="Quick-Scan Checklist: Callacy vs Allo" />
        <ComparisonTable headers={["Feature", "Callacy", "Allo"]} rows={CHECKLIST} matrix />
        <p className="mt-3 text-[11px] text-gray-400">✓ Included · Partial/Limited · Not disclosed. Pricing and feature details reflect publicly available information as of mid-2026. Verify current details with each provider.</p>
      </Section>

      <Section tinted>
        <SectionHead eyebrow="Side-by-Side" title="Side-by-Side Comparison" />
        <ComparisonTable headers={["Category", "Callacy", "Allo", "Better Fit"]} rows={SIDE_BY_SIDE} />
        <div className="mt-6 rounded-2xl border border-brand-100 bg-white p-6 dark:border-brand-900/40 dark:bg-gray-950">
          <h3 className="font-display text-lg font-bold">Expert Matrix Analysis</h3>
          <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">Allo's real strength is consolidation. For a team ready to replace its phone system entirely, getting unlimited calling, SMS, desktop apps, and AI receptionist under one per-user price is genuinely convenient, especially for businesses with international call volume or a French-speaking customer base. The tradeoff is structural: AI answering only exists on the pricier Business tier, and the cost multiplies with every seat added, regardless of how many people actually handle calls. Callacy takes the opposite approach, working alongside the phone number a business already has, with pricing tied to minutes used rather than seats filled. Teams wanting one unified phone platform will likely lean toward Allo. Businesses that just want their calls answered better, without a system migration or a bill that grows with headcount, will typically find Callacy the more direct fit.</p>
        </div>
      </Section>

      <Section id="pricing-section">
        <SectionHead eyebrow="Pricing" title="Pricing Comparison: Minute-Based Front Desk vs Per-Seat Phone System" icon={<DollarSign className="h-5 w-5" />} />
        <div className="grid gap-4 md:grid-cols-3">
          <Mini n={1} title="The AI Feature Isn't on Allo's Cheapest Plan" body="Allo's Starter plan is priced lower, but AI Receptionist only exists on the Business tier. The real starting cost for AI answering is the Business per-user rate, not the advertised entry price." />
          <Mini n={2} title="Per-User Costs Multiply With Team Size, Not Call Volume" body="A five-person team on Allo pays five times the per-user rate regardless of how many of them actually answer calls, while Callacy's cost is tied to minutes actually used." />
          <Mini n={3} title="Factor In Add-On Fees Before Comparing Totals" body="Allo's 24€ 10DLC registration fee and Callacy's per-minute overage rates both change the real monthly total. Confirm current numbers directly on each pricing page before deciding." />
        </div>
        <div className="mt-6"><ComparisonTable headers={["Pricing Factor", "Callacy Model", "Allo Model"]} rows={PRICING_ROWS} /></div>
        <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-400">“Pricing changes frequently. Always verify current pricing on each provider's official website before making a purchase decision.”</p>

        <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-600">Interactive Cost Estimator</p>
          <h3 className="mt-1 font-display text-xl font-bold">Estimated Monthly Cost by Call Volume</h3>
          <p className="mt-2 text-sm text-gray-500">Drag the slider to compare projected costs at different call volumes.</p>
          <label className="mt-6 block text-sm font-semibold">Inbound Calls: <span className="text-brand-600">{monthlyCalls} calls/month</span></label>
          <input type="range" min="25" max="500" step="25" value={monthlyCalls} onChange={(e) => setMonthlyCalls(Number(e.target.value))} className="mt-3 w-full accent-brand-600" />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <CostCard name="Callacy (Est)" cost={callacyCost} model="Minute-based tiered plan" note="Starter tier includes quoting and invoicing automation by default" />
            <CostCard name="Allo (Est)" cost={alloCost} model="Per-user phone system, Business tier" note={`Cost scales with team size, not with how many of those ${monthlyCalls} calls each person actually handles`} other />
          </div>
          <p className="mt-4 text-[11px] text-gray-400">Estimates modeled from publicly available pricing as of mid-2026 for budgeting purposes only. Verify current rates with each provider.</p>
        </div>
      </Section>

      <Section tinted>
        <SectionHead eyebrow="Decision Guide" title="Which One Should Your Business Choose?" />
        <div className="grid gap-5 md:grid-cols-2">
          <Decision title="Choose Callacy if you want to keep your existing phone setup" body="You don't want to migrate your entire phone system just to get AI answering." items={["You already have a business number you want to keep", "You don't want per-user pricing scaling your bill", "You want quoting and invoicing generated during the call"]} />
          <Decision title="Choose Callacy if your team size doesn't match your call volume" body="Per-user pricing doesn't make sense if most of your team rarely touches the phone." items={["A small number of people actually handle calls", "You want pricing tied to usage, not headcount", "You're an agency interested in a white-label option"]} />
          <Decision title="Choose Allo if you're ready to replace your phone system" body="You want one platform for calling, texting, and AI receptionist together." items={["Your team needs unified desktop and mobile calling apps", "You want unlimited calling and SMS bundled together", "Native HubSpot or QuickBooks integration matters to your stack"]} other />
          <Decision title="Choose Allo if international calling is a core need" body="You regularly call or receive calls from customers outside the US." items={["You need calling coverage across 90+ countries", "English and French language support fits your caller base", "Shared numbers for team-based call handling matter to your workflow"]} other />
        </div>
      </Section>

      <Section>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-red-500 to-pink-600 p-8 text-center md:p-14">
          <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">Ready for a Front Desk That Doesn't Require Switching Phone Systems?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">Allo bundles a full phone system with AI receptionist as one feature, but it means replacing your existing setup and paying per user to get there. Callacy works alongside the phone number you already have, answering, qualifying, booking, and quoting, all at published, minute-based pricing that doesn't scale with team size.</p>
          <div className="mx-auto mt-6 grid max-w-xl gap-2 text-left text-sm text-white/90">
            {["Works with your existing phone number, no system migration", "No per-user pricing, regardless of team size", "Quote, invoice, and appointment automation included across plans", "About 30 minutes to get set up and live", "White-label option available for agencies"].map((x) => <span key={x} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0" /> {x}</span>)}
          </div>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white px-6 py-3 font-bold text-brand-700 shadow-lg transition hover:bg-white/90">Get Started with Callacy</a>
            <a href="/pricing" className="rounded-lg border border-white/50 bg-white/15 px-6 py-3 font-bold text-white backdrop-blur-sm transition hover:bg-white/25">View Callacy Pricing</a>
          </div>
        </div>
      </Section>

      <Section tinted>
        <SectionHead eyebrow="FAQs" title="Callacy vs Allo: FAQs" />
        <div className="space-y-3">
          {FAQS.map(([q, a], i) => <div key={q} className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
            <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"><span className="text-sm font-semibold">{q}</span><ChevronDown className={`h-4 w-4 shrink-0 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} /></button>
            {openFaq === i && <p className="border-t border-gray-100 px-5 py-4 text-sm leading-relaxed text-gray-600 dark:border-gray-800 dark:text-gray-400">{a}</p>}
          </div>)}
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Final Verdict" title="A Dedicated Front Desk vs a Full Phone System Replacement" />
        <TextBlock paragraphs={[
          "Callacy and Allo solve related but different problems. Allo replaces your entire phone system, bundling unlimited calling, SMS, and AI receptionist into one per-user platform, ideal for teams ready to consolidate everything under one vendor. Callacy is a dedicated AI front desk that works alongside the phone number you already have, priced by minutes used rather than seats filled, built to answer, qualify, book, and quote without requiring a system migration.",
          "Choose Callacy when you want AI answering added to your existing setup without per-user costs or a phone system change. Choose Allo when you're ready to consolidate calling, texting, and AI receptionist into a single unified platform.",
          "The simplest test: if the plan is to keep your current phone number and just want the calls handled better, Callacy fits directly. If you're open to replacing your phone system entirely, weigh Allo's bundle against your team's actual usage, not just its per-seat price.",
        ]} />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Verdict icon={<ShieldCheck className="h-5 w-5" />} name="Callacy" text="Best dedicated AI front desk that works without a phone system change" callacy />
          <Verdict icon={<UserCheck className="h-5 w-5" />} name="Allo" text="Best for teams ready to replace their phone system with a unified AI-powered platform" />
        </div>
      </Section>

      <OtherComparisons current="callacy-vs-allo" />
      <section className="bg-white px-4 py-8 dark:bg-black"><div className="mx-auto max-w-5xl space-y-4"><div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-gray-500"><span>{PUBLISHED} · {AUTHOR}</span><a href="/comparison" className="font-semibold text-brand-600 hover:text-brand-700">← Back to Comparisons</a></div><p className="border-t border-gray-100 pt-4 text-[10px] leading-relaxed text-gray-400 dark:border-gray-900">Pricing and features reflect publicly available information as of mid-2026 and may change. This comparison is for informational purposes only — verify current rates and terms directly with each provider before purchasing. All trademarks belong to their respective owners.</p></div></section>
      <PublicFooter />
    </div>
  );
}

function Section({ children, tinted, id }: { children: ReactNode; tinted?: boolean; id?: string }) { return <section id={id} className={`scroll-mt-24 px-4 py-16 ${tinted ? "border-y border-gray-100 bg-gray-50/70 dark:border-gray-900 dark:bg-gray-950" : ""}`}><div className="mx-auto max-w-5xl">{children}</div></section>; }
function SectionHead({ eyebrow, title, icon }: { eyebrow: string; title: string; icon?: ReactNode }) { return <div className="mb-8"><span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-600">{eyebrow}</span><h2 className="mt-1 flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{icon && <span className="text-brand-600">{icon}</span>}{title}</h2></div>; }
function TextBlock({ paragraphs }: { paragraphs: string[] }) { return <div className="space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">{paragraphs.map((p) => <p key={p}>{p}</p>)}</div>; }
function BestFor({ title, items, tone }: { title: string; items: string[]; tone: "callacy" | "other" }) { return <div className={`rounded-2xl border p-6 ${tone === "callacy" ? "border-brand-200 bg-brand-50/40 dark:border-brand-900/40 dark:bg-brand-950/20" : "border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950"}`}><h3 className="font-bold">{title}</h3><List items={items} callacy={tone === "callacy"} /></div>; }
function Glance({ tone, name, intro, items }: { tone: "callacy" | "other"; name: string; intro: string; items: string[] }) { return <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950"><span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase ${tone === "callacy" ? "bg-brand-50 text-brand-700" : "bg-gray-100 text-gray-600"}`}>{tone === "callacy" ? <Zap className="h-3 w-3" /> : <UserCheck className="h-3 w-3" />}{tone === "callacy" ? "AI front desk" : "Business phone system"}</span><h3 className="mt-3 font-display text-lg font-bold">{name}</h3><p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{intro}</p><p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-gray-400">Key highlights</p><List items={items} callacy={tone === "callacy"} /></div>; }
function List({ items, callacy = true }: { items: string[]; callacy?: boolean }) { return <ul className="mt-4 space-y-2">{items.map((x) => <li key={x} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"><Check className={`mt-0.5 h-4 w-4 shrink-0 ${callacy ? "text-brand-600" : "text-gray-400"}`} />{x}</li>)}</ul>; }
function Suited({ title, items }: { title: string; items: string[] }) { return <div className="mt-6"><h4 className="font-bold">{title}</h4><ul className="mt-3 grid gap-2 sm:grid-cols-2">{items.map((x) => <li key={x} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"><Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{x}</li>)}</ul></div>; }
function BuyerNote({ children }: { children: ReactNode }) { return <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-800 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-400"><b>Buyer Note:</b> {children}</p>; }
function Mini({ n, title, body }: { n: number; title: string; body: string }) { return <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950"><h4 className="flex items-start gap-2 font-bold"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gray-900 text-[11px] text-white dark:bg-white dark:text-black">{n}</span>{title}</h4><p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{body}</p></div>; }
function Limitation({ n, title, body, example, takeaway }: { n: number; title: string; body: string; example: string; takeaway: string }) { return <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-950"><h4 className="font-bold">{n}. {title}</h4><p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{body}</p><p className="mt-3 text-sm text-gray-600 dark:text-gray-400"><b>Example:</b> {example}</p><p className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">{takeaway}</p></div>; }
function MatrixCell({ value }: { value: string }) { if (value.startsWith("yes")) return <span className="flex items-center justify-center gap-1 text-xs text-gray-600 dark:text-gray-400"><Check className="h-5 w-5 shrink-0 text-emerald-600" />{value.slice(3).trim()}</span>; if (value === "no") return <X className="mx-auto h-5 w-5 text-gray-300" />; if (value === "partial") return <Minus className="mx-auto h-5 w-5 text-amber-500" />; return <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{value}</span>; }
function ComparisonTable({ headers, rows, matrix }: { headers: string[]; rows: string[][]; matrix?: boolean }) { return <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950"><table className="w-full min-w-[680px] text-left text-sm"><thead className="bg-gray-50 dark:bg-gray-900"><tr>{headers.map((h, i) => <th key={h} className={`px-4 py-3 font-bold ${i === 1 ? "text-brand-600" : ""}`}>{h}</th>)}</tr></thead><tbody>{rows.map((row) => <tr key={row[0]} className="border-t border-gray-100 dark:border-gray-800">{row.map((value, i) => <td key={`${row[0]}-${i}`} className={`px-4 py-3 align-top ${i === 0 ? "font-semibold" : "text-gray-600 dark:text-gray-400"}`}>{matrix && i > 0 ? <MatrixCell value={value} /> : value}</td>)}</tr>)}</tbody></table></div>; }
function CostCard({ name, cost, model, note, other }: { name: string; cost: number; model: string; note: string; other?: boolean }) { return <div className={`rounded-xl border p-5 ${other ? "border-gray-200 dark:border-gray-800" : "border-brand-200 bg-brand-50/30 dark:border-brand-900/40 dark:bg-brand-950/20"}`}><p className={`font-bold ${other ? "" : "text-brand-700 dark:text-brand-400"}`}>{name}</p><p className="mt-2 text-3xl font-extrabold">${cost}<span className="text-sm font-medium text-gray-400">/mo</span></p><dl className="mt-3 space-y-2 text-xs"><div><dt className="font-semibold text-gray-500">Model</dt><dd>{model}</dd></div><div><dt className="font-semibold text-gray-500">Monthly Cost</dt><dd>{other ? "About $15/user/month; a 3-person team lands near $45/month for AI access" : "Around $89/month (Starter, if usage stays within 500 minutes)"}</dd></div><div><dt className="font-semibold text-gray-500">Note</dt><dd>{note}</dd></div></dl></div>; }
function Decision({ title, body, items, other }: { title: string; body: string; items: string[]; other?: boolean }) { return <div className={`rounded-2xl border bg-white p-6 dark:bg-gray-950 ${other ? "border-gray-200 dark:border-gray-800" : "border-brand-200 dark:border-brand-900/40"}`}><h3 className="font-display text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{body}</p><List items={items} callacy={!other} /></div>; }
function Verdict({ icon, name, text, callacy }: { icon: ReactNode; name: string; text: string; callacy?: boolean }) { return <div className={`rounded-2xl border p-5 ${callacy ? "border-brand-200 bg-brand-50/40 dark:border-brand-900/40 dark:bg-brand-950/20" : "border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950"}`}><p className={`flex items-center gap-2 font-bold ${callacy ? "text-brand-700 dark:text-brand-400" : ""}`}>{icon}{name}</p><p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{text}</p></div>; }
