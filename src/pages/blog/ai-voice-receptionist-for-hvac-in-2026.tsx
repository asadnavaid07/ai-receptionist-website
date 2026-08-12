import { useEffect, useState, useRef } from "react";
import { ChevronDown, Phone } from "lucide-react";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import { useTocAutoScroll } from "@/components/blog/useTocAutoScroll";

const TOC_ITEMS = [
  { id: "key-takeaways", label: "Key Takeaways" },
  { id: "quick-comparison", label: "Quick Comparison" },
  { id: "real-problem", label: "The Real HVAC Problem" },
  { id: "customer-reaction", label: "What Customers Think" },
  { id: "what-to-look-for", label: "What to Look For" },
  { id: "best-tools", label: "Best HVAC Receptionists" },
  { id: "ai-vs-human", label: "AI vs Human vs Voicemail" },
  { id: "roi", label: "How to Work Out ROI" },
  { id: "faq", label: "Frequently Asked Questions" },
  { id: "bottom-line", label: "The Bottom Line" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);
  const listRef = useTocAutoScroll(activeId);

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
    <aside className="blog-sidebar-scroll hidden lg:block w-72 flex-shrink-0 sticky top-24 self-start  overflow-y-auto overscroll-contain pb-4"><nav className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
        Contents
      </div>
      <ol ref={listRef} className="max-h-[260px] overflow-y-auto overscroll-contain scroll-smooth flex flex-col gap-0.5 pr-1">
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
    </nav><BlogTrialCTA /><BlogShare url="https://callacy.com/blog/ai-voice-receptionist-for-hvac-in-2026" title="AI Voice Receptionist for HVAC in 2026" /></aside>
  );
}

