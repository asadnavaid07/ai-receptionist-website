import { useEffect, useRef, useState } from "react";
import { ChevronDown, Wrench } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "takeaways", label: "Key Takeaways" },
  { id: "comparison", label: "Where AI Is Landing" },
  { id: "manufacturing", label: "Why Manufacturing Trends Matter" },
  { id: "software-defined", label: "Software-Defined Vehicles" },
  { id: "predictive", label: "Predictive Maintenance" },
  { id: "diagnostics", label: "AI Diagnostics" },
  { id: "parts", label: "Parts & Supply Chain" },
  { id: "agentic", label: "Agentic AI in the Shop" },
  { id: "communication", label: "Customer Communication" },
  { id: "challenges", label: "Challenges to Plan For" },
  { id: "prepare", label: "How to Prepare" },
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
        url="https://callacy.com/blog/future-of-ai-automotive-repair-shop"
        title="Future of AI in the Automotive Repair Shop in 2026"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Will AI replace technicians in repair shops?",
    a: "No. Current and near-future AI tools are built to assist diagnosis, scheduling, and communication, not to replace the hands-on judgment and physical work a technician provides.",
  },
  {
    q: "What's the most practical AI investment for a small independent shop right now?",
    a: "Customer communication and scheduling automation, since it is mature, affordable, and does not require the infrastructure investment that diagnostic or manufacturing-level AI systems do.",
  },
  {
    q: "How soon will predictive maintenance data actually send customers to my shop?",
    a: "This is already happening in a limited way and is expected to grow steadily as more vehicles ship with connected telemetry as standard rather than a premium feature.",
  },
  {
    q: "Do I need new equipment to handle software-defined vehicle repairs?",
    a: "Increasingly, yes, particularly for ADAS calibration work. This is worth planning for as a growing service category rather than an occasional edge case.",
  },
];

