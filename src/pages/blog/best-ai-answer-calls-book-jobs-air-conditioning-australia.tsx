import { useState, useEffect, useRef } from "react";
import { ChevronDown, Phone } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "key-takeaways", label: "Key Takeaways" },
  { id: "why-cant-miss", label: "Why AC Companies Can't Miss Calls" },
  { id: "when-call", label: "When Your Customers Actually Call" },
  { id: "hidden-cost", label: "The Hidden Cost of Missed Calls" },
  { id: "what-it-does", label: "What the Best AI Actually Does" },
  { id: "cost-comparison", label: "Receptionist vs Callacy Cost" },
  { id: "what-to-look", label: "What to Look For" },
  { id: "summer-wednesday", label: "A Typical Summer Wednesday" },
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
        url="https://callacy.com/au/blog/best-ai-answer-calls-book-jobs-air-conditioning-australia"
        title="What Is the Best AI to Answer Calls and Book Jobs for Air Conditioning Companies in Australia?"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Can Callacy handle the call surge during a summer heatwave?",
    a: "Yes. Callacy handles unlimited simultaneous calls on a 42-degree afternoon when 10 calls arrive within 20 minutes; all 10 are answered simultaneously. None go to voicemail.",
  },
  {
    q: "What happens when a caller has a genuine after-hours emergency?",
    a: "Callacy recognizes emergency language: extreme heat, vulnerable occupants, no cooling overnight. The call is immediately escalated to your on-call technician with all details captured. Routine bookings are handled automatically. Emergencies reach you directly.",
  },
  {
    q: "Does Callacy understand AC-specific terminology?",
    a: "Yes. Callacy is configured with your specific services, brands, and the terminology your customers use: split systems, ducted systems, inverter systems, evaporative systems, reverse-cycle systems. It handles the conversation naturally.",
  },
  {
    q: "Can Callacy book into my existing calendar?",
    a: "Yes. Callacy integrates with Google Calendar and Outlook for real-time booking during the call. No manual entry required.",
  },
  {
    q: "What does Callacy cost for an air conditioning business?",
    a: "Callacy starts at $89/month (Starter 500 minutes, 3 AI agents). A Pay-As-You-Go option is available at $0.25/minute — useful for AC businesses with highly seasonal volume that varies significantly between summer and winter.",
  },
  {
    q: "Will my customers know they're talking to AI?",
    a: "Callacy's voice quality is designed to sound natural and conversational. Most callers experience it as a professional business greeting. Businesses can configure Callacy to disclose that it's an AI assistant if preferred.",
  },
  {
    q: "Is there a free trial available?",
    a: "Yes. Callacy offers a free trial with no lock-in contract. For AC businesses wanting to test during an off-peak period before summer, this is the lowest-risk way to evaluate the platform.",
  },
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300";
const ul = "mb-6 space-y-2";
const li = "flex gap-3 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300";
const bullet = <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />;
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";
const lead = "font-semibold text-black dark:text-white";
const link = "text-primary hover:underline";

