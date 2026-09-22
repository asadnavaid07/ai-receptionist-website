import { useState, useEffect, useRef } from "react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import { ChevronDown, Mic } from "lucide-react";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "introduction", label: "Introduction" },
  { id: "what-is", label: "What Is an AI Voice Agent?" },
  { id: "vs-ivr", label: "AI Voice Agents vs. Traditional IVR" },
  { id: "how-it-works", label: "How Do AI Voice Agents Work?" },
  { id: "two-ways", label: "Managed API vs. Bring-Your-Own-Stack" },
  { id: "architectures", label: "Main Voice Agent Architectures" },
  { id: "feel-human", label: "What Makes a Conversation Feel Human" },
  { id: "roi", label: "ROI of an AI Voice Agent" },
  { id: "use-cases", label: "What AI Voice Agents Are Used For" },
  { id: "how-to-build", label: "How to Build an AI Voice Agent" },
  { id: "cost", label: "How Much an AI Voice Agent Costs" },
  { id: "compliance", label: "Legal and Compliance Considerations" },
  { id: "future", label: "The Future of AI Voice Agents" },
  { id: "try-it", label: "Try It Yourself" },
  { id: "faq", label: "FAQs" },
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

      <BlogTrialCTA />
      <BlogShare
        url="https://callacy.com/blog/ai-voice-agent-what-it-is-how-it-works"
        title="What Is an AI Voice Agent and How Does It Work?"
      />
    </div>
  );
}

type FaqItem = { q: string; a: string; link?: { text: string; href: string } };

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Is an AI voice agent the same as a chatbot?",
    a: "No. A chatbot typically handles text-based conversations, while a voice agent processes and generates spoken audio in real time, which brings in extra layers like speech recognition and voice synthesis.",
  },
  {
    q: "Can AI voice agents handle multiple languages?",
    a: "Many modern voice agents support multiple languages, though the depth of that support varies by provider, so it's worth checking language coverage against your customer base before choosing one.",
    link: { text: "support multiple languages", href: "/solutions/multilingual-support" },
  },
  {
    q: "Will callers know they're talking to an AI?",
    a: "In most cases, yes, either because the system introduces itself as an AI agent or because disclosure is required by law in that region.",
  },
  {
    q: "What happens if the AI can't answer a question?",
    a: "A well-built voice agent recognizes when it's out of its depth and hands the call off to a human agent, ideally along with a summary of what's already been discussed.",
  },
  {
    q: "How long does it take to build and launch one?",
    a: "This depends heavily on the approach. A managed API can often be running within days or weeks. A fully custom-built stack can take considerably longer depending on scope and integration complexity.",
  },
];

// Answers stay plain strings for the FAQPage schema; a `link` phrase becomes
// an anchor only when rendered on the page.
function renderFaqAnswer(item: FaqItem) {
  if (!item.link) return item.a;
  const [before, after] = item.a.split(item.link.text);
  return <>{before}<Link href={item.link.href} className={link}>{item.link.text}</Link>{after}</>;
}

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[18px] leading-relaxed text-gray-700 dark:text-gray-300";
const ul = "mb-6 space-y-2";
const li = "flex gap-3 text-[16.5px] leading-relaxed text-gray-700 dark:text-gray-300";
const bullet = <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />;
const link = "text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300";

