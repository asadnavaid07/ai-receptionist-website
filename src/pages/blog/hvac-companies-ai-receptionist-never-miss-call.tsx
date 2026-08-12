import { useState, useEffect, useRef } from "react";
import { ChevronDown, Phone } from "lucide-react";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import { useTocAutoScroll } from "@/components/blog/useTocAutoScroll";

const TOC_ITEMS = [
  { id: "key-takeaways", label: "Key Takeaways" },
  { id: "why-hvac-lose-jobs", label: "Why HVAC Companies Lose Jobs" },
  { id: "what-it-does", label: "What an AI Receptionist Does" },
  { id: "after-hours", label: "The After-Hours Problem" },
  { id: "call-types", label: "HVAC Call Types Handled" },
  { id: "before-ai", label: "What HVAC Companies Did Before" },
  { id: "how-callacy-works", label: "How Callacy Works for HVAC" },
  { id: "what-to-look-for", label: "What to Look For" },
  { id: "faq", label: "Frequently Asked Questions" },
  { id: "bottom-line", label: "The Bottom Line" },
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
    <aside className="blog-sidebar-scroll hidden lg:block w-72 flex-shrink-0 sticky top-24 self-start overflow-y-auto overscroll-contain pb-4"><nav className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
        Contents
      </div>
      <ol ref={listRef} className="max-h-[260px] overflow-y-auto overscroll-contain scroll-smooth flex flex-col gap-0.5 pr-1">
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
    </nav><BlogTrialCTA /><BlogShare url="https://callacy.com/blog/hvac-companies-ai-receptionist-never-miss-call" title="How HVAC Companies Use AI to Never Miss a Call or Job in 2026" /></aside>
  );
}

