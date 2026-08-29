import { useState, useEffect, useRef } from "react";
import { ChevronDown, Phone } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "losing-money", label: "Losing Money Before the Job Starts" },
  { id: "what-is", label: "What Is AI Outbound Calling?" },
  { id: "gap", label: "The Outbound Calling Gap" },
  { id: "5-ways", label: "5 Ways AI Outbound Calling Works" },
  { id: "compliance", label: "Australian Compliance Rules" },
  { id: "cost", label: "Manual Follow-Up vs AI Outbound" },
  { id: "which", label: "Which Businesses Benefit Most" },
  { id: "faq", label: "FAQs" },
  { id: "bottom-line", label: "The Bottom Line" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);

  const listRef = useRef<HTMLOListElement>(null);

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
    <div className="hidden lg:block w-56 flex-shrink-0 sticky top-24 self-start">
      <nav className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
      <style>{`
        .blog-toc-scroll {
          max-height: 260px;
          overflow-y: auto;
          overscroll-behavior: contain;
          scroll-behavior: smooth;
          scrollbar-width: thin;
          scrollbar-color: rgba(169,50,38,0.42) transparent;
          padding-right: 6px;
        }
        .blog-toc-scroll::-webkit-scrollbar { width: 5px; }
        .blog-toc-scroll::-webkit-scrollbar-track { background: transparent; }
        .blog-toc-scroll::-webkit-scrollbar-thumb {
          background: rgba(169,50,38,0.42);
          border-radius: 999px;
        }
      `}</style>
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
        Contents
      </div>
      <ol ref={listRef} className="blog-toc-scroll flex flex-col gap-0.5">
        {TOC_ITEMS.map(({ id, label }, i) => (
          <li key={id} data-toc-id={id}>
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

      <BlogTrialCTA href="/au" />
      <BlogShare
        url="https://callacy.com/au/blog/ai-outbound-calling-home-service-businesses-australia"
        title="AI Outbound Calling for Home Service Businesses in Australia"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Is AI outbound calling legal in Australia?",
    a: "Yes, with conditions. Calls to existing customers, inquiry follow-ups, and appointment confirmations are exempt from Do Not Call Register restrictions. Cold outbound campaigns to purchased lists require DNCR scrubbing. Most home service use cases fall within the exempt categories.",
  },
  {
    q: "Will customers know they're talking to AI?",
    a: "Modern AI voice systems use natural Australian accents and conversational flow that most callers don't immediately identify as automated. Businesses can configure the AI to disclose that it's an automated system, and many do so for transparency.",
  },
  {
    q: "How many calls can AI make at once?",
    a: "Unlike a human making one call at a time, AI outbound systems can run multiple calls simultaneously. For list-based campaigns, this means working through hundreds of contacts in hours rather than days.",
  },
  {
    q: "What integrations do Australian home service businesses need?",
    a: "The most valuable integrations for Australian tradies are Google Calendar, Jobber, ServiceM8, and Xero. An AI outbound system that pushes confirmed bookings directly into your job management software eliminates manual data entry.",
  },
  {
    q: "How quickly does AI outbound calling pay for itself?",
    a: "For most Australian home service businesses, recovering one additional booked job per week from unconverted quotes covers the monthly cost of most AI outbound platforms. At an average job value of $500–$800, that's a straightforward calculation.",
  },
  {
    q: "Does Callacy offer outbound calling for Australian businesses?",
    a: "Callacy's AI phone agents handle inbound calls for Australian home service businesses 24/7, answering, lead qualification, and appointment booking. For businesses exploring outbound calling alongside inbound coverage, speak to the Callacy team about your specific workflow requirements.",
  },
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[18px] leading-relaxed text-gray-700 dark:text-gray-300";
const ul = "mb-6 space-y-2";
const li = "flex gap-3 text-[16.5px] leading-relaxed text-gray-700 dark:text-gray-300";
const bullet = <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />;
const th = "text-left p-4 text-[15px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";
const link = "text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300";

export default function AIOutboundCallingHomeServiceAustralia() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Outbound Calling for Home Service Businesses in Australia",
    description:
      "Australian home service businesses lose $8 billion a year to missed calls and unfollowed quotes. Here's how AI-driven outbound calling helps plumbers, electricians, and HVAC businesses automatically recover revenue.",
    canonical: "https://callacy.com/au/blog/ai-outbound-calling-home-service-businesses-australia",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/au/blog/ai-outbound-calling-home-service-businesses-australia"},"headline":"AI Outbound Calling for Home Service Businesses in Australia","description":"Australian home service businesses lose $8 billion a year to missed calls and unfollowed quotes. Here's how AI-driven outbound calling helps plumbers, electricians, and HVAC businesses automatically recover revenue.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02"}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        <BlogHero
          category="AI Outbound Calling"
          categoryIcon={<Phone className="w-3.5 h-3.5" />}
          title="AI Outbound Calling for Home Service Businesses in Australia"
          deck="Australian home service businesses lose $8 billion a year to missed calls and unfollowed quotes. Here's how AI-driven outbound calling helps plumbers, electricians, and HVAC businesses automatically recover revenue."
          datePublished="2026-06-28"
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/ai-outbound-calling-home-service-businesses-australia.webp",
            alt: "AI Outbound Calling for Home Service Businesses in Australia",
            title: "AI Outbound Calling for Home Service Businesses in Australia",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">
            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              <Link href="/au/solutions/ai-outbound-calling" className={link}>AI outbound calling</Link> uses voice AI to automatically call leads, follow up on quotes, re-engage past customers, and book jobs without a human making each call manually. For Australian home service businesses, <Link href="/au/industries/plumbing" className={link}>plumbers</Link>, <Link href="/au/industries/electrician" className={link}>electricians</Link>, <Link href="/au/industries/hvac" className={link}>HVAC technicians</Link>, cleaners, and builders, it solves a specific problem: technicians are on job sites, not at a desk. Quotes go unfollowed. Past customers never hear back. Leads go cold. <Link href="/au/solutions/ai-outbound-calling" className={link}>AI outbound calling</Link> handles that follow-up automatically, 24 hours a day, without adding headcount. The result for most <Link href="/au/industries/tradies" className={link}>Australian trades businesses</Link> is more booked jobs from the same lead volume they already have.
            </div>

            {/* Losing money */}
            <h2 id="losing-money" className={h2}>Why Australian Home Service Businesses Are Losing Money Before the Job Starts</h2>
            <p className={p}>A plumber finishes a job at 4 PM. He sent three quotes last week. None has converted. He means to follow up, but by Friday, the leads are cold.</p>
            <p className={p}>An electrician running a two-person operation gets 40 calls a week. She answers 28 of them. The other 12 go to voicemail. According to Invoca research, 80–85% of those callers won't leave a message; they'll call the next electrician on Google instead.</p>
            <p className={p}>An <Link href="/au/industries/hvac" className={link}>HVAC business</Link> runs a summer campaign. 60 inquiries come in over two weeks. The owner follows up on 20. The other 40 sit in a spreadsheet until they're no longer relevant.</p>
            <p className={p}>This is the real revenue leak in Australian home services, not a lack of leads, but a failure to follow up on the leads that already exist.</p>
            <p className={p}>Australian SMEs collectively lose an estimated $8 billion per year to missed calls and unanswered inquiries. For individual home service businesses, the average annual loss from missed calls alone sits at $126,000 before accounting for unconverted quotes or dormant customer databases.</p>
            <p className={p}>AI outbound calling is how the most efficient Australian home service businesses are closing that gap.</p>

            {/* What is */}
            <h2 id="what-is" className={h2}>What Is AI Outbound Calling?</h2>
            <p className={p}>AI outbound calling is a <Link href="/au/blog/top-ai-voice-solutions-for-customer-service-australia" className={link}>voice AI system</Link> that automatically places calls on behalf of your business at scale, in a natural Australian voice.</p>
            <p className={p}>Unlike recorded messages or robocalls, AI outbound agents have a real two-way conversation. They listen to what the caller says, respond appropriately, handle common objections, and take action, booking a job, confirming a quote, or flagging a hot lead for your team to follow up personally.</p>
            <h3 className={h3}>What AI outbound calling does for home service businesses:</h3>
            <ul className={ul}>
              {[
                "Call leads who enquired but did not book.",
                "Follows up on quotes sent but not yet accepted.",
                "Re-engages past customers due for seasonal maintenance.",
                "Confirms appointments and reduces no-shows.",
                "Calls dormant customer databases to recover cold leads.",
                "Sends SMS follow-ups automatically after every call.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>What it does not do:</h3>
            <ul className={ul}>
              {[
                "Replace human judgment with complex job scoping.",
                "Handle emergency dispatch decisions in real time.",
                "Substitute for in-person quoting on large or technical jobs.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>

            {/* Gap */}
            <h2 id="gap" className={h2}>The Outbound Calling Gap Most Australian Tradies Don't Know They Have</h2>
            <p className={p}>Most home service businesses focus on inbound calls, ensuring they are answered. Outbound is the gap nobody talks about.</p>
            <p className={p}>Consider what happens after an inquiry comes in:</p>
            <ul className={ul}>
              {[
                "Stage 1 — Inquiry received: Captured",
                "Stage 2 — Quote sent: Done",
                "Stage 3 — Follow-up call: Often skipped",
                "Stage 4 — Second follow-up: Rarely happens",
                "Stage 5 — Seasonal re-engagement: Forgotten",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <p className={p}>Research shows that 80% of sales require at least 5 follow-up contacts — but most Australian small businesses make fewer than two. In home services, where jobs are often urgent and the decision window is short, that gap is expensive.</p>
            <p className={p}>For a plumbing business with 50 unsold quotes per month at an average job value of $800:</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Scenario</th>
                    <th className={th}>Monthly Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>0% quote follow-up conversion</td><td className={td}>$0 recovered</td></tr>
                  <tr><td className={tdFirst}>10% follow-up conversion (AI)</td><td className={td}>$4,000 recovered</td></tr>
                  <tr><td className={tdFirst}>20% follow-up conversion (AI)</td><td className={td}>$8,000 recovered</td></tr>
                  <tr><td className={tdFirst}>Annual impact at 20%</td><td className={td}>$96,000 in recovered revenue</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>The calls were already halfway there. The follow-up is what was missing.</p>

            {/* 5 ways */}
            <h2 id="5-ways" className={h2}>5 Ways AI Outbound Calling Works for Australian Home Service Businesses</h2>

            <h3 className={h3}>1. Quote Follow-Up Calls</h3>
            <p className={p}>You send a quote on Monday. By Thursday, no response. Normally, it sits until you remember to follow up or until you don't.</p>
            <p className={p}>AI outbound calling handles this automatically. When a quote goes unsent past a set window, the <Link href="/au/blog/callacy-ai-intelligent-phone-workflows" className={link}>AI calls</Link> the lead, confirms they received the quote, asks if they have any questions, and either books the job or flags the lead for your attention.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Why it works:</span> Most leads don't book immediately because they've gotten busy, not because they've lost interest. A timely follow-up call converts a significant percentage of quotes that would otherwise expire.</p>

            <h3 className={h3}>2. Lead Re-Engagement Campaigns</h3>
            <p className={p}>Every home service business has a list of leads that went cold inquiries from 3 months ago, customers who got a quote but never proceeded, contacts from a home show or online campaign.</p>
            <p className={p}>AI outbound calling works systematically through these lists. The AI calls each contact, reintroduces the business, and offers to book a job or schedule an inspection. A real case from a 5-person HVAC business: after running an AI re-engagement campaign on 200 dormant leads, they recovered 18 booked jobs in a single week.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Why it works:</span> Cold leads aren't dead leads. They're warm leads whose timing changed. AI calling is patient; it can work through 200 contacts without fatigue or hesitation.</p>

            <h3 className={h3}>3. Seasonal Maintenance Reminders</h3>
            <p className={p}>For home service businesses with recurring work—air conditioning servicing, gutter cleaning, hot water system maintenance, termite inspections—the repeat customer is the most profitable.</p>
            <p className={p}>AI outbound calling automates seasonal outreach. When a customer's annual maintenance window comes around, the AI calls, reminds them, and <Link href="/au/solutions/ai-appointment-booking" className={link}>books the appointment</Link>. No manual list management. No missed customers.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Australian context:</span> With Australia's extreme seasonal swings — summer heat driving HVAC demand, winter storm season driving roofing and drainage calls — pre-season outreach can fill a schedule before competitors even start marketing.</p>

            <h3 className={h3}>4. Appointment Confirmation and No-Show Reduction</h3>
            <p className={p}>A booked job that doesn't show costs an Australian tradie an average of $200–$500 in wasted travel, preparation, and lost earning time.</p>
            <p className={p}>AI outbound calling confirms appointments 24–48 hours before the job. The AI calls the customer, confirms the time, addresses any last-minute changes, and either confirms or reschedules the appointment. No-show rates for businesses using automated confirmation calls drop by 30–45% on average.</p>

            <h3 className={h3}>5. After-Hours Lead Callbacks</h3>
            <p className={p}>A customer calls at 9 PM about a blocked drain. Your business is closed. They leave a missed call notification but no voicemail.</p>
            <p className={p}>With AI outbound calling triggered by missed inbound calls, the AI calls back immediately — even at 9 PM captures the job details, provides an estimated arrival window, and books the job before the customer calls a competitor.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Why it matters for Australia:</span> After-hours calls represent 40–60% of total call volume for Australian home service businesses. Most of that volume goes unanswered. AI outbound calling automatically turns missed inbound calls into booked jobs.</p>

            {/* Compliance */}
            <h2 id="compliance" className={h2}>What Australian Compliance Rules Apply to AI Outbound Calling?</h2>
            <p className={p}>This is the section that most AI outbound calling vendors don't address clearly. It matters in Australia.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Do Not Call Register (DNCR)</span> Australia's Do Not Call Register Act 2006 prohibits unsolicited telemarketing calls to numbers registered on the DNCR. Before running any outbound calling campaign to a cold list, businesses must scrub contacts against the register.</p>
            <h3 className={h3}>Key exemptions that apply to most home service businesses:</h3>
            <ul className={ul}>
              {[
                "Calls to existing customers with an established business relationship are exempt.",
                "Calls following up on a customer's own inquiry are exempt.",
                "Calls to confirm or reschedule a booked appointment are exempt.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <p className={p}>For home service businesses using AI outbound calling primarily for quote follow-ups, customer re-engagement, and appointment confirmation, which describes the vast majority of use cases, the exemptions cover most scenarios.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Privacy Act 1988.</span> Any customer data used in outbound calling campaigns, such as names, phone numbers, and service history, must be handled in compliance with the Australian Privacy Principles. This means data must be stored in Australia, appropriately secured, and customers must be informed that their data may be used for follow-up communications.</p>
            <p className={p}>Before deploying any AI outbound calling system, confirm DNCR compliance processes and Privacy Act obligations with your provider.</p>

            {/* Cost */}
            <h2 id="cost" className={h2}>Real Cost Comparison: Manual Follow-Up vs AI Outbound Calling</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Cost Item</th>
                    <th className={th}>Manual Follow-Up</th>
                    <th className={th}>AI Outbound Calling</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Staff time per follow-up call</td><td className={td}>5–10 minutes</td><td className={td}>0 minutes</td></tr>
                  <tr><td className={tdFirst}>Calls possible per hour (human)</td><td className={td}>6–10</td><td className={td}>Unlimited</td></tr>
                  <tr><td className={tdFirst}>After-hours availability</td><td className={td}>No</td><td className={td}>Yes</td></tr>
                  <tr><td className={tdFirst}>Consistency of follow-up</td><td className={td}>Variable</td><td className={td}>100%</td></tr>
                  <tr><td className={tdFirst}>Cost per call</td><td className={td}>$8–$15 (staff time)</td><td className={td}>$0.25–$0.50 (AI)</td></tr>
                  <tr><td className={tdFirst}>Monthly cost (100 follow-ups)</td><td className={td}>$800–$1,500</td><td className={td}>$25–$50</td></tr>
                  <tr><td className={tdFirst}>Dormant database campaigns</td><td className={td}>Rarely done</td><td className={td}>Automated</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>For a home service business making 100 follow-up calls per month, the difference between manual and AI outbound is roughly $800–$1,500 per month in staff time before accounting for the revenue recovered from leads that would otherwise go cold.</p>

            {/* Which */}
            <h2 id="which" className={h2}>Which Home Service Businesses Benefit Most from AI Outbound Calling?</h2>
            <h3 className={h3}>High benefit:</h3>
            <ul className={ul}>
              <li className={li}>{bullet}<span><Link href="/au/industries/plumbing" className={link}>Plumbers</Link> and drainage specialists — high urgency, short decision window, after-hours demand</span></li>
              <li className={li}>{bullet}<span>HVAC and air conditioning — strong seasonal demand, recurring maintenance revenue, high per-job value</span></li>
              <li className={li}>{bullet}<span>Electricians — quote-heavy workflow, multiple follow-ups required, busy on-site most of the day</span></li>
              <li className={li}>{bullet}<span>Builders and renovators — long sales cycle, multiple touchpoints required, high quote volume</span></li>
            </ul>
            <h3 className={h3}>Moderate benefit:</h3>
            <ul className={ul}>
              {[
                "Cleaners and pest control — lower per-job value but strong recurring revenue potential from re-engagement",
                "Landscapers — seasonal demand, large dormant customer databases",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>Lower benefit:</h3>
            <ul className={ul}>
              {[
                "Businesses with very low call volume (under 20 calls/month)",
                "Businesses where every job requires an in-person quote before booking",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>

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

            {/* Bottom line */}
            <div id="bottom-line" className="mt-12 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border-l-4 border-red-600 px-7 py-7">
              <h2 className="text-2xl font-bold mb-4 text-black dark:text-white">The Bottom Line</h2>
              <p className={p}>Australian home service businesses aren't losing revenue because they lack leads. Most are losing revenue because the leads they already have aren't being followed up on consistently.</p>
              <p className={p}>A quote that never gets a follow-up call. A past customer who hasn't heard from you in 18 months. An after-hours missed call that never got a callback. These aren't marketing problems; they're follow-up problems.</p>
              <p className={p}>AI outbound calling solves the follow-up problem at scale, at a fraction of the cost of manual calling, and without the business-hours constraint.</p>
              <p className="mb-0 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300">For Australian plumbers, electricians, HVAC technicians, and builders operating in a market where $8 billion in revenue is lost annually to missed calls and unanswered inquiries, the businesses that automate follow-up are the ones filling their schedules while competitors wait for the phone to ring.</p>
            </div>

            {/* CTA */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">See how Callacy handles 24/7 inbound call answering for Australian home service businesses</h3>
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
