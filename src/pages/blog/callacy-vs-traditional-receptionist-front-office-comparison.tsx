import { useState, useEffect, useRef } from "react";
import { ChevronDown, Phone } from "lucide-react";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";

const TOC_ITEMS = [
  { id: "key-takeaways", label: "Key Takeaways" },
  { id: "receptionist-cost", label: "What a Receptionist Costs" },
  { id: "callacy-cost", label: "What Callacy Costs" },
  { id: "comparison", label: "Full Front Office Comparison" },
  { id: "after-hours", label: "The After-Hours Gap" },
  { id: "human-edge", label: "Where a Human Has the Edge" },
  { id: "hybrid", label: "The Hybrid Model" },
  { id: "doing-nothing", label: "The Real Cost of Doing Nothing" },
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
    <aside className="blog-sidebar-scroll hidden lg:block w-72 flex-shrink-0 sticky top-24 self-start  overflow-y-auto overscroll-contain pb-4"><nav className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
        Contents
      </div>
      <ol className="max-h-[260px] overflow-y-auto overscroll-contain scroll-smooth flex flex-col gap-0.5 pr-1">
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
    </nav><BlogTrialCTA /><BlogShare url="https://callacy.com/blog/callacy-vs-traditional-receptionist-front-office-comparison" title="Callacy vs Traditional Receptionist: Full Front Office Comparison" /></aside>
  );
}