const FAQ_ITEMS = [
  {
    q: "Can an AI receptionist handle HVAC emergency calls?",
    a: "Yes. Modern AI receptionists detect emergency keywords — such as no heat, AC failure, gas smell, and pipe burst — and route those calls immediately to your on-call technician through smart forwarding. Routine calls are handled by the AI. Emergencies reach a human within seconds.",
  },
  {
    q: "Will an AI receptionist book jobs directly into my dispatch system?",
    a: "Platforms like Callacy integrate directly with calendars and CRM systems to book service windows during the call. For HVAC companies using ServiceTitan, Jobber, or Housecall Pro, check integration availability before committing to a platform.",
  },
  {
    q: "What happens when multiple calls come in at the same time?",
    a: "AI receptionists handle unlimited simultaneous calls. During a peak surge — a heat wave, a cold snap, or a post-weekend Monday morning — every caller gets an immediate live answer regardless of how many others are calling at the same time.",
  },
  {
    q: "How much does an AI receptionist for HVAC cost?",
    a: "Most AI receptionist platforms for small businesses run between $50 and $200 per month. Callacy starts at $89 per month with a pay-as-you-go option for businesses with variable call volume. A single recovered installation job typically pays back several months of that cost.",
  },
  {
    q: "Do callers know they are speaking to an AI?",
    a: "With modern voice AI platforms like Callacy, most callers cannot distinguish the AI from a human receptionist. The voice handles natural pauses, interruptions, and accented speech in a way that feels conversational rather than automated.",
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

export default function HVACCompaniesAIReceptionist() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for HVAC Companies: Never Miss a Call",
    description: "MD: An AI receptionist for HVAC companies answers every call 24/7, books jobs, and captures leads you used to lose to voicemail. See how it works in 2026.",
    canonical: "https://callacy.com/blog/hvac-companies-ai-receptionist-never-miss-call",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/hvac-companies-ai-receptionist-never-miss-call"},"name":"AI Receptionist for HVAC Companies: Never Miss a Call","headline":"AI Receptionist for HVAC Companies: Never Miss a Call","description":"MD: An AI receptionist for HVAC companies answers every call 24/7, books jobs, and captures leads you used to lose to voicemail. See how it works in 2026.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.8","reviewCount":"266","bestRating":"5","worstRating":"1"}}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero category="HVAC AI Receptionist Guide" categoryIcon={<Phone className="w-3.5 h-3.5" />} title="How HVAC Companies Use AI to Never Miss a Call or Job in 2026" deck="See how HVAC companies use AI receptionists to answer every call, book service jobs, and route urgent requests around the clock." datePublished="2026-06-22" image={{ src: "/BlogPictures/hvac-companies-ai-receptionist-never-miss-call-2.webp", alt: "HVAC companies using AI to answer every call" }} />

        {/* Breadcrumb */}
        <nav className="hidden" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><Link href="/" className="hover:text-red-600 transition-colors">Home</Link></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><Link href={window.location.pathname.startsWith("/au") ? "/au/blog" : "/blog"} className="hover:text-red-600 transition-colors">Blog</Link></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">HVAC AI Receptionist</li>
          </ol>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0 max-w-4xl"><div className="hidden">
            <a href={window.location.pathname.startsWith("/au") ? "/au/blog" : "/blog"} className="not-prose inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">← Back to Blog</a>

            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
              <Phone className="w-3.5 h-3.5" />
              HVAC AI Receptionist Guide
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-5 text-black dark:text-white">
              How HVAC Companies Use AI to Never Miss a Call or Job in 2026
            </h1>

            <img
              src="/BlogPictures/hvac-companies-ai-receptionist-never-miss-call-2.webp"
              alt="How HVAC Companies Use AI to Never Miss a Call or Job in 2026"
              className="rounded-md w-full my-4"
            />

            <div className="flex flex-wrap items-center gap-3 text-[13px] text-gray-500 dark:text-gray-400 mb-8 pb-6 border-b border-gray-200 dark:border-white/10">
              <span className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-[11px] font-semibold">C</span>
                By Callacy Team
              </span>
              <span>•</span>
              <span>Published on June 22, 2026</span>
              <span>•</span>
              <span>7 min read</span>
              <span>•</span>
              <span>United States</span>
            </div>
            </div>

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              When a homeowner's AC stops working in the middle of summer, they don't leave a voicemail. They call the first HVAC company, wait three rings, and if nobody answers, they call the next one. That's the entire window. HVAC businesses lose more jobs to unanswered calls than to price competition, poor reviews, or any other factor. In 2026, the HVAC companies growing fastest aren't the ones with the best technicians; they're the ones that pick up every call, every time, including at 11 PM on a Saturday. This guide covers exactly how <Link href="/solutions/ai-receptionist" className="underline">AI receptionists</Link> are solving that problem for HVAC businesses of every size.
            </div>

            {/* Key Takeaways */}
            <h2 id="key-takeaways" className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              {[
                <>HVAC customers call multiple companies back-to-back and book with the first one that answers live. Voicemail is a lost job.</>,
                <>More than 60% of HVAC service calls come in outside <Link href="/blog/ai-voice-agent-vs-traditional-ivr-small-business" className="underline">traditional business</Link> hours — evenings, weekends, and holidays.</>,
                <>AI receptionists answer every call in under one second, qualify the job, and book the service window before the caller hangs up.</>,
                <>Emergency call detection routes urgent jobs, such as no heat, AC failure, or gas smell, directly to an on-call technician automatically.</>,
                <>Simultaneous call handling means a Monday morning surge after a weekend heatwave doesn't send half your callers to voicemail.</>,
                <>Callacy handles 24/7 answering, live job booking, lead qualification, and CRM sync for HVAC companies without the cost of a full-time receptionist.</>,
              ].map((t, i) => <li key={i} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>

            {/* Section 1 */}
            <h2 id="why-hvac-lose-jobs" className={h2}>Why HVAC Companies Lose More Jobs Than They Realise</h2>
            <p className={p}>The revenue leak in most HVAC businesses isn't visible on a balance sheet. There's no invoice for the job that went to a competitor because no one picked up at 7 PM. But the math is straightforward.</p>
            <p className={p}>A typical HVAC company misses roughly 25 to 30% of inbound calls during peak season — not because the phones aren't working, but because technicians are on job sites, the office is understaffed, or the call comes in after hours. At an average job value of $300 to $500 for a service call and $5,000 to $15,000 for a replacement installation, each missed call carries real dollar weight.</p>
            <p className={p}>The pattern repeats in a predictable cycle: a heat wave hits, call volume spikes, the front desk gets overwhelmed, calls start going to voicemail, <Link href="/blog/how-to-choose-the-best-ai-receptionist-for-home-services" className="underline">homeowners</Link> call the next company on Google, and the jobs disappear before anyone realises they were available.</p>
            <p className={p}>AI receptionists break that cycle entirely.</p>

            {/* Section 2 */}
            <h2 id="what-it-does" className={h2}>What an AI Receptionist Actually Does for an HVAC Company</h2>
            <p className={p}>An AI receptionist for HVAC does more than answer the phone. It handles the full intake workflow that typically requires a trained front-desk staff member.</p>
            <p className={p}><span className={lead}>Answers every call instantly.</span> No hold music, no rings to voicemail, no "please call back during business hours." The AI picks up in under one second and engages the caller conversationally, day or night, weekday or weekend.</p>
            <p className={p}><span className={lead}>Qualifies the job during the call.</span> Instead of taking a name and number, the AI asks the right questions: What's the issue? Is the system heating or cooling? How old is the unit? What's the address? Is this a residential or commercial property? That information goes directly to your <Link href="/solutions/ai-crm-platform" className="underline">CRM</Link> or dispatch board before the call ends.</p>
            <p className={p}><span className={lead}>Books the service window live.</span> The AI checks your calendar in real time, offers available slots, and confirms the booking during the conversation. The caller hangs up with a confirmed appointment, not a callback promise.</p>
            <p className={p}><span className={lead}>Detects and routes emergencies.</span> When a caller mentions no heat in winter, AC failure during a heat advisory, a gas smell, or any other emergency keyword, the system immediately routes the call to your on-call technician through smart forwarding. Routine calls get handled by the AI. Emergencies reach a human.</p>
            <p className={p}><span className={lead}>Handles simultaneous call surges.</span> During a peak weather event, ten or twenty calls can come in within the same hour. An AI receptionist handles all of them at once, with no queue, no hold time, and no missed jobs.</p>

            {/* Section 3 */}
            <h2 id="after-hours" className={h2}>The After-Hours Problem HVAC Companies Can't Afford to Ignore</h2>
            <p className={p}>More than 60% of <Link href="/industries/hvac" className="underline">HVAC service</Link> calls come in outside the traditional 9-to-5 window. Evening calls from homeowners who just got home to a broken system. Weekend calls when the office is closed. Holiday emergency calls when the furnace dies on Christmas morning.</p>
            <p className={p}>These aren't low-intent callers. They're often the highest-intent callers of the day — people with an immediate problem who are ready to book the moment someone picks up.</p>
            <p className={p}>Most HVAC companies handle after-hours calls one of two ways: either with a voicemail that nobody checks until Monday morning, or with an answering service that takes a message and promises a callback. Neither converts. The homeowner has already booked with whoever picked up first.</p>
            <p className={p}>An AI receptionist handles after-hours calls exactly the same way it handles business-hours calls — by qualifying the job, checking the calendar, and booking the appointment in real time. The caller doesn't know or care that it's 9 PM. They called, someone answered, and the job is booked.</p>

            {/* Table */}
            <h2 id="call-types" className={h2}>HVAC Call Types an AI Receptionist Handles</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Call Type</th>
                    <th className={th}>What the AI Does</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Routine service request</td><td className={td}>Qualifies job details, books service window, syncs to CRM</td></tr>
                  <tr><td className={tdFirst}>Emergency repair (no heat / AC)</td><td className={td}>Detects urgency, routes to on-call technician immediately</td></tr>
                  <tr><td className={tdFirst}>New installation enquiry</td><td className={td}>Captures contact info, qualifies property details, schedules estimate</td></tr>
                  <tr><td className={tdFirst}>Maintenance plan enquiry</td><td className={td}>Answers FAQ, captures lead, books follow-up or call with owner</td></tr>
                  <tr><td className={tdFirst}>After-hours call</td><td className={td}>Full intake and booking, same as business hours</td></tr>
                  <tr><td className={tdFirst}>Peak surge (multiple simultaneous calls)</td><td className={td}>Handles all calls at once — no queue, no voicemail</td></tr>
                  <tr><td className={tdFirst}>Existing customer callback request</td><td className={td}>Logs details, routes to the correct team member</td></tr>
                </tbody>
              </table>
            </div>

            {/* Section 4 */}
            <h2 id="before-ai" className={h2}>What HVAC Companies Were Doing Before — And Why It Doesn't Scale</h2>
            <p className={p}><span className={lead}>Option 1: Front desk staff.</span> A full-time receptionist costs $35,000 to $45,000 per year in salary alone, before benefits and training. They work one shift, answer one call at a time, and aren't available at 10 PM when a homeowner's furnace goes out.</p>
            <p className={p}><span className={lead}>Option 2: Answering service.</span> Traditional answering services take messages and promise callbacks. They don't book jobs, qualify leads, or integrate with your dispatch system. The callback rarely happens fast enough to win the job.</p>
            <p className={p}><span className={lead}>Option 3: Voicemail.</span> The majority of HVAC callers who reach voicemail do not leave a message. They call the next company.</p>
            <p className={p}>None of these options scales with call volume, reliably covers after-hours, or converts callers at the rate a live answer does. AI receptionists solve all three problems simultaneously.</p>

            {/* Section 5 */}
            <h2 id="how-callacy-works" className={h2}>How Callacy Works for HVAC Companies</h2>
            <p className={p}><Link href="/" className="underline">Callacy</Link> is an AI receptionist built for small and mid-sized businesses, including HVAC contractors, that need professional call handling without the cost or complexity of enterprise software.</p>
            <p className={p}>Setup takes hours. You configure your greeting, connect your calendar and CRM, and the AI starts <Link href="/solutions/ai-phone-answering" className="underline">answering calls</Link> the same day. No IT team, no implementation project, no sales process.</p>
            <p className={p}>The voice handles natural conversation, not a menu tree or a robotic prompt. Callers engage with the AI in the same way they would with a trained front-desk staff member. The system qualifies the job, books the service window, and automatically pushes all call details to your CRM.</p>
            <p className={p}>For HVAC companies operating on tight margins, the math is straightforward: Callacy's Starter plan costs $89 per month. A single recovered emergency installation job is worth more than a year of that cost.</p>

            {/* Section 6 */}
            <h2 id="what-to-look-for" className={h2}>What to Look for in an AI Receptionist for HVAC</h2>
            <p className={p}>Not every AI receptionist is built for the way HVAC businesses actually operate. Before committing to a platform, check for these five things:</p>
            <p className={p}><span className={lead}>Live <Link href="/solutions/ai-appointment-booking" className="underline">appointment booking</Link>.</span> The AI should book directly into your calendar during the call, rather than sending an SMS link or taking a message for a callback. A caller who has to complete a booking step after the call drops off more often than they convert.</p>
            <p className={p}><span className={lead}>Emergency call detection.</span> HVAC emergencies require immediate human response. The system should recognise urgency signals in the conversation and route those calls to your on-call technician in real time.</p>
            <p className={p}><span className={lead}>Simultaneous call handling.</span> During a peak weather event, you need the system to handle every incoming call at once, not queue callers or send overflow to voicemail.</p>
            <p className={p}><span className={lead}>CRM and dispatch integration.</span> Job details captured during the call should flow directly into ServiceTitan, Jobber, Housecall Pro, HubSpot, or whatever system your team uses. Manual data entry between systems means lost information and wasted time.</p>
            <p className={p}><span className={lead}>Transparent pricing.</span> Avoid platforms that charge per unique caller; costs spike unpredictably during high-volume periods. Minute-based or flat-rate pricing gives you a predictable monthly cost regardless of how busy the season gets.</p>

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
              <p className={p}>HVAC companies don't lose jobs because of bad service. They lose them because no one picked up. The homeowner called, left a voicemail, and booked with the company that answered.</p>
              <p className={p}>An AI receptionist solves that problem completely — not by improving how you handle calls, but by ensuring every call gets handled, every time, at any hour, regardless of what your team is doing on the job site.</p>
              <p className="mb-0 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300">For HVAC businesses running on call volume, that's not a technology upgrade. It's a revenue decision.</p>
            </div>

            {/* CTA */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Stop losing HVAC jobs to missed calls</h3>
              <p className="text-rose-100 mb-6 max-w-xl mx-auto">
                Callacy answers every call 24/7, qualifies jobs automatically, books service windows into your calendar, and syncs everything to your CRM — without a receptionist on payroll.
              </p>
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
              >
                Try Callacy free →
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
