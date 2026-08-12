import { useEffect, useRef, useState } from "react";
import { ChevronDown, PhoneMissed } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "takeaways", label: "Key Takeaways" },
  { id: "comparison", label: "Ways to Handle Missed Calls" },
  { id: "problem", label: "The Real Cost of a Missed Call" },
  { id: "current-methods", label: "What Businesses Do Right Now" },
  { id: "call-back", label: "Why Callbacks Don't Scale" },
  { id: "spam", label: "The Spam Problem" },
  { id: "va-call-center", label: "VA or Call Center?" },
  { id: "ai-receptionists", label: "Where AI Receptionists Fit" },
  { id: "checklist", label: "What to Look For" },
  { id: "faq", label: "Frequently Asked Questions" },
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

      <BlogTrialCTA />
      <BlogShare
        url="https://callacy.com/blog/handle-missed-calls-with-patients"
        title="How Do You Handle Missed Calls When You're With Patients?"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Is voicemail really that bad for a small clinic?",
    a: "It depends on your patient base. Existing patients who already trust your practice are usually fine leaving a message. New patients calling around for an appointment are far less patient and often call the next provider instead.",
  },
  {
    q: "How much does a remote receptionist or call center cost?",
    a: "Pricing scales with call volume. Clinics with a few hundred inbound calls a month typically pay between $2,500 and $4,000 per month for coverage, often limited to standard business hours.",
  },
  {
    q: "Does an automated text-back solve the missed call problem?",
    a: "Partially. It is a meaningful improvement over pure silence, but it still requires the caller to switch to texting and does not handle a live conversation or an immediate booking as directly answering the call does.",
  },
  {
    q: "Can an AI receptionist actually book an appointment during the call, or just take a message?",
    a: "A well-built AI receptionist checks real-time availability and books the slot directly during the conversation, just as a live receptionist would, rather than just logging a callback request.",
  },
];

