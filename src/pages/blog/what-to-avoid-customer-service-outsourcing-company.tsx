import { useState, useEffect } from "react";
import { ChevronDown, AlertTriangle } from "lucide-react";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "attrition", label: "No Attrition Transparency" },
  { id: "slas", label: "Vague SLAs, No Penalties" },
  { id: "after-hours", label: "No After-Hours Coverage" },
  { id: "idle-time", label: "Hourly Billing & Idle Time" },
  { id: "seat-minimums", label: "High Seat Minimums" },
  { id: "compliance", label: "No Compliance Certs" },
  { id: "ai-claims", label: "Empty Technology Claims" },
  { id: "setup-fees", label: "Hidden Setup Fees" },
  { id: "industry-experience", label: "No Industry Experience" },
  { id: "exit-penalties", label: "Punishing Exit Penalties" },
  { id: "final", label: "Choosing the Right Partner" },
  { id: "faq", label: "FAQs" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);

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

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
  };

  return (
    <nav className="hidden lg:block w-56 flex-shrink-0 sticky top-24 self-start rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
        Contents
      </div>
      <ol className="flex flex-col gap-0.5">
        {TOC_ITEMS.map(({ id, label }, i) => (
          <li key={id}>
            <button
              onClick={() => scrollTo(id)}
              className={`flex items-start gap-2 w-full text-left px-2 py-1.5 rounded-md transition-colors hover:bg-red-500/5 ${
                activeId === id ? "bg-red-500/10" : ""
              }`}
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
  );
}

const FAQ_ITEMS = [
  {
    q: "What is the biggest mistake when choosing an outsourcing company?",
    a: "Selecting on hourly rate alone. Attrition, idle-time billing, and missing-SLA penalties cost far more over a 12-month contract than a slightly higher rate from a better provider.",
  },
  {
    q: "How do I check if an outsourcing vendor is reliable?",
    a: "Ask for monthly attrition data, documented SLA penalty clauses, compliance certifications, and industry-specific client references. A reliable vendor answers all four without hesitation.",
  },
  {
    q: "What certifications should a customer service outsourcing company have?",
    a: "SOC 2 Type II and GDPR as a baseline. HIPAA and PCI-DSS if your support touches patient data or payment information.",
  },
  {
    q: "Is AI outsourcing better than human agent outsourcing?",
    a: "For routine, high-volume, and after-hours calls, yes. AI voice agents handle these at $0.30–$0.50 per call vs $17+ for a human. For complex cases requiring judgment, human agents still win.",
  },
  {
    q: "What should I look for in an outsourcing SLA?",
    a: "Specific numeric thresholds and financial penalty clauses. If the SLA uses language like \"best efforts\" or \"we aim to,\" it is not a real commitment.",
  },
  {
    q: "When does outsourcing not make sense?",
    a: "Under 200 contacts per month, when your support is a brand differentiator, or when your internal processes are not yet documented. Fix the process first, then scale it.",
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
const avoidBox = "rounded-lg border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-5 py-3 mb-4 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200";
const goodBox = "rounded-lg border-l-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 px-5 py-3 mb-6 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200";

export default function WhatToAvoidCustomerServiceOutsourcingCompany() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "What to Avoid in a Customer Service Outsourcing Company (2026 Guide)",
    description:
      "Picking the wrong outsourcing partner costs more than hiring in-house. Here are the 10 red flags to avoid — from hidden attrition costs to SLAs that mean nothing.",
    canonical: "https://callacy.com/blog/what-to-avoid-customer-service-outsourcing-company",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/what-to-avoid-customer-service-outsourcing-company"},"headline":"What to Avoid in a Customer Service Outsourcing Company (2026 Guide)","description":"Picking the wrong outsourcing partner costs more than hiring in-house. Here are the 10 red flags to avoid — from hidden attrition costs to SLAs that mean nothing.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02"}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/blog" className="hover:text-red-600 transition-colors">Blog</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">What to Avoid in an Outsourcing Company</li>
          </ol>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">
            <a href="/blog" className="not-prose flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">← Back to Blog</a>

            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
              <AlertTriangle className="w-3.5 h-3.5" />
              Red Flags &amp; Due Diligence
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-5 text-black dark:text-white">
              What to AVOID in a Customer Service Outsourcing Company
            </h1>

            <img
              src="/BlogPictures/what-to-avoid-customer-service-outsourcing-company.webp"
              alt="What to avoid in a customer service outsourcing company"
              className="rounded-md w-full my-4"
            />

            <div className="flex flex-wrap items-center gap-3 text-[13px] text-gray-500 dark:text-gray-400 mb-8 pb-6 border-b border-gray-200 dark:border-white/10">
              <span className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-[11px] font-semibold">C</span>
                By Callacy Team
              </span>
              <span>•</span>
              <span>Published on June 30, 2026</span>
              <span>•</span>
              <span>14 min read</span>
            </div>

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              Choosing the wrong outsourcing partner not only wastes money; it also drives customers away. Hidden fees, high attrition, no after-hours coverage, and vague SLAs are the mistakes that cost businesses thousands before they realise what went wrong. This guide covers exactly what to avoid so you can pick a partner that actually delivers.
            </div>

            {/* Key Takeaways */}
            <h2 className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>High agent attrition is the single most damaging hidden cost in any outsourcing contract. Always ask for monthly attrition data before signing.</span></li>
              <li className={li}>{bullet}<span>Vague SLAs with no financial penalties are worthless — if there is no consequence for missing them, they do not exist.</span></li>
              <li className={li}>{bullet}<span>After-hours coverage gaps silently kill revenue. 85% of callers who do not get through on the first attempt never call back.</span></li>
              <li className={li}>{bullet}<span>Per-hour pricing that includes idle time means you pay whether agents are working or waiting.</span></li>
              <li className={li}>{bullet}<span>Compliance certifications are not optional — an uncertified vendor looks cheap until your first audit.</span></li>
              <li className={li}>{bullet}<span>The cheapest quote is rarely the cheapest outcome once attrition, retraining, and quality issues are factored in.</span></li>
            </ul>

            {/* Quick comparison */}
            <h2 className={h2}>Quick Comparison: Red Flags vs Green Flags</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>What to AVOID</th>
                    <th className={th}>What GOOD Looks Like</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>No attrition data shared</td><td className={td}>Monthly attrition rate documented and below 3%</td></tr>
                  <tr><td className={tdFirst}>SLAs with no penalty clauses</td><td className={td}>Specific thresholds + financial remedies in a contract</td></tr>
                  <tr><td className={tdFirst}>After-hours goes to voicemail</td><td className={td}>Real coverage 24/7 — staffed or AI-handled</td></tr>
                  <tr><td className={tdFirst}>Hourly billing with idle time</td><td className={td}>Outcome-based or hybrid pricing model</td></tr>
                  <tr><td className={tdFirst}>High seat minimums vs low volume</td><td className={td}>Minimums that match your actual contact volume</td></tr>
                  <tr><td className={tdFirst}>No compliance certifications</td><td className={td}>SOC 2, HIPAA, and PCI-DSS documented and current</td></tr>
                  <tr><td className={tdFirst}>"AI-powered" with no data</td><td className={td}>Documented deflection rates and cost-per-contact</td></tr>
                  <tr><td className={tdFirst}>Hidden setup and integration fees</td><td className={td}>Fully itemized scope before contract negotiations</td></tr>
                  <tr><td className={tdFirst}>No industry-specific experience</td><td className={td}>Case studies and references in your exact vertical</td></tr>
                  <tr><td className={tdFirst}>Rigid multi-year exit penalties</td><td className={td}>Volume flexibility and pilot period before full commitment</td></tr>
                </tbody>
              </table>
            </div>

            <p className={p}>Outsourcing customer service is one of the most impactful operational decisions a business can make. Done right, it reduces costs by 40 to 70 per cent while maintaining or improving customer experience. Done wrong, it costs more than the in-house team it replaced — in dollars, customer trust, and internal management time.</p>
            <p className={p}>The problem is that most vendor selection conversations focus entirely on the hourly rate. The rate is the easiest number to compare. It is also the least useful one. The businesses that get outsourcing wrong almost always made the same set of decisions: they selected on price, skipped due diligence on attrition and SLAs, and signed a multi-year contract before verifying quality.</p>
            <p className={p}>Here is what to watch for — and walk away from — before you commit to any customer service outsourcing partner.</p>

            {/* 1. Attrition */}
            <h2 id="attrition" className={h2}>No Transparency on Agent Attrition</h2>
            <div className={avoidBox}><span className="font-semibold text-rose-700 dark:text-rose-300">What to avoid:</span> Any vendor that cannot or will not give you their monthly agent attrition rate.</div>
            <p className={p}>Contact centre turnover runs 30 to 45 per cent annually across the industry. That means in a 10-agent team, up to 4 or 5 agents leave every year, and each replacement spends 2 to 4 weeks ramping back up on your workflows, your CRM, your tone, and your escalation paths. During that ramp period, error rates rise, and your internal team absorbs the corrections.</p>
            <p className={p}>Each replacement costs $12,000 to $35,000 in recruitment, training, and lost productivity. Multiply that by a high-attrition team across a 24-month contract, and you are absorbing that cost cycle four or five times without ever seeing it on an invoice.</p>
            <p className={p}>The industry average attrition rate is 6 to 8 per cent per month. Vendors running below 3 per cent are meaningfully different. Ask for documented data, not a verbal assurance. If they cannot produce it, that is your answer.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">What good looks like:</span> A provider who shares attrition data upfront, explains what happens to your account when an agent leaves, and has a documented knowledge transfer process. A <Link href="/blog/signs-your-business-needs-ai-receptionist" className={link}>well-configured AI receptionist</Link> sidesteps the problem entirely — it learns your business once and never quits.</div>

            {/* 2. SLAs */}
            <h2 id="slas" className={h2}>Vague SLAs With No Financial Penalties</h2>
            <div className={avoidBox}><span className="font-semibold text-rose-700 dark:text-rose-300">What to avoid:</span> Service level agreements that define targets without specifying what happens when those targets are missed.</div>
            <p className={p}>An SLA that says "we aim for a 40-second first response time" is a marketing statement. An SLA that says "if first response time exceeds 60 seconds on more than 5% of contacts in any calendar month, a service credit of X applies" is a contractual commitment. The difference is whether the vendor has any financial incentive to hit the target.</p>
            <p className={p}>Most outsourcing proposals lead with impressive SLA numbers during the sales process. Fewer of them include penalty clauses in the actual contract. Read the contract, not the pitch deck. If the SLA section contains language such as "we endeavour to" or "best efforts," that language is not a commitment; it is a disclaimer.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">What good looks like:</span> SLAs with specific, measurable thresholds — first response time, average handle time, first-contact resolution rate, CSAT scores — and clear financial remedies when those thresholds are missed two months in a row.</div>

            {/* 3. After-hours */}
            <h2 id="after-hours" className={h2}>No After-Hours Coverage — or Coverage That Goes to Voicemail</h2>
            <div className={avoidBox}><span className="font-semibold text-rose-700 dark:text-rose-300">What to avoid:</span> Vendors whose "24/7 coverage" means an answering machine after 6 PM.</div>
            <p className={p}>SMBs lose an average of $126,000 per year to unanswered calls. 85 per cent of callers who do not reach a live response on the first attempt never call back. For businesses in <Link href="/blog/how-to-choose-the-best-ai-receptionist-for-home-services" className={link}>home services</Link>, <Link href="/blog/ai-receptionist-for-dentists" className={link}>dental</Link>, <Link href="/blog/best-ai-receptionist-for-law-firms" className={link}>legal</Link>, and <Link href="/blog/best-ai-appointment-booking-healthcare" className={link}>healthcare</Link>, after-hours calls are often the highest-value — emergencies, new patient inquiries, and urgent bookings from people who can only call after work.</p>
            <p className={p}>Three human agents cover roughly 120 hours per week. Your business receives calls for 168 hours per week. That is 48 hours every week where calls either go to voicemail or are routed to an overnight team that does not know your business. The <Link href="/blog/2am-missed-calls-no-answer" className={link}>cost of those missed calls</Link> compounds silently; it never appears on any vendor invoice.</p>
            <p className={p}>Ask specifically: what happens to a call that comes in at 9 PM on a Friday? Get the answer in writing. If the honest answer is voicemail, factor that revenue leak into your total engagement cost.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">What good looks like:</span> Real coverage during the hours your customers actually call — whether through staffed agents, a qualified AI receptionist, or a documented hybrid that handles after-hours volume without dropping it to voicemail.</div>

            {/* 4. Idle time */}
            <h2 id="idle-time" className={h2}>Hourly Billing That Includes Idle Time</h2>
            <div className={avoidBox}><span className="font-semibold text-rose-700 dark:text-rose-300">What to avoid:</span> Hourly pricing models where you pay for hours worked regardless of actual call volume.</div>
            <p className={p}>This is the most common pricing trap in outsourced customer service. Under a standard hourly model, you pay per agent hour regardless of whether that agent handles 30 calls or sits idle for half the shift. When utilisation drops below 70 per cent — which happens routinely during overnight shifts, weekends, and slow seasons — your real cost per resolved contact climbs well above the quoted hourly rate.</p>
            <p className={p}>It also creates a misaligned incentive: slower agents cost you more money. The vendor has no financial reason to improve handle time because billing is tied to hours, not outcomes.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Pricing Model</th>
                    <th className={th}>You Pay For</th>
                    <th className={th}>Risk</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Hourly</td><td className={td}>Hours logged, active or idle</td><td className={td}>Pay for downtime, no outcome incentive</td></tr>
                  <tr><td className={tdFirst}>Per-resolution</td><td className={td}>Completed tickets only</td><td className={td}>Hard to find; watch for premature closes</td></tr>
                  <tr><td className={tdFirst}>Per-agent / seat</td><td className={td}>Dedicated agent per month</td><td className={td}>Full cost during slow seasons</td></tr>
                  <tr><td className={tdFirst}>Flat retainer</td><td className={td}>Fixed scope and volume</td><td className={td}>Overage charges if volume spikes</td></tr>
                  <tr><td className={tdFirst}>Hybrid</td><td className={td}>Base volume + variable above</td><td className={td}>Best balance for most businesses</td></tr>
                  <tr><td className={tdFirst}>AI-augmented</td><td className={td}>Per call or per minute</td><td className={td}>Low cost, no idle time, scales instantly</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>The model that best aligns vendor incentives with your outcomes is per-resolution pricing, but most providers will not offer it because they cannot guarantee resolution rates. The hybrid model is the most practical choice for businesses with predictable core volume and manageable seasonal peaks.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">What good looks like:</span> A pricing model with clear utilisation terms, no idle-time billing, and either outcome-based components or penalty clauses that tie vendor compensation to performance.</div>

            {/* 5. Seat minimums */}
            <h2 id="seat-minimums" className={h2}>High Minimum Seat Requirements</h2>
            <div className={avoidBox}><span className="font-semibold text-rose-700 dark:text-rose-300">What to avoid:</span> Vendors with seat minimums that do not match your actual volume.</div>
            <p className={p}>Many mid-market and enterprise BPOs require a minimum of 5, 10, or even 25 dedicated seats to onboard a new client. If your business handles 300 to 500 contacts per month, a 10-seat minimum means you are paying for agents who are idle for most of the day. The math does not work, and most vendors will not flag this during the sales process.</p>
            <p className={p}>This is one of the <Link href="/blog/phone-answering-mistakes-small-businesses" className={link}>most common mistakes small businesses make</Link> when evaluating outsourcing: comparing hourly rates across vendors without asking about minimums. A $9/hr offshore rate with a 10-seat minimum at 160 hours per month costs $14,400/month. The same volume handled by a 2-seat team at $18/hr costs $5,760/month. The rate is not the number that matters. Total monthly cost is.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">What good looks like:</span> A vendor whose minimum seat requirements match your actual contact volume — or a model like AI-augmented support that scales per call with no seat floor at all.</div>

            {/* 6. Compliance */}
            <h2 id="compliance" className={h2}>No Compliance Certifications for Your Industry</h2>
            <div className={avoidBox}><span className="font-semibold text-rose-700 dark:text-rose-300">What to avoid:</span> Vendors without the certifications your industry requires — or vendors who treat certifications as optional premium add-ons.</div>
            <p className={p}>If your support operations touch patient data, financial records, payment information, or any personally identifiable information under GDPR, your vendor needs to be certified. SOC 2 Type II, HIPAA, PCI-DSS, and GDPR compliance are not differentiating features; they are baseline requirements for regulated industries.</p>
            <p className={p}>Uncertified vendors look cheaper on the proposal. They look more expensive after an audit, a data incident, or a regulatory inquiry. In <Link href="/industries/medical-clinic" className={link}>healthcare</Link> and legal services especially, a single compliance failure can generate liability that dwarfs the entire value of the outsourcing contract.</p>
            <p className={p}>For businesses in healthcare, dental, and legal, where compliance is not optional, this check belongs at the top of the evaluation list, not the bottom.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">What good looks like:</span> Documented, current certifications — not self-reported claims. Ask for the certification documentation directly and verify the expiry dates. SOC 2 Type II audits expire annually.</div>

            {/* 7. AI claims */}
            <h2 id="ai-claims" className={h2}>Technology Claims With No Substance Behind Them</h2>
            <div className={avoidBox}><span className="font-semibold text-rose-700 dark:text-rose-300">What to avoid:</span> Vendors who lead with "AI-powered" everything but cannot explain what the AI actually does or show you the outcome data.</div>
            <p className={p}>AI-powered QA and AI-enhanced routing appear in almost every outsourcing proposal in 2026. Most of the time, those phrases describe basic automation — keyword flagging, simple IVR routing, or sentiment scoring that has existed for a decade. Real <Link href="/solutions/api-integrations" className={link}>AI integration</Link> in customer service looks different: it deflects Tier 1 volume before it reaches a human agent, handles after-hours calls with full context, books appointments directly into your CRM, and routes complex calls with a full transcript attached.</p>
            <p className={p}>The difference between a vendor using AI as a marketing term and one using it as an operational tool shows up in cost per contact. A genuine <Link href="/blog/what-are-the-best-ai-voice-agents" className={link}>AI voice agent</Link> handles routine calls at $0.30 to $0.50 each. A human agent handling the same call costs $17 or more. If a vendor claims AI integration but their cost per contact is still in the $15–$25 range, the AI is not doing much.</p>
            <p className={p}>Understanding <Link href="/blog/ai-voice-agent-vs-traditional-ivr-small-business" className={link}>how AI voice agents differ from traditional IVR</Link> is useful context before evaluating any vendor's technology stack. Ask specifically: what percentage of contacts does your AI resolve without human intervention, and what is the documented accuracy rate?</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">What good looks like:</span> Vendors who can show you resolution rates, deflection percentages, and cost-per-contact data that reflect genuine AI contribution, not just AI branding.</div>

            {/* 8. Setup fees */}
            <h2 id="setup-fees" className={h2}>Setup Fees That Are Not Disclosed Upfront</h2>
            <div className={avoidBox}><span className="font-semibold text-rose-700 dark:text-rose-300">What to avoid:</span> Vendors who disclose setup and integration costs only after the proposal stage.</div>
            <p className={p}>Enterprise BPOs charge $50,000 to $200,000 in setup fees before a single agent handles a ticket. Mid-market providers charge $500 to $5,000. CRM and helpdesk integrations are frequently priced separately from the base service agreement. These costs rarely appear in the initial proposal — they surface during contract review, after the vendor relationship has already been established.</p>
            <p className={p}>Surprises in the setup phase are a reliable signal of how the vendor handles surprises throughout the contract. A partner who is transparent about setup costs from the first conversation is more likely to be transparent about overages, quality issues, and SLA misses.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">What good looks like:</span> A fully itemised scope before you enter contract negotiations — setup fees, integration costs, technology licensing, QA billing, and any costs that fall outside the base service fee. If a vendor hesitates on this request, that tells you something.</div>

            {/* 9. Industry experience */}
            <h2 id="industry-experience" className={h2}>No Industry-Specific Experience</h2>
            <div className={avoidBox}><span className="font-semibold text-rose-700 dark:text-rose-300">What to avoid:</span> General-purpose BPOs pitching industries they have no documented experience in.</div>
            <p className={p}>Customer service in healthcare intake is a fundamentally different operational problem from e-commerce returns processing. A <Link href="/industries/dental" className={link}>dental practice</Link> handling <Link href="/solutions/ai-appointment-booking" className={link}>appointment scheduling</Link> has different workflows, compliance requirements, and customer expectations than a SaaS company handling technical support. Agents trained on one do not automatically perform well on the other.</p>
            <p className={p}>Ask for specific case studies and client references in your industry before signing. If a vendor's reference clients are all in retail and you are running a <Link href="/blog/best-ai-appointment-booking-healthcare" className={link}>healthcare practice</Link> or <Link href="/blog/best-ai-receptionist-for-law-firms" className={link}>law firm</Link>, that gap in experience will show up in quality during the ramp period — and the ramp period is when most outsourcing relationships fail.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">What good looks like:</span> Documented client experience in your specific vertical, not just general claims about "serving multiple industries."</div>

            {/* 10. Exit penalties */}
            <h2 id="exit-penalties" className={h2}>Contracts That Punish You for Scaling Down</h2>
            <div className={avoidBox}><span className="font-semibold text-rose-700 dark:text-rose-300">What to avoid:</span> Multi-year contracts with steep exit penalties and no volume flexibility clauses.</div>
            <p className={p}>Businesses change. A startup that needs 3 agents in January may need 8 in June — or may pivot entirely and need zero. An outsourcing contract that locks you into a fixed-seat commitment for 24 months, with financial penalties for early termination, transfers all the risk to you and none to the vendor.</p>
            <p className={p}>Read exit clauses carefully before signing anything. Ask what happens if your volume drops 40 per cent. Ask what the financial penalty is for reducing seats mid-contract. Ask whether there is a pilot period with different terms before the full contract kicks in.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">What good looks like:</span> Contracts with volume flexibility built in — hybrid pricing that adjusts with demand, pilot periods before full commitment, and exit clauses that reflect a genuine partnership rather than a vendor protecting their revenue.</div>

            {/* Final */}
            <h2 id="final" className={h2}>Final Thoughts on Choosing the Right Partner</h2>
            <p className={p}>The right outsourcing partner is not the one with the lowest hourly rate. It is the one whose operational model — attrition rate, SLA structure, coverage hours, pricing model, and compliance posture — aligns with what your business actually needs.</p>
            <p className={p}>Most of the mistakes on this list are not obvious during the sales process. They surface 3 to 6 months into the contract when quality dips, invoices climb, or a compliance audit reveals a gap. The businesses that avoid them do so by asking the hard questions before signing, not after.</p>
            <p className={p}>If your primary gap is after-hours coverage, overflow handling, or routine call volume that does not justify a full BPO seat commitment, understanding <Link href="/blog/what-is-the-difference-between-an-ai-receptionist-and-a-chatbot" className={link}>how AI receptionists work</Link> versus traditional outsourcing is a useful starting point. For <Link href="/blog/best-ai-receptionist-small-business-in-2026" className={link}>small businesses</Link> especially, the choice between a BPO contract and an AI-first model is not always obvious until you run the real numbers. A modern <Link href="/blog/best-ai-agent-for-customer-service" className={link}>AI customer service agent</Link> or <Link href="/solutions/ai-crm-platform" className={link}>AI-powered CRM</Link> can close coverage gaps without a multi-year commitment.</p>

            {/* FAQ */}
            <h2 id="faq" className={h2}>FAQs</h2>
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

            {/* CTA */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Skip the red flags. Answer every call 24/7.</h3>
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
              >
                Book a free demo →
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
