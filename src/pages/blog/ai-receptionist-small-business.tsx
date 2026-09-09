import { useEffect, useRef, useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import { Link } from 'wouter';

import { useSEO } from "@/lib/seo";

const PAGE_URL = "https://callacy.com/au/blog/ai-receptionist-small-business";
const PAGE_TITLE = "AI Receptionist for Small AU Business: 2026 Buyer's Guide";
const PAGE_DESCRIPTION = "Never miss another job call. Compare AI receptionist costs, features and top picks for Australian small businesses in this 2026 buyer's guide.";
const PAGE_IMAGE = "https://callacy.com/BlogPictures/ai-receptionist-small-business.webp";
const PUBLISHED = "2026-09-09";
const MODIFIED = "2026-09-09";

const headings = [
  { id: "phone-problem", title: "The Phone Problem Every Small Business Has" },
  { id: "what-it-is", title: "What an AI Receptionist Actually Is" },
  { id: "features", title: "What to Check Before You Buy" },
  { id: "how-callacy-works", title: "How Callacy Works: Step by Step" },
  { id: "workflows", title: "The Core Workflows It Should Automate" },
  { id: "before-after", title: "Before and After: What Changes" },
  { id: "cost-comparison", title: "Real Cost Comparison" },
  { id: "build-vs-buy", title: "Build Your Own vs Buy" },
  { id: "privacy", title: "Privacy and Data" },
  { id: "who-benefits", title: "Which Small Businesses Benefit Most" },
  { id: "checklist", title: "How to Actually Choose One" },
  { id: "faq", title: "FAQs" },
  { id: "bottom-line", title: "The Bottom Line" },
];

const FAQ_ITEMS = [
  {
    q: "What is an AI receptionist?",
    a: "Software that answers your business phone, talks to callers in a natural voice, and takes action on the call, booking appointments, sending follow-up texts, qualifying leads, and escalating urgent calls to you directly.",
  },
  {
    q: "How much does an AI receptionist cost?",
    a: "Most charge a flat monthly subscription, which for a small business typically lands well below the cost of a part-time hire, let alone a full-time receptionist. Some providers add per-minute charges past a call allowance, so it's worth checking before you commit.",
  },
  {
    q: "Is an AI receptionist better than a human answering service?",
    a: "It depends on the call. AI answers instantly, never sleeps, and costs a predictable flat amount, which suits the routine volume of calls most small businesses get. A human is still better for genuinely complex or unusual conversations. Many businesses run both.",
  },
  {
    q: "Will my customers know they're talking to AI?",
    a: "Modern voice quality is natural enough that most routine callers won't think twice. Being upfront about it is good practice regardless. The bigger risk isn't customers noticing, it's a tool that mishandles an awkward call, which is exactly why testing it on a real call before you buy matters.",
  },
  {
    q: "Can it integrate with the software I already use?",
    a: "The better providers connect directly to common calendars, CRMs, and industry-specific job management platforms. Confirm your specific software during a trial before signing up, since this is the single biggest factor in whether the tool actually gets used.",
  },
  {
    q: "How long does setup take?",
    a: "For a standard small business use case, most providers, including Callacy, can have a line live within days, not weeks.",
  },
  {
    q: "What happens with an emergency or urgent call?",
    a: "A properly configured AI receptionist recognizes urgent language and routes the call directly to you or on-call staff immediately, rather than treating it like a routine booking.",
  },
];

const PUBLISHER = {
  "@type": "Organization",
  name: "Callacy",
  url: "https://callacy.com",
  logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" },
};

const ARTICLE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${PAGE_URL}#article`,
  mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
  url: PAGE_URL,
  headline: PAGE_TITLE,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  image: {
    "@type": "ImageObject",
    url: PAGE_IMAGE,
    caption: "AI Receptionist for Small Businesses in Australia",
  },
  author: {
    "@type": "Person",
    name: "Danial Malik",
    url: "https://www.linkedin.com/in/danialmalik1/",
    description: "Danial writes about AI voice agents and phone automation for small businesses at Callacy.",
    worksFor: PUBLISHER,
  },
  publisher: PUBLISHER,
  datePublished: PUBLISHED,
  dateModified: MODIFIED,
  inLanguage: "en-AU",
  isAccessibleForFree: true,
  articleSection: "Guide",
  wordCount: 2600,
  timeRequired: "PT11M",
  keywords: [
    "AI receptionist small business",
    "AI receptionist Australia",
    "AI phone answering",
    "missed calls small business",
    "virtual receptionist cost",
  ],
  about: [
    { "@type": "Thing", name: "AI receptionist" },
    { "@type": "Thing", name: "Small business phone answering" },
  ],
  audience: { "@type": "BusinessAudience", audienceType: "Australian small businesses" },
  spatialCoverage: { "@type": "Country", name: "Australia" },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${PAGE_URL}#faq`,
  inLanguage: "en-AU",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://callacy.com/au" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://callacy.com/au/blog" },
    { "@type": "ListItem", position: 3, name: "AI Receptionist for Small Businesses", item: PAGE_URL },
  ],
};

