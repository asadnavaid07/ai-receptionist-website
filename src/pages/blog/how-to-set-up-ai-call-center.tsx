import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useEffect, useRef, useState } from "react";
import { Headphones, ChevronDown } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import { Link } from "wouter";
import { useSEO } from "@/lib/seo";

const TOC_ITEMS = [
  { id: "key-takeaways", label: "Key Takeaways" },
  { id: "quick-comparison", label: "Quick Comparison" },
  { id: "what-it-is", label: "What It Actually Is" },
  { id: "why-set-one-up", label: "Why Set One Up" },
  { id: "what-you-need", label: "What You Need" },
  { id: "setup-steps", label: "Step-by-Step Setup" },
  { id: "automation", label: "Automation Without Pain" },
  { id: "compliance", label: "Compliance" },
  { id: "robotic-problem", label: "The Robotic Problem" },
  { id: "costs", label: "Costs" },
  { id: "common-mistakes", label: "Common Mistakes" },
  { id: "faq", label: "FAQs" },
  { id: "bottom-line", label: "Bottom Line" },
];

const FAQ_ITEMS = [
  {
    q: "How do I set up an AI call center?",
    a: "Get a phone number, choose AI call software, connect it to your CRM or calendar, train it on your FAQs, and set a human handoff. Done-for-you tools go live in an afternoon.",
  },
  {
    q: "How much does an AI call center cost?",
    a: "Done-for-you plans run roughly $89 to $249 a month flat. Builder platforms charge about $0.05 to $0.09 a minute plus model and telephony costs.",
  },
  {
    q: "Do I need to know how to code?",
    a: "No, if you use a done-for-you tool like Callacy. Coding only comes in when you build a custom agent on a platform like Vapi or Retell.",
  },
  {
    q: "Can AI handle both inbound and outbound calls?",
    a: "Yes. The better platforms answer inbound calls and run outbound campaigns, including automatic callbacks and retries for failed calls.",
  },
  {
    q: "Is it legal to run an AI call center?",
    a: "Yes, with consent for outbound calls, compliance with call-recording law, and disclosure that the caller is speaking with AI. Skipping these risks fines.",
  },
  {
    q: "Will customers hate talking to AI?",
    a: "Mostly only when they cannot reach a human. Disclose the AI, give a clear path to a person, and the backlash largely goes away.",
  },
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
        url="https://callacy.com/blog/how-to-set-up-ai-call-center"
        title="How to Use AI Software to Set Up a Call Center Business"
      />
    </div>
  );
}

