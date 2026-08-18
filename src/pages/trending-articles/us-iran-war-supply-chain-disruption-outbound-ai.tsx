import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Clock, Flame } from "lucide-react";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import VideoEmbed from "@/components/blog/VideoEmbed";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useSEO } from "@/lib/seo";

/**
 * Trending article: US-Iran war supply chain disruption.
 *
 * Deliberately does NOT use the blog template. Trending articles get their own
 * editorial layout matching the /trending hub — dark hero band, uppercase
 * display type, oversized section numerals — with a sticky contents rail on
 * the right of the body copy.
 */

const SECTIONS = [
  { id: "hormuz", label: "Why the Strait of Hormuz matters so much" },
  { id: "chips", label: "The ripple effect nobody saw coming: AI chips and data centers" },
  { id: "beyond", label: "Beyond chips: pharmaceuticals, autos, and everyday retail" },
  { id: "trust", label: "The quiet crisis: what happens to customer trust" },
  { id: "outbound-ai", label: "How outbound AI is helping businesses stay connected" },
  { id: "actions", label: "What businesses should be doing right now" },
  { id: "bigger-picture", label: "The bigger picture" },
];

const KEY_STATS = [
  { value: "21 mi", label: "Width of the strait at its narrowest" },
  { value: "~97%", label: "Drop in maritime traffic at peak blockade" },
  { value: "~40%", label: "Rise in cost-to-serve once a crisis sets in" },
];

const PUBLISHED = "August 13, 2026";
const READ_TIME = "11 min";


/** Thin scroll-progress bar pinned under the nav. */
function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-0 z-50 h-0.5 bg-transparent">
      <div className="h-full bg-primary transition-[width] duration-150" style={{ width: `${progress}%` }} />
    </div>
  );
}