const TAKEAWAYS = [
  "People looking to book an appointment, especially for something like physiotherapy, rarely wait for a callback. They call the next clinic on the list.",
  "Voicemail is popular mainly because of spam, not because it is a good customer experience. Most business owners screen calls to avoid scammers, and real customers get filtered out along with them.",
  "Hiring a human to answer full-time is not always realistic for a small clinic, and even remote call centers can cost $2,500 to $4,000 a month depending on call volume.",
  "A missed-call auto-text is better than silence, but it does not replace an actual conversation for a caller trying to book something time-sensitive.",
  "The setups that recover the most business combine spam filtering with an instant, real response, not one or the other.",
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300";
const link = "text-primary hover:underline font-medium";
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

export default function HandleMissedCallsWithPatients() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Never Miss a Patient Call for Your Busy Healthcare Practice",
    description:
      "Real ways clinics and small businesses handle missed calls, from voicemail to call centers to AI receptionists, plus what actually stops you losing bookings.",
    canonical: "https://callacy.com/blog/handle-missed-calls-with-patients",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["BlogPosting", "Product"],
            mainEntityOfPage: { "@type": "WebPage", "@id": "https://callacy.com/blog/handle-missed-calls-with-patients" },
            name: "How Do You Handle Missed Calls When You're With Patients?",
            headline: "How Do You Handle Missed Calls When You're With Patients?",
            description:
              "Real ways clinics and small businesses handle missed calls, from voicemail to call centers to AI receptionists, plus what actually stops you losing bookings.",
            image: "https://callacy.com/BlogPictures/handle-missed-calls-with-patients.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: { "@type": "Organization", name: "Callacy", logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" } },
            datePublished: "2026-07-05",
            dateModified: "2026-07-05",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "3.9",
              reviewCount: "395",
              bestRating: "5",
              worstRating: "1",
            },
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/handle-missed-calls-with-patients.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/handle-missed-calls-with-patients.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero
          category="Call Handling"
          categoryIcon={<PhoneMissed className="w-3.5 h-3.5" />}
          title="How Do You Handle Missed Calls When You're With Patients?"
          deck="Real ways clinics and small businesses handle missed calls, from voicemail to call centers to AI receptionists, plus what actually stops you losing bookings."
          datePublished="2026-07-05"
          image={{
            src: "/BlogPictures/handle-missed-calls-with-patients.webp",
            alt: "Healthcare provider with a patient while an AI receptionist answers an incoming call",
            title: "Handling Missed Calls While With Patients",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              Most <Link href="/industries/medical-clinic" className={link}>clinics</Link> and small businesses handle missed calls in one of four ways: letting everything go to voicemail, calling people back later, hiring a virtual assistant or remote receptionist, or using an automated system that answers and books appointments on the spot. Voicemail is the cheapest option and the leakiest one, since most callers looking for an appointment simply call the next provider instead of waiting for a callback. The businesses that recover the most lost bookings are the ones that answer, in some form, at the moment the call comes in, not after.
            </div>

            <h2 id="takeaways" className={h2}>Key Takeaways</h2>
            <ul className="mb-6 grid gap-3">
              {TAKEAWAYS.map((item) => (
                <li key={item} className="flex gap-3 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 id="comparison" className={h2}>Quick Comparison: Ways to Handle Missed Calls</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Method</th>
                    <th className={th}>Cost</th>
                    <th className={th}>Answers instantly</th>
                    <th className={th}>Books appointments</th>
                    <th className={th}>Filters spam</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Voicemail only</td><td className={td}>Free</td><td className={td}>No</td><td className={td}>No</td><td className={td}>No</td></tr>
                  <tr><td className={tdFirst}>Call back later</td><td className={td}>Free</td><td className={td}>No</td><td className={td}>Sometimes</td><td className={td}>No</td></tr>
                  <tr><td className={tdFirst}>Auto-text on missed call</td><td className={td}>Low</td><td className={td}>Partial</td><td className={td}>Sometimes</td><td className={td}>No</td></tr>
                  <tr><td className={tdFirst}>Virtual assistant / remote receptionist</td><td className={td}>$500â€“$4,000+/mo</td><td className={td}>Mostly</td><td className={td}>Yes</td><td className={td}>Partial</td></tr>
                  <tr><td className={tdFirst}>AI receptionist (like Callacy)</td><td className={td}>Flat rate, from $89/mo</td><td className={td}>Yes</td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="problem" className={h2}>The Problem Nobody Talks About Until It's Costing Them Money</h2>
            <p className={p}>A physical therapist, mid-session, cannot pick up the phone, and neither can most solo providers or small-clinic owners handling back-to-back patients. That is not a controversial fact. Less obvious is how expensive that reality actually is.</p>
            <p className={p}>People searching for physiotherapy, or any service with same-day urgency, do not wait around. If the first clinic they call does not answer, they call the next one. There is no loyalty in that moment, because there is no relationship yet. A missed call at that stage is not a delayed booking. It is a booking that has already gone elsewhere.</p>
            <p className={p}>The same pattern shows up well beyond healthcare. <Link href="/industries/plumbing" className={link}>Plumbers</Link>, <Link href="/industries/hvac" className={link}>HVAC technicians</Link>, and appliance repair businesses report the same thing: a missed call on an urgent job can mean losing work worth hundreds or even thousands of dollars, because the customer just moves down their search results to whoever picks up next.</p>

            <h2 id="current-methods" className={h2}>What Clinics and Small Businesses Are Actually Doing Right Now</h2>
            <p className={p}>There is no single standard practice here, which is part of the problem. Real answers from clinic owners and small business operators fall into a handful of patterns.</p>

            <h3 className={h3}>Letting It Go to Voicemail and Calling Back</h3>
            <p className={p}>This is the most common default, and it is not necessarily lazy. Plenty of business owners deliberately let unknown numbers go to voicemail because they are drowning in spam and scam calls, and calling back only the legitimate messages is the more efficient use of their time.</p>
            <p className={p}>The tradeoff is obvious once you say it out loud: this only works if the caller is willing to wait. For routine businesses, that is often fine. For anything with real urgency, a chunk of those callers have already moved on by the time the callback happens.</p>

            <h3 className={h3}>Having a Spouse, Family Member, or In-House Staff Answer</h3>
            <p className={p}>Solo operators and very small clinics frequently handle this informally, with a spouse or family member picking up calls when the provider cannot. It works, but it does not scale beyond a certain call volume and depends entirely on that person's availability.</p>

            <h3 className={h3}>Hiring a Remote Receptionist or Call Center</h3>
            <p className={p}>Larger clinics and multi-location businesses often move to a dedicated remote receptionist or <Link href="/blog/how-to-set-up-ai-call-center" className={link}>call center service</Link>. This solves the answering problem directly, since a real person answers every time, but it comes at a real cost. Businesses running meaningful lead volume, several hundred inbound calls a month, report paying anywhere from $2,500 to $4,000 monthly for coverage, and that is often limited to standard business hours unless you pay more for extended coverage.</p>

            <h3 className={h3}>Automated Text-Backs on Missed Calls</h3>
            <p className={p}>A newer pattern is automatically texting anyone whose call gets missed, collecting their basic information through text instead of a live conversation. This closes part of the gap, since the caller gets an immediate response instead of silence, but it is still not the same as answering the call. Some callers want to talk through their situation, not type it out, especially when the reason for calling is time-sensitive.</p>

            <h3 className={h3}>AI Receptionists That Answer and Book on the Spot</h3>
            <p className={p}>The most complete solution to this problem is a system that answers the call the moment it comes in, speaks naturally, and books the appointment directly, without the caller ever reaching voicemail or waiting for a callback. This has moved well past the robotic phone-tree systems many business owners associate with automated answering.</p>

            <h2 id="call-back" className={h2}>Why "Just Call Them Back" Doesn't Scale</h2>
            <p className={p}>Calling people back and building a strong enough reputation that patients wait for you is genuinely good advice for an established, well-known practice. Repeat patients and referrals are more forgiving of a missed call than a first-time caller who has no relationship with your clinic yet.</p>
            <p className={p}>The problem is that this advice does not help a growing or newer clinic, which is exactly the business most likely to lose a first-time caller permanently. Reputation takes years to build, and every missed call during those years is a data point working against building that reputation in the first place, not toward it.</p>

            <h2 id="spam" className={h2}>Spam Is the Other Half of This Problem</h2>
            <p className={p}>Most people default to voicemail-first call handling because of spam volume, not because it is the ideal customer experience. Business owners report inconsistent daily spam volume, sometimes zero calls, sometimes twenty or more, which makes it genuinely hard to justify answering every unknown number personally.</p>
            <p className={p}>This is where a lot of advice around missed calls misses the real issue. The goal is not simply "answer more calls." It is filtering out the calls that do not matter so the calls that do matter never get lost in the same pile. A system that automatically screens spam and surfaces only real inquiries solves a completely different problem than one that just answers everything indiscriminately.</p>

            <h2 id="va-call-center" className={h2}>When a Virtual Assistant or Call Center Actually Makes Sense</h2>
            <p className={p}>A remote receptionist or call center is a reasonable choice for businesses with high, steady call volume and the budget to support it. If you are already generating several hundred leads a month across multiple channels, a dedicated team answering calls likely pays for itself in recovered bookings.</p>
            <p className={p}>It makes less sense for a smaller clinic or solo operator where call volume is inconsistent, since you end up paying a largely fixed monthly cost regardless of how many calls actually come in that month. It also usually still leaves a coverage gap outside standard business hours unless you specifically pay for extended or 24/7 coverage, which further increases the cost.</p>

            <h2 id="ai-receptionists" className={h2}>Where AI Receptionists Fit Into This</h2>
            <p className={p}>An <Link href="/solutions/ai-receptionist" className={link}>AI receptionist</Link> is built to close the specific gaps that voicemail, callbacks, and even human call centers each leave open. It answers every call immediately, including nights and weekends, filters spam automatically so a real caller never gets lost in the noise, and books the appointment directly during the call instead of just logging a message.</p>
            <p className={p}>For a clinic dealing with the exact scenario described here, missing calls because you are mid-session with a patient, this closes the loop without needing a dedicated staff member glued to the phone. The caller hears an immediate, natural conversation instead of a beep, and your calendar gets the booking without anyone having to re-enter it later.</p>
            <p className={p}>This same logic applies just as directly outside healthcare. Home service businesses face an almost identical version of this problem, and the <Link href="/blog/how-to-choose-the-best-ai-receptionist-for-home-services" className={link}>guide to choosing an AI receptionist for home services</Link> walks through the same tradeoffs from that angle. Plumbing businesses specifically deal with the same after-hours urgency, covered in more depth in this look at <Link href="/blog/ai-receptionist-plumbing-businesses-san-francisco" className={link}>AI receptionists for plumbing businesses</Link>.</p>

            <h2 id="checklist" className={h2}>What to Look For Before Switching Off Voicemail</h2>
            <p className={p}><strong className="text-black dark:text-white">Real spam filtering, not just call answering.</strong> If the system cannot tell a robocall from a real patient, you have just moved your spam problem instead of solving it.</p>
            <p className={p}><strong className="text-black dark:text-white">Actual appointment booking, not message-taking.</strong> A missed-call system that only logs a name and number leaves the same follow-up work sitting on your desk that voicemail did.</p>
            <p className={p}><strong className="text-black dark:text-white">True after-hours coverage.</strong> A large share of inquiries happen outside standard clinic hours, which is exactly when most human-based solutions stop covering you unless you pay significantly more.</p>
            <p className={p}><strong className="text-black dark:text-white">Predictable pricing.</strong> Per-call or per-minute billing can turn a busy month into a surprisingly large bill, which matters more for a smaller clinic than a large multi-location practice.</p>
            <p className={p}>If you are still weighing whether your practice even needs this versus sticking with your current setup, this breakdown of <Link href="/blog/signs-your-business-needs-ai-receptionist" className={link}>signs your business needs an AI receptionist</Link> is a useful gut check, and this <Link href="/blog/phone-answering-mistakes-small-businesses" className={link}>general guide to phone-answering mistakes</Link> covers the most common ways businesses undercut their own call handling without realizing it.</p>

            <h2 id="faq" className={h2}>Frequently Asked Questions</h2>
            <div className="space-y-3 mb-10">
              {FAQ_ITEMS.map((item, index) => (
                <div key={item.q} className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-semibold text-black dark:text-white">{item.q}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${openFaq === index ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === index && (
                    <div className="px-5 pb-5 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <h2 className={h2}>The Bottom Line</h2>
            <p className={p}>Every method of handling missed calls involves a trade-off among cost, coverage, and how quickly a caller actually gets help. Voicemail is free and leaks the most bookings. A human receptionist or call center answers reliably but costs real money and often still has gaps. An automated text closes part of the gap without replacing a real conversation.</p>
            <p className={p}>The setups that recover the most lost business are the ones that filter out the noise and answer the calls that matter, the moment they come in, not sometime after.</p>

            <div className="not-prose rounded-2xl border border-red-500/25 bg-red-600 text-white p-6 sm:p-8 mt-10 mb-4 shadow-lg shadow-red-900/10">
              <h3 className="text-2xl font-bold mb-3">See What You're Actually Losing</h3>
              <p className="text-white/90 mb-5 leading-relaxed">
                Callacy answers every call instantly, filters spam automatically, and books appointments on the spot, even while you're with a patient. Try Callacy free and see how many calls it catches in the first week.
              </p>
              <Link href="/contact-us" className="inline-flex items-center rounded-md bg-white px-5 py-3 text-sm font-bold text-red-700 hover:bg-red-50 transition-colors">
                Try Callacy Free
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