export default function BestAIAnswerCallsBookJobsAirConditioningAustralia() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Best HVAC AI answering & booking software in Australia",
    description:
      "Australian AC companies miss 27–74% of calls during summer peaks. Callacy answers every call 24/7, books jobs in real time, handles emergency escalations, and never lets a heatwave surge go to voicemail. Starts at $89/month.",
    canonical: "https://callacy.com/au/blog/best-ai-answer-calls-book-jobs-air-conditioning-australia",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/au/blog/best-ai-answer-calls-book-jobs-air-conditioning-australia"},"headline":"Best HVAC AI answering & booking software in Australia","description":"Australian AC companies miss 27–74% of calls during summer peaks. Callacy answers every call 24/7, books jobs in real time, handles emergency escalations, and never lets a heatwave surge go to voicemail. Starts at $89/month.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02"}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        <BlogHero
          category="AI for AC Companies"
          categoryIcon={<Phone className="w-3.5 h-3.5" />}
          title="What Is the Best AI to Answer Calls and Book Jobs for Air Conditioning Companies in Australia?"
          deck="Australian AC companies miss 27–74% of calls during summer peaks. Callacy answers every call 24/7, books jobs in real time, handles emergency escalations, and never lets a heatwave surge go to voicemail. Starts at $89/month."
          datePublished="2026-06-29"
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/best-ai-answer-calls-book-jobs-air-conditioning-australia.webp",
            alt: "What Is the Best AI to Answer Calls and Book Jobs for Air Conditioning Companies in Australia?",
            title: "What Is the Best AI to Answer Calls and Book Jobs for Air Conditioning Companies in Australia?",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">
            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              Every AC company in Australia misses calls during summer, not because they're bad at answering, but because you can't pick up a phone when you're on a rooftop in 40-degree heat with your hands full. The customers calling at 9 PM with no cooling aren't leaving a voicemail and waiting until morning; they're hitting the back button and calling the next number on Google. Most Australian AC businesses lose thousands this way every summer, not from bad work or poor pricing, but from unanswered calls during the hours when customers are most ready to book. Callacy fixes that. This guide breaks down exactly how it works, what it costs, and whether it's worth it for your business.
            </div>

            {/* Key takeaways */}
            <h2 id="key-takeaways" className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>Australia's air conditioning and heating services industry is valued at $13.1 billion in 2026, with 7,383 businesses competing for the same customers.</span></li>
              <li className={li}>{bullet}<span><Link href="/au/industries/hvac" className={link}>HVAC</Link> contractors miss between 27% and 74% of inbound calls during peak periods. Each missed emergency call is worth $500–$900 in lost revenue.</span></li>
              <li className={li}>{bullet}<span>85% of callers who reach voicemail hang up without leaving a message. They call the next AC company on Google.</span></li>
              <li className={li}>{bullet}<span>During summer heatwaves, call volume can triple, as a human receptionist handles one call at a time. Callacy handles unlimited simultaneously.</span></li>
              <li className={li}>{bullet}<span>Callacy answers every call 24/7 in a natural Australian voice, books jobs in real time, detects emergencies and escalates immediately, and sends SMS confirmations automatically.</span></li>
              <li className={li}>{bullet}<span>Callacy starts at $89/month, less than the value of a single missed emergency job.</span></li>
              <li className={li}>{bullet}<span>After-hours calls are the highest-intent inquiries an AC business receives. Missing them is the most expensive habit in the industry.</span></li>
            </ul>

            {/* Why can't miss */}
            <h2 id="why-cant-miss" className={h2}>Why Australian Air Conditioning Companies Can't Afford to Miss Calls</h2>
            <p className={p}>Most trade businesses have a missed-call problem. AC companies have a worse version of it.</p>
            <p className={p}>Demand doesn't arrive gradually; it arrives all at once. When Melbourne hits 42 degrees on a Tuesday, every household with a faulty split system calls simultaneously. Your technicians are already flat out. Your phone rings constantly. You physically cannot answer every call while your team is spread across the city on active jobs.</p>
            <p className={p}>The same pattern repeats in reverse during winter cold snaps in Victoria and South Australia: heating systems that haven't been touched in months fail overnight, and the calls flood in before your office even opens.</p>
            <p className={p}>Australia's air conditioning and heating services industry is valued at $13.1 billion in 2026. There are 7,383 registered businesses in that market. During a summer heatwave, the businesses that answer the most calls book the most jobs. It's that direct.</p>
            <p className={p}>To understand <Link href="/au/blog/how-ai-receptionists-work-australia" className={link}>how AI receptionists work in Australia</Link> and why they're becoming standard for trade businesses, the core principle is simple: every call answered is a job in the diary. Every call missed is revenue in a competitor's pocket.</p>
            <p className={p}>The data confirms what most AC business owners already feel:</p>
            <ul className={ul}>
              {[
                "Home service businesses miss an average of 27% of inbound calls during peak season, and that figure climbs to 74%",
                "Each missed emergency call represents $500–$900 in immediate lost revenue.",
                "85% of callers who reach voicemail hang up without leaving a message",
                "Australian businesses collectively lose $8 billion per year to missed calls and unanswered inquiries.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>

            {/* When call */}
            <h2 id="when-call" className={h2}>When Your Customers Actually Call</h2>
            <p className={p}>Most AC businesses answer calls during business hours and assume that covers it. It doesn't.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Time Window</th>
                    <th className={th}>Call Volume</th>
                    <th className={th}>Typically Covered?</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>8 AM – 5 PM (weekdays)</td><td className={td}>~40%</td><td className={td}>Partially — technicians often unavailable</td></tr>
                  <tr><td className={tdFirst}>5 PM – 10 PM (weekdays)</td><td className={td}>~28%</td><td className={td}>No — business closed</td></tr>
                  <tr><td className={tdFirst}>Weekends</td><td className={td}>~22%</td><td className={td}>No</td></tr>
                  <tr><td className={tdFirst}>Overnight</td><td className={td}>~10%</td><td className={td}>No</td></tr>
                  <tr><td className={tdFirst}>Total uncovered window</td><td className={td}>~60%</td><td className={td}>Voicemail or missed</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>The evening window is where the most urgent calls sit. A family realizing their AC isn't working at 6 PM on a Friday is not calling to leave a message. They're calling to book someone for tonight or first thing Saturday. If your business is offline, that booking goes to a competitor.</p>
            <p className={p}>This is why <Link href="/au/blog/ai-call-automation-in-australia" className={link}>AI call automation in Australia</Link> has become a practical necessity for service businesses, not a future consideration, but a right-now revenue decision.</p>

            {/* Hidden cost */}
            <h2 id="hidden-cost" className={h2}>The Hidden Cost of Missed Calls for Australian AC Companies</h2>
            <p className={p}>Most AC business owners track booked jobs. Almost no one tracks lost jobs because lost jobs don't appear anywhere. There's no invoice for the customer who called your competitor instead.</p>
            <p className={p}>Here's what a typical Australian air conditioning business loses every month:</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Variable</th>
                    <th className={th}>Figure</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Average inbound calls per month</td><td className={td}>200</td></tr>
                  <tr><td className={tdFirst}>Unanswered rate (conservative 30%)</td><td className={td}>60 missed calls</td></tr>
                  <tr><td className={tdFirst}>Percentage of missed calls that were booking attempts</td><td className={td}>60% = 36 potential jobs</td></tr>
                  <tr><td className={tdFirst}>Average job value (service + repair)</td><td className={td}>$700</td></tr>
                  <tr><td className={tdFirst}>Monthly revenue at risk</td><td className={td}>$25,200</td></tr>
                  <tr><td className={tdFirst}>Annual revenue at risk</td><td className={td}>$302,400</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>During the summer peak, these numbers get worse. Call volume doubles or triples. Missed call rate climbs. And the jobs being missed are emergency callouts, the highest-value work on your roster.</p>
            <p className={p}>This is exactly why <Link href="/au/blog/why-businesses-switching-ai-receptionists-2026" className={link}>why businesses are switching to AI receptionists in 2026</Link>. The maths on missed calls is impossible to ignore once you run the numbers for your own business.</p>
            <p className={p}>The fix costs less than one missed job. Callacy starts at $89/month.</p>

            {/* What it does */}
            <h2 id="what-it-does" className={h2}>What the Best AI for an Air Conditioning Company Actually Does</h2>
            <p className={p}>A generic answering tool picks up calls and takes a message. That's not good enough for an AC business during a heatwave. Here's what Callacy specifically does for Australian air conditioning companies:</p>

            <h3 className={h3}>Answers Every Call, Including at 11 PM on a 40-degree night</h3>
            <p className={p}>Callacy answers on the first ring, 24 hours a day, in a natural Australian voice. Your customers hear a professional greeting in your business name, not a robotic menu, not hold music, not voicemail.</p>
            <p className={p}>For AC companies, the after-hours window is where the most valuable calls arrive. A family with no cooling at 9 PM is ready to pay emergency rates to whoever picks up. Callacy picks up. To understand <Link href="/au/blog/how-does-an-ai-receptionist-work" className={link}>how an AI receptionist actually works</Link> in practice, the short version is: it listens, responds naturally, and takes action just like a trained human receptionist would.</p>

            <h3 className={h3}>Books Jobs in Real Time During the Call</h3>
            <p className={p}>Callacy checks your live calendar and books the job before the caller hangs up. Emergency same-day slots. The next morning, first calls. Weeks-ahead maintenance bookings. The appointment is confirmed, logged, and in your system — no callbacks, no double-booking, no manual entry of details later.</p>

            <h3 className={h3}>Detects Emergencies and Escalates to You Immediately</h3>
            <p className={p}>Not every call can wait until morning. A commercial cold room failure at a restaurant. A family with a newborn and no cooling in extreme heat. A medical facility with temperature-sensitive equipment.</p>
            <p className={p}>Callacy recognizes emergency language and escalates instantly, routing the call to your mobile or on-call technician with all the details already captured. This is what <Link href="/au/blog/agentic-ai-handling-calls-without-human-help" className={link}>agentic AI handling calls without human help</Link> looks like in a real trade business context. The AI makes the right decision about urgency without needing a human to monitor every call.</p>
            <p className={p}>Routine bookings are handled automatically. Emergencies reach you directly.</p>

            <h3 className={h3}>Handles Unlimited Calls Simultaneously During Peak Surge</h3>
            <p className={p}>On a 40-degree afternoon, ten calls can come in within twenty minutes. A human receptionist handles one. Nine go to voicemail. Seven of those nine callers hang up and book a competitor.</p>
            <p className={p}>Callacy handles all ten simultaneously. Every caller gets answered on the first ring. Every booking gets confirmed. No surge is too big. <Link href="/au/blog/how-ai-phone-agents-handle-multiple-calls" className={link}>How AI phone agents handle multiple calls at once</Link> is specifically why this technology exists; it was built for exactly this problem.</p>

            <h3 className={h3}>Sends SMS Confirmation After Every Call</h3>
            <p className={p}>After every booking, the customer receives an automatic SMS with job details, confirmed time, your business name, and address. Professional, immediate, done without anyone on your team lifting a finger.</p>
            <p className={p}>Customers who receive instant confirmation are significantly less likely to call a competitor while they wait.</p>

            <h3 className={h3}>Filters Spam and Supplier Cold Calls</h3>
            <p className={p}>AC companies are a primary target for supplier rep calls, warranty scams, and SEO cold callers. Every spam call that reaches your team wastes time that should be spent on real customers. Callacy filters recognize spam automatically. Legitimate customer calls always get through.</p>

            {/* Cost comparison */}
            <h2 id="cost-comparison" className={h2}>Real Cost Comparison: Human Receptionist vs Callacy</h2>
            <p className={p}>When comparing options, most AC business owners look at salary versus subscription. The real comparison is total cost versus total coverage. For a detailed breakdown of <Link href="/au/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared" className={link}>answering service costs vs AI phone agents in 2026</Link>, the numbers consistently favor AI for businesses where call volume is seasonal and after-hours coverage is critical.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-3">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Cost Item</th>
                    <th className={th}>Full-Time Receptionist</th>
                    <th className={th}>Callacy</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Annual salary (AU)</td><td className={td}>$55,000–$70,000</td><td className={td}>—</td></tr>
                  <tr><td className={tdFirst}>Superannuation (11.5%)</td><td className={td}>$6,325–$8,050</td><td className={td}>—</td></tr>
                  <tr><td className={tdFirst}>Leave entitlements</td><td className={td}>$6,345–$8,077</td><td className={td}>—</td></tr>
                  <tr><td className={tdFirst}>Recruitment and training</td><td className={td}>$3,000–$8,000</td><td className={td}>—</td></tr>
                  <tr><td className={tdFirst}>Annual platform cost</td><td className={td}>—</td><td className={td}>$1,068–$3,600</td></tr>
                  <tr><td className={tdFirst}>After-hours coverage</td><td className={td}>Not included</td><td className={td}>Included</td></tr>
                  <tr><td className={tdFirst}>Peak surge handling</td><td className={td}>1 call at a time</td><td className={td}>Unlimited concurrent</td></tr>
                  <tr><td className={tdFirst}>Weekend coverage</td><td className={td}>Not included</td><td className={td}>Included</td></tr>
                  <tr><td className={tdFirst}>Total annual cost</td><td className={td}>$70,670–$94,127</td><td className={td}>$1,068–$3,600</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mb-8 text-[13.5px] italic text-gray-500 dark:text-gray-400">Salary data: SEEK 2026. Superannuation: ABS rate 11.5%.</p>
            <p className={p}>A full-time receptionist covers roughly 38 hours per week, about 23% of the total hours in a week. Callacy covers all 168. And for an AC business, the hours a receptionist isn't working include every summer evening when the most urgent calls come in.</p>
            <p className={p}>If you're evaluating Callacy as part of a broader comparison, the <Link href="/au/blog/best-ai-phone-answering-service" className={link}>best AI phone answering services</Link> guide covers how different platforms stack up in terms of <Link href="/au/pricing" className={link}>pricing</Link>, features, and real-world fit.</p>

            {/* What to look for */}
            <h2 id="what-to-look" className={h2}>What to Look For in an AI for Australian AC Companies</h2>
            <p className={p}>Not every AI answering tool is built for this industry. Before choosing, verify these five things:</p>
            <p className={p}><span className={lead}>Australian voice and accent.</span> Your customers are Australian. An AI that doesn't understand Australian suburb names, postcodes, or the way Australians describe AC problems creates friction on every call. Callacy uses a natural Australian voice, so callers hear a professional local greeting.</p>
            <p className={p}><span className={lead}>Emergency escalation.</span> Standard AI tools book appointments. AC businesses need a system that recognizes "no cooling with young children in extreme heat" as a different category requiring immediate human response. Confirm the AI has configurable emergency triggers.</p>
            <p className={p}><span className={lead}>Real-time calendar booking.</span> An AI that takes a message and promises a callback is not good enough during peak season. The call that goes to "we'll ring you back" becomes the one booked with a competitor. Callacy books live on your actual calendar during the call.</p>
            <p className={p}><span className={lead}>Unlimited simultaneous calls.</span> On a heatwave day, you need a system that handles ten concurrent calls without any going to voicemail. Confirm there's no cap on simultaneous calls during peak periods.</p>
            <p className={p}><span className={lead}>No lock-in contracts.</span> Seasonal businesses shouldn't be locked into 12-month contracts. Callacy offers month-to-month and Pay As You Go options; you pay for what you use and scale up during summer without being penalized in winter.</p>
            <p className={p}>If you're still deciding whether AI is right for your AC business, the <Link href="/au/blog/best-ai-receptionist-for-small-business" className={link}>best AI receptionist for small businesses guide</Link> covers a full category comparison of pricing, features, and industry fit.</p>

            {/* Summer Wednesday */}
            <h2 id="summer-wednesday" className={h2}>Callacy vs The Alternative: A Typical Summer Wednesday</h2>
            <h3 className={h3}>Without Callacy:</h3>
            <ul className={ul}>
              {[
                "14 calls come in between 1 PM and 6 PM",
                "1 office staff member answers, the rest of the team are on-site",
                "9 calls go to voicemail",
                "8 of those 9 callers hang up without leaving a message",
                "1 voicemail returned at 7 PM, caller already booked someone else",
                "Jobs booked: 4",
                "Estimated lost revenue: $6,300–$8,400",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>With Callacy:</h3>
            <ul className={ul}>
              {[
                "14 calls come in between 1 PM and 6 PM",
                "Callacy answers all 14 simultaneously on the first ring",
                "10 are booking requests, all 10 booked into the calendar during the call",
                "3 are general inquiries, all handled accurately, SMS follow-ups sent",
                "1 is an emergency that is escalated immediately to the on-call technician",
                "Jobs booked: 10+",
                "Emergency job added: additional $900–$1,500",
                "Revenue difference on one afternoon: $4,200–$6,300",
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
              <p className={p}>Australia's air conditioning and heating services industry is worth $13.1 billion in 2026. 7,383 businesses are competing for that revenue. During the summer peak, the difference between a business that captures every call and one that sends half to voicemail is measured in thousands of dollars per day.</p>
              <p className={p}>The AC companies winning the most work aren't necessarily the most experienced or the cheapest. They're the ones whose phone gets answered at 10 PM on a 42-degree night, the ones whose customers receive an SMS confirmation before they've even put the phone down.</p>
              <p className="mb-0 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300">Callacy answers that call. Books the job. Sends the confirmation. Alerts your technician. All before the customer considers calling someone else. For AC businesses looking to go beyond inbound calls, <Link href="/au/blog/ai-outbound-calling-home-service-businesses-australia" className={link}>AI outbound calling for home service businesses in Australia</Link> covers how automated follow-up on quotes and past customers adds another layer of recovered revenue.</p>
            </div>

            {/* CTA */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Never let a heatwave surge go to voicemail again</h3>
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
              >
                Start Free Trial →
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
