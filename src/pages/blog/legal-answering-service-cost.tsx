import { useState, useEffect, useRef } from "react";
import { ChevronDown, DollarSign } from "lucide-react";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import BlogHero from "@/components/blog/BlogHero";
import { useTocAutoScroll } from "@/components/blog/useTocAutoScroll";

const TOC_ITEMS = [
  { id: "real-problem", label: "The Real Cost Problem" },
  { id: "why-skip", label: "Why Firms Skip Services" },
  { id: "what-to-look-for", label: "What to Look For" },
  { id: "intake-data", label: "Intake Data to Collect" },
  { id: "lawyer-time", label: "What Your Time Costs" },
  { id: "providers", label: "Cost Comparison" },
  { id: "ai-human-voicemail", label: "AI vs Human vs Voicemail" },
  { id: "faq", label: "FAQs" },
  { id: "bottom-line", label: "Bottom Line" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);
  const listRef = useTocAutoScroll(activeId);

  useEffect(() => {
    const els = TOC_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);


  // Keep the highlighted entry inside the scroll window as the reader moves.
  useEffect(() => {
    const list = listRef.current;
    const activeItem = list?.querySelector<HTMLElement>(`[data-toc-id="${activeId}"]`);
    if (!list || !activeItem) return;

    const itemTop = activeItem.offsetTop;
    const itemBottom = itemTop + activeItem.offsetHeight;
    if (itemTop < list.scrollTop || itemBottom > list.scrollTop + list.clientHeight) {
      list.scrollTo({
        top: itemTop - (list.clientHeight - activeItem.offsetHeight) / 2,
        behavior: "smooth",
      });
    }
  }, [activeId]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
  };

  return (
    <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-24 self-start">
    <nav className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
        Contents
      </div>
      <ol ref={listRef} className="max-h-[260px] overflow-y-auto overscroll-contain scroll-smooth flex flex-col gap-0.5 pr-1">
        {TOC_ITEMS.map(({ id, label }, i) => (
          <li key={id} data-toc-id={id}>
            <button
              onClick={() => scrollTo(id)}
              className={`flex items-start gap-2 w-full text-left px-2 py-1.5 rounded-md transition-colors hover:bg-red-500/5 ${activeId === id ? "bg-red-500/10" : ""}`}
            >
              <span className={`text-[10px] mt-0.5 tabular-nums ${activeId === id ? "text-red-600 dark:text-red-400" : "text-gray-400 dark:text-gray-600"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`text-[12.5px] leading-snug ${activeId === id ? "font-semibold text-black dark:text-white" : "text-gray-600 dark:text-gray-400"}`}>
                {label}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
    <BlogTrialCTA />
    <BlogShare url="https://callacy.com/blog/legal-answering-service-cost" title="How Much Does a Legal Answering Service Cost in 2026?" />
    </aside>
  );
}

const FAQ_ITEMS = [
  {
    q: "How much does a legal answering service cost per month?",
    a: "Expect $140 to $700/month for a small firm on a standard human service, or $89 to $249/month for a flat-rate AI option like Callacy. High-volume firms on per-minute plans can pay $1,500 to $2,000+ per month.",
  },
  {
    q: "Do answering services charge for hangups and wrong numbers?",
    a: "Some do. This is one of the most common billing complaints among attorneys who have used per-minute or per-call services. Always confirm this in writing before signing.",
  },
  {
    q: "Will an answering service integrate with my case management software?",
    a: "It depends on the provider and plan. Ask which fields sync automatically, such as name, matter type, opposing party, and dates, rather than assuming full integration based on marketing copy.",
  },
  {
    q: "Can I still access call recordings if calls are transferred to an answering service?",
    a: "Not always. If calls route through a third-party system, confirm that you retain access to recordings because losing that visibility can create intake quality risk.",
  },
  {
    q: "Is a flat-rate AI service cheaper than a human answering service?",
    a: "Usually, yes, particularly at higher call volumes where per-minute and per-call fees compound fastest. Many firms use AI for routine and after-hours intake with live handoff for sensitive calls.",
  },
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[18px] leading-relaxed text-gray-700 dark:text-gray-300";
const ul = "mb-6 space-y-2";
const li = "flex gap-3 text-[16.5px] leading-relaxed text-gray-700 dark:text-gray-300";
const bullet = <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />;
const th = "text-left p-4 text-[14px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";
const link = "text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300";
const noteBox = "rounded-lg border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-5 py-3 mb-4 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200";
const goodBox = "rounded-lg border-l-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 px-5 py-3 mb-6 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200";

export default function LegalAnsweringServiceCost() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "How Much Does a Legal Answering Service Cost? Pricing Guide",
    description:
      "Real legal answering service pricing for 2026, including hidden fees, per-minute vs. flat-rate costs, and a full comparison of Callacy, Answering Legal, Smith.ai, Ruby, and more.",
    canonical: "https://callacy.com/blog/legal-answering-service-cost",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/legal-answering-service-cost"},"name":"How Much Does a Legal Answering Service Cost in 2026?","headline":"How Much Does a Legal Answering Service Cost in 2026?","description":"Real legal answering service pricing for 2026, including hidden fees, per-minute vs. flat-rate costs, and a full comparison of Callacy, Answering Legal, Smith.ai, Ruby, and more.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-03","dateModified":"2026-07-03","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.8","reviewCount":"251","bestRating":"5","worstRating":"1"}}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero category="Legal Pricing Guide" categoryIcon={<DollarSign className="w-3.5 h-3.5" />} title="How Much Does a Legal Answering Service Cost in 2026?" deck="Real legal answering service pricing for 2026, including hidden fees, per-minute versus flat-rate costs, and leading provider comparisons." datePublished="2026-07-03" image={{ src: "/BlogPictures/legal-answering-service-cost.webp", alt: "Legal answering service cost guide" }} />
        <nav className="hidden" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">/</li>
            <li><a href="/blog" className="hover:text-red-600 transition-colors">Blog</a></li>
            <li className="text-gray-400 dark:text-gray-600">/</li>
            <li className="text-black dark:text-white">Legal Answering Service Cost</li>
          </ol>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0 max-w-4xl">
            <div className="hidden">
            <a href="/blog" className="not-prose flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">Back to Blog</a>

            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
              <DollarSign className="w-3.5 h-3.5" />
              Legal Pricing Guide
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-5 text-black dark:text-white">
              How Much Does a Legal Answering Service Cost in 2026?
            </h1>

            <img
              src="/BlogPictures/legal-answering-service-cost.webp"
              alt="Legal answering service pricing guide"
              className="rounded-md w-full my-4"
            />

            <div className="flex flex-wrap items-center gap-3 text-[13px] text-gray-500 dark:text-gray-400 mb-8 pb-6 border-b border-gray-200 dark:border-white/10">
              <span className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-[11px] font-semibold">C</span>
                By Callacy Team
              </span>
              <span>*</span>
              <span>Published on July 3, 2026</span>
              <span>*</span>
              <span>14 min read</span>
            </div>
            </div>

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              A legal answering service typically costs between $140 and $700 a month for a small firm, and $1,500 to $2,000+ a month for a high-volume practice on per-minute plans. Flat-rate AI options like <Link href="/" className={link}>Callacy</Link> start at $89/month with no per-minute meter, while traditional human services average $2 to $3 a minute once you go over your included time.
            </div>

            <h2 className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>A legal attorney with average call volume should budget $150 to $400/month for a decent human answering service, or $89 to $249/month for a flat-rate AI option.</span></li>
              <li className={li}>{bullet}<span>Per-minute and per-call plans look cheap on the pricing page and get expensive on the invoice once minimum-call fees kick in.</span></li>
              <li className={li}>{bullet}<span>Some plans bill every hang-up, wrong number, and spam call as a full call. Ask before you sign anything.</span></li>
              <li className={li}>{bullet}<span>The cheapest plan is not the best value if it cannot tell a real intake opportunity from a robocall.</span></li>
              <li className={li}>{bullet}<span>What happens after the call matters: the intake data should land in your <Link href="/solutions/ai-crm-platform" className={link}>CRM</Link> instead of waiting for manual entry at 9 PM.</span></li>
            </ul>

            <h2 className={h2}>Quick Comparison: Legal Answering Service Costs</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Service</th>
                    <th className={th}>Type</th>
                    <th className={th}>Starting Price</th>
                    <th className={th}>Billing Model</th>
                    <th className={th}>Best For</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Callacy</td><td className={td}>AI</td><td className={td}>$89/mo (500 min)</td><td className={td}>Flat rate</td><td className={td}>Firms that want broad coverage without a per-minute meter</td></tr>
                  <tr><td className={tdFirst}>Answering Legal</td><td className={td}>Human</td><td className={td}>~$140/mo</td><td className={td}>Per-minute</td><td className={td}>Firms wanting a legal-only human team</td></tr>
                  <tr><td className={tdFirst}>Smith.ai</td><td className={td}>AI + human hybrid</td><td className={td}>$95/mo</td><td className={td}>Per-call plus handoff fees</td><td className={td}>Firms that want AI plus a human safety net</td></tr>
                  <tr><td className={tdFirst}>Ruby</td><td className={td}>Human</td><td className={td}>$245/mo (50 min)</td><td className={td}>Per-minute</td><td className={td}>Firms that want a premium human brand feel</td></tr>
                  <tr><td className={tdFirst}>Posh</td><td className={td}>Human</td><td className={td}>$137/mo (50 min)</td><td className={td}>Per-minute</td><td className={td}>Small firms testing human answering on a budget</td></tr>
                  <tr><td className={tdFirst}>AnswerConnect</td><td className={td}>Human</td><td className={td}>$325/mo (100 min)</td><td className={td}>Per-minute</td><td className={td}>Firms that also want live chat included</td></tr>
                  <tr><td className={tdFirst}>Alert Communications</td><td className={td}>Human</td><td className={td}>Quote-based</td><td className={td}>Per-call</td><td className={td}>Larger firms, mass tort, and legal intake at scale</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="real-problem" className={h2}>The Real Problem: The Bill Never Matches the Website</h2>
            <p className={p}>Most sales pages quote a clean monthly number, and most attorneys pay more than that number by month two. That gap is the actual story behind how much a <Link href="/industries/law-firm" className={link}>legal answering service</Link> costs, and it rarely gets covered honestly.</p>
            <p className={p}>The advertised monthly fee is usually only the starting point. Then the base fee stacks with overage minutes, minimum-call charges, and per-hangup fees until the invoice looks nothing like the plan you signed up for.</p>
            <div className={noteBox}>Before you sign anything, ask the provider to walk you through a worst-case invoice, not a best-case one. If they cannot answer that clearly, that hesitation is itself an answer.</div>

            <h2 id="why-skip" className={h2}>Why Some Attorneys Skip the Service Entirely</h2>
            <p className={p}>Plenty of legal and small-firm attorneys deliberately avoid outsourcing their phone. Personal attention is a real differentiator in this profession, and clients notice the difference between a recorded intake script and a lawyer who already knows their name and case status.</p>
            <p className={p}>That instinct only holds up if you can actually get to the phone. The moment you are in court, in a deposition, or asleep, a <Link href="/blog/2am-missed-calls-no-answer/" className={link}>missed client</Link> can become the next firm's client. An answering service is not meant to replace the personal touch that wins clients. It is meant to catch the hours you physically cannot.</p>

            <h2 id="what-to-look-for" className={h2}>What to Look for in a Legal Answering Service</h2>
            <p className={p}>Six things matter more than the number on the pricing page.</p>
            <h3 className={h3}>Billing transparency</h3>
            <p className={p}>The single most common source of <Link href="/blog/phone-answering-mistakes-small-businesses/" className={link}>phone-answering budget overruns</Link> is a provider that charges for hangups, wrong numbers, and spam calls the same as a genuine intake call. Get the full billing rules in writing.</p>
            <h3 className={h3}>Legal-specific intake</h3>
            <p className={p}>A generic call center script cannot distinguish between a consultation request and a process server. Look for scripts built around legal terminology, urgency, and basic conflict screening.</p>
            <h3 className={h3}>CRM integration that actually populates fields</h3>
            <p className={p}>Some providers advertise CRM sync but only pass along name, phone, and email. Ask exactly which fields sync automatically, not just whether integration exists.</p>
            <h3 className={h3}>Call recording access</h3>
            <p className={p}>If calls are transferred or handled outside your phone system, confirm you can still pull the recordings later. Losing visibility into intake quality is a real risk.</p>
            <h3 className={h3}>After-hours and emergency routing</h3>
            <p className={p}>Family law, criminal defense, and personal injury firms all get calls that cannot wait until 9 AM. The service needs to recognize urgency and route accordingly.</p>
            <h3 className={h3}>Contract flexibility</h3>
            <p className={p}>Month-to-month with no early termination fee protects you if the service does not deliver. If you are still weighing AI against a human team, this <Link href="/blog/how-to-choose-best-ai-voice-agent-business/" className={link}>breakdown of how to choose an AI voice agent</Link> covers the wider decision.</p>

            <h2 id="intake-data" className={h2}>What Information Should a Legal Answering Service Collect?</h2>
            <p className={p}>At minimum, every call should capture the caller's full name, best contact number, case type, urgency level, referral source, and preferred callback window.</p>
            <p className={p}>For structured intake, add opposing party name, incident date, whether the caller has already spoken to another attorney, and any conflict-check flags. If your current service only hands you a name and number, you are still doing the real intake work yourself after hours.</p>
            <div className={goodBox}>Confirm the full data set up front, and confirm it lands directly in your <Link href="/blog/top-ai-powered-crm-small-businesses-2026/" className={link}>practice management CRM</Link>, not in an inbox you transcribe by hand.</div>

            <h2 id="lawyer-time" className={h2}>What Picking Up the Phone Yourself Actually Costs a Lawyer</h2>
            <p className={p}>Attorneys tend to price an answering service against a monthly bill, but not against the alternative: spending billable hours on intake calls instead of casework. That comparison changes the math completely.</p>
            <p className={p}>Legal intake calls often run longer than generic business calls. The table below uses an 8-minute average to show what personally handling intake can cost over a year.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Calls Handled Personally / Week</th>
                    <th className={th}>$200/hr</th>
                    <th className={th}>$300/hr</th>
                    <th className={th}>$500/hr</th>
                    <th className={th}>$750/hr</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>5 calls/week</td><td className={td}>$6,933/yr</td><td className={td}>$10,400/yr</td><td className={td}>$17,333/yr</td><td className={td}>$26,000/yr</td></tr>
                  <tr><td className={tdFirst}>10 calls/week</td><td className={td}>$13,867/yr</td><td className={td}>$20,800/yr</td><td className={td}>$34,667/yr</td><td className={td}>$52,000/yr</td></tr>
                  <tr><td className={tdFirst}>20 calls/week</td><td className={td}>$27,733/yr</td><td className={td}>$41,600/yr</td><td className={td}>$69,333/yr</td><td className={td}>$104,000/yr</td></tr>
                  <tr><td className={tdFirst}>30 calls/week</td><td className={td}>$41,600/yr</td><td className={td}>$62,400/yr</td><td className={td}>$104,000/yr</td><td className={td}>$156,000/yr</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>Run your own numbers with this formula: missed calls per month x average case value x phone-lead conversion rate - monthly service cost = monthly return.</p>
            <p className={p}>For a wider view of how this math plays out across industries, not just legal, this <Link href="/blog/how-much-does-it-cost-to-outsource-customer-service/" className={link}>guide to outsourcing customer service costs</Link> is worth a look.</p>

            <h2 id="providers" className={h2}>Legal Answering Service Costs, Compared</h2>
            <h3 className={h3}>1. Callacy: Best Flat-Rate AI With Legal-Specific Handoff</h3>
            <p className={p}>Callacy is best for firms that want every call answered 24/7 and routine intake completed automatically, with anything urgent or client-sensitive routed straight to an attorney.</p>
            <p className={p}>Pricing runs Pay As You Go at $0.25/minute; Starter at $89/month with 500 minutes included; Professional at $249/month with 1,800 minutes included; and custom Enterprise pricing for multi-office firms. You can review the current <a href="https://callacy.com/pricing" className={link}>pricing</a> page for plan details.</p>
            <p className={p}>Callacy answers every call around the clock, runs structured legal intake, and pushes a clean summary to your inbox or CRM the moment the call ends. Because Starter and Professional are flat-fee monthly plans, a busy month does not result in a surprise invoice.</p>
            <h3 className={h3}>2. Answering Legal: Best for a Legal-Only Human Team</h3>
            <p className={p}>Answering Legal runs a flat-rate model with a dedicated legal receptionist team and direct CRM integrations, which suits firms that want a human voice on every call paired with legal-industry training.</p>
            <h3 className={h3}>3. Smith.ai: Best AI-Plus-Human Hybrid</h3>
            <p className={p}>Smith.ai runs AI on routine intake and hands off complex or sensitive calls to trained human receptionists, charging a separate fee per live handoff. Firms weighing this against flat-rate AI can read the <Link href="/blog/callacy-vs-smith-ai/" className={link}>Callacy vs Smith.ai</Link> comparison.</p>
            <h3 className={h3}>4. Ruby: Best Premium All-Human Answering</h3>
            <p className={p}>Ruby offers trained, US-based receptionists with scheduling and lead capture at a premium price point. At real firm volume, the per-minute cost adds up fast.</p>
            <h3 className={h3}>5. Posh: Best Entry-Level Human Option</h3>
            <p className={p}>Posh starts at a lower price than most human competitors, making it a reasonable way to test whether a live-answering service fits your firm before committing to a pricier plan.</p>
            <h3 className={h3}>6. AnswerConnect: Best for Phone Plus Live Chat</h3>
            <p className={p}>AnswerConnect bundles live phone answering with live website chat, which is useful for firms generating leads through both channels simultaneously.</p>
            <h3 className={h3}>7. Alert Communications: Best for High-Volume Legal-Only Intake</h3>
            <p className={p}>Alert Communications specializes in legal intake at scale, including mass-tort and personal-injury campaigns, with quote-based per-call pricing.</p>

            <h2 id="ai-human-voicemail" className={h2}>AI vs. Human vs. Voicemail for Law Firms</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr><th className={th}>Dimension</th><th className={th}>AI Answering Service</th><th className={th}>Human Answering Service</th><th className={th}>Voicemail</th></tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Monthly cost</td><td className={td}>~$89 to $249 flat</td><td className={td}>$140 to $2,000+, scales with volume</td><td className={td}>Free</td></tr>
                  <tr><td className={tdFirst}>Availability</td><td className={td}>24/7</td><td className={td}>24/7 with live services</td><td className={td}>24/7, but most callers hang up</td></tr>
                  <tr><td className={tdFirst}>Urgency detection</td><td className={td}>Instant, built into the call</td><td className={td}>Depends on receptionist training</td><td className={td}>None</td></tr>
                  <tr><td className={tdFirst}>Simultaneous calls</td><td className={td}>Handles many at once</td><td className={td}>Limited by staffing</td><td className={td}>One caller, then voicemail</td></tr>
                  <tr><td className={tdFirst}>Data entry into CRM</td><td className={td}>Automatic</td><td className={td}>Often partial, manual cleanup needed</td><td className={td}>None</td></tr>
                  <tr><td className={tdFirst}>Cost during a busy month</td><td className={td}>Same flat rate</td><td className={td}>Often 2 to 3 times higher</td><td className={td}>Free, but you lose the client</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>Most firms are not really choosing between AI and voicemail. The real decision is between paying by the minute for a human team and paying a flat rate for AI intake with live handoff whenever it counts. A modern <Link href="/solutions/ai-phone-answering" className={link}>answering service</Link> should help your team act faster after the call, not just capture a message.</p>

            <h2 id="faq" className={h2}>Frequently Asked Questions</h2>
            <div className="border-t border-gray-200 dark:border-white/10">
              {FAQ_ITEMS.map((item, i) => (
                <div key={i} className="border-b border-gray-200 dark:border-white/10">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left text-[16.5px] font-semibold text-black dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  >
                    {item.q}
                    <ChevronDown className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && (
                    <p className="pb-5 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">{item.a}</p>
                  )}
                </div>
              ))}
            </div>

            <h2 id="bottom-line" className={h2}>The Bottom Line</h2>
            <p className={p}>The cheapest legal answering service on paper is rarely the cheapest one on your actual bill. Minimum-call charges, per-hangup fees, and partial CRM integrations are where the real cost hides.</p>
            <p className={p}>For most small firms, a flat-rate service removes that guesswork. Callacy starts at $89/month with legal-specific intake, automatic CRM data capture, and direct routing for anything urgent, so you are not stuck doing manual data entry at the end of a long day.</p>

            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Stop Losing Calls to Voicemail</h3>
              <p className="mb-6 text-white/85">See how Callacy's legal answering service answers every call, day or night, and hands off to your team with full context whenever it matters.</p>
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
              >
                Try Callacy free
              </a>
            </div>
          </article>

          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