const FAQ_ITEMS = [
  {
    q: "Is an AI receptionist as good as a human receptionist for small businesses?",
    a: "For routine call handling, answering, lead capture, appointment booking, FAQ responses, and after-hours coverage, AI receptionists match or exceed human performance on consistency, availability, and cost. For complex, emotionally sensitive, or relationship-dependent conversations, a human still has a meaningful edge. Most small businesses find that AI handles 80 to 90% of daily call volume effectively, with human involvement reserved for the remainder.",
  },
  {
    q: "What does a traditional receptionist cost per year for a small business?",
    a: "A full-time receptionist in the US costs between $40,000 and $60,000 per year when salary, payroll taxes, health benefits, paid time off, and training are included. Turnover costs, averaging one replacement every 1 to 2 years, add a further variable expense that most small businesses underestimate.",
  },
  {
    q: "Can Callacy replace a receptionist completely?",
    a: "For most small businesses that primarily need inbound calls answered, appointments booked, and leads captured, yes. For businesses where a significant share of calls involve complex situations requiring human judgment or emotionally sensitive conversations, a hybrid model of AI for volume and humans for escalations is typically the more practical approach.",
  },
  {
    q: "How does Callacy handle calls it can't resolve?",
    a: "When a call requires human involvement, an escalation, an unusual situation, or a caller who specifically requests to speak with a person, Callacy routes the call to the appropriate team member immediately, with the caller's details and call context automatically passed through.",
  },
  {
    q: "How long does it take to replace a receptionist with Callacy?",
    a: "Callacy setup takes a few hours; no IT team required. You configure the greeting, connect your calendar and CRM, and the system starts handling calls the same day. Replacing a traditional receptionist takes four to eight weeks, plus a further onboarding and training period before the replacement reaches full productivity.",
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

export default function CallacyVsTraditionalReceptionist() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs Traditional Receptionist: Office Comparison",
    description:
      "A traditional receptionist costs $40,000+ a year and works one shift. Here's a full front office comparison of Callacy vs a human receptionist across cost, availability, and performance.",
    canonical: "https://callacy.com/blog/callacy-vs-traditional-receptionist-front-office-comparison",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/callacy-vs-traditional-receptionist-front-office-comparison"},"name":"Callacy vs Traditional Receptionist: Office Comparison","headline":"Callacy vs Traditional Receptionist: Office Comparison","description":"A traditional receptionist costs $40,000+ a year and works one shift. Here's a full front office comparison of Callacy vs a human receptionist across cost, availability, and performance.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.4","reviewCount":"274","bestRating":"5","worstRating":"1"}}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero category="Receptionist Comparison" categoryIcon={<Phone className="w-3.5 h-3.5" />} title="Callacy vs Traditional Receptionist: Full Front Office Comparison" deck="A full front-office comparison of Callacy and a traditional receptionist across cost, availability, call handling, booking, and performance." datePublished="2026-06-23" image={{ src: "/BlogPictures/callacy-vs-traditional-receptionist-front-office-comparison.webp", alt: "Callacy versus a traditional receptionist" }} />

        {/* Breadcrumb */}
        <nav className="hidden" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><Link href="/" className="hover:text-red-600 transition-colors">Home</Link></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><Link href="/blog" className="hover:text-red-600 transition-colors">Blog</Link></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Callacy vs Traditional Receptionist</li>
          </ol>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0 max-w-4xl"><div className="hidden">

            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
              <Phone className="w-3.5 h-3.5" />
              Receptionist Comparison
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-5 text-black dark:text-white">
              Callacy vs Traditional Receptionist: Full Front Office Comparison
            </h1>

            <img
              src="/BlogPictures/callacy-vs-traditional-receptionist-front-office-comparison.webp"
              alt="Callacy vs Traditional Receptionist: Full Front Office Comparison"
              className="rounded-md w-full my-4"
            />

            <div className="flex flex-wrap items-center gap-3 text-[13px] text-gray-500 dark:text-gray-400 mb-8 pb-6 border-b border-gray-200 dark:border-white/10">
              <span className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-[11px] font-semibold">C</span>
                By Callacy Team
              </span>
              <span>•</span>
              <span>Published on June 23, 2026</span>
              <span>•</span>
              <span>12 min read</span>
              <span>•</span>
              <span>United States</span>
            </div>
            </div>

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              A traditional <Link href="/solutions/ai-receptionist" className={link}>receptionist</Link> works one shift, answers one call at a time, and costs between $40,000 and $60,000 per year before benefits. <Link href="/" className={link}>Callacy</Link> works 24 hours a day, handles unlimited simultaneous calls, and starts at $89 per month. That cost gap is obvious. This comparison covers everything else: the full front-office picture across availability, call quality, booking capability, lead capture, CRM integration, and the scenarios where a human still has the edge. If you're deciding between hiring and automating, this is the complete breakdown.
            </div>

            {/* Key takeaways */}
            <h2 id="key-takeaways" className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>A full-time receptionist in the US costs $40,000 to $60,000 per year in salary alone, before benefits, training, and turnover costs.</span></li>
              <li className={li}>{bullet}<span>Callacy starts at $89 per month and handles 24/7 answering, live appointment booking, lead qualification, and automatic CRM sync.</span></li>
              <li className={li}>{bullet}<span>A human receptionist handles one call at a time. Callacy handles unlimited simultaneous calls, no queue, no overflow to voicemail during peak hours.</span></li>
              <li className={li}>{bullet}<span>60% of service business calls come in outside traditional business hours. A traditional receptionist covers none of that window without overtime.</span></li>
              <li className={li}>{bullet}<span>Businesses implementing <Link href="/solution/ai-receptionist" className={link}>AI receptionists</Link> consistently report 40-60% overhead savings compared to traditional staffing models.</span></li>
              <li className={li}>{bullet}<span>Human receptionists still have an edge in complex, emotionally sensitive, and high-stakes conversations that require genuine judgment and empathy.</span></li>
            </ul>

            {/* Receptionist cost */}
            <h2 id="receptionist-cost" className={h2}>What a Traditional Receptionist Actually Costs</h2>
            <p className={p}>The salary figure is the starting point, not the total. A full-time receptionist in the US earns between $35,000 and $45,000 per year, depending on location and experience. Add employer-side costs, payroll taxes, health insurance, paid time off, sick days, and any training, and the real annual cost sits between $40,000 and $60,000.</p>
            <p className={p}>That figure also assumes zero turnover. The average receptionist tenure at a small business is under two years. Each departure triggers rehiring costs, a training period during which the replacement is below full productivity, and inevitable coverage gaps during the transition.</p>
            <p className={p}>Then there are the structural limits that no salary increase can fix: one call at a time, one shift per day, no coverage on weekends or public holidays without additional cost, and performance that varies with mood, workload, and experience level.</p>
            <p className={p}>For a detailed look at the <Link href="/blog/signs-your-business-needs-ai-receptionist" className={link}>signs that your business has outgrown manual phone handling</Link>, the pattern is consistent: call volume increases, the front desk gets stretched, and leads start slipping through the cracks before anyone notices.</p>

            {/* Callacy cost */}
            <h2 id="callacy-cost" className={h2}>What Callacy Costs and What That Covers</h2>
            <p className={p}>Callacy's Starter plan runs $89 per month. That covers 500 minutes across three AI agents, with two concurrent calls and a $0.12-per-minute overage rate. A pay-as-you-go option at $0.25 per minute removes the monthly commitment for businesses with unpredictable call volume.</p>
            <p className={p}>For that cost, Callacy handles:</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span>24/7 inbound call answering evenings, weekends, and public holidays</span></li>
              <li className={li}>{bullet}<span>Live <Link href="/solutions/ai-appointment-booking" className={link}>appointment</Link> booking directly into your calendar during the call</span></li>
              <li className={li}>{bullet}<span>Lead qualification capturing caller name, contact details, job type, and urgency</span></li>
              <li className={li}>{bullet}<span>Automatic CRM sync every call logged without manual data entry</span></li>
              <li className={li}>{bullet}<span>Simultaneous call handling, no queue, no missed calls during peak hours</span></li>
              <li className={li}>{bullet}<span>Consistent greeting and tone on every call, regardless of time or volume</span></li>
            </ul>
            <p className={p}>The annual cost at the Starter plan is $1,068. Against a conservative $45,000 for a full-time receptionist, the gap is $43,932 per year before accounting for the coverage hours a human can't provide.</p>

            {/* Comparison table */}
            <h2 id="comparison" className={h2}>Callacy vs Traditional Receptionist: Full Front Office Comparison</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Factor</th>
                    <th className={th}>Traditional Receptionist</th>
                    <th className={th}>Callacy AI Receptionist</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Annual Cost</td><td className={td}>$40,000–$60,000 (salary + benefits)</td><td className={td}>From $1,068/year</td></tr>
                  <tr><td className={tdFirst}>Availability</td><td className={td}>Business hours typically 8–5</td><td className={td}>24/7 including evenings, weekends, holidays</td></tr>
                  <tr><td className={tdFirst}>Simultaneous Calls</td><td className={td}>One at a time</td><td className={td}>Unlimited</td></tr>
                  <tr><td className={tdFirst}>Consistency</td><td className={td}>Varies by day, mood, workload</td><td className={td}>Identical on every call</td></tr>
                  <tr><td className={tdFirst}>After-Hours Coverage</td><td className={td}>Overtime cost or none</td><td className={td}>Always included</td></tr>
                  <tr><td className={tdFirst}>Appointment Booking</td><td className={td}>Manual calendar check required</td><td className={td}>Live during the call — automatic</td></tr>
                  <tr><td className={tdFirst}>CRM Data Entry</td><td className={td}>Manual error-prone</td><td className={td}>Automatic sync on every call</td></tr>
                  <tr><td className={tdFirst}>Lead Qualification</td><td className={td}>Depends on training and attention</td><td className={td}>Structured intake on every call</td></tr>
                  <tr><td className={tdFirst}>Setup Time</td><td className={td}>4–8 weeks (hiring + training)</td><td className={td}>Hours</td></tr>
                  <tr><td className={tdFirst}>Sick Days / Turnover</td><td className={td}>Coverage gaps real cost</td><td className={td}>None</td></tr>
                  <tr><td className={tdFirst}>Peak Hour Overflow</td><td className={td}>Queue or missed calls</td><td className={td}>All calls answered simultaneously</td></tr>
                  <tr><td className={tdFirst}>Complex Conversations</td><td className={td}>Strong genuine human judgment</td><td className={td}>Limited — escalates to human</td></tr>
                  <tr><td className={tdFirst}>Emotional Sensitivity</td><td className={td}>High empathy and nuance</td><td className={td}>Functional — not equivalent to human</td></tr>
                  <tr><td className={tdFirst}>Language Support</td><td className={td}>Depends on hire</td><td className={td}>Multi-language support available</td></tr>
                </tbody>
              </table>
            </div>

            {/* After hours */}
            <h2 id="after-hours" className={h2}>The After-Hours Gap That Costs More Than Most Businesses Realize</h2>
            <p className={p}>A traditional receptionist covers roughly 40 hours per week across standard business hours. That leaves approximately 128 hours per week, evenings, early mornings, weekends, and public holidays, with no coverage.</p>
            <p className={p}>For service businesses, those uncovered hours are often the highest-intent calling windows of the day. A homeowner whose boiler stops working at 8 PM is not going to wait until Monday morning. A patient who needs to reschedule an urgent <Link href="/solutions/ai-appointment-booking" className={link}>appointment</Link> on Saturday will call whoever answers. A new lead who finally has time to call after putting the kids to bed at 9 PM will book with the first business that answers.</p>
            <p className={p}>If you have ever wondered why calls at unusual hours rarely convert, the answer is usually that they were never answered in the first place. The <Link href="/blog/2am-missed-calls-no-answer" className={link}>problem of missed calls at 2 AM</Link> is not an edge case; it's a regular revenue leak for any service business relying on a human-only front desk.</p>
            <p className={p}>Callacy covers all 168 hours of the week at no additional cost.</p>

            {/* Human edge */}
            <h2 id="human-edge" className={h2}>Where a Human Receptionist Still Has the Edge</h2>
            <p className={p}>This comparison would not be honest without acknowledging what AI does not yet do as well as a trained human.</p>
            <p className={p}><span className={lead}>Complex, multi-part conversations.</span> When a caller has an unusual situation that doesn't fit a standard intake pattern, a dispute, a complicated account history, or a request that requires real-time judgment, a human receptionist navigates that more effectively than a rules-based or AI system.</p>
            <p className={p}><span className={lead}>Emotionally sensitive calls.</span> A patient calling in distress, a customer escalating a complaint, or a caller who needs to feel genuinely heard before they'll engage- these situations benefit from human empathy that current voice AI handles functionally but not equivalently.</p>
            <p className={p}><span className={lead}>Relationship-building with existing clients.</span> For businesses where the receptionist is a recognized, trusted voice to long-term clients, that personal continuity has real value that AI doesn't replicate.</p>
            <p className={p}><span className={lead}>Outbound proactive outreach.</span> A human receptionist can make judgment calls about when to proactively reach out, follow up on a difficult situation, or handle a sensitive client interaction with discretion. AI handles structured outbound well; nuanced outbound is still better handled by a human.</p>
            <p className={p}>For most <Link href="/blog/best-ai-receptionist-small-business-in-2026" className={link}>small businesses</Link>, these scenarios represent a minority of daily call volume, but they're real, and a hybrid model that keeps humans available for escalations while AI handles volume is often the most practical answer.</p>

            {/* Hybrid */}
            <h2 id="hybrid" className={h2}>The Hybrid Model Most Growing Small Businesses Use</h2>
            <p className={p}>The comparison isn't always between AI and humans. The businesses getting the most out of both approaches use AI for volume and humans for nuance.</p>
            <p className={p}>In practice, that looks like this: Callacy handles all inbound calls, answering instantly, capturing lead data, booking routine appointments, and qualifying jobs. When a call requires human judgment, a complaint, an unusual request, or a VIP client who expects personal handling, the system routes it to the appropriate person immediately.</p>
            <p className={p}>The front desk staff member, if there is one, no longer spends their day answering routine calls. They handle the 10 to 20% of calls that genuinely need human involvement, follow up on warm leads, and manage client relationships. The AI handles the remaining 80-90%.</p>
            <p className={p}>This is a meaningfully different job description from that of a traditional receptionist, and one that most business owners find more productive for both the business and the person in the role.</p>
            <p className={p}>To better understand how AI receptionists differ from simpler automated tools, <Link href="/blog/what-is-the-difference-between-an-ai-receptionist-and-a-chatbot" className={link}>consider the distinction between an AI receptionist and a chatbot</Link> to see where the capability boundaries actually lie.</p>

            {/* Doing nothing */}
            <h2 id="doing-nothing" className={h2}>The Real Cost of Doing Nothing</h2>
            <p className={p}>The comparison between Callacy and a traditional receptionist assumes a business is currently staffed. Many small businesses aren't handling calls personally, miss calls when occupied, or rely on voicemail.</p>
            <p className={p}>In that scenario, the cost of the status quo is not zero. Every unanswered call during a busy period, every missed after-hours inquiry, every lead that hit voicemail and didn't leave a message, those are direct revenue losses that compound every week.</p>
            <p className={p}>Research consistently shows small businesses lose an average of $126,000 per year to missed calls. That figure dwarfs the annual cost of either a traditional receptionist or an AI platform. The question isn't just which option costs less; it's which option recovers the most revenue from calls that are currently being lost.</p>
            <p className={p}>For a complete picture of the <Link href="/blog/what-is-the-difference-between-an-ai-receptionist-and-a-chatbot" className={link}>most ordinary phone answering mistakes small businesses make</Link> and what they're actually costing, the pattern is the same: missed calls, inconsistent handling, and no follow-up system compound into significant annual losses that neither a salary nor a software subscription makes visible until you run the numbers.</p>

            {/* FAQ */}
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

            {/* Bottom line */}
            <div id="bottom-line" className="mt-12 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border-l-4 border-red-600 px-7 py-7">
              <h2 className="text-2xl font-bold mb-4 text-black dark:text-white">The Bottom Line</h2>
              <p className={p}>The cost comparison between Callacy and a traditional receptionist is straightforward; the gap is significant, and the coverage advantage is clear. The more nuanced question is what your front desk actually handles day-to-day and which parts of that genuinely require a human.</p>
              <p className={p}>For most small service businesses, clinics, salons, law offices, HVAC companies, and real estate operations, the majority of inbound calls are routine: new inquiries, appointment requests, FAQ responses, and after-hours coverage. AI handles all of that reliably, at any hour, at a fraction of the cost.</p>
              <p className={p}>The human receptionist's role doesn't disappear in this model. It shifts toward the calls that actually need human judgment and away from the volume that doesn't. That shift is where most small businesses find they get more value from both.</p>
              <p className="mb-0 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300">To see how Callacy compares against other AI receptionist platforms, specifically, the <Link href="/blog/best-ai-receptionist-small-business-in-2026" className={link}>full comparison of the best AI receptionists for small businesses in 2026</Link> covers the category in detail.</p>
            </div>

            {/* CTA */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Put a 24/7 AI receptionist on your front desk</h3>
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
