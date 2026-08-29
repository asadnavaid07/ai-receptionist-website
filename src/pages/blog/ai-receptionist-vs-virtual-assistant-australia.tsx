import { useState, useEffect, useRef } from "react";
import { ChevronDown, Phone } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "confused", label: "Why Businesses Are Confused" },
  { id: "what-ai", label: "What Is an AI Receptionist?" },
  { id: "what-va", label: "What Is a Virtual Assistant?" },
  { id: "differences", label: "7 Key Differences" },
  { id: "which", label: "Which One Do You Need?" },
  { id: "industries", label: "Industry-Specific Applications" },
  { id: "mistakes", label: "Common Mistakes" },
  { id: "future", label: "Where AI Receptionists Are Heading" },
  { id: "faq", label: "FAQ" },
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
        url="https://callacy.com/au/blog/ai-receptionist-vs-virtual-assistant-australia"
        title="AI Receptionist vs Virtual Assistant: 7 Key Differences for Australian Businesses"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Is an AI receptionist the same as a virtual receptionist?",
    a: "No. A virtual receptionist is typically a human working remotely to answer calls. An AI receptionist is software that automatically handles calls. Both answer phones, but their costs, availability, and scalability differ significantly.",
  },
  {
    q: "Can an AI receptionist replace a virtual assistant completely?",
    a: "No. They solve different problems. An AI receptionist handles inbound phone calls. A virtual assistant handles admin tasks. If you have both problems, you likely need both solutions.",
  },
  {
    q: "How much does an AI receptionist cost in Australia compared to a virtual assistant?",
    a: "AI receptionists in Australia typically cost $89–$500 per month. Virtual assistant services range from $800 to $2,500 per month, depending on the hours and tasks. For call handling specifically, AI is significantly more cost-effective.",
  },
  {
    q: "Is an AI receptionist compliant with Australian privacy laws?",
    a: "It depends on the provider. All businesses handling patient or client data in Australia must comply with the Privacy Act 1988 and Australian Privacy Principles. Before deploying any AI phone tool, confirm data storage location, encryption standards, and breach notification processes with the provider.",
  },
  {
    q: "What happens when an AI receptionist can't answer a question?",
    a: "Quality AI receptionists are configured to recognize when a query is outside their scope and either transfer the call to a human or take a detailed message for follow-up. They don't guess or provide inaccurate information.",
  },
  {
    q: "Do Australian callers know they're talking to an AI?",
    a: "Modern AI receptionists use natural-sounding voices that many callers don't immediately identify as AI. Businesses can choose to disclose upfront that callers are speaking with an AI assistant, and many do.",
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

export default function AIReceptionistVsVirtualAssistantAustralia() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist vs Virtual Assistant: 7 Key Differences | Callacy",
    description: "AI receptionist vs virtual assistant: two different tools for two different problems. See the 7 key differences in cost, availability, and function, and find out which one your Australian business actually needs.",
    canonical: "https://callacy.com/au/blog/ai-receptionist-vs-virtual-assistant-australia",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/au/blog/ai-receptionist-vs-virtual-assistant-australia"},"headline":"AI Receptionist vs Virtual Assistant: 7 Key Differences","description":"AI receptionist vs virtual assistant: two different tools for two different problems. See the 7 key differences in cost, availability, and function, and find out which one your Australian business actually needs.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02"}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        <BlogHero
          category="AI vs Virtual Assistant"
          categoryIcon={<Phone className="w-3.5 h-3.5" />}
          title="AI Receptionist vs Virtual Assistant: 7 Key Differences for Australian Businesses"
          deck="AI receptionist vs virtual assistant: two different tools for two different problems. See the 7 key differences in cost, availability, and function, and find out which one your Australian business actually needs."
          datePublished="2026-06-25"
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/ai-receptionist-vs-virtual-assistant-australia.webp",
            alt: "ai-receptionist-vs-virtual-assistant-australia",
            title: "AI Receptionist vs Virtual Assistant: 7 Key Differences for Australian Businesses",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">
            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              An AI receptionist answers phone calls automatically, 24/7, books appointments in real time, and handles inbound call workflows without human involvement. A virtual assistant is typically a remote human worker who manages admin tasks, emails, scheduling, and data entry, usually during business hours only. They solve different problems. Choosing the wrong one costs Australian small businesses thousands in missed calls or wasted admin spend.
            </div>

            {/* Why confused */}
            <h2 id="confused" className={h2}>Why Australian Businesses Are Confused About This</h2>
            <p className={p}>Search for <Link href='/au/blog/best-ai-receptionist-for-small-business' className='underline'>AI receptionist</Link> or <Link href='/au/blog/best-virtual-answering-services-small-businesses' className='underline'>virtual assistant</Link> in Australia, and you'll find both terms used almost interchangeably. They're not the same thing.</p>
            <p className={p}>A physiotherapy clinic in Brisbane needs after-hours <Link href='/au/solutions/ai-appointment-booking' className='underline'>appointment booking</Link>appointment booking. A virtual assistant working 9–5 from Manila doesn't solve that problem. An AI receptionist does.</p>
            <p className={p}>A law firm in Sydney needs someone to manage client emails, prepare documents, and coordinate calendars. An AI receptionist that only answers calls doesn't solve that problem. A virtual assistant does.</p>
            <p className={p}>The confusion is costing businesses money, either by paying for a solution that doesn't match the problem or by missing calls because the wrong tool was deployed.</p>
            <p className={p}>This guide breaks down exactly what each solution does, where each one fails, and how to decide which one your Australian business actually needs.</p>

            {/* What is AI receptionist */}
            <h2 id="what-ai" className={h2}>What Is an AI Receptionist?</h2>
            <p className={p}>An AI receptionist is a software system that answers inbound phone calls using <Link href='/au/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook'>voice AI.</Link> It understands natural speech, responds in real time, and handles front-desk tasks automatically — without a human on the other end.</p>
            <h3 className={h3}>What an AI receptionist does:</h3>
            <ul className={ul}>
              {[
                "Answers calls instantly, 24 hours a day, 7 days a week.",
                "Books, reschedules, and confirms appointments in real time.",
                "Qualifies inbound leads by asking the right questions",
                "Answers FAQs based on your business information",
                "Routes urgent calls to the right person",
                "Sends SMS confirmations and follow-ups after calls",
                "Logs call details automatically into your CRM.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>What an AI receptionist does not do:</h3>
            <ul className={ul}>
              {[
                "Manage emails or written communications.",
                "Handle complex administrative tasks.",
                "Make outbound sales calls (in most configurations)",
                "Replace a practice manager or office coordinator.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>

            {/* What is VA */}
            <h2 id="what-va" className={h2}>What Is a Virtual Assistant?</h2>
            <p className={p}>A virtual assistant (VA) is a remote human worker, either hired directly or through a service, who handles administrative tasks for your business. They work defined hours, communicate via email, chat, or calls, and can be trained on your specific processes.</p>
            <h3 className={h3}>What a virtual assistant does:</h3>
            <ul className={ul}>
              {[
                "Manages emails and written correspondence",
                "Handles calendar and diary management",
                "Prepares documents, reports, and presentations",
                "Conducts research and data entry",
                "Manages social media and basic marketing tasks",
                "Coordinates between team members and clients",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>What a virtual assistant does not do:</h3>
            <ul className={ul}>
              {[
                "Answer phone calls outside their working hours.",
                "Handle simultaneous inbound calls.",
                "Respond instantly; there is always a human response lag.",
                "Work at 2 AM when your after-hours caller needs to book",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>

            {/* 7 differences */}
            <h2 id="differences" className={h2}>7 Key Differences: AI Receptionist vs Virtual Assistant</h2>

            <h3 className={h3}>Difference 1: Availability</h3>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr><th className={th}></th><th className={th}>AI Receptionist</th><th className={th}>Virtual Assistant</th></tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Hours</td><td className={td}>24/7/365</td><td className={td}>Typically 8–10 hrs/day, Mon–Fri</td></tr>
                  <tr><td className={tdFirst}>After-hours coverage</td><td className={td}>Included</td><td className={td}>Extra cost or unavailable</td></tr>
                  <tr><td className={tdFirst}>Public holidays</td><td className={td}>Always available</td><td className={td}>Usually unavailable</td></tr>
                  <tr><td className={tdFirst}>Response time</td><td className={td}>Instant (milliseconds)</td><td className={td}>Minutes to hours</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}><span className="font-semibold text-black dark:text-white">Why it matters for Australian businesses:</span> Research from ACMA shows 78% of Australian consumers expect businesses to be accessible outside standard hours. A virtual assistant working 9–5 leaves a 16-hour gap every day where calls go unanswered.</p>

            <h3 className={h3}>Difference 2: Primary Function</h3>
            <p className={p}>An AI receptionist is built for inbound phone calls. A virtual assistant is built for admin task management.</p>
            <p className={p}>These are fundamentally different jobs. An AI receptionist cannot draft your contracts. A virtual assistant cannot answer three simultaneous calls at 7 PM.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">The mistake most Australian SMBs make:</span> Hiring a virtual assistant and assuming calls are covered. They're not. The VA is handling emails. The phone is ringing out.</p>

            <h3 className={h3}>Difference 3: Cost Structure</h3>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr><th className={th}>Cost Item</th><th className={th}>AI Receptionist</th><th className={th}>Virtual Assistant</th></tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Monthly cost (AU)</td><td className={td}>$89–$500/mo</td><td className={td}>$800–$2,500/mo</td></tr>
                  <tr><td className={tdFirst}>Annual cost</td><td className={td}>$1,068–$6,000</td><td className={td}>$9,600–$30,000</td></tr>
                  <tr><td className={tdFirst}>After-hours coverage</td><td className={td}>Included</td><td className={td}>Premium add-on</td></tr>
                  <tr><td className={tdFirst}>Setup cost</td><td className={td}>$0–$500</td><td className={td}>Recruitment + onboarding</td></tr>
                  <tr><td className={tdFirst}>Simultaneous calls</td><td className={td}>Unlimited</td><td className={td}>1 at a time</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mb-4 text-[13px] text-gray-500 dark:text-gray-400">AI receptionist pricing based on Callacy and market data. VA costs based on Australian VA service pricing as of 2026.</p>
            <p className={p}>For a business receiving 200+ calls per month, the cost difference between an AI receptionist and a human VA handling calls is significant, often $15,000–$25,000 per year.</p>

            <h3 className={h3}>Difference 4: Scalability</h3>
            <p className={p}>An AI receptionist handles one call or one thousand calls with identical response time and quality. There is no "busy signal." No caller waits on hold because someone else is already on the phone.</p>
            <p className={p}>A virtual assistant handles one task at a time. During a busy Monday morning, a VA answering calls means emails are piling up. During a campaign spike, a VA simply cannot scale.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Practical example:</span> A real estate agency in Melbourne runs a property launch on a Saturday. 60 inquiry calls come in between 10 AM and 1 PM. An AI receptionist answers all 60. A virtual assistant answers one.</p>

            <h3 className={h3}>Difference 5: Consistency</h3>
            <p className={p}>A virtual assistant is human. Humans have good days and bad days. Scripts get improvised. Details get missed. Information varies depending on who took the call.</p>
            <p className={p}>An AI receptionist delivers identical responses every time, based on your business information. Every caller gets the same accurate answer about your hours, pricing, location, and availability, regardless of what time they call or how many times the same question has been asked that day.</p>
            <p className={p}>For regulated industries, medical <Link href='/au/industries/hospital-travel' className='underline'>clinics</Link>, <Link href='/au/industries/tradies' className='underline'>tradies</Link>, <Link href='/au/industries/legal' className='underline'>legal firms</Link>, and financial services, consistency in what is communicated to clients matters legally and professionally.</p>

            <h3 className={h3}>Difference 6: Integration with Business Systems</h3>
            <p className={p}>Modern AI receptionists integrate directly with scheduling software, CRMs, and practice management systems. When a patient books an appointment, it appears in your calendar immediately no manual entry required.</p>
            <p className={p}>Virtual assistants can also manage your calendar and CRM, but it involves human action: receiving information, logging in, and entering data. Every step introduces a delay and a potential for error.</p>
            <p className={p}>For Australian clinics and service businesses, AI receptionists that integrate with systems like HubSpot, Google Calendar, and practice management software significantly reduce admin overhead compared to a VA manually updating records after each call.</p>

            <h3 className={h3}>Difference 7: Privacy Act Compliance</h3>
            <p className={p}>This difference is rarely discussed, and it matters significantly for Australian businesses in regulated industries.</p>
            <p className={p}>Under Australia's Privacy Act 1988 and the Australian Privacy Principles (APPs), health information and personal data collected during client interactions must be handled in accordance with strict requirements. This applies to every private sector health service provider, regardless of turnover.</p>
            <h3 className={h3}>AI receptionist compliance considerations:</h3>
            <ul className={ul}>
              {[
                "Where is call data stored? (Must be compliant with Australian data residency requirements)",
                "Is data encrypted in transit and at rest?",
                "Does the provider have a data breach notification process? (Required under the NDB scheme)",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>Virtual assistant compliance considerations:</h3>
            <ul className={ul}>
              {[
                "Is the VA located overseas? If so, APPs still apply to data you share with them.",
                "Are client details, names, health information, and financial data being accessed by a third party in a way that meets your privacy obligations?",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <p className={p}>Both solutions carry compliance obligations. The difference is that reputable AI receptionist providers in Australia build compliance into their platform. With overseas VAs, the compliance burden falls on you.</p>

            {/* Which one */}
            <h2 id="which" className={h2}>Which One Does Your Australian Business Actually Need?</h2>
            <p className={p}>Use this framework to decide:</p>
            <h3 className={h3}>Choose an AI Receptionist if:</h3>
            <ul className={ul}>
              {[
                "Your primary problem is missed calls, especially after hours, weekends, or during busy periods.",
                "You run a service business where appointments drive revenue (clinic, tradie, salon, real estate, legal)",
                "You need instant response; callers won't wait, they'll call a competitor.",
                "You want to reduce front desk workload without adding headcount.",
                "Your call volume is unpredictable, some days 10 calls, some days 80",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>Choose a Virtual Assistant if:</h3>
            <ul className={ul}>
              {[
                "Your primary problem is administrative overload — emails, documents, research, coordination.",
                "You need someone who can handle complex, judgment-based tasks that require human reasoning.",
                "Phone calls are low volume or not time-sensitive",
                "You need written communication managed professionally.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>Consider Both if:</h3>
            <ul className={ul}>
              {[
                "You have high call volume and significant admin overhead.",
                "Your front desk team is handling both phones and admin, and neither is getting done well.",
                "You're scaling and need coverage across multiple channels simultaneously.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>

            {/* Industry-specific */}
            <h2 id="industries" className={h2}>Industry-Specific Applications in Australia</h2>
            <p className={p}>The <Link href='/au/blog/ai-receptionist-medical-practice-sydney'>AI receptionist at Medical and Allied Health Clinics</Link> handles appointment booking, after-hours calls, and FAQ responses. VA handles insurance paperwork, referral coordination, and correspondence with practitioners. Both serve different functions and don't replace each other.</p>
            <p className={p}>Legal Firms' AI receptionist captures after-hours inquiries, <Link href='/au/solutions/ai-lead-qualification'>qualifies leads</Link>, and books consultations. VA manages document preparation, client correspondence, and matter coordination during business hours.</p>
            <p className={p}>Real Estate Agencies' AI receptionist handles weekend inspection inquiries and after-hours property calls. VA manages listing administration, client follow-up emails, and database management.</p>
            <p className={p}>Trade Businesses AI receptionist answers job inquiries while the tradie is on-site, books jobs in real time, and handles emergency call routing. VA handles invoicing, supplier coordination, and administrative paperwork.</p>

            {/* Mistakes */}
            <h2 id="mistakes" className={h2}>Common Mistakes Australian Businesses Make</h2>
            <p className={p}><span className="font-semibold text-black dark:text-white">Mistake 1: Using a VA to cover phone calls.</span> A VA working 9–5 doesn't solve your after-hours call problem. 60% of calls come outside standard business hours. A VA answering emails won't capture them.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Mistake 2: Expecting an AI receptionist to replace a VA.</span> An AI receptionist answers calls. It does not draft proposals, manage your inbox, or coordinate your team. If the admin is your problem, an AI receptionist won't fix it.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Mistake 3: Choosing based on price alone.</span> The cheapest virtual assistant service often means overseas workers with limited Australian business context. The cheapest AI receptionist often means rigid scripting that frustrates callers. Match the solution to the problem, not the price tag.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Mistake 4: Not checking Privacy Act compliance.</span> Australian businesses in healthcare, legal, and financial services that share client data with overseas VAs or use AI tools without checking their data-handling policies face real compliance risks. In 2025, Australian Clinical Labs was fined A$5.8 million for privacy breaches involving health information. The risk is real.</p>

            {/* Future */}
            <h2 id="future" className={h2}>Where AI Receptionists Are Heading in Australia</h2>
            <p className={p}>The gap between AI receptionists and human VAs is narrowing in one direction: AI is expanding what it can handle. Voice AI in 2026 manages nuanced conversations, handles objections, recognizes emotional tone, and escalates appropriately, capabilities that didn't exist three years ago.</p>
            <p className={p}>What won't change is that AI receptionists are built for real-time phone interactions, and virtual assistants are built for complex, judgment-based admin work. The best Australian businesses will use both — not as competitors, but as complementary tools covering different parts of the customer experience.</p>

            {/* FAQ */}
            <h2 id="faq" className={h2}>FAQ</h2>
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
              <p className={p}><span className="font-semibold text-black dark:text-white">AI receptionist:</span> Your phone answered every call, every hour, at a fraction of the cost of human coverage. Built for inbound call handling.</p>
              <p className={p}><span className="font-semibold text-black dark:text-white">Virtual assistant:</span> Your admin is handled by a skilled remote worker during business hours. Built for task-based work that requires human judgment.</p>
              <p className={p}>Most Australian small businesses that struggle with missed calls don't have a staffing problem. They have a coverage problem. An AI receptionist solves coverage. A virtual assistant solves admin overload. They're not competitors; they're different tools for different jobs.</p>
              <p className="mb-0 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300">If missed calls are costing you customers, an AI receptionist is the faster, cheaper fix.</p>
            </div>

            {/* CTA */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">See how Callacy handles inbound calls for Australian businesses</h3>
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
