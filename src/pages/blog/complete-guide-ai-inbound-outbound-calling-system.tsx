import { useEffect, useRef, useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "comparison", label: "DIY vs Managed" },
  { id: "what-is", label: "What It Is" },
  { id: "how-it-works", label: "How It Works" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "why-now", label: "Why Now" },
  { id: "step-by-step", label: "Step by Step" },
  { id: "real-example", label: "Real Example" },
  { id: "mistakes", label: "Mistakes" },
  { id: "pain-point", label: "Pain Point" },
  { id: "diy-managed", label: "DIY or Managed" },
  { id: "industries", label: "Industries" },
  { id: "faq", label: "FAQs" },
  { id: "conclusion", label: "Conclusion" },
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
        url="https://callacy.com/blog/complete-guide-ai-inbound-outbound-calling-system"
        title="Complete Guide to Building an AI-Powered Inbound and Outbound Calling System"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "What is an AI-powered inbound and outbound calling system?",
    a: "It's a voice platform that automates both incoming and outgoing phone calls using speech recognition, a language model, and voice synthesis, while staying connected to your CRM, calendar, and other business tools so it can take real action during a call, not just talk.",
  },
  {
    q: "Why do businesses need both inbound and outbound automation, not just one?",
    a: "Inbound automation stops you from losing customers who are already trying to reach you. Outbound automation keeps leads warm by following up fast instead of letting them go cold. Most businesses lose revenue on both ends, so covering only one side leaves money on the table.",
  },
  {
    q: "How much does it cost to build an AI calling system?",
    a: "A DIY build using tools like Twilio, an LLM, and a voice engine typically runs $0.07 to $0.25 per minute in usage costs, plus whatever time your team spends building and maintaining it. A managed platform like Callacy starts at $0.25 per minute pay-as-you-go, or a flat $89 per month for 500 minutes on the Starter plan.",
  },
  {
    q: "Can a free tool like Vapi or Retell handle my business's real call volume?",
    a: "Not on the free tier. Free numbers on most voice AI platforms are built for demos and testing, with caps around 10 concurrent calls, US-only number restrictions, and outbound calling often limited to the platform's own app rather than its API. For live business use, you need a proper number through a telephony provider or a managed platform built for production traffic.",
  },
  {
    q: "How long does it take to build a working AI voice agent?",
    a: "A basic working prototype can be running within a day using a no-code platform. Getting it production-ready, meaning tested against real scenarios, connected to your CRM and calendar, and tuned based on actual call transcripts, usually takes one to two weeks.",
  },
  {
    q: "Where does the AI actually \"think\" during a call?",
    a: "In the large language model layer. Speech-to-text turns the caller's words into text, the LLM reads that text, decides what to say or what action to take (like checking a calendar), and its reply is converted back into speech. This entire loop needs to complete in under a second to feel like a natural conversation.",
  },
  {
    q: "Is outbound AI calling legal?",
    a: "Yes, but it's regulated. In the US, automated outbound calls to cell phones require documented prior consent, defined calling windows, and an accessible opt-out process. Rules apply to AI-generated calls the same way they apply to human-dialed ones, and penalties are assessed per call.",
  },
  {
    q: "How do I know which pain point to solve first?",
    a: "Look at your actual call data before you build anything. Find out what percentage of inbound calls go unanswered, what your average customer value is, and whether the bigger loss is missed inbound calls or leads that never get followed up. That number should drive what you automate first, not a guess.",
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

export default function CompleteGuideAIInboundOutboundCallingSystem() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "How to Build an AI Outbound & Inbound Calling System",
    description:
      "Learn how to build an AI-powered inbound and outbound calling system step by step, including the tech stack, real costs, common mistakes, and whether to build it yourself or use a managed platform.",
    canonical: "https://callacy.com/blog/complete-guide-ai-inbound-outbound-calling-system",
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
              "@id": "https://callacy.com/blog/complete-guide-ai-inbound-outbound-calling-system",
            },
            name: "How to Build an AI Outbound & Inbound Calling System",
            headline: "How to Build an AI Outbound & Inbound Calling System",
            description:
              "Learn how to build an AI-powered inbound and outbound calling system step by step, including the tech stack, real costs, common mistakes, and whether to build it yourself or use a managed platform.",
            image: "https://callacy.com/BlogPictures/how-to-build-ai-voice-agent.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: {
              "@type": "Organization",
              name: "Callacy",
              logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" },
            },
            datePublished: "2026-07-09",
            dateModified: "2026-07-09",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.2",
              reviewCount: "163",
              bestRating: "5",
              worstRating: "1",
            },
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/how-to-build-ai-voice-agent.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/how-to-build-ai-voice-agent.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero
          category="Voice AI"
          categoryIcon={<Phone className="w-3.5 h-3.5" />}
          title="Complete Guide to Building an AI-Powered Inbound and Outbound Calling System"
          deck="Learn how to build an AI-powered inbound and outbound calling system step by step, including the tech stack, real costs, common mistakes, and whether to build it yourself or use a managed platform."
          datePublished="2026-07-09"
          image={{
            src: "/BlogPictures/complete-guide-ai-inbound-outbound-calling-system.webp",
            alt: "Complete guide to building an AI-powered inbound and outbound calling system",
            title: "Building an AI Inbound and Outbound Calling System",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">

            <div className="rounded-xl border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              TL;DR: An AI-powered inbound and outbound calling system uses speech recognition, a language model, and voice synthesis to answer incoming calls and place outgoing ones without a human on the line for every conversation. It listens through speech-to-text, decides what to say using an LLM connected to your calendar and CRM, then replies through text-to-speech, all in under a second per turn. You can build one yourself with tools like Vapi, Retell, or Twilio plus an LLM and a voice engine, or you can use a managed platform like <Link href="/" className={link}>Callacy</Link>'s AIRA that handles the telephony, voice quality, and integrations for you. DIY builds give you full control but come with real limits on free tiers (capped concurrent calls, US-only numbers, no direct API calling). Managed platforms cost more per month but remove the engineering overhead and are production-ready from day one.
            </div>

            <h2 id="quick-answer" className={h2}>Quick Answer</h2>
            <p className={p}>Build an AI-powered inbound and outbound calling system by connecting four layers: a telephony provider to carry the call, speech-to-text to understand the caller, an LLM to decide the response, and text-to-speech to reply, then wire that agent to your <Link href="/solutions/ai-crm-platform" className={link}>CRM</Link> and calendar so it can actually take action. You can build it yourself with tools like Twilio, Vapi, or Retell, or use a managed platform like Callacy that has it all set up already.</p>

            <h2 className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>An AI calling system has two halves: inbound (answering calls that come to you) and outbound (placing calls to leads, customers, or patients).</span></li>
              <li className={li}>{bullet}<span>The core stack is four layers: telephony (Twilio, Plivo, Vonage), speech-to-text, an LLM as the "brain," and text-to-speech, all wired together with function calls to your CRM and calendar.</span></li>
              <li className={li}>{bullet}<span>Free-tier voice agent numbers are useful for demos but are not production-ready. Most platforms cap concurrent calls, restrict outbound calling to their own app instead of the API, and limit you to US numbers only.</span></li>
              <li className={li}>{bullet}<span>Businesses that automate both inbound and outbound calling typically see faster lead response times and fewer calls falling through the cracks, without adding headcount.</span></li>
              <li className={li}>{bullet}<span>Before you build anything, you need to know exactly which call type is costing you the most money. Guessing at this leads to agents that solve the wrong problem.</span></li>
            </ul>

            <h2 id="comparison" className={h2}>Quick Comparison: DIY Build vs. Managed AI Receptionist</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Factor</th>
                    <th className={th}>DIY (Vapi, Retell, Twilio + LLM)</th>
                    <th className={th}>Managed Platform (Callacy AIRA)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Setup time</td><td className={td}>Days to weeks, depending on your team</td><td className={td}>Hours, no engineering required</td></tr>
                  <tr><td className={tdFirst}>Technical skill needed</td><td className={td}>API, webhooks, prompt engineering</td><td className={td}>None, guided dashboard setup</td></tr>
                  <tr><td className={tdFirst}>Concurrent calls</td><td className={td}>Often capped on free/starter tiers</td><td className={td}>2 to unlimited depending on plan</td></tr>
                  <tr><td className={tdFirst}>Voice quality control</td><td className={td}>You choose and tune the voice engine</td><td className={td}>Pre-tuned for natural conversation</td></tr>
                  <tr><td className={tdFirst}>CRM and calendar integration</td><td className={td}>You build and maintain it</td><td className={td}>Built-in, plug-and-play</td></tr>
                  <tr><td className={tdFirst}>Ongoing maintenance</td><td className={td}>Falls on you or your dev team</td><td className={td}>Handled by the platform</td></tr>
                  <tr><td className={tdFirst}>Starting cost</td><td className={td}>$0.07 to $0.25 per minute, plus dev time</td><td className={td}>$0.25/min pay-as-you-go, or $89/mo for 500 minutes</td></tr>
                  <tr><td className={tdFirst}>Best for</td><td className={td}>Developers, agencies building custom solutions</td><td className={td}>Small businesses that want it running today</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="what-is" className={h2}>What Is an AI-Powered Inbound and Outbound Calling System?</h2>
            <p className={p}>An AI-powered inbound and outbound calling system is a voice platform that answers phone calls, holds a real conversation, and takes action on that conversation, without a human handling every call. It relies on four things working together: it hears what the caller says, it understands the intent behind the words, it decides how to respond or what to do next, and it replies in a voice that sounds like a person, not a robot reading a script.</p>
            <p className={p}>The word "inbound" refers to calls that come into your business. Someone found your number and called you because they need something now. The word "outbound" refers to calls your business places, usually to follow up on a lead, confirm an appointment, or check in with a customer.</p>
            <p className={p}>Most businesses only think about one side of this. A dentist might want an agent to answer the phone and <Link href="/solutions/ai-appointment-booking" className={link}>book appointments</Link> (inbound). A sales team might want an agent to call a list of leads and qualify them before a rep gets involved (outbound). A complete system does both, and the two sides often share the same underlying agent, voice, and knowledge base.</p>

            <h3 className={h3}>What an Inbound AI Agent Typically Handles</h3>
            <ul className={ul}>
              <li className={li}>{bullet}<span>Answering support and general inquiry calls, day and night</span></li>
              <li className={li}>{bullet}<span>Booking, rescheduling, or canceling appointments</span></li>
              <li className={li}>{bullet}<span>Answering FAQs about hours, pricing, and services</span></li>
              <li className={li}>{bullet}<span>Verifying caller identity before pulling up account details</span></li>
              <li className={li}>{bullet}<span>Creating support tickets or logging the reason for the call</span></li>
              <li className={li}>{bullet}<span>Transferring complex or urgent calls to a live person with full context</span></li>
              <li className={li}>{bullet}<span>Generating a call summary automatically once the call ends</span></li>
            </ul>

            <h3 className={h3}>What an Outbound AI Agent Typically Handles</h3>
            <ul className={ul}>
              <li className={li}>{bullet}<span>Calling new leads within minutes of them filling out a form</span></li>
              <li className={li}>{bullet}<span>Reminding customers about upcoming appointments</span></li>
              <li className={li}>{bullet}<span>Following up on unpaid invoices</span></li>
              <li className={li}>{bullet}<span>Running short customer satisfaction surveys</span></li>
              <li className={li}>{bullet}<span>Confirming orders or delivery windows</span></li>
              <li className={li}>{bullet}<span>Re-engaging leads that went cold weeks ago</span></li>
              <li className={li}>{bullet}<span>Requesting reviews after a completed job</span></li>
            </ul>
            <p className={p}>If you are still deciding which side to prioritize, our guide on choosing the <Link href="/blog/how-to-choose-best-ai-voice-agent-business" className={link}>right AI voice agent</Link> for your business walks through how to weigh inbound against outbound based on your call volume and industry.</p>

            <h2 id="how-it-works" className={h2}>How an AI Calling System Actually Works</h2>
            <p className={p}>This is the part most guides skip or oversimplify. Here is what happens between the moment someone dials your number and the moment they hear a response.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">The call hits the phone network.</strong> A caller dials your number and the call travels over the regular public phone network (PSTN), the same infrastructure that has carried phone calls for decades.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">A carrier converts it to internet audio.</strong> A telephony provider like Twilio, Plivo, or Telnyx picks up the call and converts it into VoIP using a protocol called SIP, which is what lets audio stream over the internet in real time.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">The platform routes it to your agent.</strong> Whatever platform you're using, whether that's a DIY tool or a managed system like Callacy, sees which number was dialed and connects the call to the specific AI agent you've configured for that number.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Speech becomes text.</strong> As the caller talks, a speech-to-text engine transcribes their words in real time, turning audio into text the AI can actually read.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">The LLM decides what to say.</strong> That text goes to a large language model, the "brain" of the system. This is where the actual thinking happens: understanding intent, checking your calendar, pulling account data, or deciding to escalate to a human.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Text becomes speech again.</strong> The model's reply is converted back into audio through text-to-speech, using a voice that's been tuned to sound natural rather than robotic.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">The audio plays back to the caller.</strong> The reply streams into the call, and the loop repeats. A good system also supports "barge-in," meaning the caller can interrupt mid-sentence just like they would with a human, and the agent adjusts instead of talking over them.</span></li>
            </ul>
            <p className={p}>The entire round trip, from the caller finishing a sentence to the agent starting its reply, needs to happen in well under a second. Anything slower and the conversation starts to feel like a bad video call, with awkward pauses that make callers hang up or start talking over the agent.</p>

            <h2 id="tech-stack" className={h2}>The Core Technology Stack</h2>
            <p className={p}>If you're building this yourself rather than using a managed platform, here's what each layer typically looks like:</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Layer</th>
                    <th className={th}>Purpose</th>
                    <th className={th}>Common Providers</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Telephony</td><td className={td}>Carries the actual phone call</td><td className={td}>Twilio, Plivo, Vonage, Telnyx</td></tr>
                  <tr><td className={tdFirst}>Speech-to-Text (STT)</td><td className={td}>Converts caller speech into text</td><td className={td}>Deepgram, Google Speech-to-Text</td></tr>
                  <tr><td className={tdFirst}>LLM (the brain)</td><td className={td}>Understands intent and decides responses</td><td className={td}>GPT models, Claude, Gemini</td></tr>
                  <tr><td className={tdFirst}>Text-to-Speech (TTS)</td><td className={td}>Converts the reply back into natural speech</td><td className={td}>ElevenLabs, Google Cloud TTS</td></tr>
                  <tr><td className={tdFirst}>Backend/orchestration</td><td className={td}>Connects everything and runs your logic</td><td className={td}>Node.js, Python (FastAPI)</td></tr>
                  <tr><td className={tdFirst}>CRM integration</td><td className={td}>Stores leads, updates records automatically</td><td className={td}>HubSpot, Salesforce, Zoho, GoHighLevel</td></tr>
                  <tr><td className={tdFirst}>Automation layer</td><td className={td}>Handles what happens after the call</td><td className={td}>n8n, Make, Zapier</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>A simplified version of the flow looks like this:</p>
            <pre className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.04] p-5 text-center text-[13px] leading-relaxed text-gray-700 dark:text-gray-300 mb-6">
{`Phone Call -> Telephony Provider -> Speech-to-Text -> AI Agent (LLM)
                                                        |
                                              CRM   Calendar   Database   Knowledge Base   Payments
                                                        |
                                              Text-to-Speech -> Customer`}
            </pre>
            <p className={p}>Each box the LLM connects to during the call is what turns a chatbot into an actual assistant. Without those connections, the agent can only talk. With them, it can check availability, pull up a customer's order, or log a lead straight into your CRM while the call is still happening.</p>

            <h2 id="why-now" className={h2}>Why Businesses Are Building These Systems Now</h2>
            <p className={p}>The honest reason most small businesses look into this is money left on the table. A missed inbound call is not a neutral event; it's usually a customer who called your competitor next. On the outbound side, a lead that doesn't get a callback within the first few minutes cools off fast, and follow-up calls that never happen quietly drain a pipeline.</p>
            <p className={p}>Industry research on phone lead conversion consistently shows that businesses responding to inquiries within minutes convert at dramatically higher rates than businesses that respond hours or days later. Voicemail doesn't fix this. Most callers who reach voicemail simply don't leave a message; they move on to the next search result.</p>
            <p className={p}>An AI calling system addresses both sides of that problem at once. On inbound, it answers instantly, at any hour, without a lunch break or a day off. On outbound, it can call every new lead the moment they come in, and it can work through a list of aged leads or reminder calls without a rep having to sit and dial one by one.</p>
            <p className={p}>For a deeper look at what missed calls actually cost, and where most of that leakage happens, see our breakdown of common <Link href="/blog/phone-answering-mistakes-small-businesses" className={link}>phone answering mistakes</Link> small businesses make.</p>

            <h2 id="step-by-step" className={h2}>How to Build an AI Calling System, Step by Step</h2>
            <p className={p}>If you want to build this from scratch rather than use a managed platform, here's a realistic path from zero to a working system.</p>
            <h3 className={h3}>Step 1: Define Your Top 5 Call Scenarios Before You Touch Any Tool</h3>
            <p className={p}>Before writing a single prompt, write down the five most common reasons people call you, and the five most common reasons you'd want to call them. Trying to automate everything on day one is the single biggest reason DIY builds fail. Start narrow.</p>
            <h3 className={h3}>Step 2: Choose Your Telephony and Voice Stack</h3>
            <p className={p}>Pick a telephony provider (Twilio is the most common starting point) and a voice engine. If you're testing with a platform like Vapi or Retell, most offer a free demo number to start. Be aware that these free numbers exist for testing your agent's conversation quality, not for running your business on. They typically cap you at around 10 simultaneous calls, restrict you to US numbers only, and often only let you place outbound calls through their own dashboard rather than their API. To go live for real, you'll need your own number through a proper telephony provider.</p>
            <h3 className={h3}>Step 3: Write the System Prompt</h3>
            <p className={p}>Keep the first version short: who the agent is, what business it represents, and the goal of the call. A bloated, over-engineered prompt on day one makes debugging nearly impossible. You can expand it once the basics work.</p>
            <h3 className={h3}>Step 4: Build the Conversation Flow</h3>
            <p className={p}>Map each of your five call scenarios into a flow: greeting, figuring out intent, gathering information, taking action, confirming, and closing. Add branches for the obvious variations, like a caller asking for pricing versus a caller asking to book.</p>
            <h3 className={h3}>Step 5: Connect a Knowledge Base</h3>
            <p className={p}>Upload your FAQs, service details, and pricing so the agent isn't guessing when a caller asks something outside the main flow. An agent without this will hallucinate an answer rather than admit it doesn't know, which damages trust fast.</p>
            <h3 className={h3}>Step 6: Add Function Calling for Real Actions</h3>
            <p className={p}>This is what separates a real assistant from a voice-activated FAQ page. Connect the agent to your calendar so it can check real availability, and to your CRM so it can pull up or log customer details mid-call. Set a timeout of a few seconds on these calls and give the agent a natural filler line like "let me check that for you" so dead air doesn't make the caller think the call dropped.</p>
            <h3 className={h3}>Step 7: Set Escalation Rules</h3>
            <p className={p}>Decide exactly when the agent should hand off to a human: the caller asks for one directly, the conversation isn't resolving after a few attempts, or the topic is high-stakes (a medical emergency, a legal matter, an angry customer). The human picking up should see the full transcript so the caller never has to repeat themselves.</p>
            <h3 className={h3}>Step 8: Test Before You Go Live</h3>
            <p className={p}>Run through every scenario you can think of: a caller who interrupts mid-sentence, background noise, an API that times out, an intentional escalation. Fix what breaks and test again. Most teams see a real jump in performance after the first two weeks of tuning based on actual call transcripts, not assumptions made in the planning stage.</p>
            <p className={p}>If building all of this in-house sounds like more engineering time than your business has, our guide on <Link href="/blog/how-to-set-up-ai-call-center" className={link}>setting up an AI call center</Link> covers a faster path using a managed platform instead.</p>

            <h2 id="real-example" className={h2}>Real Example: How One Agency Built a Working System for a Real Estate Client</h2>
            <p className={p}>A common pattern that's worked well in practice, shared by builders in the automation community, looks like this: a real estate agency was running paid ads that generated more leads than their agents could handle. Leads were coming in fast, agents were missing follow-ups, and hiring more staff wasn't fast enough or affordable enough to keep up.</p>
            <p className={p}>Instead of hiring, the agency built a small stack: a CRM to manage leads and <Link href="/solutions/ai-workflow-automation" className={link}>workflows</Link>, an AI voice platform to handle both inbound and outbound calls, and an automation tool to tie everything together, sending call summaries and follow-up emails after each conversation.</p>
            <p className={p}>Once live, the AI agent responded to new leads immediately, asked qualifying questions, and placed outbound calls to older leads that had gone cold. Agents stopped spending their time on unqualified leads and focused only on showings and closings.</p>
            <p className={p}>The reported result was a significant jump in how fast leads got qualified, a noticeable increase in the number of genuinely qualified opportunities reaching agents, and no new hires needed to absorb the extra call volume. This is a useful pattern for any <Link href="/blog/ai-receptionist-real-estate-business" className={link}>real estate business</Link> dealing with lead volume that outpaces staff capacity, and the same structure applies just as well to service businesses managing appointment-heavy call flow.</p>

            <h2 id="mistakes" className={h2}>Common Mistakes When Building an AI Calling System</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Treating a free demo number as production-ready.</strong> Free tiers from voice AI platforms are built to showcase how the agent sounds and behaves, not to carry your actual call volume. Concurrent call caps, region restrictions, and API limits on outbound calling all show up the moment you try to scale.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Trying to automate every call type at once.</strong> Systems launched with a dozen conversation flows on day one are harder to debug than systems launched with three or four. Narrow scope first, expand once it's proven.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Skipping the knowledge base.</strong> An agent with no reference material will either go silent or make something up when asked a question outside its script. Both outcomes cost you the caller's trust.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Ignoring outbound calling compliance.</strong> Outbound automated calls to cell phones require documented consent under US telemarketing regulations, along with defined calling windows and an easy way for people to opt out. This isn't optional, and the penalties for skipping it are real.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Using the default voice from a free tool.</strong> Stock voices on many platforms sound noticeably robotic. Better voice engines with more natural pacing make a measurable difference in how long callers stay on the line and how willing they are to complete a booking.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Never testing the human handoff.</strong> A transfer that fails or drops context is worse than not automating the call at all, because the caller has already spent time explaining their situation once. Test every escalation path before you route real traffic through it.</span></li>
            </ul>

            <h2 id="pain-point" className={h2}>How to Identify the Right Pain Point Before You Build Anything</h2>
            <p className={p}>This trips up a lot of people trying to enter this space, whether they're building for their own business or as an agency for clients. The instinct is to sit down with a business owner and just ask what's wrong. The problem is that owners often can't articulate their exact pain point clearly, and if you visit, diagnose the problem, and leave, your second conversation (the one where you come back with a solution) can feel forced or salesy.</p>
            <p className={p}>A more reliable approach is to look at the data first, then have the conversation. Before pitching anything, find out:</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span>How many calls does the business actually receive per week, and what percentage go unanswered</span></li>
              <li className={li}>{bullet}<span>What time of day and day of week do most missed calls happen</span></li>
              <li className={li}>{bullet}<span>What's the average value of a converted customer, so the cost of a missed call is concrete, not abstract</span></li>
              <li className={li}>{bullet}<span>Whether the bigger leak is on the inbound side (calls going to voicemail) or the outbound side (leads that never get followed up)</span></li>
            </ul>
            <p className={p}>Once you can walk into a conversation and say "you're missing roughly this many calls a month, and here's what that's likely costing you," the pitch stops feeling like guesswork and starts feeling like a diagnosis. It also naturally sets up the follow-up conversation, because you're not selling a vague idea, you're presenting a specific number and a specific fix.</p>
            <p className={p}>For businesses trying to self-diagnose this without outside help, our list of <Link href="/blog/signs-your-business-needs-ai-receptionist" className={link}>signs your business</Link> needs an <Link href="/solutions/ai-receptionist" className={link}>AI receptionist</Link> is a useful starting checklist.</p>

            <h2 id="diy-managed" className={h2}>DIY Build vs. Managed AI Receptionist: Which Should You Choose?</h2>
            <p className={p}>If you have engineering resources and want full control over the stack, building with Twilio, an LLM provider, and a voice engine gives you flexibility that a managed platform can't fully replicate. But that flexibility comes with ongoing maintenance, and every integration you add is one more thing your team has to keep working.</p>
            <p className={p}>If you'd rather have a system that's ready to answer calls today, a managed platform like Callacy's AIRA removes the engineering layer entirely. Everything from the voice quality to the CRM sync to the phone number itself is handled for you.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Plan</th>
                    <th className={th}>Price</th>
                    <th className={th}>Minutes</th>
                    <th className={th}>AI Agents</th>
                    <th className={th}>Concurrent Calls</th>
                    <th className={th}>Best For</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Pay As You Go</td><td className={td}>$0.25/min</td><td className={td}>Pay per use</td><td className={td}>3</td><td className={td}>2</td><td className={td}>Testing the category, no commitment</td></tr>
                  <tr><td className={tdFirst}>Starter</td><td className={td}>$89/mo</td><td className={td}>500 min</td><td className={td}>3</td><td className={td}>2</td><td className={td}>Small businesses that miss too many calls</td></tr>
                  <tr><td className={tdFirst}>Professional</td><td className={td}>$249/mo</td><td className={td}>1,800 min</td><td className={td}>10</td><td className={td}>5</td><td className={td}>Growing teams handling real call volume</td></tr>
                  <tr><td className={tdFirst}>Enterprise</td><td className={td}>Custom</td><td className={td}>Unlimited</td><td className={td}>Unlimited</td><td className={td}>Unlimited</td><td className={td}>Organizations needing everything, unlimited</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>Every AIRA plan includes a free phone number and automated quote, invoice, and appointment handling. Higher tiers add natural-language workflow automations, CRM integrations, advanced analytics, and priority or dedicated support. If you're weighing this against other managed options, our comparisons against <Link href="/blog/callacy-vs-smith-ai" className={link}>Smith.ai</Link>, <Link href="/blog/callacy-vs-goodcall-ai-receptionist" className={link}>Goodcall</Link>, and <Link href="/blog/callacy-vs-avoca" className={link}>Avoca</Link> break down the differences plan by plan, and our side-by-side against a <Link href="/blog/callacy-vs-traditional-receptionist-front-office-comparison" className={link}>traditional receptionist</Link> covers the cost gap directly.</p>

            <h2 id="industries" className={h2}>Where This Fits by Industry</h2>
            <p className={p}>The core system doesn't change much industry to industry, but the conversation flow and integrations do.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span>Home services (<Link href="/industries/hvac" className={link}>HVAC</Link>, <Link href="/industries/plumbing" className={link}>plumbing</Link>, <Link href="/industries/electrician" className={link}>electricians</Link>, <Link href="/industries/roofing" className={link}>roofing</Link>): Emergency call triage, real-time scheduling, and quote automation matter most. See our guide for <Link href="/blog/hvac-companies-ai-receptionist-never-miss-call" className={link}>HVAC companies</Link>.</span></li>
              <li className={li}>{bullet}<span>Healthcare (<Link href="/industries/dental" className={link}>dental</Link>, <Link href="/industries/medical-clinic" className={link}>medical clinics</Link>, <Link href="/industries/chiropractor" className={link}>chiropractic</Link>, <Link href="/industries/vet" className={link}>vet</Link>): Appointment booking and rescheduling dominate call volume. Our guide on the <Link href="/blog/best-ai-receptionist-dental-clinics" className={link}>best AI receptionist for dental clinics</Link> covers HIPAA-relevant considerations.</span></li>
              <li className={li}>{bullet}<span>Professional services (<Link href="/industries/law-firm" className={link}>law firms</Link>, <Link href="/industries/real-estate" className={link}>real estate</Link>, insurance): Lead qualification and intake are the priority, often with a human-backup requirement for complex cases. See our breakdown for <Link href="/blog/best-ai-receptionist-for-law-firms" className={link}>law firms</Link>.</span></li>
              <li className={li}>{bullet}<span>Retail and hospitality (<Link href="/industries/automotive" className={link}>auto repair</Link>, <Link href="/industries/salon-and-spa" className={link}>salons</Link>, <Link href="/industries/resturant" className={link}>restaurants</Link>): High call volume with simple, repetitive requests, ideal for full automation with minimal escalation needs.</span></li>
            </ul>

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

            <h2 id="conclusion" className={h2}>Conclusion</h2>
            <p className={p}>Building an AI-powered inbound and <Link href="/solutions/ai-outbound-calling" className={link}>outbound calling system</Link> isn't really about picking a flashy piece of technology. It comes down to two questions: which calls are you losing right now, and what does that actually cost you? Once you have real numbers behind those questions, the rest is a build decision: either assembling the stack yourself with the flexibility and maintenance that comes with it, or using a managed platform that's ready to answer your phone today.</p>
            <p className={p}>Whichever route you take, the businesses that win here are the ones that start narrow, test against real scenarios instead of assumptions, and keep refining based on actual call transcripts rather than the plan they made on day one.</p>
          </article>

          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