/** Sticky contents rail, sitting to the right of the body copy. */
function ContentsRail() {
  const [activeId, setActiveId] = useState(SECTIONS[0].id);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = SECTIONS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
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

  // Keep the highlighted entry inside the rail's scroll window.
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
    <aside className="sticky top-24 hidden w-72 flex-shrink-0 self-start lg:block">
      <style>{`
        /* Caps the rail at roughly four headings; the rest scroll into view,
           and the active-item effect below keeps the current one on screen. */
        .trending-toc-scroll {
          max-height: 200px;
          overflow-y: auto;
          overscroll-behavior: contain;
          scrollbar-width: thin;
          scrollbar-color: rgba(169,50,38,0.42) transparent;
          padding-right: 6px;
        }
        .trending-toc-scroll::-webkit-scrollbar { width: 5px; }
        .trending-toc-scroll::-webkit-scrollbar-track { background: transparent; }
        .trending-toc-scroll::-webkit-scrollbar-thumb {
          background: rgba(169,50,38,0.42);
          border-radius: 999px;
        }
      `}</style>

      <nav aria-label="In this article" className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2.5 border-b border-border pb-3">
          <span className="h-px w-5 bg-primary" />
          <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-primary">In This Article</span>
        </div>

        <ol ref={listRef} className="trending-toc-scroll mt-3 flex flex-col gap-0.5">
          {SECTIONS.map((section, i) => (
            <li key={section.id} data-toc-id={section.id}>
              <button
                onClick={() => scrollTo(section.id)}
                className={`flex w-full items-start gap-2.5 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-primary/5 ${
                  activeId === section.id ? "bg-primary/10" : ""
                }`}
              >
                <span
                  className={`mt-px text-[10px] font-bold tabular-nums ${
                    activeId === section.id ? "text-primary" : "text-muted-foreground/50"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`text-[12.5px] leading-snug ${
                    activeId === section.id ? "font-semibold text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {section.label}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {/* Same trial card + share row the article sidebars use elsewhere. */}
      <BlogTrialCTA />
      <BlogShare
        url="https://callacy.com/us-iran-war-supply-chain-disruption-outbound-ai"
        title="US-Iran War Disrupts Global Supply Chains: How Outbound AI Keeps Businesses Connected to Customers"
      />
    </aside>
  );
}

/** Section heading with an oversized numeral, echoing the /trending ranks. */
function NumberedHeading({ n, id, children }: { n: number; id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mt-16 scroll-mt-24">
      <span className="block select-none text-5xl font-black leading-none tracking-tighter text-primary/25 sm:text-6xl">
        {String(n).padStart(2, "0")}
      </span>
      <span className="mt-3 block text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-3xl">
        {children}
      </span>
    </h2>
  );
}

const p = "mt-5 text-[17px] leading-[1.75] text-foreground/80";
const ul = "mt-6 space-y-4";
const li = "flex gap-3.5 text-[16px] leading-[1.7] text-foreground/80";
const bullet = <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />;
const strong = "font-bold text-foreground";
const link = "font-medium text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary";

export default function USIranWarSupplyChainDisruption() {
  useSEO({
    title: "US-Iran War Disrupts Global Supply Chains | Outbound AI",
    description:
      "The US-Iran war and Strait of Hormuz blockade are disrupting global supply chains and AI chip production. See how outbound AI keeps customers connected.",
    canonical: "https://callacy.com/us-iran-war-supply-chain-disruption-outbound-ai",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": "https://callacy.com/us-iran-war-supply-chain-disruption-outbound-ai",
            },
            headline:
              "US-Iran War Disrupts Global Supply Chains: How Outbound AI Keeps Businesses Connected to Customers",
            description:
              "The US-Iran war and Strait of Hormuz blockade are disrupting global supply chains and AI chip production. See how outbound AI keeps customers connected.",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: {
              "@type": "Organization",
              name: "Callacy",
              logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" },
            },
            datePublished: "2026-08-13",
            dateModified: "2026-08-13",
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <ReadingProgress />
      <PublicHeader />

      <div className="min-h-screen bg-background text-foreground">
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-neutral-950 text-white">
          {/* Grid texture */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          {/* Twin glows give the band depth without an image */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-primary/25 blur-3xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 left-1/4 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-4xl"
            >
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/40">
                  <li>
                    <Link href="/" className="transition-colors hover:text-white">Home</Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link href="/trending" className="transition-colors hover:text-white">Trending</Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li className="text-white/70">Supply Chain</li>
                </ol>
              </nav>

              {/* Badges */}
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-white">
                  <Flame className="h-3.5 w-3.5" />
                  #1 Trending
                </span>
                <span className="inline-flex items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                  Supply Chain
                </span>
              </div>

              <h1 className="mt-6 text-3xl font-extrabold uppercase leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                US-Iran War Disrupts Global Supply Chains: 
                <br className="hidden sm:block" /> How Outbound AI Keeps Businesses Connected to Customers
                <span className="text-primary">.</span>
              </h1>

              {/* <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
                How outbound AI keeps businesses connected to customers when the shipping lanes close.
              </p> */}

              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12.5px] font-medium text-white/40">
                <span className="font-bold text-white/70">Callacy</span>
                <span aria-hidden="true">·</span>
                <span>{PUBLISHED}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {READ_TIME} read
                </span>
              </div>
            </motion.div>

            {/* Key figures sit wholly inside the dark band — no overlap past its edge. */}
            <div className="relative mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-2xl shadow-black/30 sm:grid-cols-3">
              {KEY_STATS.map((stat) => (
                <div key={stat.label} className="bg-neutral-900 px-6 py-6">
                  <div className="text-3xl font-black tracking-tight text-primary sm:text-4xl">{stat.value}</div>
                  <div className="mt-1.5 text-[13px] leading-snug text-white/50">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Body + sticky contents rail ──────────────────────────────────── */}
        <div className="mx-auto flex max-w-7xl items-start gap-12 px-4 pb-20 pt-16 sm:px-6 lg:px-8">
          <article className="min-w-0 flex-1">
            <VideoEmbed
              videoId="tqqYUBQydqQ"
              title="US-Iran war and global supply chain disruption"
              className="mb-12"
            />

            <h2 className="mt-2 text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
              Introduction
            </h2>

            <p className={p}>
              The Strait of Hormuz has always been a strange kind of bottleneck. It's barely 21 miles wide
              at its narrowest point, yet roughly a fifth of the world's oil and a third of its seaborne LNG
              pass through it every single day. When the US-Iran war escalated in early 2026 and Iran moved
              to choke off traffic through the strait, that narrow stretch of water turned into the single
              biggest supply chain story of the year.
            </p>
            <p className={p}>
              What started as an energy crisis has spread into something far bigger. Shipping routes have
              been rerouted, chip factories on the other side of the world are rationing helium, and
              retailers are quietly warning customers that deliveries might slip. If your business ships
              products, sources components, or simply promises customers a delivery date, this war is
              already touching your operations whether you've noticed it yet or not.
            </p>

            {/* Quick answer callout */}
            <div className="mt-10 rounded-2xl border-l-4 border-primary bg-muted/50 p-6">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Quick Answer</div>
              <p className="mt-3 text-[16px] leading-relaxed text-foreground/80">
                The US-Iran war has closed off much of the Strait of Hormuz, a chokepoint carrying roughly a
                fifth of the world's oil and a third of its LNG. This has pushed up energy and freight costs,
                strained the helium, sulfur, and gallium supplies needed for AI chip manufacturing, and
                delayed pharmaceuticals, auto parts, and retail imports worldwide. To manage the fallout,
                many businesses are turning to outbound AI: voice and messaging agents that proactively
                notify customers about delays, answer questions at scale, and offer alternatives, helping
                companies stay responsive and retain customer trust while the disruption continues.
              </p>
            </div>

            {/* ── 1 ───────────────────────────────────────────────────────── */}
            <NumberedHeading n={1} id="hormuz">Why the Strait of Hormuz Matters So Much</NumberedHeading>
            <p className={p}>
              Iran sits on one side of the strait, Oman on the other, and in between runs a shipping lane so
              critical that analysts sometimes call it the world's most important choke point. Long before
              this war, roughly a quarter of <a href="https://www.eia.gov/outlooks/steo/report/global_oil.php" target="_blank" rel="noopener noreferrer" className={link}>global crude oil shipments</a> moved through it daily, along with a
              huge share of the world's liquefied natural gas.
            </p>
            <p className={p}>
              Once fighting broke out between the US, Israel, and Iran, traffic through the strait didn't
              just slow down. It collapsed. Some estimates put the drop in maritime traffic at close to 97
              percent during the worst weeks of the blockade. Iran reportedly seeded parts of the strait
              with sea mines, which made insurers and shipping companies unwilling to risk sending tankers
              through even when a window looked open.
            </p>
            <p className={p}>The knock-on effects hit almost immediately:</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span>Oil prices spiked, and countries that rely heavily on Gulf energy, including India, China, and Vietnam, scrambled to secure alternative supplies or ration what they had.</span></li>
              <li className={li}>{bullet}<span>Fuel for cargo ships reportedly doubled in price within six weeks of the conflict starting.</span></li>
              <li className={li}>{bullet}<span>Gasoline prices in the US climbed by more than a dollar a gallon in some regions.</span></li>
            </ul>
            <p className={p}>
              None of that stays contained to the energy sector for long. It flows straight into freight
              costs, manufacturing costs, and eventually the price tag on everyday goods.
            </p>

            {/* ── 2 ───────────────────────────────────────────────────────── */}
            <NumberedHeading n={2} id="chips">The Ripple Effect Nobody Saw Coming: AI Chips and Data Centers</NumberedHeading>
            <p className={p}>
              Here's the part of this story that surprised a lot of supply chain analysts: the war isn't
              just an oil problem. It's turned into a genuine threat to the AI industry, and the connection
              runs through some very unglamorous industrial materials.
            </p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><span className={strong}>Helium.</span> Qatar produces close to a third of the world's helium as a byproduct of its LNG operations, and helium is essential for semiconductor fabrication: it's used to cool silicon wafers and purge chambers during chip production. With the strait closed, helium shipments got stranded, and because liquid helium evaporated within about six weeks, that stranded supply couldn't just sit in storage waiting for the war to end. Chipmakers in Taiwan and South Korea, who together produce the overwhelming majority of the world's advanced chips and memory, found themselves watching their helium reserves shrink with no clear resupply timeline.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Sulfur, bromine, and gallium.</span> Sulfur, an essential input for copper refining, also moves through the strait in large volumes, and copper is the backbone of every data center's electrical infrastructure. Bromine, used in memory chip production, and gallium, critical for certain compound semiconductors, are facing similar pressure. Gulf petrochemical plants also supply photoresist polymers and other packaging materials used across chip manufacturing.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Taiwan's exposure.</span> Taiwan manufactures around 90 percent of the world's most advanced chips, imports almost all of its energy, and gets a large chunk of the fuel for its power grid from the Middle East. When the people running TSMC start monitoring a geopolitical conflict on the other side of the planet, that tells you how tightly interconnected modern manufacturing really is. A war fought over oil tankers has ended up threatening the hardware behind today's AI boom.</span></li>
            </ul>

            {/* ── 3 ───────────────────────────────────────────────────────── */}
            <NumberedHeading n={3} id="beyond">Beyond Chips: Pharmaceuticals, Autos, and Everyday Retail</NumberedHeading>
            <p className={p}>Semiconductors are just one thread in a much bigger tangle.</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><span className={strong}>Pharmaceuticals:</span> Ingredients that move through Gulf shipping lanes are facing delays, and industry groups are warning about potential drug shortages if the conflict drags on.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Automotive:</span> Automakers are dealing with a squeeze on automotive-grade aluminum after damage to major Gulf aluminum producers disrupted output that companies like Toyota, Nissan, BMW, and Hyundai depend on.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Retail:</span> US container ports are already tracking lower import volumes for the first half of 2026 compared with the previous year, as retailers pull back and reassess sourcing amid the uncertainty. Freight rates, still elevated from the earlier Red Sea shipping crisis, aren't expected to fall as quickly as previously forecast.</span></li>
            </ul>
            <p className={p}>
              According to research cited by <a href="https://www.gartner.com/reviews/market/supply-chain-strategy-planning-and-operations-consulting" target="_blank" rel="noopener noreferrer" className={link}>supply chain advisory firm Gartner</a>, roughly two-thirds of
              companies dealing with a disruption like this expect to lose revenue, and the average cost of
              serving customers tends to jump by around 40 percent once a crisis like this sets in. That's
              not a one-off cost. It's a sustained hit to margins that keeps compounding the longer shipping
              routes stay scrambled.
            </p>

            {/* ── 4 ───────────────────────────────────────────────────────── */}
            <NumberedHeading n={4} id="trust">The Quiet Crisis: What Happens to Customer Trust</NumberedHeading>
            <p className={p}>
              Every one of these disruptions eventually becomes a customer-facing problem. A delayed
              shipment, a component shortage, a price increase, a longer-than-usual wait time on a support
              call: customers feel the war even if they never hear the words "Strait of Hormuz." And this is
              where a lot of businesses are struggling right now, not because they lack inventory or
              alternative suppliers, but because they can't communicate fast enough or personally enough
              with everyone who's affected.
            </p>
            <p className={p}>
              Traditional customer service teams simply weren't built for this kind of surge. When thousands of orders need a delay notice
              on the same day, when a support line gets flooded with "where's my order" calls, or when a
              business needs to explain a sudden price change to an entire customer base at once, human
              teams get buried. Customers don't stay patient for long when they feel like they're being left
              in the dark, and in a competitive market, silence during a crisis is often what pushes someone
              to a competitor.
            </p>

            {/* Inline CTA */}
            <div className="relative mt-12 overflow-hidden rounded-2xl border border-primary/25 bg-primary px-7 py-8 text-white">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl"
              />
              <p className="relative text-lg font-bold leading-snug">
                🚀 Keep every customer in the loop, even when supply chains aren't.
              </p>
              <p className="relative mt-3 text-[15px] leading-relaxed text-white/80">
                Callacy turns crisis-mode chaos into calm, proactive customer conversations: automated delay
                updates, 24/7 multilingual support, and personalized alternatives, all without overloading
                your team. Try Callacy free for 30 days, no credit card required.
              </p>
              <div className="relative mt-6 flex justify-center">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-bold text-primary transition hover:bg-white/90"
                >
                  Start Your Free Trial
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* ── 5 ───────────────────────────────────────────────────────── */}
            <NumberedHeading n={5} id="outbound-ai">How Outbound AI Is Helping Businesses Stay Connected</NumberedHeading>
            <p className={p}>
              This is exactly the gap that outbound AI has stepped into over the past year, and it's
              becoming one of the more practical tools businesses have for managing a crisis like this one.
            </p>
            <p className={p}>
              <Link href="/blog/ai-outbound-calling-software-agent-software" className={link}>Outbound AI</Link>{" "}
              refers to AI-driven voice and messaging agents that a business uses to proactively reach out to
              customers, rather than waiting for customers to call in. Instead of a support team scrambling
              to return hundreds of calls about delayed shipments, an{" "}
              <Link href="/solutions/ai-custom-agents" className={link}>AI agent can call</Link>, text, or email
              every affected customer within hours, explain the situation in plain language, and offer real
              options: a revised delivery date, a discount, or an alternative product.
            </p>
            <p className={p}>A few ways this is playing out in practice:</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><span className={strong}>Proactive delay notifications.</span> Rather than customers finding out their order is late by checking a tracking page that hasn't updated, AI agents are reaching out ahead of time with an honest update and a new estimated date. That single shift, from reactive to proactive, does a lot to preserve trust even when the news itself isn't great.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Handling volume spikes without long hold times.</span> When a shortage hits and thousands of customers call in at once asking the same handful of questions, AI voice agents can answer immediately, in a natural, non-robotic tone, and escalate only the genuinely complex cases to a human. That keeps wait times manageable even during a surge that would otherwise overwhelm a support desk.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Multilingual, round-the-clock coverage.</span> A supply chain disruption doesn't respect time zones. Outbound AI tools can hold conversations in dozens of languages and operate continuously, which matters enormously for businesses with customers spread across different regions dealing with different local effects of the same crisis.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Personalized alternatives instead of generic apologies.</span> Good outbound AI systems pull from a business's own customer and inventory data, so instead of a blanket "we're experiencing delays" message, a customer might hear that a specific substitute product is in stock and ready to ship today. That kind of specificity is what actually keeps people from abandoning an order.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Freeing up human teams for the hard problems.</span> <Link href="/blog/inbound-call-handling-strategies-better-customer-service" className={link}>AI handling routine</Link> updates and FAQs means the people on a support team can spend their time on the customers who need real judgment calls: refunds, complex logistics issues, or relationship management with major accounts.</span></li>
            </ul>
            <p className={p}>
              None of this fixes the underlying problem. Outbound AI can't reopen the Strait of Hormuz or
              manufacture more helium. What it does is buy businesses something just as valuable during a
              crisis: the ability to stay transparent and responsive at a scale human teams can't match on
              their own, which is often what determines whether a customer sticks around until things
              stabilize.
            </p>

            {/* ── 6 ───────────────────────────────────────────────────────── */}
            <NumberedHeading n={6} id="actions">What Businesses Should Be Doing Right Now</NumberedHeading>
            <p className={p}>
              A few practical steps are worth prioritizing while this conflict remains unresolved:
            </p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><span className={strong}>Map your exposure.</span> Identify which suppliers, components, or shipping lanes in your supply chain run anywhere near the Gulf region, directly or several tiers back in your sourcing.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Build a communication plan before you need it.</span> Waiting until customers are already frustrated is too late. Set up templates and workflows for delay notifications, substitute product offers, and pricing changes now.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Diversify where it's realistic.</span> Even partial diversification of suppliers or shipping routes reduces how hard a single chokepoint disruption can hit you.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Invest in the tools that scale communication.</span> Whether that's outbound AI, better CRM automation, or simply a clearer escalation process, the businesses weathering this crisis best are the ones who can talk to every affected customer without burning out their team.</span></li>
            </ul>

            {/* ── Closing ─────────────────────────────────────────────────── */}
            <div id="bigger-picture" className="mt-16 scroll-mt-24 border-t-2 border-primary pt-8">
              <h2 className="text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">The Bigger Picture</h2>
              <p className={p}>
                The US-Iran war has made something uncomfortably clear: modern supply chains, including the
                ones powering the AI boom itself, run through a small number of physical chokepoints that
                most businesses never think about until they close. Energy, semiconductors, pharmaceuticals,
                and everyday retail goods are all tangled together through the same handful of shipping
                lanes and industrial inputs.
              </p>
              <p className={p}>
                Nobody can predict exactly how long this conflict or its economic aftershocks will last.
                What businesses can control is how well they keep their customers informed while it plays
                out. The companies that lean into proactive, AI-supported communication right now, with
                tools like Callacy, are the ones most likely to keep
                their customers' trust intact once the strait reopens and the supply chain map starts
                looking normal again.
              </p>
            </div>

            <Link
              href="/trending"
              className="mt-14 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-primary hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Trending
            </Link>
          </article>

          <ContentsRail />
        </div>

        {/* ── Closing band ─────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-neutral-950 py-20 text-white">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
            <h2 className="text-2xl font-extrabold uppercase tracking-tight sm:text-4xl">
              Keep customers informed, whatever the supply chain does
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/60">
              Try Callacy free for 30 days, no credit card required.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:opacity-90"
            >
              Start Your Free Trial
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <PublicFooter />
      </div>
    </>
  );
}
