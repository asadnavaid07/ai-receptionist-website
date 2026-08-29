import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown, Wrench } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "introduction", label: "Introduction" },
  { id: "comparison", label: "Quick Comparison" },
  { id: "what-is", label: "What Voice AI for Call-Outs Is" },
  { id: "missed-opportunity", label: "Missed Call vs Missed Opportunity" },
  { id: "why-different", label: "Why Emergency Calls Are Different" },
  { id: "trust", label: "Why Tradies Distrust Generic AI" },
  { id: "how-it-works", label: "How It Handles an Emergency Call" },
  { id: "sample-call", label: "A Sample Call" },
  { id: "your-receptionist", label: "Yours, Not a Third Party" },
  { id: "quoting", label: "Quoting Out of the Evening" },
  { id: "before-setup", label: "What You Need Before Setup" },
  { id: "mistakes", label: "Common Mistakes to Avoid" },
  { id: "faq", label: "FAQs" },
  { id: "final", label: "Final Thoughts" },
];

const comparisonRows = [
  ["Voicemail", "24/7, but nobody answers", "No", "No", "N/A, call is lost"],
  ["Answer everything yourself", "Business hours only, if free", "Yes, but interrupts the job", "Yes, but costs 5-10 minutes", "No"],
  ["Generic call answering service", "24/7", "Limited, treats every call the same", "Basic, name and number only", "Often, no trade context is passed on"],
  ["Voice AI built for trades", "24/7/365", "Yes, trade-specific triage", "Yes, full detail captured", "Rarely, context travels with the job"],
];

const sampleCall: { speaker: "AI" | "Caller"; line: string }[] = [
  { speaker: "AI", line: "Thanks for calling, this is [business name]'s assistant. What's going on?" },
  { speaker: "Caller", line: "My hot water system just died, and it's freezing tonight." },
  { speaker: "AI", line: "I'm sorry to hear that. Let's get this sorted. Is it a gas or electric system?" },
  { speaker: "Caller", line: "Gas, I think, it's been there a while." },
  { speaker: "AI", line: "No worries, we can confirm on site. What's the address?" },
  { speaker: "Caller", line: "22 Fenwick Street, Ballarat." },
  { speaker: "AI", line: "Got it. Is anyone in the house without hot water right now, kids or elderly residents?" },
  { speaker: "Caller", line: "Just me and my partner, but it's genuinely freezing." },
  { speaker: "AI", line: "Understood, I've flagged this as a priority call-out. Someone will call you back within the next few minutes to confirm timing. What's the best number to reach you?" },
];

const link = "text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300";

const faqItems: { q: string; a: ReactNode }[] = [
  {
    q: "Will the AI actually understand my specific trade, or just ask generic questions?",
    a: "A properly configured system asks the questions you'd actually ask, built around your specific services rather than a one-size-fits-all script. The more specific the setup, the more useful the leads it produces.",
  },
  {
    q: "Can it give customers a firm quote over the phone?",
    a: "For simple, repeatable jobs, a rough price range is often appropriate if you've set that up in advance. For anything needing a site visit, the system should qualify the enquiry and book the visit rather than attempt to price it.",
  },
  {
    q: "What happens if a caller has an unusual question the system can't answer?",
    a: "It should say so honestly and pass the enquiry to you with full context, rather than guessing. A confidently wrong answer causes more damage than an honest \"I'll get someone to call you back on that.\"",
  },
  {
    q: "Will my customer have to repeat themselves if the call gets transferred to me?",
    a: "Not if the handoff is built properly. The conversation summary should travel with the call, so you already know the situation before you say hello.",
  },
  {
    q: "Does this replace me making the actual judgment calls on jobs?",
    a: "No. It's built to filter and prepare, answering, qualifying, and organising the routine and urgent calls, while anything complex or ambiguous still comes to you for the actual decision.",
  },
  {
    q: "What happens to my pricing information once it's in the system?",
    a: "This is worth asking directly before setup. A trustworthy system keeps your pricing and customer data as your own business information, not something shared elsewhere or visible to other users of the platform.",
  },
  {
    q: "Is this only useful for solo tradies, or does it work for bigger teams too?",
    a: (
      <>
        Both. A solo operator gets the most immediate relief from missed after-hours calls. A larger team benefits from consistent qualification and routing across <Link href="/au/blog/how-ai-phone-agents-handle-multiple-calls" className={link}>multiple staff and job types</Link>, so calls reach the right person without a dispatcher manually sorting them.
      </>
    ),
  },
  {
    q: "How is this different from just hiring an answering service?",
    a: "A basic answering service usually takes a message. A voice AI system built for trades asks the specific qualifying questions your business needs answered, distinguishes urgency, and passes full context through to whoever picks up next, which is a different level of usefulness than a name and a callback number.",
  },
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
        url="https://callacy.com/au/blog/voice-ai-tradies-emergency-callouts"
        title="How Voice AI Helps Local Tradies Respond to Emergency Call-Outs in Seconds"
      />
    </div>
  );
}