function StickyTOC() {
  const [activeId, setActiveId] = useState(headings[0].id);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = headings.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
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
        {headings.map(({ id, title }, i) => (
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
                {title}
              </span>
            </button>
          </li>
        ))}
      </ol>
      </nav>

      <BlogTrialCTA href="/au" />
      <BlogShare url={PAGE_URL} title={PAGE_TITLE} />
    </div>
  );
}

// Shared cell styling for the comparison tables below.
const TH = "text-left px-6 py-4 font-semibold text-gray-900 dark:text-white";
const TD = "px-6 py-4 align-top text-gray-700 dark:text-gray-300";

export default function AIReceptionistSmallBusiness() {
  useSEO({ title: PAGE_TITLE, description: PAGE_DESCRIPTION, canonical: PAGE_URL });

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <meta property="og:type" content="article" />
      <meta property="og:title" content={PAGE_TITLE} />
      <meta property="og:description" content={PAGE_DESCRIPTION} />
      <meta property="og:url" content={PAGE_URL} />
      <meta property="og:site_name" content="Callacy" />
      <meta property="og:locale" content="en_AU" />
      <meta property="og:image" content={PAGE_IMAGE} />
      <meta property="article:published_time" content={PUBLISHED} />
      <meta property="article:modified_time" content={MODIFIED} />
      <meta property="article:section" content="Guide" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={PAGE_TITLE} />
      <meta name="twitter:description" content={PAGE_DESCRIPTION} />
      <meta name="twitter:image" content={PAGE_IMAGE} />

      <div className="min-h-screen bg-white dark:bg-transparent text-black dark:text-white">
        <PublicHeader />

        <BlogHero
          category="Guide"
          categoryIcon={<Phone className="w-3.5 h-3.5" />}
          title="AI Receptionist for Small Businesses: The Complete Buyer's Guide (2026)"
          deck="Around 27% of calls to Australian tradies go unanswered, and fewer than 3% of callers who hit voicemail leave a message. This guide breaks down what an AI receptionist actually does, what it costs in AUD, and how to choose the right one for your business."
          datePublished={PUBLISHED}
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/ai-receptionist-small-business.webp",
            alt: "AI receptionist answering calls for an Australian small business",
            title: "AI Receptionist for Small Businesses",
          }}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex gap-12 items-start">

              {/* Article */}
              <article className="flex-1 min-w-0 prose prose-lg prose-gray dark:prose-invert max-w-none">

                {/* Section 1 */}
                <h2 id="phone-problem">The Phone Problem Every Small Business Has and Won't Admit To</h2>
                <p>
                  You're with a customer. You're in a meeting. You're driving between jobs, on another line, or it's 7 PM and the office is closed. The phone rings. Nobody picks it up.
                </p>
                <p>
                  The caller doesn't leave a voicemail. Research consistently shows that somewhere between 62% and 85% of callers who reach voicemail simply hang up, and most of them call the next business on the list instead of waiting for a callback. You never know the call happened. You never know what it would have been worth.
                </p>
                <p>
                  This isn't a small leak. With 27% of inbound calls to <Link href="/au/blog/quote-followups-ai-australian-tradies" className="text-red-600 dark:text-red-400 hover:underline">Australian tradies</Link> going unanswered and almost none of those callers leaving a voicemail, a business fielding even 20 calls a week is quietly losing several jobs a month. For a business where a single new customer is worth hundreds or thousands of dollars in AUD over their lifetime, that adds up to real money walking out the door, with no line item to show for it.
                </p>
                <p>
                  The reason this keeps happening isn't that owners are bad at admin. It's that answering every single call, at every hour, while also running the business, is a two-person job that most small businesses only staff with one person, or nobody at all. That's the gap an AI receptionist is built to close.
                </p>
                <p>
                  This guide is written for the buyer, not the vendor. It covers what an AI receptionist actually is, what to check before you sign up for one, what it should cost, and where Callacy fits into that decision.
                </p>

                {/* Section 2 */}
                <h2 id="what-it-is">What an AI Receptionist Actually Is</h2>
                <p>
                  An AI receptionist is software that answers your business phone line, holds a real conversation with the caller in a natural voice, and takes action on what it hears; booking an appointment, capturing a lead, answering a question, or flagging an urgent call for you directly. It is not a phone tree, and it is not a voicemail box with a transcript attached.
                </p>
                <p>
                  Three components make it work. Speech recognition converts what the caller says into text in real time. A <Link href="/au/solutions/multilingual-support" className="text-red-600 dark:text-red-400 hover:underline">language model</Link> interprets the request and decides what to say or do next. A text-to-speech voice replies, and the better the voice, the more likely the caller is to stay on the line instead of hanging up. The systems worth paying for then connect to your calendar or job software, so the call ends in a confirmed booking rather than a message you still have to take action later.
                </p>
                <p>
                  The value isn't the conversation itself. It's what happens the moment the call ends. A caller who hits voicemail is, statistically, already gone. A caller who gets an answer, a booked time, and a text confirmation is a customer, not a missed opportunity you'll never know about.
                </p>
                <p className="not-prose my-6 rounded-xl border-l-4 border-red-500 bg-red-500/5 px-5 py-4 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">
                  <strong className="text-black dark:text-white">Verdict:</strong> <Link href="/au/solutions/ai-receptionist" className="font-semibold text-red-600 dark:text-red-400 hover:underline">Judge an AI receptionist</Link> on what it does after it hangs up, not on how convincing it sounds during the call. A great voice with no booking behind it is just a nicer voicemail.
                </p>

                {/* Section 3 */}
                <h2 id="features">What to Check Before You Buy: The Features That Actually Matter</h2>
                <p>
                  Most AI receptionist vendor pages lead with voice quality and personality. That's the least important thing on this list.
                </p>

                <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-gray-200 dark:border-gray-700">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-black border-b border-gray-200 dark:border-gray-700">
                        <th className={`${TH} w-1/4`}>Feature</th>
                        <th className={`${TH} w-2/5`}>Why it matters</th>
                        <th className={TH}>What "good" looks like</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {[
                        ["24/7 call answering", "Most missed calls happen outside business hours or during peak periods, not because the business is closed for the day", "Every call answered on the first or second ring, any hour, any day"],
                        ["Real-time calendar booking", "A call that ends in “we'll get back to you” is a lead you'll likely lose", "The appointment is confirmed and in the calendar before the caller hangs up"],
                        ["Natural, localized voice", "Callers hang up on voices that sound like an overseas call center reading a script", "A voice that matches your market's accent and speech patterns"],
                        ["SMS or text follow-up", "A caller who hangs up mid-call, or calls after hours, should still get something in writing", "Automatic confirmation text sent immediately after the call"],
                        ["Simultaneous call handling", "A referral, a repeat customer, and a new inquiry calling within the same ten minutes is normal, not rare", "Every simultaneous caller is answered, not queued or dropped"],
                        ["Software integration", "This is the single biggest reason these tools get abandoned in week three", "Direct sync to your calendar, CRM, or job management platform, not a manual export"],
                        ["Lead qualification", "Not every call is worth the same amount of your time", "The system asks the right questions so you know what you're walking into before you call back"],
                        ["Emergency escalation", "Some calls genuinely can't wait for a booking confirmation", "Urgent calls are flagged and routed to a real person immediately"],
                        ["Spam filtering", "Every cold call and warranty scam call you answer is a wasted minute", "Known spam patterns are blocked before they ever reach you"],
                        ["Data handling and compliance", "You're collecting names, numbers, and often addresses on every call", "Clear answers on where data is stored and how it's secured"],
                      ].map(([feature, why, good], i) => (
                        <tr key={feature} className={i % 2 === 0 ? "bg-white dark:bg-black" : "bg-gray-50/50 dark:bg-black/50"}>
                          <td className={`${TD} font-medium text-gray-900 dark:text-white`}>{feature}</td>
                          <td className={TD}>{why}</td>
                          <td className={TD}>{good}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="not-prose my-6 rounded-xl border-l-4 border-red-500 bg-red-500/5 px-5 py-4 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">
                  <strong className="text-black dark:text-white">Verdict:</strong> Rank these by how your business actually runs, not by the order a vendor lists them. For most small businesses, the real order is integration, booking, follow-up, then voice quality, and last, extra features you'll rarely touch.
                </p>

                {/* Section 4 */}
                <h2 id="how-callacy-works">How Callacy Works: Step by Step</h2>
                <p>
                  <strong>Step 1: The customer calls.</strong> Whether it's 10 AM on a Wednesday or 9 PM on a Sunday, Callacy answers on the first ring in a natural voice, not a menu, not a hold message.
                </p>
                <p>
                  <strong>Step 2: The details are captured.</strong> Callacy asks what the caller needs and understands natural speech, industry-specific language, and the difference between "I'd like a quote" and "this can't wait." Urgent calls are recognized and treated differently from routine ones.
                </p>
                <p>
                  <strong>Step 3: The calendar is checked and the job is booked.</strong> Callacy checks your live calendar or job management software and offers real available times. The booking is confirmed during the call, not after it. No double-booking, no callback required.
                </p>
                <p>
                  <strong>Step 4: A confirmation is sent.</strong> The caller gets an automatic SMS with the booking details, so there's a written record even if they forget the conversation.
                </p>
                <p>
                  <strong>Step 5: You get the summary.</strong> You receive the caller's details, what they need, and when it's booked, while you're still doing the job in front of you. The next one is already on your calendar.
                </p>

                {/* Section 5 */}
                <h2 id="workflows">The Core Workflows an AI Receptionist Should Automate</h2>
                <p>
                  <strong>After-hours answering.</strong> A large share of inbound calls to small businesses land outside standard opening hours. A caller with an urgent need on a Sunday evening doesn't wait until Monday; they call whoever answers first. Callacy covers every hour, not just staffed ones.
                </p>
                <p>
                  <strong>Emergency detection and escalation.</strong> Not every call is routine. When a caller describes something urgent, Callacy flags it and routes it to you or your on-call staff directly, while still capturing every detail. Everything else is handled automatically.
                </p>
                <p>
                  <strong>Lead qualification.</strong> A quick repair inquiry and a large project inquiry aren't the same conversation. Callacy asks the questions that matter, so by the time a booking lands in your calendar, you already know what you're walking into.
                </p>
                <p>
                  <strong>Spam and cold-call filtering.</strong> Every warranty scam call and "update your listing" pitch you answer is time you'll never get back. Known spam patterns are filtered automatically, so only genuine calls reach you.
                </p>
                <p>
                  <strong>Simultaneous call handling.</strong> Three calls in the same ten minutes is not an edge case, it's a normal Monday morning. A human answering one phone line can only take one call at a time. Callacy answers all of them at once.
                </p>
                <p>
                  <strong>CRM and calendar sync.</strong> Every call is logged automatically, caller details, outcome, and booking, and synced to your calendar or CRM without manual entry. No sticky notes, no spreadsheets that fall out of date.
                </p>

                {/* Section 6 */}
                <h2 id="before-after">Before and After: What Changes for a Small Business</h2>
                <p>
                  A typical day before an AI receptionist, for a business handling its own phones:
                </p>
                <ul>
                  <li>10 calls come in over the day</li>
                  <li>4 are answered live, based on who's free and when</li>
                  <li>6 go to voicemail</li>
                  <li>Most of those callers hang up without leaving a message</li>
                  <li>1 or 2 are called back later that day, after the caller has likely already booked elsewhere</li>
                  <li>Effective lead capture: well under half of inbound calls</li>
                </ul>
                <p>
                  The same day, with Callacy answering:
                </p>
                <ul>
                  <li>All 10 calls are answered on the first ring</li>
                  <li>Qualified callers are booked directly into the calendar during the call</li>
                  <li>Every caller receives an SMS confirmation or follow-up</li>
                  <li>Urgent calls are flagged and routed immediately</li>
                  <li>Effective lead capture: every call reaches a conversation, not a dead end</li>
                </ul>
                <p>
                  The workload didn't change. What changed is that none of it depended on someone being free to pick up the phone at the exact moment it rang.
                </p>

                {/* Section 7 */}
                <h2 id="cost-comparison">Real Cost Comparison: Receptionist vs Answering Service vs Callacy</h2>

                <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-gray-200 dark:border-gray-700">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-black border-b border-gray-200 dark:border-gray-700">
                        <th className={`${TH} w-1/5`}>Cost item</th>
                        <th className={TH}>Full-time receptionist</th>
                        <th className={TH}>Answering service</th>
                        <th className="text-left px-6 py-4 font-semibold text-green-700 dark:text-green-400">Callacy</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {[
                        ["Base cost", "A$55,000–A$70,000/yr salary, before super (SEEK lists a Melbourne receptionist around A$65,000)", "Charged per call or per minute, scales with volume", "Flat monthly subscription, commonly A$129–A$329/month for a small business"],
                        ["Superannuation (11.5%)", "A$6,325–A$8,050/yr on top of salary", "Not applicable", "Not applicable"],
                        ["Coverage hours", "A standard working week, 38 ordinary hours (Fair Work Ombudsman)", "Often 24/7, but cost rises with usage", "All 168 hours in a week, included"],
                        ["Cost when business is busy", "Fixed salary regardless of call volume", "Increases, the busier you are, the more you pay", "Fixed, doesn't punish you for growth"],
                        ["Weekends and public holidays", "Not covered without overtime", "Usually covered, at a premium rate", "Covered as standard"],
                        ["Simultaneous calls", "One at a time", "One at a time per agent", "Unlimited, answered concurrently"],
                        ["Onboarding and management", "Recruitment, training, ongoing management", "Minimal setup", "Live in days, minimal ongoing management"],
                        ["Sick leave, turnover, backfill", "A real and recurring cost", "Not applicable", "Not applicable"],
                      ].map(([item, human, service, callacy], i) => (
                        <tr key={item} className={i % 2 === 0 ? "bg-white dark:bg-black" : "bg-gray-50/50 dark:bg-black/50"}>
                          <td className={`${TD} font-medium text-gray-900 dark:text-white`}>{item}</td>
                          <td className={TD}>{human}</td>
                          <td className={TD}>{service}</td>
                          <td className="px-6 py-4 align-top text-green-700 dark:text-green-400">{callacy}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>
                  A <Link href="/au/blog/how-callacy-automates-front-desk-tradies-australia" className="text-red-600 dark:text-red-400 hover:underline">full-time receptionist</Link> covers a standard working week, about 38 of the 168 hours in a week, roughly a quarter of the time your phone can actually ring. An answering service closes that coverage gap but at a cost that climbs with your call volume, which quietly penalizes you for being busy. Callacy covers the full week at a flat monthly cost in AUD, and for most small businesses, recovering just one or two jobs a month that would otherwise have gone to voicemail is enough to cover the subscription outright.
                </p>
                <p className="not-prose my-6 rounded-xl border-l-4 border-red-500 bg-red-500/5 px-5 py-4 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">
                  <strong className="text-black dark:text-white">Verdict:</strong> A human is still better for the genuinely unusual, high-nuance call, and plenty of businesses run both, AI on the front line, a person for overflow or complex conversations. But for the volume of routine "are you free Thursday" calls that make up most inbound traffic, the math favors an always-on AI receptionist over either alternative.
                </p>

                {/* Section 8 */}
                <h2 id="build-vs-buy">Build Your Own vs Buy an AI Receptionist</h2>
                <p>
                  Because some buyers ask whether they should just build this themselves, it's worth answering honestly.
                </p>

                <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-gray-200 dark:border-gray-700">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-black border-b border-gray-200 dark:border-gray-700">
                        <th className={`${TH} w-1/4`}>Consideration</th>
                        <th className={TH}>Buy (a product like Callacy)</th>
                        <th className={TH}>Build custom</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {[
                        ["Time to live", "Days", "Weeks to months"],
                        ["Upfront cost", "Low, monthly subscription", "Higher, engineering time and ongoing maintenance"],
                        ["Customization", "Configured within the product", "Full control, if you have the resources to use it"],
                        ["Ongoing maintenance", "Handled by the vendor", "Yours to own indefinitely"],
                        ["Best fit", "Standard call answering, booking, and follow-up needs", "Highly unusual call flows, or a receptionist that's one piece of a much larger custom automation"],
                      ].map(([consideration, buy, build], i) => (
                        <tr key={consideration} className={i % 2 === 0 ? "bg-white dark:bg-black" : "bg-gray-50/50 dark:bg-black/50"}>
                          <td className={`${TD} font-medium text-gray-900 dark:text-white`}>{consideration}</td>
                          <td className={TD}>{buy}</td>
                          <td className={TD}>{build}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>
                  For the overwhelming majority of small businesses, buying wins. The call-handling needs of a clinic, a <Link href="/au/industries/tradies" className="text-red-600 dark:text-red-400 hover:underline">trades business</Link>, a salon, or a professional services firm are more similar than different: answer the call, capture the details, book the time, follow up in writing. Building only makes sense when your workflow is genuinely unusual or the receptionist needs to plug into a much larger, custom-built system.
                </p>
                <p className="not-prose my-6 rounded-xl border-l-4 border-red-500 bg-red-500/5 px-5 py-4 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">
                  <strong className="text-black dark:text-white">Verdict:</strong> Buy if you want it working this week and your needs are standard, which covers most small businesses. Build only if your call handling is unusual or you're wiring it into something bigger.
                </p>

                {/* Section 9 */}
                <h2 id="privacy">Privacy and Data: What to Ask Before You Sign Up</h2>
                <p>
                  Any AI receptionist handling customer calls collects personal information; names, phone numbers, addresses, and sometimes sensitive details about the reason for the call. Before choosing a provider, get clear answers on where that data is stored, how long it's retained, who can access it, and what happens if there's a breach.
                </p>
                <p>
                  <Link href="/au/" className="text-red-600 dark:text-red-400 hover:underline">Callacy</Link> is built to handle this data securely and to be transparent about storage and access, so it's something you can explain to a customer if they ask, not something you have to guess at.
                </p>
                <p className="not-prose my-6 rounded-xl border-l-4 border-red-500 bg-red-500/5 px-5 py-4 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">
                  <strong className="text-black dark:text-white">Verdict:</strong> Don't take a vendor's privacy claims on faith. Ask directly, get it in writing, and treat a vague answer as a warning sign.
                </p>

                {/* Section 10 */}
                <h2 id="who-benefits">Which Small Businesses Benefit Most</h2>
                <p>
                  <strong>Highest impact:</strong> <Link href="/au/industries/tradies" className="text-red-600 dark:text-red-400 hover:underline">trades and home services</Link> (plumbers, electricians, HVAC), medical and dental clinics, and law firms, where each call is high-value, often urgent, and answering it in person simply isn't always possible.
                </p>
                <p>
                  <strong>Strong impact:</strong> salons and personal services, <Link href="/au/industries/real-estate" className="text-red-600 dark:text-red-400 hover:underline">real estate agencies</Link>, and <Link href="/au/industries/automotive" className="text-red-600 dark:text-red-400 hover:underline">auto repair shops</Link>, where booking volume is high and a missed call usually means a customer books elsewhere without a second thought.
                </p>
                <p>
                  <strong>Moderate impact:</strong> retail and e-commerce support lines, cleaning and property services, where per-call value is lower but consistent, professional answering still protects repeat business and reviews.
                </p>

                {/* Section 11 */}
                <h2 id="checklist">How to Actually Choose One: A Short Checklist</h2>
                <p>
                  <strong>Start with your software, not the voice.</strong> If your business already runs on a specific calendar, CRM, or job management platform, your shortlist is whichever tool connects to it cleanly. Everything else is secondary.
                </p>
                <p>
                  <strong>Test it on a real, messy call.</strong> Call it yourself. Mumble. Ask something off-script. Give an address badly. The tools that survive that test are the ones worth paying for; the ones that fall apart on a slightly odd call will frustrate real customers in week one.
                </p>
                <p>
                  <strong>Confirm the booking actually lands.</strong> Watch the appointment appear in your real calendar during the demo, not just hear a promise that it will.
                </p>
                <p>
                  <strong>Read the pricing fine print.</strong> Watch for per-minute overage charges once you pass an allowance, setup fees not shown in the monthly price, and long lock-in contracts, especially while this market keeps evolving quickly.
                </p>
                <p>
                  <strong>Ask about data handling directly.</strong> Don't assume; ask where recordings and transcripts are stored and for how long.
                </p>
                <p className="not-prose my-6 rounded-xl border-l-4 border-red-500 bg-red-500/5 px-5 py-4 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">
                  <strong className="text-black dark:text-white">Verdict:</strong> The right AI receptionist is the one that survives your worst, most awkward test call and still books the job correctly, not the one with the smoothest demo script.
                </p>

                {/* FAQ */}
                <h2 id="faq">FAQs</h2>
                <div className="not-prose border-t border-gray-200 dark:border-white/10">
                  {FAQ_ITEMS.map((item, i) => (
                    <div key={item.q} className="border-b border-gray-200 dark:border-white/10">
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        aria-expanded={openFaq === i}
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

                {/* Conclusion */}
                <h2 id="bottom-line">The Bottom Line</h2>
                <p>
                  There's no single best AI receptionist for every business, and any guide that tells you otherwise is selling something. The right one is the one that answers in a voice your customers trust, books straight into the software you already use, and follows up in writing without you touching anything. For most small businesses, that means picking on integration and reliability first, and treating everything else as a nice-to-have.
                </p>
                <p>
                  Callacy was built around exactly that priority: answer every call, book the job in real time, and hand you a full summary while you're still doing the work that pays the bills.
                </p>

                <div className="not-prose mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
                  <h3 className="text-2xl font-bold mb-3">Let Callacy run the front desk while you run the business.</h3>
                  <p className="text-[15.5px] text-white/90 max-w-xl mx-auto mb-6">
                    Every call answered on the first ring, every job booked into your calendar during the call, and a full summary waiting for you when you finish the one in front of you.
                  </p>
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
        </main>

        <PublicFooter />
      </div>
    </>
  );
}
