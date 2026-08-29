import { useEffect, useRef, useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "comparison", label: "AI vs Reception Team" },
  { id: "what-is", label: "What It Is" },
  { id: "missed-calls", label: "Missed Call Cost" },
  { id: "call-flow", label: "Call Flow" },
  { id: "qualification", label: "Lead Qualification" },
  { id: "handles", label: "What It Handles" },
  { id: "security", label: "Data Security" },
  { id: "choose", label: "How to Choose" },
  { id: "limits", label: "Limitations" },
  { id: "faq", label: "FAQs" },
  { id: "bottom-line", label: "Bottom Line" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = TOC_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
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
        url="https://callacy.com/au/blog/ai-receptionist-financial-services"
        title="How an AI Receptionist Handles Booking Appointments for Financial Services"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Can an AI receptionist book consultations directly into my CRM?",
    a: "Yes, on platforms with native integrations. Look for direct support for the CRM and calendar stack your firm actually uses rather than relying on a fragile workaround.",
  },
  {
    q: "Will callers know they are speaking to an AI?",
    a: "Most platforms are upfront about this or make it apparent early in the call. For a regulated industry, confirm the vendor's disclosure approach before going live.",
  },
  {
    q: "How does an AI receptionist handle urgent or high-priority callers?",
    a: "A well-built system flags urgency based on what the caller says, such as a time-sensitive settlement or large portfolio move, then escalates to the right adviser instead of treating every call the same.",
  },
  {
    q: "Does this replace my current reception staff?",
    a: "For most firms, no. The practical model is using AI for after-hours and overflow coverage while your team handles in-person visitors and calls that need human judgment.",
  },
  {
    q: "What does it cost for a small to mid-size advisory practice?",
    a: "Costs scale with call volume and features. Usage-based plans can suit low volume, while practices handling steady call volume usually move to flat monthly plans for predictable billing.",
  },
  {
    q: "Is an AI receptionist worth it for a small advisory practice?",
    a: "Often, yes. A solo adviser can lose a much larger share of pipeline to one missed call than a larger firm with a full front desk, so after-hours coverage can matter more at smaller practices.",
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

export default function AIReceptionistFinancialServices() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for Financial Services | 24/7 Call Handling",
    description:
      "Never miss another high-value lead. See how an AI receptionist qualifies calls, books consultations & flags urgent clients for Australian financial advisers.",
    canonical: "https://callacy.com/au/blog/ai-receptionist-financial-services",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": "https://callacy.com/au/blog/ai-receptionist-financial-services",
            },
            headline: "AI Receptionist for Financial Services | 24/7 Call Handling",
            description:
              "Never miss another high-value lead. See how an AI receptionist qualifies calls, books consultations & flags urgent clients for Australian financial advisers.",
            image: "https://callacy.com/BlogPictures/top-ai-powered-crm-small-businesses-2026.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: {
              "@type": "Organization",
              name: "Callacy",
              logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" },
            },
            datePublished: "2026-07-07",
            dateModified: "2026-07-07",
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/top-ai-powered-crm-small-businesses-2026.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/top-ai-powered-crm-small-businesses-2026.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero
          category="Financial Services"
          categoryIcon={<Phone className="w-3.5 h-3.5" />}
          title="How an AI Receptionist Handles Booking Appointments for Financial Services"
          deck="Never miss another high-value lead. See how an AI receptionist qualifies calls, books consultations & flags urgent clients for Australian financial advisers."
          datePublished="2026-07-07"
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/ai-receptionist-financial-services.webp",
            alt: "AI receptionist for Australian financial services firms",
            title: "AI Receptionist for Financial Services",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">
            <div className="rounded-xl border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              An <Link href="/au/solutions/ai-receptionist" className={link}>AI receptionist</Link> for financial services answers every inbound call to your practice, day or night, and handles the front-desk work that usually eats staff time: qualifying leads, booking consultations, answering routine fee and product questions, and flagging urgent callers to the right adviser.
            </div>

            <h2 className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>Advisers and wealth managers lose prospects to missed calls because a serious investor rarely waits around for voicemail. They call the next firm.</span></li>
              <li className={li}>{bullet}<span>An AI receptionist does more than pick up. It asks qualifying questions, books the consultation, and gives your adviser a clean summary before the meeting starts.</span></li>
              <li className={li}>{bullet}<span>Australian financial firms need to check data handling under the Privacy Act 1988 and Australian Privacy Principles, not assume overseas compliance badges answer every local question.</span></li>
              <li className={li}>{bullet}<span>AI receptionists are not a replacement for licensed financial advice. They capture, qualify, book, and route. The actual advice still comes from your team.</span></li>
              <li className={li}>{bullet}<span>Ready to stop losing after-hours leads? <Link href="/au" className={link}>Book a free demo</Link> and test how the AI handles your firm's real call flow, not a scripted one.</span></li>
            </ul>

            <h2 id="comparison" className={h2}>What's the Difference Between an AI Receptionist and a Traditional Reception Team?</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}></th>
                    <th className={th}>AI Receptionist</th>
                    <th className={th}>Traditional Reception Team</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Availability</td><td className={td}>24/7, including weekends and holidays</td><td className={td}>Business hours only</td></tr>
                  <tr><td className={tdFirst}>Call answer time</td><td className={td}>Near-instant, no hold queue</td><td className={td}>Can involve hold times during busy periods</td></tr>
                  <tr><td className={tdFirst}>Capacity</td><td className={td}>Scales to handle simultaneous calls</td><td className={td}>Limited by staff on shift</td></tr>
                  <tr><td className={tdFirst}>Consistency</td><td className={td}>Same intake process on every call</td><td className={td}>Varies by individual and workload</td></tr>
                  <tr><td className={tdFirst}>Staffing risk</td><td className={td}>No sick days or turnover to manage</td><td className={td}>Leave, turnover, and retraining costs apply</td></tr>
                  <tr><td className={tdFirst}>Cost structure</td><td className={td}>Usually lower at scale</td><td className={td}>Salary plus overhead per staff member</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>The honest trade-off: a traditional receptionist can use judgment in ways AI still cannot, especially on emotionally sensitive calls. The right model for most firms is using AI to close the after-hours and overflow gap while keeping humans for the calls that need one. For the broader comparison, see <Link href="/au/blog/ai-receptionists-vs-human-employees-business-growth" className={link}>AI receptionists vs human employees</Link>.</p>
            <p className={p}>It is also worth knowing that an AI receptionist is not the same thing as a <Link href="/au/blog/ai-receptionist-vs-virtual-assistant-australia" className={link}>virtual assistant</Link>. A virtual assistant usually works asynchronously on admin, while an AI receptionist is built for live, real-time phone conversations.</p>

            <h2 id="what-is" className={h2}>What Is an AI Receptionist for Financial Services?</h2>
            <p className={p}>An AI receptionist for financial services is a type of <Link href="/au/blog/what-is-an-ai-voice-agent" className={link}>AI voice agent</Link> that answers your firm's phone line, understands what the caller needs using natural conversation rather than a menu tree, and takes the next correct action.</p>
            <p className={p}>That might mean booking a portfolio review, logging a new client enquiry, answering a question about minimum investment amounts, or escalating a time-sensitive call to a specific adviser. The distinction that matters is intent recognition. A general answering service takes a message. A financial-services-aware AI receptionist can tell the difference between a new retirement planning prospect and an existing client whose settlement is happening this week.</p>

            <h2 id="missed-calls" className={h2}>The Real Cost of Missed Calls for Advisers and Wealth Managers</h2>
            <p className={p}>Financial decisions do not happen on a 9-to-5 schedule. A prospect thinking about superannuation, retirement planning, or an investment move may call in the evening, on a weekend, or right after a life event like a bonus, inheritance, or job change. If that call goes to voicemail, many people do not leave a message. They call the next name on their shortlist.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">After-hours leads that never convert.</strong> A firm that only answers 9 to 5 is unreachable for a meaningful share of high-intent calls.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Adviser time spent on routine questions.</strong> Every minute a licensed adviser spends explaining fee structures is a minute not spent with a paying client.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Peak-period call floods.</strong> Market volatility or a product launch can spike volume beyond what a small front desk can absorb.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Inconsistent intake.</strong> A rushed phone note is a weaker starting point than a clean, structured summary.</span></li>
            </ul>
            <p className={p}>This is a <Link href="/au/blog/ai-call-automation-in-australia" className={link}>call automation</Link> problem before it is a client-service problem. Once you see it that way, the fix is less about hiring more staff and more about fixing how calls flow through your front desk.</p>

            <div className="my-8 rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/20 px-7 py-7">
              <h3 className="text-xl font-bold text-black dark:text-white mb-2">Curious How Many Leads You Lose After Hours?</h3>
              <p className="text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300 mb-5">Get a free call audit and see what a missed-call gap could be costing your practice each month.</p>
              <Link href="/au" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-7 py-3 text-[15px] font-bold text-white transition-transform hover:scale-105">
                Book a free demo
              </Link>
            </div>

            <h2 id="call-flow" className={h2}>How Does an AI Receptionist Handle a Financial Services Call?</h2>
            <p className={p}>The call flow is generally three steps.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Step 1: The call comes in.</strong> The AI answers immediately, with no hold music and no IVR menu. It introduces itself and asks what the caller needs.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Step 2: The AI works out intent.</strong> It determines whether this is a new prospect, an existing client, or an urgent matter, then asks relevant follow-up questions without giving financial advice.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Step 3: The right action happens.</strong> The AI books a consultation, logs the enquiry with notes into the CRM, or escalates to a specific adviser if the matter is time-sensitive.</span></li>
            </ul>
            <p className={p}>The output for your team is a clean record: caller name, number, nature of the enquiry, and urgency level. If you want the technical detail underneath this flow, read <Link href="/au/blog/the-anatomy-of-an-ai-phone-agent" className={link}>the anatomy of an AI phone agent</Link>.</p>

            <h2 id="qualification" className={h2}>Why Lead Qualification Matters More Than Just Answering the Phone</h2>
            <p className={p}>A lot of phone automation tools stop at "answer and take a message." For a financial firm, that is not enough, because the value of a lead depends on details a plain answering service will not capture: the nature of the enquiry, an approximate timeline, and whether the matter is urgent.</p>
            <p className={p}>A basic answering service leaves your team to qualify the lead later. An AI receptionist built for this use case asks the qualifying questions during the call itself, so by the time your adviser sees the booking, they already know what the meeting is about. This same principle is why the technology is useful for <Link href="/au/blog/best-ai-receptionist-for-small-business" className={link}>small business</Link> teams that cannot afford to let qualified callers sit in voicemail.</p>

            <h2 id="handles" className={h2}>What Can an AI Receptionist Handle for a Financial Services Firm?</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>New investment and product enquiries.</span></li>
              <li className={li}>{bullet}<span>Portfolio review and consultation bookings.</span></li>
              <li className={li}>{bullet}<span>Client onboarding and account opening calls.</span></li>
              <li className={li}>{bullet}<span>Retirement and superannuation planning enquiries.</span></li>
              <li className={li}>{bullet}<span>Escalation of high-intent or time-sensitive leads to a senior adviser.</span></li>
              <li className={li}>{bullet}<span>Account transfer and fund movement questions.</span></li>
              <li className={li}>{bullet}<span>Fee, commission, and minimum balance questions.</span></li>
              <li className={li}>{bullet}<span>Follow-up reminders and callback scheduling.</span></li>
            </ul>
            <p className={p}>Anything involving specific financial advice, complex compliance judgment, or a distressed client still needs a person. A good AI receptionist should recognise those limits and hand off rather than guess.</p>

            <h2 id="security" className={h2}>Is Client Data Handled Securely?</h2>
            <p className={p}>Ask any vendor directly rather than taking a badge at face value. Australian financial firms are governed by the Privacy Act 1988 and the Australian Privacy Principles, not by frameworks built for other jurisdictions.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span>Where is call data stored, and for how long?</span></li>
              <li className={li}>{bullet}<span>Is the connection and storage encrypted?</span></li>
              <li className={li}>{bullet}<span>Who has access to call transcripts and recordings?</span></li>
              <li className={li}>{bullet}<span>Does the vendor have a documented data handling policy you can read?</span></li>
            </ul>
            <p className={p}>A vendor that gives clear, specific answers is a better sign than a page full of logos that may not apply to your market.</p>

            <h2 id="choose" className={h2}>How to Choose an AI Receptionist for Your Financial Practice</h2>
            <p className={p}>Before comparing platforms, write down what actually breaks in your current phone process. Most vendors let you <Link href="/au/blog/how-to-customize-ai-receptionist-for-your-business" className={link}>customize the AI receptionist</Link> around your scripts and escalation rules, so check how much is configurable before you commit.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">The after-hours gap.</strong> Test with a call placed outside business hours and see whether it books correctly or only takes a message.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">The qualifying conversation.</strong> Have someone describe a vague enquiry and see whether the AI asks useful follow-up questions.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">The escalation path.</strong> Simulate a time-sensitive settlement call and confirm urgency is flagged.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">CRM fit.</strong> Confirm the platform integrates with the tools your team actually uses.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">True cost at your call volume.</strong> Compare <Link href="/au/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared" className={link}>answering service cost vs AI phone agents</Link> before choosing a tier.</span></li>
            </ul>

            <h2 id="limits" className={h2}>Limitations to Know Before You Deploy</h2>
            <p className={p}>An AI receptionist is not a licensed adviser and should never be positioned as one. It cannot give financial advice, make judgment calls on ambiguous compliance questions, or perfectly resolve very long, multi-topic calls. Build your escalation rules around that.</p>
            <p className={p}>It is also worth testing how the system handles <Link href="/au/blog/how-ai-phone-agents-handle-multiple-calls" className={link}>multiple calls</Link> at once if your firm sees spikes around market events. Not every platform handles simultaneous high-volume calls the same way.</p>
            <p className={p}>The same appointment automation mechanics are used across <Link href="/au/blog/healthcare-legal-real-estate-automate-appointments-callacy-ai" className={link}>appointments in healthcare</Link>, <Link href="/au/industries/legal" className={link}>legal</Link>, and <Link href="/au/industries/real-estate" className={link}>real estate</Link>, but financial services needs its own terminology, qualifying questions, and escalation rules.</p>

            <h2 id="faq" className={h2}>Frequently Asked Questions</h2>
            <div className="space-y-3 mb-8">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.q} className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-[16px] font-semibold text-black dark:text-white">{item.q}</span>
                      <ChevronDown className={`h-4 w-4 flex-shrink-0 text-red-600 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && <div className="px-5 pb-5 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">{item.a}</div>}
                  </div>
                );
              })}
            </div>

            <h2 id="bottom-line" className={h2}>The Bottom Line</h2>
            <p className={p}>The firms that benefit most from an AI receptionist are the ones losing quantifiable revenue to after-hours calls and inconsistent phone intake, not the ones chasing a trend. For the broader market context, see why businesses are <Link href="/au/blog/why-businesses-switching-ai-receptionists-2026" className={link}>switching to AI receptionists</Link>.</p>
            <p className={p}>Before you commit to a platform, test it against your actual worst-case call: the late-evening enquiry, the vague first-time caller, and the urgent settlement question. A system that handles a scripted demo but stumbles on those three is the one that will leak leads once it is live.</p>
            <div className="my-8 rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/20 px-7 py-7">
              <h3 className="text-xl font-bold text-black dark:text-white mb-2">Stop Losing Leads to Voicemail</h3>
              <p className="text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300 mb-5">Start your free trial today and let an AI receptionist answer every call your firm is currently missing.</p>
              <Link href="/au/blog/best-ai-receptionists-australia" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-7 py-3 text-[15px] font-bold text-white transition-transform hover:scale-105">
                Compare AI receptionist options
              </Link>
            </div>
          </article>

          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
