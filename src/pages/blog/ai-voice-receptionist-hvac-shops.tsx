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
  { id: "comparison", label: "Quick Comparison" },
  { id: "why-missed-calls", label: "Why HVAC Shops Miss Calls" },
  { id: "what-to-look-for", label: "What to Look For" },
  { id: "ai-vs-human", label: "AI vs Human vs Voicemail" },
  { id: "roi", label: "Working Out ROI" },
  { id: "downsides", label: "Being Honest About Downsides" },
  { id: "faq", label: "FAQs" },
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
    </nav><BlogTrialCTA /><BlogShare url="https://callacy.com/blog/ai-voice-receptionist-hvac-shops" title="AI Voice Receptionist for HVAC Shops: Stop Losing Calls & Leads" /></aside>
  );
}

const FAQ_ITEMS = [
  {
    q: "Do I need an AI receptionist if I already have voicemail?",
    a: "Voicemail is not real coverage. Most urgent HVAC callers hang up instead of leaving a message, so the job is often lost either way.",
  },
  {
    q: "Will callers know they are talking to AI?",
    a: "For routine questions, usually not. For anything urgent or upsetting, the call should be routed straight to a human within seconds.",
  },
  {
    q: "Does it work during a sudden spike in calls?",
    a: "A good system takes several calls at once, so a cold snap or heatwave does not push callers to a busy signal.",
  },
  {
    q: "Can it book directly into ServiceTitan or Jobber?",
    a: "Yes, a proper setup syncs appointments straight into your field service tool or calendar while the caller is still on the phone.",
  },
  {
    q: "Is this only for larger HVAC companies?",
    a: "No. Smaller crews often see the fastest payback because even a handful of recovered emergency calls can cover the monthly cost.",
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

export default function AIVoiceReceptionistHvacShops() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Voice Receptionist for HVAC Shops: Stop Losing Calls",
    description: "HVAC shops lose real jobs to missed calls every week. See how an AI voice receptionist answers 24/7, books jobs automatically, and handles emergencies the right way.",
    canonical: "https://callacy.com/blog/ai-voice-receptionist-hvac-shops",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["BlogPosting", "Product"],
            mainEntityOfPage: { "@type": "WebPage", "@id": "https://callacy.com/blog/ai-voice-receptionist-hvac-shops" },
            name: "AI Voice Receptionist for HVAC Shops: Stop Losing Calls & Leads",
            headline: "AI Voice Receptionist for HVAC Shops: Stop Losing Calls & Leads",
            description: "HVAC shops lose real jobs to missed calls every week. See how an AI voice receptionist answers 24/7, books jobs automatically, and handles emergencies the right way.",
            image: "https://callacy.com/BlogPictures/hvac-companies-ai-receptionist-never-miss-call-2.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: { "@type": "Organization", name: "Callacy", logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" } },
            datePublished: "2026-07-02",
            dateModified: "2026-07-02",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.8",
              reviewCount: "77",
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
        <BlogHero category="HVAC AI Receptionist Guide" categoryIcon={<Phone className="w-3.5 h-3.5" />} title="AI Voice Receptionist for HVAC Shops: Stop Losing Calls & Leads" deck="HVAC shops lose real jobs to missed calls every week. See how an AI voice receptionist answers 24/7, books jobs automatically, and handles emergencies." datePublished="2026-06-14" image={{ src: "/BlogPictures/ai-voice-receptionist-hvac-shops.webp", alt: "AI voice receptionist for HVAC shops" }} />
        <nav className="hidden" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><Link href="/" className="hover:text-red-600 transition-colors">Home</Link></li>
            <li className="text-gray-400 dark:text-gray-600">&gt;</li>
            <li><Link href="/blog" className="hover:text-red-600 transition-colors">Blog</Link></li>
            <li className="text-gray-400 dark:text-gray-600">&gt;</li>
            <li className="text-black dark:text-white">AI Voice Receptionist for HVAC Shops</li>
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
              AI Voice Receptionist for HVAC Shops: Stop Losing Calls & Leads
            </h1>

            <img
              src="/BlogPictures/ai-voice-receptionist-hvac-shops.webp"
              alt="AI voice receptionist for HVAC shops"
              className="rounded-md w-full my-4"
            />

            <div className="flex flex-wrap items-center gap-3 text-[13px] text-gray-500 dark:text-gray-400 mb-8 pb-6 border-b border-gray-200 dark:border-white/10">
              <span className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-[11px] font-semibold">C</span>
                By Callacy Team
              </span>
              <span>*</span>
              <span>Published on June 14, 2026</span>
              <span>*</span>
              <span>10 min read</span>
              <span>*</span>
              <span>United States</span>
            </div>
            </div>

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              An <Link href="/solutions/ai-receptionist" className={link}>AI receptionist</Link> is a phone system that answers every call to your <Link href="/industries/hvac" className={link}>HVAC</Link> business, day or night, books routine jobs straight into your calendar, and flags anything urgent for a human. It exists to catch the calls voicemail already loses you, not to replace your team.
            </div>

            <p className={p}>Without it, a furnace-died-at-9-PM call often rings out while your tech is on another job. By the time anyone checks that message the next morning, the homeowner has already booked someone else. That is not a staffing failure; it is a phone problem quietly costing you real jobs every week.</p>

            <h2 id="key-takeaways" className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>HVAC shops typically miss a large chunk of inbound calls, and the missed ones skew toward emergencies and the highest-value jobs.</span></li>
              <li className={li}>{bullet}<span>Voicemail does not fix this. Most homeowners with an urgent HVAC problem call the next number instead of leaving a message.</span></li>
              <li className={li}>{bullet}<span>A good AI receptionist should handle routine <Link href="/solutions/ai-appointment-booking" className={link}>Appointment bookings</Link> on its own and hand off anything urgent or emotional to a real person.</span></li>
              <li className={li}>{bullet}<span>Flat, predictable <Link href="/pricing" className={link}>pricing</Link> matters because call volume swings hard between slow weeks and heatwave or cold-snap surges.</span></li>
              <li className={li}>{bullet}<span>The real return is simple math: missed calls x average job value x close rate, compared against monthly cost.</span></li>
            </ul>

            <h2 id="comparison" className={h2}>Quick Comparison Table</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Option</th>
                    <th className={th}>Best for</th>
                    <th className={th}>Cost model</th>
                    <th className={th}>Emergency handling</th>
                    <th className={th}>Booking</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>AI Receptionist (flat-rate)</td><td className={td}>Shops wanting predictable cost year-round</td><td className={td}>Flat monthly fee, no per-minute surprises</td><td className={td}>Detects urgent phrases, hands off to on-call tech</td><td className={td}>Books into ServiceTitan, Jobber, or your calendar</td></tr>
                  <tr><td className={tdFirst}>AI Receptionist (per-minute)</td><td className={td}>Very low call volume, occasional overflow only</td><td className={td}>Cheap in slow months, climbs in peak season</td><td className={td}>Varies by provider</td><td className={td}>Usually available, but check depth</td></tr>
                  <tr><td className={tdFirst}>Human Answering Service</td><td className={td}>Shops that want a live voice on every call</td><td className={td}>Higher monthly cost, rises with call minutes</td><td className={td}>Accurate but limited by availability</td><td className={td}>Mostly manual entry after the call</td></tr>
                  <tr><td className={tdFirst}>Voicemail Only</td><td className={td}>Shops not ready to invest in coverage yet</td><td className={td}>Free</td><td className={td}>None</td><td className={td}>None</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>Most shops do not need to choose between all AI or all human. The best setups let AI handle routine <Link href="/solutions/smart-scheduling" className={link}>scheduling</Link> and pricing questions while anything urgent or emotionally charged routes straight to a real person.</p>
            <p className={p}>If you are weighing this against a plain rule-based phone tree, <Link href="/blog/ai-voice-agent-vs-traditional-ivr-small-business" className={link}>AI voice agents versus traditional IVR</Link> explains why old "press 1 for service" menus lose people who are already stressed about a broken unit.</p>

            <h2 id="why-missed-calls" className={h2}>Why HVAC Shops Lose So Much to Missed Calls</h2>
            <p className={p}>HVAC call volume is not steady. It spikes hard the moment the weather turns, right when your crew is already stretched thin and out on jobs. Physical work pulls people away from the phone, and sudden demand spikes make this industry lose more calls than almost any other trade.</p>
            <p className={p}>Once a call is missed, voicemail rarely saves it. Someone whose AC died at midnight is not going to leave a message and patiently wait for a callback. They call the next company on Google, and that job is gone before you knew it existed.</p>
            <p className={p}>That pattern is why <Link href="/blog/hvac-companies-ai-receptionist-never-miss-call" className={link}>HVAC companies that stop missing calls</Link> often see fast returns from AI reception. Job values are high enough, and the miss rate is bad enough, that recovering a handful of extra calls can cover the cost several times over.</p>

            <h2 id="what-to-look-for" className={h2}>What to Actually Look For Before You Buy</h2>
            <h3 className={h3}>Emergency detection, not just call answering</h3>
            <p className={p}>The system should recognize phrases such as no heat, gas smell, or AC not cooling and route those calls to an on-call tech immediately rather than booking a routine slot two days out.</p>
            <h3 className={h3}>Real booking into your field service software</h3>
            <p className={p}>Taking a message is not the same as booking a job. Look for a direct sync with ServiceTitan, Housecall Pro, Jobber, or your calendar so the appointment lands while the caller is still on the line.</p>
            <h3 className={h3}>Pricing you can actually model</h3>
            <p className={p}>Per-minute pricing looks cheap in a slow month and turns painful the moment a heatwave hits and call volume triples. Run the math against your own numbers before signing anything. Our guide to the <Link href="/blog/best-ai-voice-agents-small-business" className={link}>best AI voice agents for small business</Link> gives broader buyer context.</p>
            <h3 className={h3}>A clean handoff for calls that need a human</h3>
            <p className={p}>No heat with kids in the house, a gas smell, a warranty dispute, or an upset repeat customer are not calls an AI should try to fully resolve on its own. The right behavior is fast triage and a clear handoff.</p>
            <h3 className={h3}>A second channel beyond the phone</h3>
            <p className={p}>Plenty of customers would rather send a photo of the unit or confirm a time via SMS or WhatsApp than join another call. A setup that only works over voice misses an easy win.</p>
            <h3 className={h3}>Simultaneous call handling</h3>
            <p className={p}>During a cold snap, you might get a dozen calls in an hour. A system that can only take one call at a time just moves the bottleneck instead of removing it.</p>

            <h2 id="ai-vs-human" className={h2}>AI Receptionist vs Human Answering Service vs Voicemail</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Dimension</th>
                    <th className={th}>AI Receptionist</th>
                    <th className={th}>Human Answering Service</th>
                    <th className={th}>Voicemail / No Coverage</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Availability</td><td className={td}>24/7, every day</td><td className={td}>Usually 24/7, cost rises with volume</td><td className={td}>24/7, but most callers hang up</td></tr>
                  <tr><td className={tdFirst}>Monthly cost</td><td className={td}>Flat or usage-based, predictable</td><td className={td}>Grows with call minutes</td><td className={td}>Free, but the lost jobs are not</td></tr>
                  <tr><td className={tdFirst}>Emergency handling</td><td className={td}>Detects urgent phrases and hands off</td><td className={td}>Depends on agent training</td><td className={td}>None</td></tr>
                  <tr><td className={tdFirst}>Simultaneous calls</td><td className={td}>Handles several at once</td><td className={td}>Limited by agents on shift</td><td className={td}>One at a time, then voicemail</td></tr>
                  <tr><td className={tdFirst}>Appointment booking</td><td className={td}>Direct into your field service tool</td><td className={td}>Usually manual entry afterward</td><td className={td}>None</td></tr>
                  <tr><td className={tdFirst}>Peak season cost</td><td className={td}>Stays roughly the same</td><td className={td}>Climbs sharply</td><td className={td}>Free, while losing revenue</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="roi" className={h2}>Working Out Your Own ROI</h2>
            <p className={p}>The math is not complicated. Use your own numbers:</p>
            <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] px-6 py-5 mb-6 text-[16px] font-semibold text-black dark:text-white">
              (Missed calls per month x average job value x close rate) - monthly cost = monthly return
            </div>
            <p className={p}>A realistic example for a small crew: 30 missed calls a month x $450 average job value x 25% close rate = $3,375 in recovered revenue. Against a tool cost of roughly $150 to $200 a month, the net gain is still well over $3,000.</p>
            <p className={p}>Even if you cut every one of those numbers in half, the tool still pays for itself. If you are unsure whether your call volume justifies it, compare your week against the <Link href="/blog/signs-your-business-needs-ai-receptionist" className={link}>signs your business needs an AI receptionist</Link>.</p>

            <h2 id="downsides" className={h2}>Being Honest About the Downsides</h2>
            <p className={p}>No tool here is a perfect fix. Some customers, especially older homeowners or anyone dealing with something serious, still want a human voice on the line. Setup takes real effort upfront because the AI is only as accurate as the pricing, service area, and FAQ details you feed it.</p>
            <p className={p}>No matter how well the system is built, it needs a dependable path to a real person for calls that genuinely require one. A closer look at the real <Link href="/blog/5-disadvantages-of-ai" className={link}>disadvantages of AI</Link> is worth reading before assuming this is a zero-downside upgrade, and the ordinary <Link href="/blog/phone-answering-mistakes-small-businesses" className={link}>phone-answering mistakes</Link> small businesses make cover the setup errors that cause most bad AI experiences.</p>

            <h2 id="faq" className={h2}>FAQs</h2>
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
              <p className={p}>An AI voice receptionist earns its cost the moment it catches one emergency call your team would otherwise have missed, and for most HVAC shops that can happen in the first week.</p>
              <p className={p}>The mistake is choosing a system based on the flashiest demo rather than one that handles your worst-case calls calmly, prices itself in a way your margins can support, and knows exactly when to step aside for a real person.</p>
              <p className="mb-0 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300">Get those three things right, and your phone stops being the weak link. It becomes one more thing quietly working for you while your crew stays focused on the job at hand.</p>
            </div>

            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">Try it free for 7 days</h3>
              <p className="text-rose-100 mb-6 max-w-xl mx-auto">
                No contract, no setup risk. See how many calls Callacy catches for your HVAC shop.
              </p>
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
              >
                Start Free Trial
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