function CTABox({ children, buttonText }: { children: ReactNode; buttonText: string }) {
  return (
    <div className="not-prose my-8 rounded-2xl border border-red-500/25 bg-red-600 px-6 py-6 text-center text-white shadow-lg shadow-red-900/10">
      <p className="text-lg font-semibold leading-relaxed mb-4">{children}</p>
      <Link href="/" className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2.5 text-sm font-bold text-red-700 hover:bg-red-50 transition-colors">
        {buttonText}
      </Link>
    </div>
  );
}

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[18px] leading-relaxed text-gray-700 dark:text-gray-300";
const ul = "mb-6 space-y-2";
const li = "flex gap-3 text-[16.5px] leading-relaxed text-gray-700 dark:text-gray-300";
const bullet = <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />;
const th = "text-left p-4 text-[14px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

export default function VoiceAITradiesEmergencyCallouts() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "How Voice AI Helps Tradies Respond to Emergency Call-Outs Fast",
    description:
      "Discover how local tradies use Voice AI to answer emergency call-outs in seconds, capture missed calls 24/7, and instantly book high-paying jobs.",
    canonical: "https://callacy.com/au/blog/voice-ai-tradies-emergency-callouts",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["BlogPosting", "Product"],
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": "https://callacy.com/au/blog/voice-ai-tradies-emergency-callouts",
            },
            name: "How Voice AI Helps Local Tradies Respond to Emergency Call-Outs in Seconds",
            headline: "How Voice AI Helps Local Tradies Respond to Emergency Call-Outs in Seconds",
            description:
              "Discover how local tradies use Voice AI to answer emergency call-outs in seconds, capture missed calls 24/7, and instantly book high-paying jobs.",
            image: "https://callacy.com/BlogPictures/voice-ai-tradies-emergency-callouts.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: {
              "@type": "Organization",
              name: "Callacy",
              logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" },
            },
            datePublished: "2026-08-12",
            dateModified: "2026-08-12",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              reviewCount: "236",
              bestRating: "5",
              worstRating: "1",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                q: "Will the AI actually understand my specific trade, or just ask generic questions?",
                a: "A properly configured system asks the questions you'd actually ask, built around your specific services rather than a one-size-fits-all script. The more specific the setup, the more useful the leads it produces.",
              },
              {
                q: "Can it give customers a firm quote over the phone?",
                a: "For simple, repeatable jobs, a rough price range is often appropriate if you've set that up in advance. For anything needing a site visit, the system should qualify the enquiry and book the visit rather than attempt to price it.",
              },
              {
                q: "What happens if a caller has an unusual question the system can't answer?",
                a: "It should say so honestly and pass the enquiry to you with full context, rather than guessing. A confidently wrong answer causes more damage than an honest admission that someone will call back on that point.",
              },
              {
                q: "Will my customer have to repeat themselves if the call gets transferred to me?",
                a: "Not if the handoff is built properly. The conversation summary should travel with the call, so you already know the situation before you say hello.",
              },
              {
                q: "Does this replace me making the actual judgment calls on jobs?",
                a: "No. It's built to filter and prepare, answering, qualifying, and organising the routine and urgent calls, while anything complex or ambiguous still comes to you for the actual decision.",
              },
              {
                q: "What happens to my pricing information once it's in the system?",
                a: "This is worth asking directly before setup. A trustworthy system keeps your pricing and customer data as your own business information, not something shared elsewhere or visible to other users of the platform.",
              },
              {
                q: "Is this only useful for solo tradies, or does it work for bigger teams too?",
                a: "Both. A solo operator gets the most immediate relief from missed after-hours calls. A larger team benefits from consistent qualification and routing across multiple staff and job types, so calls reach the right person without a dispatcher manually sorting them.",
              },
              {
                q: "How is this different from just hiring an answering service?",
                a: "A basic answering service usually takes a message. A voice AI system built for trades asks the specific qualifying questions your business needs answered, distinguishes urgency, and passes full context through to whoever picks up next.",
              },
            ].map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/voice-ai-tradies-emergency-callouts.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/voice-ai-tradies-emergency-callouts.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero
          category="Tradies"
          categoryIcon={<Wrench className="w-3.5 h-3.5" />}
          title="How Voice AI Helps Local Tradies Respond to Emergency Call-Outs in Seconds"
          deck="Discover how local tradies use Voice AI to answer emergency call-outs in seconds, capture missed calls 24/7, and instantly book high-paying jobs."
          datePublished="2026-08-12"
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/voice-ai-tradies-emergency-callouts.webp",
            alt: "Australian tradie taking an emergency call-out on site",
            title: "Voice AI for Tradie Emergency Call-Outs",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">
            <h2 className={h2}>Introduction</h2>
            <section className="max-w-none">
              <p className={p}>A burst pipe doesn't care that you're halfway up a ladder on another job. Neither does a switchboard throwing sparks, nor a customer whose hot water died on the coldest morning of the year. For tradies, the phone rings at the worst possible moments, and the real cost isn't always the call you missed; it's the customer who called someone else while you were still climbing down.</p>

              <div id="introduction" className="not-prose my-8 rounded-2xl border border-red-500/20 bg-red-50 dark:bg-red-950/20 p-6">
                <p className="text-[17px] leading-relaxed text-gray-800 dark:text-gray-200">
                  <strong>TL;DR:</strong> Voice AI answers the phone the moment a tradie can't, asks the same questions an experienced tradie would ask to actually understand the job, and gets the details to you before you've even finished the task you were on. Done well, it doesn't feel like a stranger sitting between you and your customer; it feels like your own receptionist who happens to work around the clock. The point isn't replacing judgement on complex jobs; it's making sure every genuine emergency reaches you fast, with enough context that nobody has to repeat themselves.
                </p>
              </div>

              <h2 className={h2}>Key Takeaways</h2>
              <ul className={ul}>
                <li className={li}>{bullet}<span>The real problem usually isn't missed calls; it's missed opportunities, a customer who couldn't reach you calls the next <Link href="/au/industries/tradies" className={link}>tradie</Link> instead, often within minutes.</span></li>
                <li className={li}>{bullet}<span>Generic AI that doesn't understand trade-specific questions creates more distrust than it solves; tradies want a system that asks what they'd actually ask, not a generic script.</span></li>
                <li className={li}>{bullet}<span>Quoting and admin at night is one of the most common frustrations tradies report, and the right setup moves that work into the moment the enquiry comes in, not after hours.</span></li>
                <li className={li}>{bullet}<span>Customers hate repeating themselves after being handed off, which means the details captured on the first call need to travel with the job, not get lost in translation.</span></li>
                <li className={li}>{bullet}<span>A well-built system should feel like an extension of your business, not a third party in the middle of your customer relationship, a distinction covered further in how <Link href="/au/solutions/ai-phone-answering" className={link}>AI answering services</Link> <Link href="/au/blog/costly-mistakes-ai-call-handling-small-business-australia" className={link}>handle emergency calls</Link>.</span></li>
              </ul>

              <h2 id="comparison" className={h2}>Quick Comparison Table: How Tradies Currently Handle Emergency Calls</h2>
              <div className="not-prose overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] mb-6">
                <table className="w-full min-w-[900px] border-collapse">
                  <thead>
                    <tr>
                      <th className={th}>Option</th>
                      <th className={th}>Availability</th>
                      <th className={th}>Understands job urgency</th>
                      <th className={th}>Captures full context</th>
                      <th className={th}>Customer repeats themselves</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row) => (
                      <tr key={row[0]}>
                        <td className={tdFirst}>{row[0]}</td>
                        <td className={td}>{row[1]}</td>
                        <td className={td}>{row[2]}</td>
                        <td className={td}>{row[3]}</td>
                        <td className={td}>{row[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 id="what-is" className={h2}>What Is Voice AI for Emergency Call-Outs?</h2>
              <p className={p}><Link href="/au/blog/what-is-an-ai-voice-agent" className={link}>Voice AI</Link> for emergency call-outs is a system that answers your business calls, has a natural conversation with the caller, and works out whether the job is urgent before you've even seen your phone. For a tradie, that means recognising the difference between a burst pipe flooding a kitchen and a routine quote request, and treating each one appropriately.</p>
              <p className={p}>It isn't a phone menu asking someone to press a number. The caller talks normally, the system listens, asks the follow-up questions a real tradie would ask, and sends you the details the moment the call ends. You decide what happens next; the system doesn't make that call for you.</p>
              <p className={p}>This distinction matters because <Link href="/au/blog/ai-job-management-for-aussie-tradies" className={link}>most tradies</Link> aren't actually worried about the call itself. They're worried about what happens between the moment a customer needs help and the moment someone actually responds. That gap is where jobs get lost, not in the ringing phone.</p>

              <h2 id="missed-opportunity" className={h2}>What's the Difference Between Missing a Call and Missing an Opportunity?</h2>
              <p className={p}>Missing a call means the phone rang and nobody picked up. Missing an opportunity means a customer needed help, couldn't reach anyone, and is now booked in with a competitor who answered first. These sound similar, but they're not the same problem, and the second one is the one that actually costs money.</p>
              <p className={p}>Plenty of tradies check their phone between jobs and call back within the hour, and from their perspective, they're not missing much. But the customer's experience is different. If nobody picked up on the first attempt, a meaningful share of callers move straight to the next name on the list rather than wait for a callback, especially for anything urgent. The tradie never sees that loss, because the customer never leaves a voicemail explaining they've already booked someone else.</p>
              <p className={p}>This is the real argument for voice AI. It's not about reducing how many calls ring out. It's about closing the gap between when a customer needs help and when someone actually responds to them, so the opportunity doesn't quietly walk away.</p>

              <h2 id="why-different" className={h2}>Why Emergency Calls Are Different From Routine Enquiries</h2>
              <ul className={ul}>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Speed decides the job, not just quality.</strong> A customer with water pouring through their ceiling isn't comparing five quotes. They're calling whoever answers and sounds capable of helping right now.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">The caller often doesn't know what details matter.</strong> Someone reporting "a leak" might be describing a slow drip or a burst pipe flooding the house. An experienced tradie knows which follow-up questions separate the two. A generic system that doesn't ask those questions treats both calls the same, which is exactly where trust in AI tends to break down.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Background noise and physical constraints make answering genuinely hard.</strong> Gloves on, up a ladder, mid-task with a paying customer watching, these aren't excuses; they're the reality of trade work. A missed call during an active job isn't a failure of attention; it's the nature of the job.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Weekend and after-hours emergencies carry premium value.</strong> These are often the highest-paying call-outs of the week, and they're exactly the calls most likely to go unanswered because nobody's rostered to pick up outside business hours.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">A wrong response can create real liability.</strong> If a caller is told something inaccurate about pricing, availability, or scope, that mistake follows the tradie, not the system that said it. This is a legitimate concern, and it's one of the reasons some tradies remain wary of automation in the first place.</span></li>
              </ul>

              <h2 id="trust" className={h2}>Why Tradies Don't Trust Generic AI, and What Actually Fixes It</h2>
              <p className={p}>This is worth addressing directly, because it's the objection that sits underneath a lot of hesitation. A <Link href="/au/industries/plumbing" className={link}>plumber</Link> doesn't want a system guessing at plumbing. A sparky doesn't want a system making assumptions about electrical work it doesn't understand. That scepticism is reasonable, not paranoid.</p>
              <p className={p}>The fix isn't convincing tradies that AI knows their trade better than they do. It's building a system that captures the exact questions a specific tradie already asks, rather than applying one generic script across every trade. A ceiling fan installation has a completely different qualifying checklist than a hot water system failure, wiring type, ceiling access, existing circuit, single or double storey, and whether the customer is supplying the fan. A system trained on questions like these, specific to the trade and the business, produces a genuinely useful lead. A generic system just produces a name and a guess.</p>
              <ul className={ul}>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">The system should ask what you'd ask, not what a generic script assumes.</strong> This is the difference between a tool that saves time and one that creates more work sorting through vague enquiries afterward.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">It should never quote a firm price on a job that needs a site visit.</strong> Plenty of trades correctly rely on seeing the job in person before pricing it: a renovation, a major electrical upgrade, anything with unknown site conditions. The system's job here isn't to generate a number; it's to qualify the enquiry and book the site visit, which is still genuinely useful without creating the liability of a wrong quote.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">It should give a price range only where that's actually appropriate.</strong> Simple, repeatable jobs, a tap replacement, a blocked drain, and a standard install are a different category. A rough range based on patterns the tradie has already set is reasonable here. The line between "quote it" and "qualify it and book a visit" needs to be one the tradie sets, not one the system decides on its own.</span></li>
              </ul>

              <h2 id="how-it-works" className={h2}>How Voice AI Actually Handles an Emergency Call</h2>

              <h3 className={h3}>Recognising Urgency in the First Few Seconds</h3>
              <p className={p}>The system listens for language that signals a genuine emergency, active flooding, no power, a gas smell, sparking outlets, and treats that differently from a routine enquiry from the moment the caller starts talking. Routine requests get logged calmly and booked in without needing to interrupt anyone.</p>

              <h3 className={h3}>Asking the Questions That Actually Matter</h3>
              <p className={p}>Rather than a generic "what's the problem," the system asks specific follow-ups that separate a real emergency from something that can wait, whether water is actively flowing or just dripping, whether the main has been shut off, and how long the issue has been happening. This is what makes the difference between a useful lead and a vague one.</p>

              <h3 className={h3}>Capturing Full Context, Not Just a Name and Number</h3>
              <p className={p}>Every detail from the call, the address, the specific issue, photos if the channel supports it, and timing preferences get logged and sent through as a complete summary. The tradie calling back sees the full picture instead of "missed call from unknown number."</p>

              <h3 className={h3}>Passing That Context Through the Handoff</h3>
              <p className={p}>This is where a lot of systems fail, and it's a real, commonly reported frustration. A customer explains their problem to the AI, gets transferred, and then has to explain the entire thing again to the person who picks up. A properly built handoff passes the conversation summary along with the call, so the tradie already knows the situation before they say hello.</p>

              <h2 id="sample-call" className={h2}>A Sample Call: What Good Emergency Triage Sounds Like</h2>
              <div className="not-prose mb-6 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5 sm:p-6 space-y-4">
                {sampleCall.map((turn, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <span className={`text-[11px] font-bold uppercase tracking-widest ${turn.speaker === "AI" ? "text-red-600 dark:text-red-400" : "text-gray-500 dark:text-gray-400"}`}>
                      {turn.speaker}
                    </span>
                    <p className="text-[16.5px] leading-relaxed text-gray-700 dark:text-gray-300">{turn.line}</p>
                  </div>
                ))}
              </div>
              <p className={p}>The tradie gets a text within seconds, with the address, issue, urgency level, and a note that it's a genuine priority rather than a routine booking. When they call back, they already know the situation, and the customer doesn't have to explain it again from scratch.</p>

              <CTABox buttonText="Start Your Callacy AI Trial">
                Your next emergency call-out is going to ring while your hands are full. Callacy answers it, triages it properly, and has the job details on your phone before you're back in the ute.
              </CTABox>

              <h2 id="your-receptionist" className={h2}>Why Your Receptionist Beats A Third Party in the Middle</h2>
              <p className={p}>There's a subtle but important distinction in how this kind of system should feel to both the tradie and the customer. Done right, it feels like the tradie's own business answering the phone. Done wrong, it feels like a tech company has inserted itself between the tradie and the person paying them.</p>
              <p className={p}>This isn't just a branding preference. It affects trust on both sides. A customer who feels like they're talking to the business directly behaves differently from one who suspects they've reached some outsourced call centre. And a tradie who feels ownership over how the system represents their business is far more likely to actually use it properly, rather than routing every call back to themselves out of discomfort.</p>
              <ul className={ul}>
                <li className={li}>{bullet}<span>The voice and tone should match how the business actually talks to customers, not a generic corporate script.</span></li>
                <li className={li}>{bullet}<span>The tradie should be able to see and adjust exactly what the system says, particularly around pricing and scope, so nothing gets promised that shouldn't be.</span></li>
                <li className={li}>{bullet}<span>Data and pricing information should stay with the business, not become something a third party has visibility into or could use elsewhere. This is a legitimate concern worth asking about directly before setting anything up.</span></li>
              </ul>

              <h2 id="quoting" className={h2}>Moving Quoting Out of the Evening</h2>
              <p className={p}>One of the more specific frustrations tradies describe is doing <Link href="/au/solutions/automated-quoting" className={link}>quote</Link> admin at night, after the physical work is already done for the day. The enquiry comes in during the day, but by the time there's a spare moment to reply properly, it's 8 PM, and the tradie is doing unpaid admin instead of having an evening.</p>
              <p className={p}>Voice AI shifts this timing. The qualifying conversation happens the moment the enquiry comes in, not whenever the tradie finally gets a free minute. By the time a tradie checks their phone that evening, the details are already captured, organised, and ready to action, rather than sitting as a vague voicemail that still needs an entire conversation to unpack. This matters more for the businesses fielding a steady stream of enquiries throughout the day, where the admin backlog compounds hour by hour rather than clearing itself.</p>

              <h2 id="before-setup" className={h2}>What You Need Before Setting This Up</h2>
              <ul className={ul}>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">A clear list of the questions you'd actually ask.</strong> Write down what you genuinely need to know before quoting or booking a specific job type. This becomes the backbone of what the system asks callers.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Rules for what gets a price range versus what gets a site visit.</strong> Decide which job types are simple enough for a rough estimate and which genuinely need eyes on the property first.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">A fallback for anything outside the script.</strong> Complex or unusual enquiries should be handed off cleanly to you, with full context, rather than the system guessing at an answer it doesn't have.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Clarity on where your data actually lives.</strong> Ask directly how customer details and pricing information are stored and whether they're used anywhere beyond your own business.</span></li>
              </ul>

              <h2 id="mistakes" className={h2}>Common Mistakes to Avoid</h2>
              <ul className={ul}>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Letting the system quote jobs that genuinely need a site visit.</strong> This is where liability and customer frustration both spike. Qualify and book the visit instead.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Using one generic script across every job type.</strong> A ceiling fan enquiry and a hot water emergency need completely different questions. Generic scripts produce vague leads that still need a full callback to sort out.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Skipping the context handoff.</strong> If the caller has to repeat their entire situation after being transferred, the system has created a worse experience than voicemail, not a better one.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Treating this as a full replacement for judgement.</strong> Complex jobs, unusual requests, and anything with real ambiguity still need a person. The system's job is to filter and prepare, not decide.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Not checking where your pricing data goes.</strong> If you're not comfortable with how a system stores or uses your business information, ask before setting it up, not after.</span></li>
              </ul>

              <h2 id="faq" className={h2}>Frequently Asked Questions</h2>
              <div className="not-prose space-y-3">
                {faqItems.map((item, index) => (
                  <div key={item.q} className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03]">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <span className="font-semibold text-black dark:text-white">{item.q}</span>
                      <ChevronDown className={`h-5 w-5 flex-shrink-0 text-gray-500 transition-transform ${openFaq === index ? "rotate-180" : ""}`} />
                    </button>
                    {openFaq === index && (
                      <div className="px-5 pb-5 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <h2 id="final" className={h2}>Final Thoughts</h2>
              <p className={p}>The tradies losing the most work aren't necessarily the ones missing the most calls. They're the ones whose customers can't get a fast, useful response while they're genuinely unavailable, which is most of the working day for anyone on the tools.</p>
              <p className={p}>Fixing that isn't about answering every call personally; it's about making sure the gap between "customer needs help" and "someone responds properly" closes fast enough that the job doesn't quietly go elsewhere. Callacy AI is built to ask the questions your trade actually needs answered, capture full context on every call, and hand genuine emergencies to you with nothing lost in translation, the same approach behind how Callacy <Link href="/au/blog/how-callacy-automates-front-desk-tradies-australia" className={link}>automates the front desk for Australian tradies</Link>.</p>

              <CTABox buttonText="Start Your Callacy AI Trial">
                See how it would handle your next emergency call-out. Start your Callacy AI trial today.
              </CTABox>
            </section>
          </article>
          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