const TAKEAWAYS = [
  "The same forces reshaping vehicle manufacturing, connected data, predictive systems, and autonomous decision-making, are working their way down into independent repair shops, just on a smaller and more practical scale.",
  "Software-defined vehicles are changing what counts as a \"repair,\" since a growing share of issues now involve a software update or recalibration rather than a physical part.",
  "Predictive maintenance data from the vehicle itself is starting to route customers to shops before they even know something is wrong, which changes how shops need to think about capturing that business.",
  "Agentic AI, meaning systems that take action rather than just analyze data, is starting to show up in shop scheduling, parts ordering, and customer communication, not just in factories.",
  "Shops that wait for this shift to fully mature before adapting will be competing against shops that already have the customer relationship locked in before the car even arrives.",
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300";
const link = "text-primary hover:underline font-medium";
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

export default function FutureOfAIAutomotiveRepairShop() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionists for Auto Repair Shops in 2026: Future Trends",
    description:
      "See where AI is actually heading in auto repair shops, from predictive maintenance to diagnostics, parts forecasting, and instant customer communication.",
    canonical: "https://callacy.com/blog/future-of-ai-automotive-repair-shop",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["BlogPosting", "Product"],
            mainEntityOfPage: { "@type": "WebPage", "@id": "https://callacy.com/blog/future-of-ai-automotive-repair-shop" },
            name: "Future of AI in the Automotive Repair Shop in 2026: Trends, Use Cases and Real Examples",
            headline: "Future of AI in the Automotive Repair Shop in 2026: Trends, Use Cases and Real Examples",
            description:
              "See where AI is actually heading in auto repair shops, from predictive maintenance to diagnostics, parts forecasting, and instant customer communication.",
            image: "https://callacy.com/BlogPictures/future-of-ai-automotive-repair-shop.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: { "@type": "Organization", name: "Callacy", logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" } },
            datePublished: "2026-07-06",
            dateModified: "2026-07-06",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.4",
              reviewCount: "322",
              bestRating: "5",
              worstRating: "1",
            },
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/future-of-ai-automotive-repair-shop.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/future-of-ai-automotive-repair-shop.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero
          category="Automotive"
          categoryIcon={<Wrench className="w-3.5 h-3.5" />}
          title="Future of AI in the Automotive Repair Shop in 2026: Trends, Use Cases and Real Examples"
          deck="See where AI is actually heading in auto repair shops, from predictive maintenance to diagnostics, parts forecasting, and instant customer communication."
          datePublished="2026-07-06"
          image={{
            src: "/BlogPictures/future-of-ai-automotive-repair-shop.webp",
            alt: "AI systems assisting an automotive repair shop with diagnostics, scheduling, and customer communication",
            title: "Future of AI in the Automotive Repair Shop",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              AI is moving into the repair shop the same way it moved through manufacturing a few years earlier: starting as isolated tools bolted onto specific tasks, and heading toward connected systems that touch diagnostics, parts, scheduling, and customer communication all at once. For an independent or multi-location shop, the practical shift over the next few years is not about robots on the shop floor. It is about vehicles that report their own problems before a customer notices, diagnostic tools that draw on millions of prior repairs instead of one technician's memory, and front-desk systems that never let a call go to voicemail.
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

            <h2 id="comparison" className={h2}>Quick Comparison: Where AI Is Landing in Repair Shops</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Area</th>
                    <th className={th}>Maturity in 2026</th>
                    <th className={th}>Shop-level impact</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Diagnostics and pattern-matching</td><td className={td}>Growing fast</td><td className={td}>High, directly affects repair accuracy and speed</td></tr>
                  <tr><td className={tdFirst}>Predictive maintenance alerts</td><td className={td}>Early but expanding</td><td className={td}>Medium to high, affects lead generation</td></tr>
                  <tr><td className={tdFirst}>Parts and inventory forecasting</td><td className={td}>Moderate</td><td className={td}>Medium, reduces stockouts and delays</td></tr>
                  <tr><td className={tdFirst}>Customer communication and scheduling</td><td className={td}>Mature and widely available</td><td className={td}>High, immediate and low-cost to adopt</td></tr>
                  <tr><td className={tdFirst}>Fully autonomous shop robotics</td><td className={td}>Very early</td><td className={td}>Low for most independent shops</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="manufacturing" className={h2}>Why What's Happening at the Manufacturing Level Matters for Your Shop</h2>
            <p className={p}>Vehicle manufacturers are shifting from AI as an isolated feature to AI as a connected system that runs across design, production, and the entire vehicle lifecycle. That shift does not stay contained at the factory. Every one of those systems eventually touches the vehicle that rolls into your bay for service.</p>
            <p className={p}>A car built with predictive sensors, software-based feature updates, and connected diagnostics is not the same car to service that rolled off the line a decade ago. Shops that keep operating exactly as they did five years ago will find themselves increasingly mismatched with the vehicles actually coming through their doors.</p>

            <h2 id="software-defined" className={h2}>Software-Defined Vehicles Are Changing What "Repair" Even Means</h2>
            <p className={p}>A growing share of new vehicles function more like software platforms than purely mechanical machines. Manufacturers push features, fixes, and even performance changes through over-the-air updates instead of requiring a physical visit.</p>
            <p className={p}>This has a direct, practical effect on <Link href="/industries/automotive" className={link}>repair shops</Link>. A customer's complaint that once meant a mechanical inspection increasingly means checking whether a software update resolved the issue, or whether a system needs recalibration after a repair rather than replacement. Advanced driver assistance systems, in particular, often require precise recalibration after routine work like a windshield replacement or an alignment, work that did not exist as a service category a decade ago.</p>
            <p className={p}>Shops that build capability around this now, calibration equipment, technician training on software-related diagnostics, are positioning themselves for where vehicle repair is actually heading, not where it has been.</p>

            <h2 id="predictive" className={h2}>Predictive Maintenance Is Bringing Customers to You Before They Know They Need Service</h2>
            <p className={p}>Modern vehicles increasingly report their own condition. Telemetry data feeds predictive systems that can flag a likely failure before it happens, shifting maintenance from reactive to proactive.</p>
            <p className={p}>For manufacturers and dealers, this means fewer surprise breakdowns and better control of warranty costs. For independent shops, it means a growing share of service opportunities may originate from an automated alert rather than a customer noticing a noise or a warning light themselves. The shops that win this business are the ones with a fast, reliable way to capture that inquiry the moment it happens, since a customer responding to a predictive alert has not yet built loyalty to any specific shop. The same logic applies to <Link href="/blog/2am-missed-calls-no-answer" className={link}>after-hours calls a shop cannot afford to miss</Link>, since a predictive alert firing at midnight is just as easy to lose as a walk-in customer calling after close.</p>

            <h2 id="diagnostics" className={h2}>AI Diagnostics: From One Technician's Memory to Pattern-Matching Across Millions of Repairs</h2>
            <p className={p}>Diagnosing a vehicle issue has traditionally depended heavily on an individual technician's experience and pattern recognition built up over years. AI-assisted diagnostic tools are starting to supplement that with pattern-matching drawn from a much larger dataset than any one person could accumulate in a career.</p>
            <p className={p}>This does not replace the technician's judgment, and it should not be marketed or trusted as if it does. What it does well is surface likely causes faster, based on symptom combinations that have shown up across a much wider set of vehicles and repair histories than a single shop sees. Used well, this shortens diagnostic time on ambiguous cases rather than replacing the diagnostic process itself.</p>
            <p className={p}>It is worth being direct about the limits here. Reliable, phone-based or symptom-description-based diagnosis, without hands-on inspection, remains well outside what current AI tools can responsibly claim. Any tool marketed as a full replacement for an in-person diagnostic step deserves real scrutiny.</p>

            <h2 id="parts" className={h2}>Parts and Supply Chain Intelligence for Shops</h2>
            <p className={p}>Vehicle manufacturers use AI to forecast demand and manage supplier risk across enormous, complex supply chains. Repair shops deal with a smaller-scale version of the same problem: predicting which parts you will actually need on hand versus which ones sit on a shelf tying up cash.</p>
            <p className={p}>AI-assisted inventory forecasting, based on your shop's repair history and seasonal patterns, can reduce both stockouts of common parts and excess inventory of parts that rarely move. This matters more every year as vehicle software complexity adds new categories of parts and components shops need to stock and source correctly.</p>

            <h2 id="agentic" className={h2}>Agentic AI in the Shop: What It Actually Looks Like Day to Day</h2>
            <p className={p}>The next phase of AI, often called agentic AI, involves systems that take action across a workflow rather than simply analyzing data and handing a recommendation to a person. In manufacturing, this shows up as systems coordinating production schedules or directly handling procurement negotiations.</p>
            <p className={p}>At the shop level, this translates into something more immediately practical. A <Link href="/solutions/smart-scheduling" className={link}>scheduling system</Link> that does not just suggest an appointment slot but books it directly into your shop management platform. A procurement flow that flags a low part and can trigger a reorder automatically based on your set thresholds. A communication system that does not just log a message but understands intent, resolves what it can, and routes anything urgent to the right person without a human reviewing every single call first.</p>
            <p className={p}>This is the part of the automotive AI shift that is genuinely available to shops today, not a future promise, and it does not require the budget or infrastructure of a major manufacturer to implement. If you are curious about how these agent-style systems are actually built and configured in practice, this <Link href="/blog/how-to-build-ai-voice-agent" className={link}>guide to building an AI voice agent</Link> covers the underlying mechanics in more general terms.</p>

            <h2 id="communication" className={h2}>Customer Communication: The Part of This Shift Already Sitting on Your Front Desk</h2>
            <p className={p}>While diagnostics and predictive maintenance are still maturing, the communication layer of this shift is already fully available and directly actionable. Every call your shop misses, whether it is a late-night check-engine-light question or a fleet manager needing three vehicles cleared by the end of the week, is a data point in exactly the trend described above: customers moving toward whichever business responds fastest and most reliably.</p>
            <p className={p}>An <Link href="/solutions/ai-receptionist" className={link}>AI receptionist</Link> built for auto repair shops answers every call the moment it comes in, captures vehicle details and service needs directly into a structured record, and escalates anything urgent, a breakdown, a same-day emergency, straight to the right person instead of queuing it like a routine question. Booking happens directly in the shop management system you already use, whether that is ServiceTitan, Tekmetric, or Mitchell 1, so nothing needs to be re-entered manually later.</p>
            <p className={p}>This matters most exactly where the rest of this shift is heading: customers increasingly expect an immediate, accurate response, whether that expectation comes from a predictive maintenance alert, a same-day emergency, or a routine scheduling question. A shop with a strong diagnostic and parts strategy still loses business if the phone goes unanswered. For a deeper look at how this fits for repair shops evaluating their options, this breakdown of what an <Link href="/blog/ai-auto-shop-receptionist" className={link}>AI auto shop receptionist</Link> actually does covers the practical side in greater depth.</p>

            <h2 className={h2}>What This Looks Like for Shops Without a Big Budget</h2>
            <p className={p}>Most of the manufacturing-level AI trends described here require capital and engineering resources far beyond what an independent shop can access, and that is fine. The realistic path for most shops is not trying to replicate factory-level AI. It is adopting the pieces of this shift that are already mature, affordable, and directly within reach.</p>
            <p className={p}>Customer communication and scheduling automation fall clearly into that category today. Diagnostic pattern-matching tools are becoming more accessible as they get built into common shop management and scan tool software rather than sold as standalone enterprise products. Predictive maintenance data is something shops will increasingly receive from manufacturers and third parties rather than having to build it themselves.</p>
            <p className={p}>The shops that get ahead of this are not the ones spending the most. They are the ones adopting the accessible pieces early and building the habit of evaluating new tools as they mature, rather than waiting for a fully finished solution. For a direct look at how the cost and coverage compare to staffing a front desk the traditional way, this <Link href="/blog/callacy-vs-traditional-receptionist-front-office-comparison" className={link}>comparison of AI receptionists versus a traditional front office</Link> breaks down where the actual savings come from.</p>

            <h2 id="challenges" className={h2}>Challenges Shops Need to Plan For</h2>
            <p className={p}><strong className="text-black dark:text-white">Legacy shop management systems.</strong> Many shops run on management software that was not built with modern integrations in mind. Confirm any new AI tool actually connects to what you already use before committing to it.</p>
            <p className={p}><strong className="text-black dark:text-white">Technician training on software-related issues.</strong> As more repairs involve calibration and software rather than purely mechanical work, technician training needs to expand to match this shift, a change that takes time and budget that most shops have not historically allocated to this category.</p>
            <p className={p}><strong className="text-black dark:text-white">Data volume and organization.</strong> Vehicle telemetry and diagnostic data are only useful if a shop has a system in place to actually capture and act on them. Adopting a tool without a plan for using its output creates noise rather than value, which is the same failure mode covered in this guide to <Link href="/blog/top-ai-powered-crm-small-businesses-2026" className={link}>AI-powered CRMs</Link> for small businesses when data collection outpaces a business's ability to actually use it. Being realistic about where AI tools currently fall short matters here too. This honest look at <Link href="/blog/5-disadvantages-of-ai" className={link}>where AI limitations show up</Link> is a useful reality check before assuming any single tool solves everything at once.</p>
            <p className={p}><strong className="text-black dark:text-white">Cost versus scale.</strong> What makes financial sense for a ten-location chain is not the same as what makes sense for a single independent shop. Evaluate tools against your actual call and repair volume, not against what a much larger operation is doing.</p>

            <h2 id="prepare" className={h2}>How to Prepare Your Shop for This Shift</h2>
            <p className={p}>Start with the parts of this shift that are mature and immediately actionable, rather than those still years away from being practical for a shop your size. Customer communication automation and appointment scheduling fall firmly into that first category.</p>
            <p className={p}>Audit which of your current tools already have AI-assisted diagnostic or inventory capabilities built in before buying something new, since many shop management platforms are adding these features to existing subscriptions rather than requiring a separate purchase.</p>
            <p className={p}>Build technicians' familiarity with software-related repair categories now, since this share of the work will only grow as more vehicles on the road are software-defined by default rather than by exception. If you are still weighing whether your shop's current setup justifies adopting new tools at all, this guide to <Link href="/blog/signs-your-business-needs-ai-receptionist" className={link}>signs that your business needs</Link> an AI receptionist is a useful starting point, specifically on the communication side.</p>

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
            <p className={p}>The future of AI in the repair shop is not a single dramatic change. It is a set of separate shifts, in diagnostics, predictive maintenance, parts forecasting, and customer communication, each maturing at a different pace and each worth adopting on its own timeline rather than waiting for a single complete package.</p>
            <p className={p}>The communication piece is the one shop owners can act on today without waiting for the rest of the industry to catch up, and it is often the difference between capturing a customer responding to any of these other trends and losing them to the next shop that simply answered the phone.</p>

            <div className="not-prose rounded-2xl border border-red-500/25 bg-red-600 text-white p-6 sm:p-8 mt-10 mb-4 shadow-lg shadow-red-900/10">
              <h3 className="text-2xl font-bold mb-3">See What This Looks Like at Your Shop</h3>
              <p className="text-white/90 mb-5 leading-relaxed">
                Callacy answers every call, automatically captures vehicle and service details, and books directly into ServiceTitan, Tekmetric, or Mitchell 1. Try Callacy free and see it handle your next call.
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
