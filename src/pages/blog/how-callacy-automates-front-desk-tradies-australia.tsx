import { useState, useEffect, useRef } from "react";
import { ChevronDown, Phone } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const link = "text-primary hover:underline";

const TOC_ITEMS = [
  { id: "problem", label: "The Tradie Front Desk Problem" },
  { id: "what-it-means", label: "What Automating the Front Desk Means" },
  { id: "how-it-works", label: "How Callacy Works, Step by Step" },
  { id: "workflows", label: "6 Front Desk Workflows Automated" },
  { id: "before-after", label: "Before and After Callacy" },
  { id: "cost", label: "Receptionist vs Callacy Cost" },
  { id: "privacy", label: "Privacy and Compliance" },
  { id: "which", label: "Which Tradies Benefit Most" },
  { id: "faq", label: "FAQs" },
  { id: "why-switch", label: "Why Tradies Are Switching in 2026" },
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
        url="https://callacy.com/au/blog/how-callacy-automates-front-desk-tradies-australia"
        title="How Callacy Automates the Entire Front Desk for Tradies in Australia"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Does Callacy answer calls in an Australian accent?",
    a: "Yes. Callacy's voice AI uses natural Australian speech understanding, Australian English, local suburbs, postcodes, and the way Australians actually describe trade problems. Callers don't hear an American accent or a robotic menu. They hear a professional Australian voice that represents your business.",
  },
  {
    q: "What happens when a caller has an emergency?",
    a: "Callacy is configured to recognize emergency language burst pipes, gas leaks, power failures, and flooding. When a caller describes an urgent situation, the system immediately escalates the call, routes it to your mobile, and sends an alert. Routine bookings are handled automatically. Emergencies reach you directly.",
  },
  {
    q: "Can Callacy book jobs into my existing calendar or job management software?",
    a: "Yes. Callacy integrates with Google Calendar and Outlook for real-time appointment booking. For businesses using job management software, speak to the Callacy team about your specific integration requirements.",
  },
  {
    q: "Will my customers know they're talking to AI?",
    a: "Callacy's voice quality is designed to sound natural and conversational. Most callers experience it as a professional greeting rather than an automated system. Businesses can configure Callacy to disclose that it's an AI assistant if preferred.",
  },
  {
    q: "How long does setup take?",
    a: "Most Callacy setups go live within a single day. You provide your business information, services, and availability. Callacy handles the configuration. There's no IT team required and no complicated onboarding process.",
  },
  {
    q: "What does Callacy cost for a tradie business?",
    a: (
      <>Callacy starts at $89/month for the Starter plan (500 minutes, 3 AI agents, 2 concurrent calls). A Pay-As-You-Go option is available at $0.25/minute for businesses with variable or unpredictable call volume. See <Link href="/au" className={link}>Callacy's full pricing options</Link> for details.</>
    ),
  },
  {
    q: "Is Callacy only for inbound calls?",
    a: (
      <>Callacy's primary function for tradie businesses is inbound call handling, answering every call, qualifying leads, and booking jobs. For businesses also interested in outbound follow-up automation, read our guide to <Link href="/au/blog/ai-outbound-calling-home-service-businesses-australia" className={link}>AI outbound calling for home service businesses in Australia</Link>.</>
    ),
  },
  {
    q: "How is Callacy different from a standard answering service?",
    a: (
      <>A traditional answering service takes messages and passes them on to you, but you still have to return calls and manually book jobs. Callacy books the job during the call, automatically syncs to your calendar, sends the customer an SMS confirmation, and logs everything without any manual action required. It's the difference between a message-taker and a front desk that actually completes the transaction. For more on how <Link href="/au/blog/ai-receptionists-vs-human-employees-business-growth" className={link}>AI receptionists differ from human employees in terms of business growth</Link>, the comparison is worth understanding before making a choice.</>
    ),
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

export default function HowCallacyAutomatesFrontDeskTradiesAustralia() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy Automates the Entire Front Desk for Tradies",
    description:
      "Australian tradies miss 27–45% of inbound calls while on job sites. Callacy answers every call 24/7, books jobs in real time, sends SMS confirmations, and handles the entire front desk automatically no receptionist required.",
    canonical: "https://callacy.com/au/blog/how-callacy-automates-front-desk-tradies-australia",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/au/blog/how-callacy-automates-front-desk-tradies-australia"},"headline":"Callacy Automates the Entire Front Desk for Tradies","description":"Australian tradies miss 27–45% of inbound calls while on job sites. Callacy answers every call 24/7, books jobs in real time, sends SMS confirmations, and handles the entire front desk automatically no receptionist required.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02"}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        <BlogHero
          category="AI for Tradies"
          categoryIcon={<Phone className="w-3.5 h-3.5" />}
          title="How Callacy Automates the Entire Front Desk for Tradies in Australia"
          deck="Australian tradies miss 27–45% of inbound calls while on job sites. Callacy answers every call 24/7, books jobs in real time, sends SMS confirmations, and handles the entire front desk automatically no receptionist required."
          datePublished="2026-06-29"
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/how-callacy-automates-front-desk-tradies-australia.webp",
            alt: "How Callacy Automates the Entire Front Desk for Tradies in Australia",
            title: "How Callacy Automates the Entire Front Desk for Tradies in Australia",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">
            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              <Link href="/au" className={link}>Callacy</Link> automates the entire front desk for <Link href="/au/industries/tradies" className={link}>Australian tradies</Link>, answering every inbound call 24/7, booking jobs in real time, qualifying leads, sending SMS confirmations, handling after-hours inquiries, and logging every interaction automatically. No receptionist. No missed calls while you're on a roof or under a sink. No jobs were lost because you were elbow-deep in a pipe at 2 PM when a customer called. Callacy handles the front desk, so you handle the work. For <Link href="/au/industries/plumbing" className={link}>Australian plumbers</Link>, <Link href="/au/industries/electrician" className={link}>electricians</Link>, <Link href="/au/industries/hvac" className={link}>HVAC</Link> technicians, builders, and cleaners, it's the difference between a business that runs on your availability and a business that runs whether you're free or not.
            </div>

            {/* Problem */}
            <h2 id="problem" className={h2}>The Tradie Front Desk Problem Nobody Talks About Honestly</h2>
            <p className={p}>You're under a house at 11 AM. Your phone rings. You can't answer it.</p>
            <p className={p}>By the time you're back on your feet, the caller has already tried the next sparky on Google. You never knew they called. You never knew you lost the job.</p>
            <p className={p}>This happens dozens of times a week to Australian tradies, and most have no idea what it's actually costing them.</p>
            <p className={p}>The average Australian <Link href="/au/blog/best-ai-receptionist-for-small-business" className={link}>small business</Link> loses $126,000 per year to missed calls. For tradies, where each job is worth $500–$5,000, the math gets brutal fast. Australian businesses collectively lose an estimated $8 billion per year to unanswered calls and unfollowed inquiries, and trade businesses are among the most exposed.</p>
            <p className={p}>The reason is structural, not personal. A tradie's job is physical, on-site, and hands-on. You physically cannot answer a phone while you're pulling wire, clearing a drain, or installing an AC unit. That's not a failing; it's the nature of the work.</p>
            <p className={p}>But the customer on the other end doesn't know that. They just know you didn't answer. And according to research, 85% of callers who reach voicemail hang up without leaving a message. They call the next tradie on the list.</p>
            <p className={p}>The front desk problem isn't that tradies are bad at admin. It's that a one or two-person operation can't run a job and a reception desk at the same time.</p>
            <p className={p}>Callacy solves that.</p>

            {/* What it means */}
            <h2 id="what-it-means" className={h2}>What Automating the Front Desk Actually Means for a Tradie</h2>
            <p className={p}>When tradies hear "front desk automation," most think of a chatbot or an answering machine. That's not what this is.</p>
            <p className={p}>A fully automated front desk for a tradie business handles every customer interaction that happens before, during, and after the phone rings automatically, in a natural Australian voice, without you touching anything.</p>
            <h3 className={h3}>What Callacy's automated front desk covers:</h3>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Front Desk Task</th>
                    <th className={th}>Manual (You or a Receptionist)</th>
                    <th className={th}>Callacy (Automated)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Answer inbound calls</td><td className={td}>Only when available</td><td className={td}>24/7, every call, first ring</td></tr>
                  <tr><td className={tdFirst}>Book jobs into calendar</td><td className={td}>Manual entry required</td><td className={td}>Real-time, during the call</td></tr>
                  <tr><td className={tdFirst}>Qualify leads</td><td className={td}>Depends on who answers</td><td className={td}>Consistent, every time</td></tr>
                  <tr><td className={tdFirst}>Send SMS confirmation</td><td className={td}>Remembered sometimes</td><td className={td}>Automatic, after every call</td></tr>
                  <tr><td className={tdFirst}>Handle after-hours calls</td><td className={td}>Voicemail or missed</td><td className={td}>Answered and booked</td></tr>
                  <tr><td className={tdFirst}>Log call details</td><td className={td}>Manual CRM entry</td><td className={td}>Automatic sync</td></tr>
                  <tr><td className={tdFirst}>Handle multiple calls at once</td><td className={td}>One at a time</td><td className={td}>Unlimited simultaneous</td></tr>
                  <tr><td className={tdFirst}>Emergency call escalation</td><td className={td}>No system</td><td className={td}>Flagged and routed</td></tr>
                  <tr><td className={tdFirst}>Spam call filtering</td><td className={td}>You waste time</td><td className={td}>Filtered automatically</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>Every one of these tasks was previously either done manually, forgotten, or left on voicemail. Callacy handles all of them without a receptionist, a dedicated admin, or your availability.</p>

            {/* How it works */}
            <h2 id="how-it-works" className={h2}>How Callacy Works for a Tradie Business: Step by Step</h2>
            <h3 className={h3}>Step 1: Customer Calls</h3>
            <p className={p}>A customer calls your number. Whether it's 9 AM on a Tuesday or 9 PM on a Saturday, Callacy answers on the first ring in a natural Australian voice, not a robotic menu, not a recording, not "please hold."</p>
            <p className={p}>The AI introduces your business by name, exactly as you've configured it. Callers hear a professional greeting that sounds like your business, not like a call center.</p>
            <h3 className={h3}>Step 2: Job Details Are Captured</h3>
            <p className={p}>Callacy asks the caller what they need. It understands natural Australian speech, suburbs, postcodes, trade-specific language, and descriptions of urgency. "My hot water's gone" gets treated differently to "I'd like a quote for a new bathroom."</p>
            <p className={p}>For urgent jobs, Callacy recognizes emergency language and escalates accordingly. For standard bookings, it collects job type, location, preferred time, and contact details.</p>
            <h3 className={h3}>Step 3: Calendar Checked, Job Booked</h3>
            <p className={p}>Callacy checks your live calendar in real time, Google Calendar, Outlook, or your job management software, and offers available times to the caller. The appointment is confirmed and booked during the call. No callbacks needed. No double-booking. The job is in your system before the caller hangs up.</p>
            <h3 className={h3}>Step 4: SMS Confirmation Sent</h3>
            <p className={p}>After the call, the customer receives an automatic SMS confirmation of the job details, your business name, time, and address. Professional, immediate, and handled without you lifting a finger.</p>
            <h3 className={h3}>Step 5: You Receive a Summary</h3>
            <p className={p}>You get a text or notification with the job details, caller name, number, job type, location, and booked time. You finish the job you're on. The next job is already in the calendar.</p>

            {/* Workflows */}
            <h2 id="workflows" className={h2}>The 6 Front Desk Workflows Callacy Automates for Australian Tradies</h2>

            <h3 className={h3}>After-Hours Call Answering</h3>
            <p className={p}>Most Australian tradies close at 5 PM. Their customers call at 7 PM.</p>
            <p className={p}>Research consistently shows that 40–60% of service business calls come in outside standard business hours, evenings, weekends, and public holidays. For tradies, this is where the biggest revenue gap sits.</p>
            <p className={p}>A homeowner whose hot water system fails on a Sunday afternoon doesn't wait until Monday. They call every <Link href="/au/industries/plumbing" className={link}>plumber</Link> on Google until someone answers. With Callacy, that's you every time, regardless of when they call.</p>
            <p className={p}>After-hours calls are answered, jobs are booked, and SMS confirmations go out. By Monday morning, your week is already full.</p>

            <h3 className={h3}>Emergency Call Detection and Escalation</h3>
            <p className={p}>Not every call can wait. A burst pipe, a gas leak, or a total electrical failure needs a human response, not a booking confirmation.</p>
            <p className={p}>Callacy is configured to recognize emergency language. When a caller describes an urgent situation, the AI flags it immediately and routes the call to your mobile or on-call technician while still capturing all the details. You're notified instantly. The caller isn't left waiting.</p>
            <p className={p}>Routine calls are handled automatically. Emergencies reach you directly. The system knows the difference.</p>

            <h3 className={h3}>Lead Qualification</h3>
            <p className={p}>Not every inquiry is worth the same. A caller asking for a quote on a small repair is a different conversation than a caller with a $15,000 renovation scope.</p>
            <p className={p}>Callacy asks the right questions to qualify each lead before it reaches your job type, property type, urgency, location, and budget range. By the time a job lands in your calendar, you already know what you're walking into.</p>
            <p className={p}>This is the kind of screening a full-time receptionist would do, and most solo tradies skip entirely because there's no one to do it.</p>

            <h3 className={h3}>Spam and Telemarketer Filtering</h3>
            <p className={p}>Australian tradies are a primary target for cold calls from supply companies, warranty scam calls, and SEO service spam. Every spam call you answer is a billable minute wasted.</p>
            <p className={p}>Callacy filters these automatically. Recognized spam patterns are blocked before they reach you. Legitimate business calls are always answered. The time you used to spend on "have you thought about updating your Google listing" calls goes back to work.</p>

            <h3 className={h3}>Simultaneous Call Handling</h3>
            <p className={p}>Monday morning. You've just wrapped a job. Three people call within ten minutes: a referral from last week's customer, a new inquiry from your Google listing, and a past customer wanting a quote.</p>
            <p className={p}>With a human receptionist or just your own phone, one of those calls gets answered. Two go to voicemail. Two leads are likely lost.</p>
            <p className={p}>With Callacy, all three are answered simultaneously. All three conversations happen at the same time. All three are qualified and booked before you've finished packing your tools. For more on <Link href="/au/blog/how-ai-phone-agents-handle-multiple-calls" className={link}>how AI phone agents handle multiple calls at once</Link>, Callacy's system is built to handle exactly this scenario.</p>

            <h3 className={h3}>CRM and Job Management Integration</h3>
            <p className={p}>Every call Callacy handles is logged automatically with the caller's name, number, job details, outcome, and booking confirmation. This data syncs to your <Link href="/au/solutions/ai-crm-platform" className={link}>CRM</Link> or job management software without manual entry.</p>
            <p className={p}>For tradies using Google Calendar or Outlook, bookings appear instantly. For businesses using more advanced job management workflows, <Link href="/au/solution/api-integrations" className={link}>Callacy's integrations</Link> ensure every captured lead flows directly into your system.</p>
            <p className={p}>No spreadsheets. No sticky notes. No, I think I wrote that down somewhere.</p>

            {/* Before / after */}
            <h2 id="before-after" className={h2}>What a Tradie Business Looks Like Before and After Callacy</h2>
            <p className={p}>Before Callacy, a typical Wednesday for a two-person electrical business:</p>
            <ul className={ul}>
              {[
                "7 calls come in between 8 AM and 5 PM",
                "3 are answered (owner is on-site for 2, driving for 1)",
                "4 go to voicemail",
                "3 of those 4 callers hung up without leaving a message",
                "1 voicemail is returned at 6 PM, the caller has already booked someone else",
                "Effective lead capture rate: 43%",
                "Estimated lost revenue from those 3 missed calls: $1,500–$4,500",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <p className={p}>After Callacy on Wednesday:</p>
            <ul className={ul}>
              {[
                "7 calls come in between 8 AM and 5 PM",
                "All 7 are answered by Callacy on the first ring",
                "5 are qualified leads, all 5 are booked into the calendar during the call",
                "2 are information inquiries, both receive accurate answers, and SMS follow-ups",
                "The owner finishes his job, picks up his phone, and sees 5 new bookings waiting",
                "Effective lead capture rate: 100%",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <p className={p}>The work didn't change. The front desk did.</p>

            {/* Cost */}
            <h2 id="cost" className={h2}>Real Cost Comparison: Full-Time Receptionist vs Callacy for a Tradie Business</h2>
            <p className={p}>The instinctive comparison is salary versus subscription. The real comparison is total cost versus total coverage.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-3">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Cost Item</th>
                    <th className={th}>Full-Time Receptionist (AU)</th>
                    <th className={th}>Callacy</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Base salary</td><td className={td}>$55,000–$70,000/yr</td><td className={td}>—</td></tr>
                  <tr><td className={tdFirst}>Superannuation (11.5%)</td><td className={td}>$6,325–$8,050/yr</td><td className={td}>—</td></tr>
                  <tr><td className={tdFirst}>Annual leave (4 weeks)</td><td className={td}>$4,230–$5,385/yr</td><td className={td}>—</td></tr>
                  <tr><td className={tdFirst}>Sick leave (10 days)</td><td className={td}>$2,115–$2,692/yr</td><td className={td}>—</td></tr>
                  <tr><td className={tdFirst}>Recruitment + training</td><td className={td}>$3,000–$8,000 one-off</td><td className={td}>—</td></tr>
                  <tr><td className={tdFirst}>Platform subscription</td><td className={td}>—</td><td className={td}>$1,068–$3,600/yr</td></tr>
                  <tr><td className={tdFirst}>After-hours coverage</td><td className={td}>Not included</td><td className={td}>Included</td></tr>
                  <tr><td className={tdFirst}>Weekend coverage</td><td className={td}>Not included</td><td className={td}>Included</td></tr>
                  <tr><td className={tdFirst}>Simultaneous calls</td><td className={td}>1 at a time</td><td className={td}>Unlimited</td></tr>
                  <tr><td className={tdFirst}>Public holiday coverage</td><td className={td}>Not included</td><td className={td}>Included</td></tr>
                  <tr><td className={tdFirst}>Total annual cost</td><td className={td}>$70,670–$94,127</td><td className={td}>$1,068–$3,600</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mb-8 text-[13.5px] italic text-gray-500 dark:text-gray-400">Human receptionist figures based on SEEK 2026 salary data and ABS superannuation rate. Callacy costs are based on published pricing.</p>
            <p className={p}>The receptionist covers 38 hours per week across roughly 48 working weeks per year, about 28% of the total hours in a year. Callacy covers 100% of them.</p>
            <p className={p}>For a tradie business billing $500–$2,000 per job, recovering two additional booked jobs per month from calls that would otherwise go to voicemail covers Callacy's annual cost in the first month.</p>

            {/* Privacy */}
            <h2 id="privacy" className={h2}>Privacy and Compliance: What Australian Tradies Need to Know</h2>
            <p className={p}>Any AI phone system handling customer calls in Australia must operate within the country's privacy framework.</p>
            <p className={p}><span className={lead}>Privacy Act 1988 — Australian Privacy Principles:</span> Customer names, phone numbers, addresses, and job details collected during calls are personal information under the Privacy Act 1988. Any platform handling this data must comply with the Australian Privacy Principles (APPs), including secure storage, access to data on request, and breach notification obligations under the Notifiable Data Breaches scheme.</p>
            <p className={p}>Outbound follow-up calls to existing customers and inquiry callbacks are exempt from DNCR restrictions. Cold outbound campaigns to purchased lists must comply with DNCR. Most tradie use cases, such as inbound answering, inquiry follow-up, and appointment confirmation, fall within the exempt categories.</p>
            <p className={p}>Callacy operates in accordance with data storage and processing practices designed to align with the Australian Privacy Principles. Customer data stays in Australia.</p>

            {/* Which */}
            <h2 id="which" className={h2}>Which Tradies Benefit Most from Callacy's Front Desk Automation?</h2>
            <h3 className={h3}>Highest impact:</h3>
            <ul className={ul}>
              {[
                "Plumbers — emergency after-hours call volume, high per-job value, physically unable to answer on-site",
                "Electricians — similar on-site constraints, quote-heavy workflow, high inbound call volume",
                "HVAC and air conditioning — strong seasonal peaks, recurring maintenance bookings, after-hours demand",
                "Builders and renovators — long sales cycle, multiple follow-ups, high quote volume",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>Strong impact:</h3>
            <ul className={ul}>
              {[
                "Roofers — weather-driven demand spikes, after-hours emergency calls common",
                "Plaster and painting contractors — high quote volume, scheduling complexity with crews",
                "Landscapers and irrigation — seasonal demand, recurring customer relationships",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>Moderate impact:</h3>
            <ul className={ul}>
              {[
                "Cleaners — lower per-job value but strong recurring revenue from re-engagement",
                "Pest control — seasonal demand, good fit for appointment confirmation automation",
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

            {/* Why switch */}
            <h2 id="why-switch" className={h2}>Why Australian Tradies Are Making the Switch in 2026</h2>
            <p className={p}>The trade market in Australia is under more pressure than it's been in years. Trade apprenticeship commencements are down nearly 10% in the 12 months to September 2025, according to ABS data. Technicians and Trades Workers account for 51% of all persistent occupational shortages in Australia, according to Jobs and Skills Australia's 2025–2026 data. Demand is high. Supply is tight.</p>
            <p className={p}>In that environment, the tradies winning the most work aren't necessarily the most skilled. They're the ones who answer the phone. They're the ones whose customers get a booking confirmation on Saturday night. They're the ones whose calendar fills while their competitors are offline.</p>
            <p className={p}>Callacy doesn't make you a better tradie. It makes sure the work you've already earned doesn't slip through because you were doing the work you were already paid for.</p>
            <p className={p}>That's what automating the front desk actually means.</p>

            {/* CTA */}
            <div className="mt-12 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Let Callacy run the front desk while you run the job</h3>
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