export default function HowToSetUpAICallCenter() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "How to Set Up an AI-Powered Call Center Business",
    description:
      "Set up an AI call center for your business with AI software. Real steps, tools, and pricing comparison, compliance basics, and how to avoid a robotic setup.",
    canonical: "https://callacy.com/blog/how-to-set-up-ai-call-center",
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
              "@id": "https://callacy.com/blog/how-to-set-up-ai-call-center",
            },
            name: "How to Use AI Software to Set Up a Call Center Business",
            headline: "How to Use AI Software to Set Up a Call Center Business",
            description:
              "Set up an AI call center for your business with AI software. Real steps, tools, and pricing comparison, compliance basics, and how to avoid a robotic setup.",
            image: "https://callacy.com/BlogPictures/how-to-set-up-ai-call-center.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: {
              "@type": "Organization",
              name: "Callacy",
              logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" },
            },
            datePublished: "2026-07-03",
            dateModified: "2026-07-03",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.0",
              reviewCount: "159",
              bestRating: "5",
              worstRating: "1",
            },
          }),
        }}
      />

      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/how-to-set-up-ai-call-center.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/how-to-set-up-ai-call-center.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <style>{`
          .call-center-article h2 {
            margin-top: 3rem;
            margin-bottom: 1rem;
            font-size: clamp(1.5rem, 2.4vw, 1.875rem);
            line-height: 1.2;
            font-weight: 800;
            letter-spacing: -0.01em;
          }
          .call-center-article h3 {
            margin-top: 1.75rem;
            margin-bottom: 0.6rem;
            font-size: 1.2rem;
            line-height: 1.35;
            font-weight: 750;
          }
          .call-center-article p {
            margin-bottom: 1rem;
            font-size: 18px;
            line-height: 1.7;
            color: rgb(55 65 81);
          }
          .dark .call-center-article p {
            color: rgb(209 213 219);
          }
          .call-center-article ul {
            margin: 0 0 1.5rem 0;
            padding: 0;
            list-style: none;
          }
          .call-center-article li {
            position: relative;
            margin-bottom: 0.65rem;
            padding-left: 1.25rem;
            font-size: 16.5px;
            line-height: 1.65;
            color: rgb(55 65 81);
          }
          .dark .call-center-article li {
            color: rgb(209 213 219);
          }
          .call-center-article li::before {
            content: "";
            position: absolute;
            left: 0;
            top: 0.72rem;
            width: 0.38rem;
            height: 0.38rem;
            border-radius: 999px;
            background: rgb(220 38 38);
          }
          .call-center-article a {
            color: rgb(220 38 38);
            text-decoration: underline;
            text-underline-offset: 2px;
          }
          .dark .call-center-article a {
            color: rgb(248 113 113);
          }
        `}</style>

        <BlogHero
          category="AI Call Center Setup"
          categoryIcon={<Headphones className="w-3.5 h-3.5" />}
          title="How to Use AI Software to Set Up a Call Center Business"
          deck="Set up an AI call center for your business with AI software. Real steps, tools, and pricing comparison, compliance basics, and how to avoid a robotic setup."
          datePublished="2026-07-03"
          image={{
            src: "/BlogPictures/how-to-set-up-ai-call-center.webp",
            alt: "Business owner setting up an AI call center with AI software, phone number, and CRM connection",
            title: "How to Set Up an AI-Powered Call Center Business",
          }}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="call-center-article flex-1 min-w-0 max-w-4xl">

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              You can set up an AI call center for your business in an afternoon using AI software that answers calls, books appointments, and logs everything into your CRM, for a flat monthly fee instead of a floor full of agents. The core stack is simple: a phone number, an AI voice platform, and a connection to your CRM or calendar.
            </div>

            <p>
              You can set up an AI call center for your business in an afternoon using AI software that answers calls, books appointments, and logs everything into your CRM, for a flat monthly fee instead of a floor full of agents. The core stack is simple: a phone number, an AI voice platform, and a connection to your CRM or calendar. The hard part is not the setup; it is doing it without sounding robotic, staying on the right side of call-recording law, and knowing when to hand a call to a human. This guide walks the real steps, the real costs, and the mistakes that sink a first build.
            </p>

            <h2 id="key-takeaways">Key Takeaways</h2>
            <ul>
              <li>An AI call center needs three things: a phone number, an AI voice platform, and a CRM or calendar connection. Everything else is optional.</li>
              <li>Done-for-you AI software runs a flat monthly fee, roughly $89 to $249, versus thousands per agent for a human team.</li>
              <li>The setup takes an afternoon. Sounding natural and handling edge cases takes real tuning.</li>
              <li>Compliance is not optional. Consent, call-recording law, and an AI disclosure protect you from fines.</li>
              <li>Build in a clean human handoff from day one, because customers forgive AI on routine calls and resent it on hard ones.</li>
              <li>Start with one call type, prove it works, then expand. A narrow setup that works beats a broad one that breaks.</li>
            </ul>

            <h2 id="quick-comparison">Quick Comparison: AI Call Center Software</h2>
            <div className="not-prose overflow-x-auto my-8">
              <table className="w-full border-collapse rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 text-sm">
                <thead className="bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="p-4 text-left">Tool</th>
                    <th className="p-4 text-left">Best for</th>
                    <th className="p-4 text-left">Setup</th>
                    <th className="p-4 text-left">Starting price</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-200 dark:border-slate-700">
                    <td className="p-4 font-semibold">Callacy</td>
                    <td className="p-4">Businesses wanting done-for-you calls and booking</td>
                    <td className="p-4">Done-for-you</td>
                    <td className="p-4">$89/mo (500 min)</td>
                  </tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700">
                    <td className="p-4 font-semibold">Synthflow</td>
                    <td className="p-4">Building your own agent without code</td>
                    <td className="p-4">No-code build</td>
                    <td className="p-4">From ~$29/mo + usage</td>
                  </tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700">
                    <td className="p-4 font-semibold">Retell AI</td>
                    <td className="p-4">Natural conversation, some tech comfort</td>
                    <td className="p-4">Low-code build</td>
                    <td className="p-4">~$0.07/min + usage</td>
                  </tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700">
                    <td className="p-4 font-semibold">Vapi</td>
                    <td className="p-4">Developers wanting full control</td>
                    <td className="p-4">Developer</td>
                    <td className="p-4">~$0.05/min + usage</td>
                  </tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700">
                    <td className="p-4 font-semibold">Bland AI</td>
                    <td className="p-4">High-volume outbound campaigns</td>
                    <td className="p-4">Developer</td>
                    <td className="p-4">~$0.09/connected min</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The split that matters: done-for-you tools like Callacy are ready to take calls almost immediately on a flat plan, while builder platforms like Vapi and Retell give you more control but need setup and technical comfort. If nobody on your team writes code, stay with done-for-you.
            </p>

            <h2 id="what-it-is">What an AI Call Center Actually Is</h2>
            <p>
              An AI call center is software that answers and makes phone calls for your business using a natural-sounding voice, without a room full of human agents. It picks up inbound calls, holds a real conversation, books or routes the caller, and logs the outcome into your systems. Some setups also run <Link href="/blog/ai-outbound-calling-software-agent-software">outbound calls</Link>, calling leads and automatically following up.
            </p>
            <p>
              It is not a press-one phone menu, and it is not a single <Link href="/blog/best-ai-chatbot-shopify-customer-support">chatbot</Link> bolted to a phone line. Modern <Link href="/blog/best-ai-voice-agents-small-business">AI voice agents</Link> understand messy, real speech, handle interruptions, and take actions such as booking an appointment mid-call. For your business, that means every call gets answered, day or night, without hiring for nights, weekends, or seasonal spikes.
            </p>

            <h2 id="why-set-one-up">Why Businesses Are Setting One Up</h2>
            <p>
              The math is the driver. A human agent costs thousands a month once you load in wages, benefits, and overhead, and a single one handles one call at a time. AI software costs a flat monthly fee and handles many calls at once, so a rush does not send callers to voicemail.
            </p>
            <p>
              Beyond cost, the win is coverage. Most <Link href="/blog/2am-missed-calls-no-answer">missed calls</Link> occur after hours or during busy periods, and a missed call often means a lost customer who dials the next business on the list. An AI call center closes that gap without you staffing a night shift. The realistic goal is not to replace your team; it is to take the routine, repetitive calls off their plate so people can focus on the work that needs a human.
            </p>

            <h2 id="what-you-need">What You Need to Build One</h2>
            <p>
              Three pieces, and you can skip most of the complexity vendors pile on.
            </p>
            <p>
              <strong>A phone number.</strong> Either a new business number or your existing one forwarded to the AI. Most platforms provide a number in setup.
            </p>
            <p>
              <strong>An AI voice platform.</strong> This is the brain: speech recognition, a language model, and a natural voice, tied together to hold the call. This is the one real decision, and the comparison table above covers it.
            </p>
            <p>
              <strong>A CRM or calendar connection.</strong> So outcomes land somewhere useful. A booking that never reaches your calendar, or a lead that never hits your CRM, is half a system. Look for direct integration or webhooks to the tools you already use.
            </p>
            <p>
              That is the whole stack for most businesses. You do not need number pools, custom middleware, or a developer unless you are building an agency that resells this to clients, which is a different project.
            </p>

            <h2 id="setup-steps">How to Set It Up, Step by Step</h2>
            <p>
              <strong>1. Pick one call type first.</strong> Inbound support, <Link href="/solutions/ai-appointment-booking">appointment booking</Link>, or outbound follow-up. One. Nail it before adding a second, because a narrow setup that works end-to-end beats a broad one that only half works.
            </p>
            <p>
              <strong>2. Choose your software.</strong> Done-for-you if you want calls answered this week, a builder platform if you need custom logic and have the skills.
            </p>
            <p>
              <strong>3. Connect a number.</strong> Forward your existing line or take a new one, so calls actually reach the AI.
            </p>
            <p>
              <strong>4. Write the conversation and train it.</strong> Include your FAQs, pricing, hours, and booking rules. Feed it real past-call language, not a generic script, so it sounds like your business.
            </p>
            <p>
              <strong>5. Wire in your CRM or calendar.</strong> Push every outcome to the tools you run on, and trigger an SMS confirmation so the caller has a record.
            </p>
            <p>
              <strong>6. Set the human handoff.</strong> Decide which calls escalate to a person, and make reaching one effortless. This single setting protects your reputation more than any feature.
            </p>
            <p>
              <strong>7. Test with messy real calls.</strong> Try to break it with interruptions, accents, and off-script questions before real customers do.
            </p>

            <h2 id="automation">Make It Automated Without Making It Painful</h2>
            <p>
              The features that make an AI call center genuinely hands-off are worth setting up on day one. A smart callback that actually calls a lead back at the time they asked for, automatic retry logic when a call fails, and real-time logging so every call feeds your analytics. Webhook or direct CRM integration means campaign and call data flows into your systems with no manual entry, which is the difference between a tool you babysit and one that runs itself.
            </p>
            <p>
              The goal is a setup that, once tuned, handles many times the call volume you could manage by hand while you watch the dashboard instead of the phone.
            </p>

            <h2 id="compliance">The Compliance Part Nobody Warns You About</h2>
            <p>
              This is where a new call operation gets into trouble, and every generic guide skips it. Before you take or make a single real call, lock down three things.
            </p>
            <p>
              Get consent for outbound calls, especially automated ones, and never dial unverified purchased lists. Follow call-recording law, which in several US states requires two-party consent, so disclose that the call may be recorded where required. And disclose that the caller is speaking with AI, which current guidance increasingly expects within the first few seconds. Skipping any of these can turn a cost-saving tool into a fine.
            </p>

            <h2 id="robotic-problem">The Robotic Problem, and How to Avoid It</h2>
            <p>
              Customers do not, as a rule, hate AI on the phone. They hate being trapped with a bot that cannot help and will not connect them to a person. The fix is not a fancier voice; it is design: keep the AI narrow and good at the common calls, disclose that it is AI, and give a one-word path to a human the moment a call turns complex or emotional. Get that right, and most of the backlash disappears. Get it wrong, and a bad call costs you the customer faster than voicemail would have.
            </p>

            <h2 id="costs">What It Costs to Run</h2>
            <p>
              For most small and mid-sized businesses, a done-for-you AI call center runs a flat monthly fee. As a reference point, Callacy is $89 a month for 500 minutes, $249 for 1,800 minutes, or $0.25 a minute pay-as-you-go, with a clear overage rate rather than a mystery invoice, and every plan includes quote, invoice, and appointment automation plus recordings and transcripts. See the full <Link href="/pricing">pricing</Link> breakdown for details. Builder platforms bill per minute instead, roughly $0.05 to $0.09 plus the cost of the model, voice, and telephony, which is cheaper at low volume and less predictable as you scale. For a wider view, see our guides to <Link href="/blog/best-ai-phone-answering-service">the best AI phone answering service</Link> and <Link href="/blog/ai-outbound-calling-software-agent-software">top-rated AI outbound calling software</Link>.
            </p>

            <div className="rounded-xl border border-rose-500/30 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 my-8">
              <p className="!mb-3 font-semibold text-black dark:text-white">
                Set up your AI call center this week.
              </p>
              <p className="!mb-0">
                Callacy answers every call 24/7, books appointments, runs follow-ups, and logs it all to your CRM, on flat monthly pricing with no code and a clean handoff to a human when a call needs one.{" "}
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="font-semibold">Try Callacy free →</a>
              </p>
            </div>

            <h2 id="common-mistakes">Common Mistakes on a First Build</h2>
            <ul>
              <li><strong>Boiling the ocean.</strong> Automating every call type at once guarantees a rough launch. Start with one.</li>
              <li><strong>A generic script.</strong> Feed it your real call language, or it sounds like a robot reading a brochure.</li>
              <li><strong>No human escape hatch.</strong> A caller who cannot reach a person leaves angry. Build the handoff first.</li>
              <li><strong>Ignoring compliance.</strong> Consent, recording laws, and AI disclosure are not paperwork you skip.</li>
              <li><strong>Never testing on hard calls.</strong> A setup that works in a clean demo fails with a real caller who has an accent and background noise.</li>
            </ul>

            <section id="faq" className="mt-14 mb-12">
              <h2 className="!mt-0 !mb-5 text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-white">
                Frequently Asked Questions
              </h2>
              <div className="border-t border-gray-200 dark:border-white/10">
                {FAQ_ITEMS.map((item, index) => {
                  const isOpen = openFaq === index;

                  return (
                    <div key={item.q} className="border-b border-gray-200 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-6 py-6 text-left"
                        aria-expanded={isOpen}
                      >
                        <span className="text-[16px] sm:text-[17px] font-bold leading-snug text-black dark:text-white">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 flex-shrink-0 text-gray-400 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="!mt-0 !mb-0 max-w-3xl pb-6 text-[15.5px] sm:text-[16px] leading-relaxed text-gray-600 dark:text-gray-300">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <h2 id="bottom-line">The Bottom Line</h2>
            <p>
              Setting up an AI call center is no longer a big technical project. A phone number, the right AI software, and a CRM connection get you <Link href="/solutions/ai-phone-answering">phone answering</Link> calls in an afternoon. What separates a setup that works from one that annoys customers is the design around it: a natural voice trained on your real calls, honest AI disclosure, tight compliance, and a clean handoff to a human when it matters. Coding only comes in if you decide to build a <Link href="/solutions/ai-custom-agents">custom agent</Link> instead of using a done-for-you platform.
            </p>
            <p>
              Start with one call type, get it working, then expand. Done that way, an AI call center recovers the calls you were losing and pays for itself long before it ever feels like a risk.
            </p>

            <div className="rounded-xl border border-rose-500/30 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 my-8">
              <p className="!mb-0">
                Stop losing calls to voicemail and hold music. Callacy gives your business a full AI call center that answers, books, and follows up 24/7, on flat monthly pricing with no setup headache.{" "}
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="font-semibold">Get started free →</a>
              </p>
            </div>
          </article>

          <StickyTOC />
        </main>

        <PublicFooter />
      </div>
    </>
  );
}
