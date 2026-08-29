import { useState, useEffect, useRef } from "react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import { ChevronDown, Mic } from "lucide-react";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "why-hard", label: "Why It Feels Harder Than It Should" },
  { id: "what-it-is", label: "What It Actually Is" },
  { id: "four-layers", label: "The Four Layers" },
  { id: "latency", label: "The Latency Budget" },
  { id: "three-ways", label: "Three Ways to Build It" },
  { id: "real-problems", label: "5 Problems After Launch" },
  { id: "step-by-step", label: "Build It, Step by Step" },
  { id: "mistakes", label: "Common Mistakes" },
  { id: "choose-path", label: "How to Choose Your Path" },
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

      <BlogTrialCTA />
      <BlogShare
        url="https://callacy.com/blog/how-to-build-ai-voice-agent"
        title="How to Build an AI Voice Agent in 2026"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "How long does it take to build an AI voice agent?",
    a: "A working demo takes an afternoon on a no-code platform. A production-ready agent that handles real callers well usually takes a few weeks of testing, tuning, and noise testing.",
  },
  {
    q: "How much does it cost to run a voice agent?",
    a: "Plan for roughly $0.11–$0.31 per minute, all-in. The platform fee is only one part of the model; the voice layer and telephony are all stacked on top.",
  },
  {
    q: "Do I need to know how to code?",
    a: "No. No-code builders cover simple agents well. You only need code when you outgrow the dashboard and need custom logic, memory, or scale.",
  },
  {
    q: "What is the most important thing to get right?",
    a: "Latency. Keep total response time under 800 milliseconds. Everything else feels broken once the agent lags — callers repeat themselves, conversations derail, and trust disappears.",
  },
  {
    q: "Should I build it or just buy one?",
    a: "Build if you need a custom workflow and have engineering time. Buy if you run a small business and just need calls answered reliably.",
  },
  {
    q: "Which industries get the most value from this?",
    a: "Home services, healthcare, and other businesses that are losing revenue due to missed calls. The signs your business needs one are usually obvious once you look at your missed-call log.",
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
const goodBox = "rounded-lg border-l-4 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 px-5 py-3 mb-6 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200";

export default function USHowToBuildAIVoiceAgent() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "How to Build an AI Voice Agent in 40 Minutes",
    description:
      "Learn how to build an AI voice agent in 40 minutes. Step-by-step setup with the right no-code stack, real costs, and the latency settings that make it work.",
    canonical: "https://callacy.com/blog/how-to-build-ai-voice-agent",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/how-to-build-ai-voice-agent"},"name":"How to Build an AI Voice Agent in 40 Minutes","headline":"How to Build an AI Voice Agent in 40 Minutes","description":"Learn how to build an AI voice agent in 40 minutes. Step-by-step setup with the right no-code stack, real costs, and the latency settings that make it work.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.0","reviewCount":"118","bestRating":"5","worstRating":"1"}}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <BlogHero
          category="Build Guide · Voice AI"
          categoryIcon={<Mic className="w-3.5 h-3.5" />}
          title="How to Build an AI Voice Agent in 2026"
          deck="Learn how to build an AI voice agent in 40 minutes. Step-by-step setup with the right no-code stack, real costs, and the latency settings that make it work."
          datePublished="2026-05-19"
          image={{
            src: "/BlogPictures/how-to-build-ai-voice-agent.webp",
            alt: "How to build an AI voice agent",
            title: "How to Build an AI Voice Agent in 2026",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">

            <div className="rounded-xl border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              To build an AI voice agent in 2026, you have three honest paths: a no-code builder like Vapi or GoHighLevel to go live the same day, a <Link href="/solutions/api-integrations" className={link}>managed API</Link> like Retell or ElevenLabs for speed with real control, or a full-code stack on LiveKit and Pipecat when you need total flexibility. Budget roughly $0.11 to $0.31 per minute all-in, once you account for speech, the language model, and telephony on top of the platform fee. The demo is easy. The real work is making your agent survive accents, <Link href='/blog/best-ai-phone-call-agent-with-background-noise' className='text-primary underline'>background noise</Link>, and live call volume — and that is exactly what this guide covers.
            </div>

            {/* Key Takeaways */}
            <h2 className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>Three build paths exist: no-code, managed API, and full-code. Each trades speed for control differently.</span></li>
              <li className={li}>{bullet}<span>The bottleneck is rarely the model. It is latency, memory, and messy real-world audio.</span></li>
              <li className={li}>{bullet}<span>Keep total response time under 800 milliseconds. Past that, callers feel the lag and start talking over the agent.</span></li>
              <li className={li}>{bullet}<span>No-code platforms get you live fast, but hit a ceiling the moment you need custom logic or external data.</span></li>
              <li className={li}>{bullet}<span>Real all-in cost runs $0.11 to $0.31 per minute. The advertised platform fee is only one line item.</span></li>
              <li className={li}>{bullet}<span>Build one use case end-to-end before adding a second. Narrow and finished beats broad and broken.</span></li>
            </ul>

            {/* Why hard */}
            <h2 id="why-hard" className={h2}>Why Building a Voice Agent Feels Harder Than It Should</h2>
            <p className={p}>Ask around in any builder community, and the same frustration comes up. People expect to wire up a model and be done, then run into the parts nobody warned them about: giving the agent memory, storing data, making it reachable from a real phone number, and keeping it accurate as the business changes. It is a lot of moving pieces, which is exactly why so many teams settle for a basic <Link href="/blog/best-ai-chatbot-shopify-customer-support" className={link}>chatbot</Link> instead.</p>
            <p className={p}>Here is the reframe that helps. A voice agent is not one product. It is four systems that have to hand off to each other in under a second, every single turn. Once you see it that way, the build stops feeling mysterious and starts feeling like an engineering problem with known answers.</p>

            {/* What it is */}
            <h2 id="what-it-is" className={h2}>What an AI Voice Agent Actually Is</h2>
            <p className={p}>A voice agent is a real-time, voice-first system built for one job: answering calls, booking appointments, qualifying leads, or running outbound campaigns. It is not a general assistant like Siri, nor a text chatbot.</p>
            <p className={p}>The difference that drives every design decision is timing. A chatbot can pause for a second or two, and nobody minds. A voice agent has about 300 to 500 milliseconds before silence feels awkward, which is why latency dominates everything else in this guide.</p>

            {/* Four layers */}
            <h2 id="four-layers" className={h2}>The Four Layers Under Every Voice Agent</h2>
            <p className={p}>Every agent, no matter how you build it, runs the same loop:</p>

            <h3 className={h3}>1. Speech to Text (STT)</h3>
            <p className={p}>Turns the caller's audio into text. Deepgram Nova-3 leads production work for its low latency and noise handling. AssemblyAI and Whisper are strong alternatives.</p>

            <h3 className={h3}>2. The Language Model (LLM)</h3>
            <p className={p}>Decides what to say next. <a href="https://openai.com/index/hello-gpt-4o/" target="_blank" rel="noopener noreferrer" className={link}>GPT-4o</a>, <a href="https://claude.ai/" target="_blank" rel="noopener noreferrer" className={link}>Claude</a>, and self-hosted Llama are the common picks, trading reasoning quality against cost and control.</p>

            <h3 className={h3}>3. Text to Speech (TTS)</h3>
            <p className={p}>Turns the reply back into audio. This is where the agent sounds human or robotic. ElevenLabs Flash sits near 75ms, Cartesia Sonic near 90ms, and Deepgram Aura-2 is the cheaper high-volume option.</p>

            <h3 className={h3}>4. Turn-Taking and Transport</h3>
            <p className={p}>Decides when the agent speaks, when it stops to listen, and how the audio reaches the phone. This is the part beginners forget, and it is often where calls feel broken.</p>

            {/* Latency */}
            <h2 id="latency" className={h2}>The Latency Budget That Decides Everything</h2>
            <p className={p}>Add up the layers to get your total response time. Aim for under 800 milliseconds end-to-end. STT takes roughly 100 to 300ms, the LLM another 300 to 500ms, and TTS its first audio in 75 to 150ms, with network round-trips on top.</p>
            <p className={p}>The trick is to stream every stage instead of waiting for each to finish. If your demo feels snappy but production runs at 1.2 seconds, the agent will fail every real-user test. Profile this from day one, not after launch.</p>

            {/* Three ways */}
            <h2 id="three-ways" className={h2}>The Three Ways to Actually Build It</h2>
            <p className={p}>This is the choice that shapes the whole project. There is no single best path, only the one that fits what you are building.</p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Path</th>
                    <th className={th}>Best For</th>
                    <th className={th}>Time to Live</th>
                    <th className={th}>All-In Cost</th>
                    <th className={th}>Where It Breaks</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>No-code (Vapi, GoHighLevel, Synthflow)</td><td className={td}>Fast launches, simple flows, agencies</td><td className={td}>Hours in a day</td><td className={td}>~$0.13–$0.31/min</td><td className={td}>Custom logic, deep integrations</td></tr>
                  <tr><td className={tdFirst}>Managed API (Retell, ElevenLabs, Bland)</td><td className={td}>Production teams wanting control without infra</td><td className={td}>Days</td><td className={td}>~$0.07–$0.15/min</td><td className={td}>Full pipeline customization</td></tr>
                  <tr><td className={tdFirst}>Full-code (LiveKit + Pipecat)</td><td className={td}>Total flexibility, unusual workflows, scale</td><td className={td}>Weeks</td><td className={td}>~$0.01/min + provider costs</td><td className={td}>Only your engineering time</td></tr>
                </tbody>
              </table>
            </div>

            <h3 className={h3}>No-Code Builders</h3>
            <p className={p}>Tools like Vapi and GoHighLevel let you assemble an agent from a dashboard. You pick the models, write a prompt, connect a number, and take calls the same day. Vapi's orchestration fee starts at around $0.05 per minute, with the actual all-in cost ranging from $0.13 to $0.31 once you add the model, voice, and telephony.</p>
            <p className={p}>The catch is the ceiling. The moment you need branching logic that depends on a live API call, memory that persists across calls, or anything off the happy path, no-code starts fighting you. GoHighLevel users hit this fast: the built-in voice agent handles booking and basic Q&A well, but custom data and complex routing push you toward an API or full-code build. No-code is the right place to start and the wrong place to get stuck.</p>

            <h3 className={h3}>Managed Voice APIs</h3>
            <p className={p}>Retell and similar platforms sit in the sweet spot for most teams. You bring your own model keys, they handle the real-time orchestration, and you get far more control than a dashboard without standing up infrastructure yourself. Retell's voice engine starts near $0.07 per minute, with a typical deployment using GPT-4o, Deepgram, and ElevenLabs landing around $0.11 to $0.15. Watch the default turn-taking settings; they vary widely across platforms and can quietly add latency.</p>

            <h3 className={h3}>Full-Code Stack</h3>
            <p className={p}>When you need total control, LiveKit handles the real-time audio over WebRTC, and Pipecat runs the Python streaming pipeline. Orchestration drops to roughly $0.01 per minute, and you pay providers directly at cost, making this the cheapest path at scale. The price is engineering time. You own the pipeline, the latency tuning, and every edge case. For teams with the resources, this is where the best agents get built.</p>

            {/* Real problems */}
            <h2 id="real-problems" className={h2}>5 Real Problems You Hit After Launch</h2>
            <p className={p}>Most build guides stop at the happy path. These five problems only show up after you ship, and they are what separate a clean demo from a working product.</p>

            <h3 className={h3}>1. The Demo-to-Production Cliff</h3>
            <p className={p}>Your agent works perfectly for your team in a quiet room. Real callers have accents, talk over the agent, and call from a moving car. None of that shows up in a demo, and all of it shows up in week one of real traffic.</p>
            <p className={p}>The reason is simple: you built and tested the agent in controlled conditions. Real callers are a field technician calling from a noisy job site, a parent with kids in the background, or a driver on the highway. If you have not intentionally tested under those conditions, you do not know if your agent actually works.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">Practical fix:</span> Before launch, test with real recordings that match your actual caller base — their accents, their background noise, and their speaking style.</div>

            <h3 className={h3}>2. Latency Silently Compounds</h3>
            <p className={p}>A 200ms delay in STT. 400ms in the LLM. 100ms in TTS. Add network round-trips. You are already past 800ms. In a lab, this feels acceptable. In production, when servers are busier under real load, that same pipeline can creep to 1.2 seconds.</p>
            <p className={p}>1.2 seconds sounds small. For a caller, it is long enough to start repeating themselves. The agent gets confused by the overlap, the conversation derails, and the caller loses trust fast.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">Practical fix:</span> Profile each layer separately — STT, LLM, TTS, network — and track aggregate latency against real production traffic, not just your test environment.</div>

            <h3 className={h3}>3. Memory Is Its Own Engineering Project</h3>
            <p className={p}>"Cancel my booking from yesterday" only makes sense if the agent knows what was booked yesterday. Holding context within a single call is relatively simple. Remembering a caller across calls and updating what the agent knows when your business changes prices, hours, or staff is where things actually fall apart.</p>
            <p className={p}>Most teams discover this after launch, not before. It requires a proper retrieval system, not just a longer context window.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">Practical fix:</span> Design your memory architecture before you build the agent, not after. Decide upfront whether you need in-call context only, or full cross-call memory backed by structured data.</div>

            <h3 className={h3}>4. Background Noise Quietly Kills Accuracy</h3>
            <p className={p}>STT models perform well on clean audio. Most were trained on clean audio. Real callers are not in studios. A customer calling from a highway, a kitchen, or a job site introduces noise the model was never prepared for, and an incorrect transcript means the model receives bad input before it has any chance to respond correctly.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">Practical fix:</span> Add noisy, real-world recordings to your testing workflow before launch. Deepgram Nova-3 is specifically optimised for handling <Link href="/blog/best-ai-phone-call-agent-with-background-noise" className={link}>background noise</Link> and is worth the cost for any agent that will take calls in real environments.</div>

            <h3 className={h3}>5. Confident Wrong Answers Damage Trust Fast</h3>
            <p className={p}>LLMs guess when they do not know, and they guess confidently. Your agent might confirm a policy that does not exist, quote a price that has changed, or book a slot that is already taken. In a chatbot, this is embarrassing. In a voice agent, it is an operational failure.</p>
            <div className={goodBox}><span className="font-semibold text-emerald-700 dark:text-emerald-300">Practical fix:</span> Explicitly instruct the agent to escalate when uncertain rather than guess. Build fallback paths for edge cases before launch, not after your first bad review.</div>

            {/* Step by step */}
            <h2 id="step-by-step" className={h2}>How to Build One, Step by Step</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Pick one job.</strong> <Link href="/solutions/ai-customer-support" className={link}>Customer support</Link>, <Link href="/solutions/ai-appointment-booking" className={link}>appointment booking</Link>, or <Link href="/solutions/ai-lead-qualification" className={link}>lead qualification</Link>. A second use case becomes a second agent later, not a feature you bolt on now.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Write the conversation on paper first.</strong> Greeting, intent capture, branching, data collection, confirmation, and handoff. Then map the recovery paths: what happens when the caller goes off-script, interrupts, or the line goes quiet.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Wire up the four layers.</strong> Start with a managed platform unless you already know you need full control. Stream every stage.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Connect a real phone number.</strong> Twilio dominates US telephony for this, with Telnyx and Plivo as alternatives. The platform usually bridges the call into your pipeline for you.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Write outcomes back to your tools.</strong> A booking that does not land in your calendar or CRM is half a product. Push results to your booking system and trigger an SMS confirmation.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Disclose recording where required.</strong> Eleven US states require two-party consent. A simple line at the start of the call covers it where needed.</span></li>
            </ul>

            {/* Mistakes */}
            <h2 id="mistakes" className={h2}>Common Mistakes on a First Build</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Trying to do everything at once.</strong> A narrow agent that finishes one job beats a broad one that fumbles five.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Cheaping out on the voice.</strong> Low-quality TTS sounds robotic within five seconds, and callers notice. Premium voice earns its cost in production.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Skipping latency profiling.</strong> Measure end-to-end from day one. A 1.2-second pipeline fails every real test, no matter how smart the model is.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Testing only on clean audio.</strong> Use real recordings with accents and noise before launch.</span></li>
              <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Underestimating the prompt.</strong> The model is rarely the bottleneck. The prompt is usually what needs the work.</span></li>
            </ul>

            {/* Choose path */}
            <h2 id="choose-path" className={h2}>How to Choose Your Path</h2>
            <p className={p}>Three questions settle it for most teams:</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span>Do you need the agent live this week with simple flows? Start <strong className="text-black dark:text-white">no-code</strong>.</span></li>
              <li className={li}>{bullet}<span>Do you have engineering help and need real control without managing infrastructure? Go <strong className="text-black dark:text-white">managed API</strong>.</span></li>
              <li className={li}>{bullet}<span>Do you have unusual workflows or operate at scale, with the team to support them? Build the <strong className="text-black dark:text-white">full-code</strong> stack.</span></li>
            </ul>
            <p className={p}>If, after all this, you decide to buy rather than build, that is often the right call for a small business without an in-house team. A ready-made <Link href="/blog/what-are-the-best-ai-voice-agents" className={link}>voice agent</Link> or <Link href="/solutions/ai-receptionist" className={link}>AI receptionist</Link> handles the basics well, and for specific industries such as <Link href="/industries/hvac" className={link}>HVAC</Link>, <Link href="/industries/dental" className={link}>dental clinics</Link>, <Link href="/industries/plumbing" className={link}>plumbing</Link>, and <Link href="/industries/law-firm" className={link}>law firms</Link>, purpose-built options exist that require no setup.</p>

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
            <p className={p}>Building an AI voice agent in 2026 is no longer a frontier problem. The components are excellent, the platforms are mature, and the telephony is solved. What is left is discipline: pick one job, design the conversation, profile the latency, and test on messy real audio before you trust it with customers.</p>
            <p className={p}>Start narrow. Build the boring version that works end-to-end before the impressive one that does not. The boring, working agent is what turns into a real product. The impressive, broken one is what burns your runway.</p>

            {/* CTA */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Don't want to spend a single week on this?</h3>
              <p className="text-white/90 mb-6 text-[15.5px]">Skip the build and try Callacy free. Your calls get answered today — no code required.</p>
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