const FAQ_ITEMS = [
  {
    q: "What is the best AI receptionist for HVAC?",
    a: "Callacy is the strongest pick for most HVAC teams because it combines flat pricing, appointment booking, 24/7 answering, simultaneous calls, and a clean human handoff for emergencies. Smith.ai is the best AI-plus-human hybrid.",
  },
  {
    q: "How much does an HVAC virtual receptionist cost?",
    a: "AI plans usually run roughly $49 to $249 a month. Human answering services such as Ruby and PATLive often start around $235 to $245 and can climb past $700 as minutes increase.",
  },
  {
    q: "Can an AI receptionist handle a 2 AM emergency call?",
    a: "Yes, if it has real escalation logic. The right tool detects urgent language and transfers to your on-call tech immediately instead of just taking a message.",
  },
  {
    q: "Will my customers hate talking to AI?",
    a: "Most customers accept AI for routine calls and get frustrated only when they feel trapped during an urgent situation. Disclose that it is AI and give a simple path to a human.",
  },
  {
    q: "Does it book jobs into ServiceTitan or Jobber?",
    a: "The better tools can connect with field-service workflows or calendars so the call ends with a real appointment. Budget tools may only take a message, so confirm integrations before buying.",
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
const link = "underline underline-offset-2 decoration-red-300 hover:text-red-600 dark:hover:text-red-400";

export default function AIVoiceReceptionistForHvacIn2026() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Voice Receptionist for HVAC in 2026 | Callacy",
    description: "Compare the best AI voice receptionists for HVAC companies in 2026, including Callacy, Smith.ai, Rosie, Ruby, PATLive, and AnswerConnect.",
    canonical: "https://callacy.com/blog/ai-voice-receptionist-for-hvac-in-2026",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["BlogPosting", "Product"],
            mainEntityOfPage: { "@type": "WebPage", "@id": "https://callacy.com/blog/ai-voice-receptionist-for-hvac-in-2026" },
            name: "AI Voice Receptionist for HVAC in 2026",
            headline: "AI Voice Receptionist for HVAC in 2026",
            description: "Compare the best AI voice receptionists for HVAC companies in 2026, including Callacy, Smith.ai, Rosie, Ruby, PATLive, and AnswerConnect.",
            image: "https://callacy.com/BlogPictures/hvac-companies-ai-receptionist-never-miss-call-2.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: { "@type": "Organization", name: "Callacy", logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" } },
            datePublished: "2026-07-02",
            dateModified: "2026-07-02",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.3",
              reviewCount: "211",
              bestRating: "5",
              worstRating: "1",
            },
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/hvac-companies-ai-receptionist-never-miss-call-2.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/hvac-companies-ai-receptionist-never-miss-call-2.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero category="HVAC AI Receptionist Guide" categoryIcon={<Phone className="w-3.5 h-3.5" />} title="AI Voice Receptionist for HVAC in 2026" deck="Compare the best AI voice receptionists for HVAC companies in 2026, including Callacy, Smith.ai, Rosie, Ruby, PATLive, and AnswerConnect." datePublished="2026-05-19" image={{ src: "/BlogPictures/ai-voice-receptionist-for-hvac-in-2026.webp", alt: "AI voice receptionist for HVAC companies" }} />
        <nav className="hidden" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><Link href="/" className="hover:text-red-600 transition-colors">Home</Link></li>
            <li className="text-gray-400 dark:text-gray-600">&gt;</li>
            <li><Link href="/blog" className="hover:text-red-600 transition-colors">Blog</Link></li>
            <li className="text-gray-400 dark:text-gray-600">&gt;</li>
            <li className="text-black dark:text-white">AI Voice Receptionist for HVAC</li>
          </ol>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0 max-w-4xl"><div className="hidden">
            <Link href="/blog" className="not-prose flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
              &lt;- Back to Blog
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
              <Phone className="w-3.5 h-3.5" />
              HVAC AI Receptionist Guide
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-5 text-black dark:text-white">
              AI Voice Receptionist for HVAC in 2026
            </h1>

            <img
              src="/BlogPictures/ai-voice-receptionist-for-hvac-in-2026.webp"
              alt="AI voice receptionist for HVAC companies"
              className="rounded-md w-full my-4"
            />

            <div className="flex flex-wrap items-center gap-3 text-[13px] text-gray-500 dark:text-gray-400 mb-8 pb-6 border-b border-gray-200 dark:border-white/10">
              <span className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-[11px] font-semibold">C</span>
                By Callacy Team
              </span>
              <span>*</span>
              <span>Published on May 19, 2026</span>
              <span>*</span>
              <span>12 min read</span>
              <span>*</span>
              <span>United States</span>
            </div>
            </div>

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              The best AI voice receptionist for most HVAC companies in 2026 is <Link href="/" className={link}>Callacy</Link> because it answers every call 24/7, books routine jobs, and routes real emergencies straight to a human instead of trapping callers with a bot. Smith.ai is the strongest AI-plus-human hybrid; Rosie is the cheapest entry for solo contractors; and Ruby or PATLive suits teams that want live people on every call. The right pick depends on call volume, budget, and how cleanly the tool escalates the calls that matter.
            </div>

            <h2 id="key-takeaways" className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span><Link href="/blog/how-to-choose-the-best-ai-receptionist-for-home-services" className={link}>Home services businesses</Link> miss a large share of inbound calls, and industry research from Invoca puts it as high as 74% for contractors.</span></li>
              <li className={li}>{bullet}<span>The value is not just that an AI <Link href="/blog/2am-missed-calls-no-answer" className={link}>answers at 2 AM</Link>. It is knowing when not to pretend, and passing a real emergency to a human fast.</span></li>
              <li className={li}>{bullet}<span>Flat monthly pricing protects you from the peak-season cost spikes that per-minute and per-call plans create. Check <Link href="/pricing" className={link}>Pricing</Link> before you compare tools.</span></li>
              <li className={li}>{bullet}<span>Customers forgive AI on routine calls and resent it on emergencies, so a one-word path to a human is a buying requirement.</span></li>
              <li className={li}>{bullet}<span><Link href="/solutions/ai-appointment-booking" className={link}>Appointment booking</Link> in ServiceTitan or Jobber during the call beats taking a message you have to act on later.</span></li>
            </ul>

            <h2 id="quick-comparison" className={h2}>Quick Comparison: 6 AI Receptionists for HVAC</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>#</th>
                    <th className={th}>Tool</th>
                    <th className={th}>Best for</th>
                    <th className={th}>Type</th>
                    <th className={th}>Starting price</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>1</td><td className={td}>Callacy</td><td className={td}>HVAC teams wanting flat-rate AI with clean human handoff</td><td className={td}>AI</td><td className={td}>$89/mo (500 min)</td></tr>
                  <tr><td className={tdFirst}>2</td><td className={td}>Smith.ai</td><td className={td}>Firms wanting AI plus human backup</td><td className={td}>Hybrid</td><td className={td}>$95/mo (AI)</td></tr>
                  <tr><td className={tdFirst}>3</td><td className={td}>Rosie</td><td className={td}>Solo contractors on a budget</td><td className={td}>AI</td><td className={td}>$49/mo (250 min)</td></tr>
                  <tr><td className={tdFirst}>4</td><td className={td}>Ruby</td><td className={td}>Premium all-human answering</td><td className={td}>Human</td><td className={td}>$245/mo (50 min)</td></tr>
                  <tr><td className={tdFirst}>5</td><td className={td}>PATLive</td><td className={td}>Traditional live answering with dispatch</td><td className={td}>Human</td><td className={td}>$235/mo (75 min)</td></tr>
                  <tr><td className={tdFirst}>6</td><td className={td}>AnswerConnect</td><td className={td}>Human answering plus live chat</td><td className={td}>Human</td><td className={td}>~$350/mo (200 min)</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="real-problem" className={h2}>The Real HVAC Problem: The Gap Between Answering and Booking</h2>
            <p className={p}>Your phone rings at 9 PM. A homeowner's furnace just died in a cold snap. You are under a unit at another job. The call goes to voicemail, and by 9:03, they have called the next company on Google. Most callers will not leave a message, so voicemail is a dead end, not a safety net.</p>
            <p className={p}><Link href="/blog/callacy-vs-traditional-receptionist-front-office-comparison" className={link}>Traditional answering services</Link> take a message, but a message sitting in your inbox at 7 AM does nothing for the customer who needed help at midnight. The real gap is between answering the phone and booking the job.</p>
            <p className={p}>A good <Link href="/industries/hvac" className={link}>HVAC</Link> receptionist closes that gap: it answers calls, books routine work on the spot, and routes genuine emergencies to your on-call tech while the caller is still on the line.</p>

            <h2 id="customer-reaction" className={h2}>What Customers Actually Think About AI Receptionists</h2>
            <p className={p}>Homeowners tolerate AI for routine questions and resent it the moment something is urgent or emotional. A homeowner with a broken furnace does not want to negotiate with a bot, and one bad AI experience at a local company reads as a sign that the business stopped caring.</p>
            <p className={p}>Two rules should drive the setup more than any feature list. Be upfront that it is AI, and give an instant escape to a human. Keep the after-hours flow conservative: book the routine calls, flag the emergencies, and hand off anything risky with a clean transcript.</p>

            <h2 id="what-to-look-for" className={h2}>What to Look for in an HVAC AI Receptionist</h2>
            <p className={p}>Six criteria matter more than the rest for contractors.</p>
            <p className={p}><strong className="text-black dark:text-white">Clean emergency handoff.</strong> The agent should recognize urgency like no heat, gas smell, or pipe burst, then connect the caller to your on-call tech in real time.</p>
            <p className={p}><strong className="text-black dark:text-white">Booking into field-service software.</strong> Taking a message is not the same as booking a job. Look for direct scheduling or integrations with ServiceTitan, Jobber, or Housecall Pro.</p>
            <p className={p}><strong className="text-black dark:text-white">Predictable pricing.</strong> Per-minute and per-call plans can look cheap until peak season. Flat monthly pricing removes that anxiety.</p>
            <p className={p}><strong className="text-black dark:text-white">True 24/7 and simultaneous calls.</strong> During a heat wave, you might get twenty calls in an hour. The agent has to handle many at once.</p>
            <p className={p}><strong className="text-black dark:text-white">Honest AI disclosure and easy human transfer.</strong> This protects your reputation when a caller is stressed.</p>
            <p className={p}><strong className="text-black dark:text-white">Spam filtering.</strong> You should not burn minutes or attention on junk calls.</p>

            <h2 id="best-tools" className={h2}>The Best AI Receptionists for HVAC Companies</h2>
            <h3 className={h3}>1. Callacy: Best Flat-Rate AI With Clean Human Handoff</h3>
            <p className={p}><strong className="text-black dark:text-white">Best for:</strong> HVAC teams that want every call answered and routine jobs booked, with real emergencies passed straight to a person.</p>
            <p className={p}><strong className="text-black dark:text-white">Pricing:</strong> Pay As You Go at $0.25/min, Starter at $89/month with 500 minutes, Professional at $249/month with 1,800 minutes, and Enterprise custom.</p>
            <p className={p}><Link href="/" className={link}>Callacy answers every call 24/7</Link>, books routine appointments, captures caller details, and sends a clean summary after the call, so nothing sits in a voicemail box overnight. For HVAC, the handoff is the point: when a call is urgent or emotional, it routes to your on-call tech instead of forcing the caller to argue with a bot.</p>
            <p className={p}>Starter and Professional are flat monthly plans with a set minute pool, so a July heat wave does not detonate your bill the way per-minute plans can. Every tier includes quote, invoice, and appointment automation, plus call recordings and transcriptions.</p>
            <p className={p}>For related buyer context, see <Link href="/blog/best-ai-receptionist-small-business-in-2026" className={link}>the best AI receptionist for small business</Link> and <Link href="/blog/2am-missed-calls-no-answer" className={link}>the cost of a 2 AM missed call</Link>.</p>

            <h3 className={h3}>2. Smith.ai: Best AI-Plus-Human Hybrid</h3>
            <p className={p}>Smith.ai runs AI on routine calls and drops trained North American receptionists in for complex ones, like warranty disputes or high-value commercial clients. That human backstop is reassuring for calls homeowners hate handing to a bot.</p>
            <p className={p}>The catch is cost at volume. Per-call pricing climbs fast in peak season, and a heavy month can push you well past a flat-rate AI plan.</p>

            <h3 className={h3}>3. Rosie: Best Budget Option for Solo Contractors</h3>
            <p className={p}>Rosie is a cheap, fast way off voicemail. It answers 24/7, takes messages, offers bilingual support, and trains itself by scanning your website, so setup is quick.</p>
            <p className={p}>At the entry price, it is mostly message-taking. Appointment booking and call transfers sit behind higher tiers, and it lacks the deeper emergency routing and field-service integrations larger HVAC teams need.</p>

            <h3 className={h3}>4. Ruby: Best Premium All-Human Answering</h3>
            <p className={p}>Ruby is the established human-powered answering option, with trained US-based receptionists, bilingual support, scheduling, and lead capture. If a warm human voice on every call is core to your brand, Ruby delivers it.</p>
            <p className={p}>It gets expensive at real HVAC volume, and there is no AI emergency detection or direct field-service automation.</p>

            <h3 className={h3}>5. PATLive: Best Traditional Live Answering With Dispatch</h3>
            <p className={p}>PATLive has US-based agents following custom HVAC scripts, emergency dispatch protocols, bilingual support, and Jobber and Calendly integration. It is a solid choice if you trust people over software for judgment calls.</p>
            <p className={p}>The trade-off is per-minute cost during peak season, when panicked homeowners make longer calls.</p>

            <h3 className={h3}>6. AnswerConnect: Best Human Answering Plus Live Chat</h3>
            <p className={p}>AnswerConnect pairs 24/7 US-based live answering with live chat, Setmore scheduling, bilingual support, and custom scripts. If web chat lead capture matters alongside calls, the bundle is useful.</p>
            <p className={p}>It is human-only and per-minute, so costs are less predictable in peak season. Exact pricing also requires a consultation.</p>

            <h2 id="ai-vs-human" className={h2}>AI vs Human vs Voicemail for HVAC</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Dimension</th>
                    <th className={th}>AI Receptionist</th>
                    <th className={th}>Human Service</th>
                    <th className={th}>Voicemail</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Monthly cost</td><td className={td}>~$49 to $249 flat</td><td className={td}>$235 to $700-plus, grows with volume</td><td className={td}>Free</td></tr>
                  <tr><td className={tdFirst}>Availability</td><td className={td}>24/7</td><td className={td}>24/7 with live services</td><td className={td}>24/7, but most callers hang up</td></tr>
                  <tr><td className={tdFirst}>Emergency handling</td><td className={td}>Instant detect and transfer</td><td className={td}>Human judgment, slower</td><td className={td}>None</td></tr>
                  <tr><td className={tdFirst}>Simultaneous calls</td><td className={td}>Many at once</td><td className={td}>Limited by staff</td><td className={td}>One, then voicemail</td></tr>
                  <tr><td className={tdFirst}>Booking</td><td className={td}>Direct into your calendar</td><td className={td}>Manual or basic</td><td className={td}>None</td></tr>
                  <tr><td className={tdFirst}>Peak-season cost</td><td className={td}>Same flat rate</td><td className={td}>2 to 3 times higher</td><td className={td}>Free, but you lose the jobs</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>Most HVAC teams do not choose between AI and voicemail. The strongest setup is AI for routine and after-hours calls, with an instant transfer to a human for emergencies and upset callers.</p>

            <h2 id="roi" className={h2}>How to Work Out Your Own ROI</h2>
            <p className={p}>Do not trust a vendor's headline ROI number. Run your own with this formula:</p>
            <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] px-6 py-5 mb-6 text-[16px] font-semibold text-black dark:text-white">
              Missed calls per month x average job value x phone-lead close rate - monthly cost = monthly return
            </div>
            <p className={p}>If a five-truck shop misses 40 calls a month, books jobs averaging $500, and closes 25% of phone leads, that is $5,000 in recovered revenue against a flat monthly fee. Halve every input and it still clears the cost comfortably.</p>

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

            <div id="bottom-line" className="mt-12 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border-l-4 border-red-600 px-7 py-7">
              <h2 className="text-2xl font-bold mb-4 text-black dark:text-white">The Bottom Line</h2>
              <p className={p}>The best AI receptionist for HVAC is not the one that automates the most calls. It is the one that answers everything, books routine jobs, and knows when to get out of the way and hand a real emergency to a person.</p>
              <p className={p}>For most HVAC teams, that means a flat-rate <Link href="/solutions/ai-receptionist" className={link}>AI receptionist</Link> with a clean human handoff, and Callacy is the clearest fit. Start with after-hours coverage, prove it recovers jobs, then expand from there.</p>
              <p className="mb-0 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300">Automate the overflow, disclose the AI, make reaching a human effortless, and you capture missed-call revenue without the customer backlash that sinks a badly deployed bot.</p>
            </div>

            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Stop losing after-hours jobs to voicemail</h3>
              <p className="text-rose-100 mb-6 max-w-xl mx-auto">
                Callacy answers every HVAC call 24/7, books routine work, and passes real emergencies straight to your on-call tech with flat monthly pricing.
              </p>
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
              >
                Try Callacy free - your phone gets answered tonight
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