export default function USAIVoiceAgentWhatItIsHowItWorks() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Voice Agents: How They Work, Cost & Compare to IVR",
    description:
      "Explore how AI voice agents work, how they differ from IVR, real-world uses, costs, ROI, and compliance factors businesses should know before adopting one.",
    canonical: "https://callacy.com/blog/ai-voice-agent-what-it-is-how-it-works",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/ai-voice-agent-what-it-is-how-it-works"},"headline":"AI Voice Agents: How They Work, Cost & Compare to IVR","description":"Explore how AI voice agents work, how they differ from IVR, real-world uses, costs, ROI, and compliance factors businesses should know before adopting one.","image":"https://callacy.com/BlogPictures/ai-voice-agent-what-it-is-how-it-works.webp","author":{"@type":"Person","name":"Danial Malik","url":"https://www.linkedin.com/in/danialmalik1/","description":"Danial writes about AI voice agents and phone automation for small businesses at Callacy."},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-09-22","dateModified":"2026-09-22"}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQ_ITEMS.map((item) => ({"@type":"Question","name":item.q,"acceptedAnswer":{"@type":"Answer","text":item.a}}))}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/ai-voice-agent-what-it-is-how-it-works.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/ai-voice-agent-what-it-is-how-it-works.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-transparent text-black dark:text-white">

        <BlogHero
          category="Guide · Voice AI"
          categoryIcon={<Mic className="w-3.5 h-3.5" />}
          title="What Is an AI Voice Agent and How Does It Work?"
          deck="A complete breakdown of how AI voice agents handle calls in real time, from speech recognition to CRM integration, plus who's using them and what businesses actually gain from adding one."
          datePublished="2026-09-22"
          image={{
            src: "/BlogPictures/ai-voice-agent-what-it-is-how-it-works.webp",
            alt: "What is an AI voice agent and how does it work",
            title: "What Is an AI Voice Agent and How Does It Work?",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">

            <div className="rounded-xl border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              <strong className="text-black dark:text-white">Quick answer:</strong> An AI voice agent is software that answers phone calls, understands what a caller is asking for in natural language, and responds or takes action on its own, without a human on the line. Unlike a traditional IVR menu, it doesn't rely on keypad taps or scripted paths. It listens, reasons, and replies in real time, usually within a second or two, and can be connected to a business's calendar, CRM, or order system to actually complete tasks rather than just talk about them.
            </div>

            <h2 className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>AI voice agents understand open-ended speech, not just keypad input, which is what separates them from old-school phone menus.</span></li>
              <li className={li}>{bullet}<span>A call moves through several stages behind the scenes: capturing the audio, understanding intent, deciding on a response, and generating natural speech, all in about a second.</span></li>
              <li className={li}>{bullet}<span>Businesses can build one of two ways: a <Link href="/blog/how-to-build-ai-voice-agent" className={link}>managed API</Link> that handles everything behind a single connection, or a custom stack assembled from separate tools.</span></li>
              <li className={li}>{bullet}<span>ROI tends to come from both directions: lower staffing costs on routine calls, and fewer missed leads because every call gets answered instantly.</span></li>
              <li className={li}>{bullet}<span>Legal and compliance questions, especially around recording consent and AI disclosure, should be reviewed before launch, not after.</span></li>
            </ul>

            <h2 id="introduction" className={h2}>Introduction</h2>
            <p className={p}>Most customers still reach for the phone when they want something resolved quickly. Checking an order, booking a slot, asking one quick question before buying, a call often feels faster than a web form or a support ticket. The problem isn't that people stopped calling. It's that staffing a phone line well enough to answer every call, at every hour, is genuinely hard for most businesses to sustain.</p>
            <p className={p}>AI voice agents were built to close that gap. <Link href="/blog/why-outbound-calling-fails" className={link}>Instead of routing a caller</Link> through a maze of menu options, an AI voice agent can answer immediately, understand the request in plain language, and either handle it on the spot or send it to the right person. This guide walks through what these systems actually are, how they function behind the scenes, what they cost, and where they genuinely help versus where a human is still the better fit.</p>

            <h2 id="what-is" className={h2}>What is an AI voice agent?</h2>
            <p className={p}>An AI voice agent is software that can hold a spoken conversation with a caller and complete a task, without a person picking up the line. It captures what's being said, works out what the caller wants, decides how to respond, and speaks the answer back in a natural voice, typically within a second or two of the caller finishing their sentence.</p>
            <p className={p}>It isn't locked into a fixed script the way a <Link href="/blog/ai-voice-agent-vs-traditional-ivr-small-business" className={link}>traditional phone tree</Link> is. A caller can phrase a request however it feels natural to them, and the agent can still follow along, including holding onto details mentioned earlier in the same call. If someone says "actually, can we push that appointment to sometime next week instead," the agent understands the change being requested, checks availability, and confirms a new time, all without the caller having to restart the conversation.</p>
            <p className={p}>Businesses use these agents across a wide range of functions: support lines, <Link href="/solutions/smart-scheduling" className={link}>appointment scheduling</Link>, order status calls, lead screening, and <Link href="/solutions/ai-outbound-calling" className={link}>outbound reminders</Link>. Some are simple and rule-based, designed for a narrow set of repeatable tasks. Others are built on large language models and can handle much more varied, unpredictable conversations.</p>

            <h2 id="vs-ivr" className={h2}>How are AI voice agents different from traditional IVR?</h2>
            <p className={p}>A traditional IVR system, the classic "press 1 for sales, press 2 for support" setup, is really just a fixed decision tree. Callers have to fit their request into whatever options someone mapped out in advance, and when nothing matches, they usually end up mashing 0 hoping a human eventually answers.</p>
            <p className={p}>AI voice agents work on a fundamentally different model:</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">How they take input.</strong> IVR relies on keypad taps or a short list of recognized words. Voice agents understand natural speech, including casual phrasing, half-finished thoughts, and follow-up questions.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">How flexible they are.</strong> IVR menus only go where someone pre-built a path. Voice agents can respond to things nobody scripted in advance, because they're interpreting meaning rather than matching a fixed phrase.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">What they remember.</strong> A voice agent can reference something the caller mentioned two minutes earlier in the same call. IVR treats nearly every menu selection as a fresh start.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">How they sound.</strong> IVR tends to feel mechanical and often frustrates callers who just want to explain their situation directly. A well-built voice agent feels much closer to a real conversation.</span></li>
            </ul>
            <p className={p}>The practical result is that a voice agent can often resolve in one call what would have taken several menu loops, or a transfer, under a traditional IVR system.</p>

            <h2 id="how-it-works" className={h2}>How do AI voice agents work?</h2>
            <p className={p}>A single phone call moves through a sequence of steps that all have to happen fast enough that the caller never notices a delay.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Speech-to-text.</strong> The caller's voice is converted into text as they talk. This stage has to handle background noise, accents, and people talking quickly or unclearly, without losing accuracy.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Understanding intent.</strong> The transcript gets passed to <Link href="/solutions/multilingual-support" className={link}>a language model</Link>, or a simpler intent classifier in older systems, that works out what the caller actually needs. Context from earlier in the same call gets factored in here as well, so nothing important gets lost.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Deciding and acting.</strong> Once the request is clear, the agent decides what to do about it. That could mean pulling up an order, checking a calendar, processing a payment, or drafting a reply. Many modern systems can trigger these actions directly rather than simply describing what should happen next.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Turning the response into speech.</strong> The reply gets converted back into spoken audio using a synthetic voice. Better systems aim for natural pacing and inflection so the output doesn't sound flat or robotic.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Handling turn-taking.</strong> The system has to notice when the caller starts talking, even mid-sentence, and stops cleanly. This is one of the harder engineering problems in the whole pipeline, since clumsy turn-taking is usually what makes a conversation feel broken.</span></li>
            </ul>
            <p className={p}>For the exchange to feel natural, all of this generally needs to happen in under a second, which is a big part of why <Link href="/blog/how-to-build-ai-voice-agent" className={link}>building a genuinely good voice agent</Link> is harder than it looks from the outside.</p>

            <h2 id="two-ways" className={h2}>The two ways to build: managed Voice Agent API vs. bring-your-own-stack</h2>
            <p className={p}>There are two broad paths to building a voice agent, and the right one depends on a team's resources and how much control they actually need over the experience.</p>
            <p className={p}><strong className="text-black dark:text-white">Managed Voice Agent API.</strong> A provider handles speech recognition, language understanding, voice generation, and telephony behind a single API. A business configures how the agent should behave and connects it to its own systems, while the provider manages the rest. This route gets a business live faster with far less infrastructure to maintain, though it also means depending on that provider's voice quality, latency, and pricing.</p>
            <p className={p}><strong className="text-black dark:text-white">Bring-your-own-stack.</strong> A team assembles the pipeline themselves, choosing a speech-to-text engine, a language model, a text-to-speech engine, and a telephony provider, then connecting all of it. This gives full control over cost, voice, and behavior, but it comes with more engineering work upfront and ongoing maintenance as each piece changes over time.</p>
            <p className={p}><Link href="/blog/how-to-build-ai-voice-agent" className={link}>Smaller teams that want to move quickly</Link> typically go with a managed API. Larger organizations with specific compliance needs, unusual call volumes, or a desire to fine-tune every part of the experience are more likely to build their own stack.</p>

            <h2 id="architectures" className={h2}>What are the main voice agent architectures?</h2>
            <p className={p}>Voice agents generally fall into one of a few architectural patterns.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Cascaded pipeline.</strong> Separate models handle speech-to-text, language understanding, and text-to-speech as distinct stages, passing information between them. This is the most common setup because it's easy to swap individual components. The tradeoff is added latency, since each stage introduces a small delay.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Speech-to-speech models.</strong> Newer systems process audio input and generate audio output more directly, skipping much of the text conversion in between. This can reduce latency and preserve tone and emotion more naturally, though the technology is younger and less proven at scale.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Hybrid rule-based and AI.</strong> Some agents pair a rules engine for predictable, high-stakes moments, like confirming a payment amount, with a language model for the more open-ended parts of the conversation. This keeps risk contained in sensitive spots while still allowing natural dialogue elsewhere.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Agentic architectures.</strong> More advanced setups give the voice agent access to outside tools and systems, so it can look things up, take real actions, and hand off to a human once it reaches the edge of what it can safely handle on its own.</span></li>
            </ul>

            <h2 id="feel-human" className={h2}>Conversational AI voice agents: what makes a conversation actually feel human</h2>
            <p className={p}>Getting a voice agent to sound intelligent is one thing. Getting it to actually feel like a real conversation is a separate, harder problem. A handful of factors tend to separate the good ones from the obviously robotic ones.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Low latency.</strong> Even a one or two second gap before a response starts feels off. Callers expect near-instant back-and-forth, and any noticeable pause breaks the illusion of a real conversation.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Handling interruptions naturally.</strong> Real conversations involve people talking over each other, correcting themselves mid-sentence, and pausing to think. An agent that can't handle being cut off feels stiff and unnatural.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Holding context.</strong> The agent needs to remember what was said several exchanges earlier, not just react to the most recent sentence in isolation. Losing that thread forces the caller to repeat themselves, which frustrates people fast.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Matching tone to the situation.</strong> A strong agent adjusts its pace and word choice depending on context, calmer for a billing dispute, quicker and more direct for a simple order check.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Knowing its limits.</strong> The best agents recognize when a request goes beyond what they can safely handle and route it to a human instead of guessing with false confidence.</span></li>
            </ul>

            <h2 id="roi" className={h2}>What's the ROI of an AI voice agent?</h2>
            <p className={p}>The return on a voice agent usually comes from two directions at once, and both are worth weighing separately.</p>
            <p className={p}>On the cost side, a voice agent can absorb a large share of routine, repetitive calls, freeing up human staff to focus on complex or sensitive situations. Because it can run continuously, it also cuts down on how much a business needs to spend on after-hours or overflow coverage.</p>
            <p className={p}>On the revenue side, faster response times mean fewer missed calls and dropped leads. An agent that answers instantly, at any hour, catches inquiries that would otherwise land in voicemail or go straight to a competitor.</p>
            <p className={p}>There are softer gains too. Shorter wait times tend to improve customer satisfaction, and consistent responses reduce the variability that comes from different human agents having different moods, training levels, or energy on any given day.</p>
            <p className={p}>How quickly a business sees returns depends heavily on call volume, how complex the automated tasks are, and how much of the setup runs in-house versus through a managed provider. High-volume, repetitive use cases, like appointment confirmations, order status checks, and basic troubleshooting, tend to pay back the fastest.</p>

            <h2 id="use-cases" className={h2}>What are AI voice agents used for?</h2>
            <p className={p}>Voice agents show up across a wide range of use cases, and that list keeps growing as the technology matures.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Customer support:</strong> answering common questions, checking order or account status, and resolving simple issues without a wait.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Appointment scheduling:</strong> booking, rescheduling, or confirming appointments for clinics, salons, and service businesses.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Lead qualification:</strong> running screening questions on inbound sales calls and routing qualified leads to the right team.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Order tracking:</strong> giving callers real-time status on deliveries or service requests.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Outbound reminders:</strong> confirming appointments, following up on payments, or flagging account changes.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Surveys and feedback:</strong> running short post-service calls to collect feedback at scale.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Internal helpdesk:</strong> handling routine IT or HR questions inside a company without tying up a support team.</span></li>
            </ul>
            <p className={p}>What ties these together is repetition and predictability. Tasks that follow a fairly consistent pattern are the easiest ones to automate well.</p>

            <h2 id="how-to-build" className={h2}>How do you build an AI voice agent?</h2>
            <p className={p}>Whether a business goes with a managed API or a custom stack, the process generally follows a similar path.</p>
            <ol className="mb-6 space-y-2 list-decimal pl-6 text-[16.5px] leading-relaxed text-gray-700 dark:text-gray-300 marker:text-red-600 marker:font-semibold">
              <li><strong className="text-black dark:text-white">Define the scope.</strong> Decide exactly which tasks the agent will own, and just as importantly, what it should hand off to a human.</li>
              <li><strong className="text-black dark:text-white">Choose an architecture.</strong> Pick between a managed API and a custom pipeline based on the team's technical bandwidth and timeline.</li>
              <li><strong className="text-black dark:text-white">Map the conversation flow.</strong> Identify the key intents the agent needs to recognize and how it should respond to each, including edge cases and unclear requests.</li>
              <li><strong className="text-black dark:text-white">Connect backend systems.</strong> Integrate with the databases, calendars, CRMs, or payment systems the agent needs to actually complete tasks, not just describe them.</li>
              <li><strong className="text-black dark:text-white">Test with real scenarios.</strong> Run the agent through a wide range of realistic calls, including messy ones with background noise, accents, and interruptions.</li>
              <li><strong className="text-black dark:text-white">Set up escalation paths.</strong> Make sure there's a clean handoff to a human whenever the AI can't resolve something or the caller asks for a person.</li>
              <li><strong className="text-black dark:text-white">Monitor and refine.</strong> Track outcomes after launch and keep adjusting based on where the agent stumbles or where callers get stuck.</li>
            </ol>
            <p className={p}>Skipping testing and escalation is one of the most common mistakes teams make. An agent that can't gracefully admit it's stuck ends up frustrating more callers than it helps.</p>

            <h2 id="cost" className={h2}>How much does an AI voice agent cost?</h2>
            <p className={p}>Costs vary depending on the approach and scale, but a few components show up in most breakdowns.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Managed API pricing</strong> is usually charged per minute of call time, often ranging from a few cents up to around thirty cents per minute depending on the provider, voice quality, and included features. Some providers also add setup or platform fees.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Bring-your-own-stack costs</strong> are split across separate services, speech-to-text, the language model, text-to-speech, and telephony minutes, each billed individually, plus the engineering time needed to build and maintain the integration.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Development and integration costs</strong> cover connecting the agent to existing systems, which can be a light lift for a simple FAQ bot or a much larger project for an agent that touches several backend systems.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Ongoing costs</strong> include monitoring, refining prompts or retraining as call patterns shift, and human oversight for escalated calls.</span></li>
            </ul>
            <p className={p}>For most businesses, the per-minute call cost is only part of the picture. The bigger cost driver is usually the integration work required to make the agent genuinely useful rather than just conversational.</p>

            <h2 id="compliance" className={h2}>What are the legal and compliance considerations?</h2>
            <p className={p}>Voice agents touch on a few areas worth reviewing before launch, especially for businesses operating across regions with different rules.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Call recording and consent.</strong> Many places require telling callers a call may be recorded or handled by an automated system, and some jurisdictions require explicit consent before recording begins.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Data privacy.</strong> Voice agents often process sensitive information like account numbers, health details, or payment data, which needs to be handled in line with relevant privacy regulations.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Accessibility.</strong> Some regions require automated phone systems to still offer an easy path to a human agent, particularly for callers who may struggle interacting with an AI system.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Industry-specific rules.</strong> Healthcare, finance, and insurance all carry additional regulatory requirements around what can be discussed, disclosed, or recorded over the phone.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Transparency.</strong> In a growing number of places, businesses are expected to disclose when a caller is speaking with an AI rather than a person, especially on outbound calls.</span></li>
            </ul>
            <p className={p}>None of this is a reason to avoid voice agents. It just means legal and compliance review should happen early in the planning process, not after the system is already live.</p>

            <h2 id="future" className={h2}>The future of AI voice agents</h2>
            <p className={p}>A few trends are shaping where this technology is headed. Speech-to-speech models are likely to become more common as they mature, cutting latency further and preserving tone and emotion more naturally by working directly with audio instead of rebuilding everything from text.</p>
            <p className={p}>Agents are also getting better at taking real action rather than just talking, increasingly able to complete multi-step tasks like rebooking a flight, processing a return, or updating an account, all within a single call. Personalization is likely to deepen too, with agents drawing on account history and past interactions to tailor responses instead of treating every caller the same way.</p>
            <p className={p}>At the same time, expect closer attention to transparency and regulation as adoption grows. The more calls handled by AI, the more scrutiny there naturally is over how that's disclosed and managed.</p>

            <h2 id="try-it" className={h2}>Try it yourself</h2>
            <p className={p}>The best way to understand what a voice agent can actually do is to talk to one. Most managed providers offer a demo line or sandbox where you can call in, test how it handles a real conversation, and see how it responds to interruptions, unclear requests, or off-script questions. If you're weighing options for your own business, it's worth testing a few providers against the same set of realistic scenarios before committing to one.</p>

            <h2 id="faq" className={h2}>Frequently asked questions about AI voice agents</h2>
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
                    <p className="pb-5 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">{renderFaqAnswer(item)}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Hear one answer a real call</h3>
              <p className="text-white/90 mb-6 text-[15.5px]">The fastest way to judge a voice agent is to talk to one. Try Callacy free and put it on your own line today.</p>
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
              >
                Try Callacy free &rarr;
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
