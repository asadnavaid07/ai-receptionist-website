import { useState, useEffect, useRef } from "react";
import { ChevronDown, Phone } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "why-matters", label: "Why It Matters" },
  { id: "what-is", label: "What Is an AI Receptionist?" },
  { id: "how-it-works", label: "How It Actually Works" },
  { id: "cost", label: "The Real Cost Comparison" },
  { id: "solves", label: "What It Actually Solves" },
  { id: "who", label: "Who Gets the Most Value" },
  { id: "what-to-look-for", label: "What to Look For" },
  { id: "concerns", label: "Common Concerns" },
  { id: "get-started", label: "How to Get Started" },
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
    <div className="hidden lg:block w-72 flex-shrink-0 sticky top-24 self-start">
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
      <nav className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
        Table of Contents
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
        url="https://callacy.com/au/blog/ai-receptionist-australia-answers-every-call"
        title="AI Receptionist in Australia: Answers Every Call, Around the Clock"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "How many calls can an AI receptionist handle at once?",
    a: "Unlike a person who can only take one call at a time, an AI receptionist handles unlimited simultaneous calls. There's no hold music and no busy signal, even during your busiest hour of the day.",
  },
  {
    q: "Can it handle Australian accents properly?",
    a: "Better platforms are trained specifically on Australian speech, including regional accents, slang, and local place names. Always test it against your own customer base before fully committing.",
  },
  {
    q: "Will it replace my staff?",
    a: "For most small businesses, it supplements rather than replaces. It absorbs the routine, repetitive call volume so your team can focus on higher-value, in-person, or genuinely complex work.",
  },
  {
    q: "What's the real difference between an AI receptionist and a virtual assistant?",
    a: "A virtual assistant is a real person, usually working remotely, who charges per minute or per call and has limited hours. An AI receptionist is software running 24/7 for a flat monthly fee.",
  },
  {
    q: "How much does it cost to get started?",
    a: "Entry-level plans in Australia typically start around $200 a month for basic answering and message-taking, scaling up toward $800 a month for full integrations and after-hours coverage.",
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

export default function AIReceptionistAustraliaAnswersEveryCall() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist in Australia: Answers Every Call 24/7",
    description:
      "See how an AI receptionist works, what it costs versus a human hire, and why Australian businesses are using it to stop losing calls and jobs after hours.",
    canonical: "https://callacy.com/au/blog/ai-receptionist-australia-answers-every-call",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/au/blog/ai-receptionist-australia-answers-every-call"},"headline":"AI Receptionist in Australia: Answers Every Call 24/7","description":"See how an AI receptionist works, what it costs versus a human hire, and why Australian businesses are using it to stop losing calls and jobs after hours.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02"}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <BlogHero
          category="AI Receptionist"
          categoryIcon={<Phone className="w-3.5 h-3.5" />}
          title="AI Receptionist in Australia: Answers Every Call, Around the Clock"
          deck="See how an AI receptionist works, what it costs versus a human hire, and why Australian businesses are using it to stop losing calls and jobs after hours."
          datePublished="2026-07-02"
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/ai-receptionist-australia-answers-every-call.webp",
            alt: "AI receptionist in Australia answering business calls 24/7",
            title: "AI Receptionist in Australia",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">
            <div className="rounded-xl border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              An <Link href="/au/solutions/ai-receptionist" className={link}>AI receptionist</Link> is software that answers your business phone using natural conversation rather than a rigid button-press menu. It understands full sentences, <Link href="/au/solutions/ai-appointment-booking" className={link}>books appointments</Link>, answers common questions, and transfers urgent calls to a real person, all day and all night, without needing a break. For Australian businesses, it typically costs a fraction of a full-time receptionist's salary and can be live within days. The real value isn't the technology itself. It's the calls, and the jobs, that stop slipping away after 5pm.
            </div>

            {/* Key Takeaways */}
            <h2 className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>Roughly 60% of calls to small businesses go unanswered, and most of those callers never call back. That's not a technology problem; it's a revenue problem.</span></li>
              <li className={li}>{bullet}<span>An AI receptionist is not the same as old-style IVR. It understands full sentences ("I need to move my Tuesday appointment to Thursday") instead of forcing callers through a menu tree.</span></li>
              <li className={li}>{bullet}<span>A full-time receptionist in Australia costs $55,000 to $70,000 a year, including super. A solid AI receptionist costs $200 to $800 per month, depending on features.</span></li>
              <li className={li}>{bullet}<span>The businesses that get the most value don't think of it as "buying AI." They think of it as recovering the jobs and appointments they were already losing.</span></li>
              <li className={li}>{bullet}<span>Setup is measured in days, not months, and doesn't require any coding or technical background.</span></li>
              <li className={li}>{bullet}<span>The best results come from picking a system trained for your specific industry, not a generic one bolted onto a phone line.</span></li>
            </ul>

            {/* Why matters */}
            <h2 id="why-matters" className={h2}>Why This Matters More Than Most Business Owners Realise</h2>
            <p className={p}>Every missed call has a cost, and it's usually bigger than it feels in the moment. A plumber who misses a call about a burst pipe might lose a $2,000 job to whoever answers next. A medical clinic that sends a caller to voicemail might lose a $500 appointment and the ongoing patient relationship that comes with it. A restaurant that can't pick up during a dinner rush might lose an entire catering order.</p>
            <p className={p}>Here's the number that should give any business owner pause: independent research on small-business phone handling puts the unanswered call rate between 22% and 62%, and the vast majority of those callers simply try the next business on the list rather than calling back. That's not a technology gap. That's revenue walking straight to a competitor.</p>
            <p className={p}>This is exactly the gap an AI receptionist is built to close. Not by replacing your team, but by making sure nobody who calls your business ever hits silence, a busy signal, or a voicemail box they'll never bother leaving a message in.</p>

            {/* What is */}
            <h2 id="what-is" className={h2}>What Is an AI Receptionist? (And Why It's Not the Same as an IVR)</h2>
            <p className={p}>An AI receptionist is a software agent that answers incoming calls, uses natural language processing to understand what the caller actually wants, and handles the request directly, whether that's booking an appointment, answering a question, or routing the call to the right person.</p>
            <p className={p}>If you've ever yelled "representative!" at a banking phone menu, you already know the frustration of old-style IVR. Those systems only understand rigid, pre-programmed paths: press 1 for this, press 2 for that. If your question doesn't fit neatly into one of those buckets, the call goes nowhere useful.</p>
            <p className={p}>An AI receptionist works completely differently. A caller can say something like "I need to push my Thursday appointment back an hour," and the system understands the request without requiring a specific menu option. Think of an IVR as a signpost. An AI receptionist is closer to someone who actually listens and helps.</p>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}></th>
                    <th className={th}>Traditional IVR</th>
                    <th className={th}>AI Receptionist</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Input method</td><td className={td}>Keypad presses or single-word commands</td><td className={td}>Full natural sentences</td></tr>
                  <tr><td className={tdFirst}>Flexibility</td><td className={td}>Fixed menu paths only</td><td className={td}>Understands context and intent</td></tr>
                  <tr><td className={tdFirst}>Answering FAQs</td><td className={td}>Can't, just routes or drops the call</td><td className={td}>Answers directly from your info</td></tr>
                  <tr><td className={tdFirst}>Booking appointments</td><td className={td}>Not possible</td><td className={td}>Books, reschedules, and confirms</td></tr>
                  <tr><td className={tdFirst}>Setup</td><td className={td}>Requires manual menu mapping</td><td className={td}>Configured in hours to days</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>For the fuller technical picture of how the pieces fit together, see our guide on <Link href="/au/blog/what-is-an-ai-voice-agent" className={link}>AI voice agents</Link>.</p>

            {/* How it works */}
            <h2 id="how-it-works" className={h2}>How Does an AI Receptionist Actually Work?</h2>
            <p className={p}>Behind the scenes, an AI receptionist combines a few components: speech recognition to convert the caller's voice into text, a language model to determine intent and decide what to say, and a natural-sounding voice to reply, usually within about a second. None of that complexity is something you need to manage. What you actually do is much simpler.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Set it up.</strong> You provide your business details, common questions, pricing, and how you want calls handled. No code required.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Connect your number.</strong> Your existing business number can forward to the AI, either for every call or just for after-hours and overflow.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Link your tools.</strong> The AI connects to your calendar, <Link href="/au/solutions/ai-crm-platform" className={link}>CRM</Link>, or job management software so bookings and lead details land where your team already looks.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Test it.</strong> Run sample calls covering your most common enquiries before going fully live.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Go live.</strong> From here, calls are answered, transcribed, and logged automatically. You get a summary of every call and can review the transcripts anytime.</span></li>
            </ul>
            <p className={p}>Most Australian businesses are fully operational within a week or two. See our breakdowns on <Link href="/au/blog/how-ai-phone-agents-handle-multiple-calls" className={link}>handling multiple calls</Link> and the <Link href="/au/blog/the-anatomy-of-an-ai-phone-agent" className={link}>anatomy of a phone agent</Link> if you want the technical detail.</p>

            {/* Mid CTA */}
            <div className="my-8 rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/20 px-7 py-7">
              <h3 className="text-xl font-bold text-black dark:text-white mb-2">Tired of Losing Calls to Voicemail?</h3>
              <p className="text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300 mb-5">See exactly how Callacy answers every call, books the job, and hands off to your team when it matters. No setup fee, no lock-in contract.</p>
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-7 py-3 text-[15px] font-bold text-white transition-transform hover:scale-105"
              >
                Try Callacy free →
              </a>
            </div>

            {/* Cost */}
            <h2 id="cost" className={h2}>The Real Cost: AI Receptionist vs Human Receptionist vs Virtual Assistant</h2>
            <p className={p}>This is usually the first question business owners ask, and the answer tends to surprise them.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}></th>
                    <th className={th}>Human Receptionist</th>
                    <th className={th}>Virtual Assistant Service</th>
                    <th className={th}>AI Receptionist</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Annual cost</td><td className={td}>$55,000–$70,000 + super</td><td className={td}>$300–$1,200/month, often per-minute</td><td className={td}>$200–$800/month flat</td></tr>
                  <tr><td className={tdFirst}>Availability</td><td className={td}>~38 hrs/week</td><td className={td}>Varies, 24/7 often costs extra</td><td className={td}>24/7/365</td></tr>
                  <tr><td className={tdFirst}>Concurrent calls</td><td className={td}>One at a time</td><td className={td}>Limited by staffing</td><td className={td}>Unlimited</td></tr>
                  <tr><td className={tdFirst}>Training time</td><td className={td}>Weeks to months</td><td className={td}>Days to weeks</td><td className={td}>Hours</td></tr>
                  <tr><td className={tdFirst}>Consistency</td><td className={td}>Varies by mood, shift, fatigue</td><td className={td}>Varies by agent assigned</td><td className={td}>Identical every call</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>A human receptionist brings genuine empathy and judgement that matters enormously for complex, high-stakes conversations. That's not something to replace. But for the bulk of calls, answering FAQs, booking appointments, capturing basic details, using a full salary to cover that is expensive and fragile. It only takes one sick day or one resignation to expose the gap. An AI receptionist handles the first layer at a fraction of the cost, freeing your team and budget for the calls that genuinely need a person. See our full comparison of <Link href="/au/blog/ai-receptionists-vs-human-employees-business-growth" className={link}>AI vs human receptionists</Link> for where each one wins.</p>

            {/* Solves */}
            <h2 id="solves" className={h2}>What an AI Receptionist Actually Solves (Not Just What It Does)</h2>
            <p className={p}>It's worth stepping back from the feature list for a second, because this is where many businesses make the wrong decision. The question isn't really "do I want AI answering my phone." The real questions are: how many calls are you missing, what does each one of those calls actually cost you, and what happens right now when nobody picks up.</p>
            <p className={p}>A business doesn't really want AI. It wants more booked appointments, fewer leads slipping away, and the revenue it was already losing back on the books. Reframed that way, the decision gets a lot simpler. "We use AI to answer the phone" is mildly interesting. "We stop the leads you currently lose after 5pm" is the actual value being delivered.</p>

            {/* Who */}
            <h2 id="who" className={h2}>Who Gets the Most Value From an AI Receptionist?</h2>
            <p className={p}>Almost any business with a phone line benefits, but a few groups see the sharpest return.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Trades and home services.</strong> Plumbers, electricians, and HVAC techs are usually on the tools when the phone rings. An AI receptionist captures the job details, books the quote, and gets the information to you instantly, so you're not losing work because you were up a ladder.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Medical and dental practices.</strong> Patients call constantly to book, reschedule, or ask about availability. An AI receptionist handles the routine booking volume so your front desk can focus on the patients in front of them. See our guide on <Link href="/au/industries/medical-clinic" className={link}>AI for medical clinics</Link>.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Legal firms.</strong> Potential clients often call several firms and go with whoever answers first. See our guide on the <Link href="/au/blog/best-ai-answering-service-law-firms-australia" className={link}>best AI answering service for law firms</Link>.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Real estate agencies.</strong> Buyer and tenant enquiries land at every hour of the day. See our guide for <Link href="/au/industries/real-estate" className={link}>AI receptionists for real estate</Link>.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Small businesses and solo operators.</strong> When you're a team of one to five, you can't justify a full-time receptionist, but you also can't afford to sound unprofessional. See our guide on the <Link href="/au/blog/best-ai-receptionist-for-small-business" className={link}>best AI receptionist for small business</Link>.</span></li>
            </ul>
            <p className={p}>For a broader look at how this plays out across appointment-heavy sectors, see our article on <Link href="/au/blog/ai-receptionist-medical-clinics-australia" className={link}>automating healthcare bookings</Link>.</p>

            {/* What to look for */}
            <h2 id="what-to-look-for" className={h2}>What to Look For Before You Choose One</h2>
            <p className={p}>Not every AI receptionist is built the same way, and the differences matter more than most comparison pages let on.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Genuine Australian voice and accent handling.</strong> The AI should understand local speech patterns, suburb names, and everyday phrasing, not stumble over anything that isn't American English.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Real integration, not just message-taking.</strong> If it takes a message but can't actually book into your calendar or CRM, it's only doing half the job.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Full call transcripts.</strong> You should be able to see exactly what was said on every call, both for quality control and to understand what your customers are actually asking.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">A clear escalation path.</strong> When a call falls outside what the AI can handle, or a caller specifically asks for a person, it needs to hand off cleanly, ideally with a short summary rather than a raw transcript.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Transparent, flat pricing.</strong> Watch for providers who charge per minute on top of a subscription. It gets expensive fast and makes budgeting unpredictable. Compare <Link href="/au/pricing" className={link}>pricing</Link> carefully.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Local support.</strong> If something needs adjusting, you want to talk to someone who understands Australian business context. See our comparison of <Link href="/au/blog/traditional-systems-vs-callacy-ai-solutions" className={link}>traditional systems vs Callacy</Link>.</span></li>
            </ul>

            {/* Concerns */}
            <h2 id="concerns" className={h2}>Common Concerns, Answered Honestly</h2>
            <h3 className={h3}>Will callers know they're talking to AI?</h3>
            <p className={p}>Modern voice quality has come a long way, and most callers don't notice for routine tasks like booking or leaving details. For businesses that want to be upfront about it, a brief disclosure line at the start of the call covers this cleanly.</p>
            <h3 className={h3}>What happens when the AI genuinely can't help?</h3>
            <p className={p}>A properly configured system recognises when a request is outside its scope, or when a caller specifically asks for a person, and transfers the call rather than trying to muddle through.</p>
            <h3 className={h3}>Is it reliable?</h3>
            <p className={p}>Cloud-based systems typically run above 99.9% uptime. They don't call in sick, and they don't have an off day.</p>
            <h3 className={h3}>Is my data handled properly?</h3>
            <p className={p}>Reputable providers store call data in line with the Privacy Act 1988 and should be transparent about where the data is stored and whether it's used to train models without consent. Worth asking directly before signing anything.</p>

            {/* Get started */}
            <h2 id="get-started" className={h2}>How to Get Started</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Work out what you're actually missing.</strong> How many calls go unanswered in a typical week? What are the most common questions? What happens to calls after hours right now?</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Decide what you need it to do.</strong> Just answer and take messages, or handle bookings and lead qualification too?</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Shortlist against the criteria above.</strong> Prioritise Australian voice quality, real integrations, and transparent pricing.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Configure and test it properly.</strong> Run it against your actual common enquiries before trusting it with live calls.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Go live and review the first few weeks closely.</strong> Most businesses see fewer missed calls and more booked appointments within the first month.</span></li>
            </ul>
            <p className={p}>See our practical guide on <Link href="/au/blog/how-to-build-ai-receptionists" className={link}>how to build AI receptionists</Link> for the fuller process, and our comparison of <Link href="/au/blog/best-ai-receptionists-australia" className={link}>the best AI receptionists in Australia</Link> for the broader market. If you're weighing outsourcing options, our breakdown of <Link href="/au/blog/ai-receptionist-vs-virtual-assistant-australia" className={link}>AI receptionist vs virtual assistant</Link> and our <Link href="/au/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared" className={link}>pricing comparison</Link> are both worth a read.</p>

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
            <h2 id="bottom-line" className={h2}>The Bottom Line</h2>
            <p className={p}>The businesses getting real value from an AI receptionist aren't chasing the newest tech for its own sake. They're recovering the calls, jobs, and appointments they were already losing every single week, and they're doing it for a fraction of what a full-time hire would cost.</p>
            <p className={p}>If your phone goes quiet after 5pm, or your team is constantly pulled away from real work to answer the same five questions, that's not a staffing problem you fix by hiring more people. It's a coverage gap an AI receptionist is specifically built to close.</p>

            {/* CTA */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Stop Losing Calls to Voicemail</h3>
              <p className="text-[15px] text-white/90 max-w-xl mx-auto mb-6">See how Callacy's AI receptionist answers every call, day or night, and hands off to your team with full context whenever it matters.</p>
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
