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
 * Trending article: rising fuel prices and AI receptionist overhead.
 *
 * Shares the trending-article layout with the other posts in this folder —
 * dark hero band, oversized section numerals, sticky contents rail — rather
 * than the blog template.
 */

const SECTIONS = [
  { id: "fuel-prices", label: "How the Iran war pushed fuel prices higher" },
  { id: "small-business", label: "Why small businesses are hit harder than large ones" },
  { id: "staffing", label: "The staffing squeeze nobody is talking about" },
  { id: "what-is", label: "What an AI receptionist actually does" },
  { id: "cost", label: "The real cost comparison: AI receptionist vs. human hire" },
  { id: "savings", label: "How businesses are using the savings to stay afloat" },
  { id: "bigger-picture", label: "The bigger picture" },
];

const KEY_STATS = [
  { value: "+48¢", label: "Jump in average US petrol prices in week one" },
  { value: "6–10%", label: "Share of small business revenue now going to fuel" },
  { value: "90%+", label: "Overhead cut vs. a full-time front-desk hire" },
];

const COST_ROWS = [
  ["In-house receptionist", "$50,000 – $60,000 / yr", "~40 hrs a week"],
  ["Live answering service", "$6,600 – $18,000 / yr", "Varies by plan"],
  ["AI receptionist", "$600 – $3,600 / yr", "All 8,760 hrs a year"],
];

const PUBLISHED = "August 13, 2026";
const READ_TIME = "9 min";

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

      <BlogTrialCTA />
      <BlogShare
        url="https://callacy.com/rising-fuel-prices-iran-war-ai-receptionists"
        title="Rising Fuel Prices from the Iran War: How AI Receptionists Reduce Staffing Overhead"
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

export default function RisingFuelPricesIranWarAIReceptionists() {
  useSEO({
    title: "Rising Fuel Prices from Iran War: AI Receptionists Cut Costs",
    description:
      "Fuel prices from the Iran war are squeezing small business budgets. See how AI receptionists cut staffing overhead while keeping every call answered.",
    canonical: "https://callacy.com/rising-fuel-prices-iran-war-ai-receptionists",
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
              "@id": "https://callacy.com/rising-fuel-prices-iran-war-ai-receptionists",
            },
            headline: "Rising Fuel Prices from the Iran War: How AI Receptionists Reduce Staffing Overhead",
            description:
              "Fuel prices from the Iran war are squeezing small business budgets. See how AI receptionists cut staffing overhead while keeping every call answered.",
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
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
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
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/40">
                  <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href="/trending" className="transition-colors hover:text-white">Trending</Link></li>
                  <li aria-hidden="true">/</li>
                  <li className="text-white/70">Costs</li>
                </ol>
              </nav>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-white">
                  <Flame className="h-3.5 w-3.5" />
                  Trending
                </span>
                <span className="inline-flex items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                  Costs
                </span>
              </div>

              <h1 className="mt-6 text-3xl font-extrabold uppercase leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                Rising Fuel Prices from the Iran War: 
                 How AI Receptionists Reduce Staffing Overhead
                <span className="text-primary">.</span>
              </h1>

             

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
              videoId="XGwyFVCIOVs"
              title="Rising fuel prices and small business staffing costs"
              className="mb-12"
            />

            <h2 className="mt-2 text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
              Introduction
            </h2>

            <p className="mt-5 text-xl leading-[1.65] text-foreground">
              Gas station prices are the most visible sign of the Iran war's economic fallout, but for small
              business owners, the real damage is showing up somewhere less obvious: the payroll and
              operations budget. As fuel costs climb and every other line item gets squeezed along with
              them, business owners who once thought about staffing decisions once a quarter are now
              rethinking them every week.
            </p>
            <p className={p}>
              This is pushing a lot of companies toward a solution that has nothing to do with oil at all.
              AI receptionists, tools that answer calls, book appointments, and handle routine customer
              questions without a human on the line, are becoming one of the fastest ways businesses are
              cutting fixed costs while fuel prices stay high.
            </p>

            {/* Quick answer callout */}
            <div className="mt-10 rounded-2xl border-l-4 border-primary bg-muted/50 p-6">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Quick Answer</div>
              <p className="mt-3 text-[16px] leading-relaxed text-foreground/80">
                The US-Iran war and the closure of the Strait of Hormuz have pushed US gasoline prices up by
                roughly a dollar a gallon and driven diesel and jet fuel surcharges across shipping and
                logistics. Small businesses, which cannot pass these costs along as easily as large
                corporations, are seeing fuel eat up 6 to 10 percent of revenue instead of the usual 3 to 5
                percent. To protect margins without cutting service quality, many are turning to AI
                receptionists, which cost a fraction of a full-time front-desk hire, answer calls 24/7, and
                reduce the staffing overhead needed to keep the business responsive.
              </p>
            </div>

            {/* ── 1 ───────────────────────────────────────────────────────── */}
            <NumberedHeading n={1} id="fuel-prices">How the Iran War Pushed Fuel Prices Higher</NumberedHeading>
            <p className={p}>
              When the US and Israel struck Iran in early 2026, shipping through the{" "}
              <a
                href="https://www.nytimes.com/2026/08/10/world/middleeast/iran-strait-of-hormuz-us-oman-talks.html"
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                Strait of Hormuz effectively shut down
              </a>
              , pulling roughly a fifth of the world's oil and gas supply off the market
              almost overnight. Oil prices are set globally, so a supply shock of that size doesn't stay
              contained to one region. Within the first week of the strikes, average US gasoline prices
              jumped by close to 48 cents a gallon, and by spring the national average had climbed above $4 a
              gallon for the first time in years.
            </p>
            <p className={p}>
              Diesel and jet fuel moved even faster. Surging diesel costs pushed FedEx Ground's fuel
              surcharge to over 21 percent, and Amazon and JetBlue both added their own surcharges within
              weeks of the conflict starting. Economists tracking the fallout estimate the war has already
              cost American households and businesses tens of billions of dollars in additional fuel
              spending, with the average household paying several hundred dollars more so far in 2026 alone.
            </p>
            <p className={p}>
              Inflation followed close behind. The annual US inflation rate jumped to 3.3 percent in March
              2026, its highest level in nearly two years, driven largely by energy costs tied to the war.
              Because gasoline and diesel touch nearly everything, commuting, deliveries, heating,
              manufacturing, higher fuel prices work their way into the price of groceries, retail goods, and
              services within a matter of weeks.
            </p>

            {/* ── 2 ───────────────────────────────────────────────────────── */}
            <NumberedHeading n={2} id="small-business">Why Small Businesses Are Hit Harder Than Large Ones</NumberedHeading>
            <p className={p}>
              Large corporations have tools that small businesses simply don't. Amazon can add a fuel
              surcharge to shipping. Airlines can add one to tickets. Big retailers can renegotiate freight
              contracts or absorb short-term losses while they wait out a price spike.
            </p>
            <p className={p}>
              Most small businesses can't do any of that. A moving company in Tampa reported that fuel, which
              historically ate up 3 to 5 percent of revenue, has doubled to 6 to 10 percent since the war
              started, and the owner still doesn't feel he can raise prices without losing customers to
              competitors. A <Link href="/industries/healthcare" className={link}>healthcare clinic network</Link> described the same dynamic: fuel costs push up supply
              delivery fees and equipment servicing costs, and clinics absorb those costs before they ever
              reach the customer, because raising prices abruptly tends to push clients away faster than the
              cost increase itself hurts the business.
            </p>
            <p className={p}>
              That's the trap small businesses are caught in right now. Costs are rising in real time, but
              pricing power hasn't caught up, and margins that were already thin from a year of tariff
              pressure are getting squeezed from both directions at once.
            </p>

            {/* ── 3 ───────────────────────────────────────────────────────── */}
            <NumberedHeading n={3} id="staffing">The Staffing Squeeze Nobody Is Talking About</NumberedHeading>
            <p className={p}>
              When fuel and materials costs eat into margins, the next place business owners look to cut is
              almost always labor, because it's usually the single largest controllable expense on the books.
              A fully loaded in-house receptionist costs a small business somewhere between $50,000 and
              $60,000 a year once salary, payroll taxes, benefits, training, and turnover are factored in.
              That's a fixed cost that doesn't flex when fuel prices spike, when call volume drops during a
              slow week, or when the business needs to redirect cash toward keeping trucks fueled and
              supplies stocked.
            </p>
            <p className={p}>
              The problem is that cutting front-desk or phone-answering staff isn't free either. Missed calls
              mean missed bookings, missed leads, and frustrated customers who call a competitor instead. One
              contractor cited in recent industry data missed 47 calls in a single stretch and lost an
              estimated $150,000 in business as a result. For a small business already fighting to protect
              margins from rising fuel costs, losing revenue because nobody could answer the phone is the
              worst possible outcome.
            </p>
            <p className={p}>
              This is exactly the bind driving so many business owners toward AI receptionists right now.
              They need to cut fixed staffing costs without losing the ability to answer every call.
            </p>

            {/* ── 4 ───────────────────────────────────────────────────────── */}
            <NumberedHeading n={4} id="what-is">What an AI Receptionist Actually Does</NumberedHeading>
            <p className={p}>
              An <Link href="/solutions/ai-receptionist" className={link}>AI receptionist</Link> is a
              voice-based system that answers incoming calls the way a{" "}
              <Link href="/" className={link}>trained front-desk</Link> employee would. It can greet callers
              naturally, answer common questions, schedule and{" "}
              <Link href="/solutions/ai-appointment-booking" className={link}>confirm appointments</Link>,
              qualify leads, route urgent calls to the right person, and follow up
              with anyone it can't fully resolve on its own. Unlike an old-style phone tree, it holds a real,
              natural-sounding conversation rather than forcing callers through a menu of button presses.
            </p>
            <p className={p}>
              For customer-facing businesses like clinics, salons, law firms, home service companies, and
              contractors, this covers the bulk of daily call volume. A three-location dental practice
              handling around 400 calls a month would traditionally need at least one full-time receptionist
              just to keep up. An AI receptionist absorbs that same volume without adding headcount, and it
              does it at any hour, including evenings and weekends when a huge share of missed calls tend to
              happen.
            </p>
            <p className={p}>
              Because it never takes a lunch break, never calls in sick, and never needs holiday coverage, an
              AI receptionist closes exactly the kind of coverage gaps that{" "}
              <Link href="/blog/best-ai-receptionist-small-business-in-2026" className={link}>cost small businesses</Link>{" "}
              leads and revenue in the first place.
            </p>

            {/* ── 5 ───────────────────────────────────────────────────────── */}
            <NumberedHeading n={5} id="cost">The Real Cost Comparison: AI Receptionist vs. Human Hire</NumberedHeading>
            <p className={p}>
              The numbers make the case on their own. A fully loaded in-house receptionist typically runs
              $50,000 to $60,000 a year. A live answering service, where a remote human still answers on your
              behalf, usually costs $6,600 to $18,000 a year for a business handling a few hundred calls a
              month. A capable AI receptionist, by comparison, typically runs $600 to $3,600 a year, roughly
              $30 to $300 a month, and covers all 8,760 hours in a year rather than the standard 40-hour work
              week a single employee provides.
            </p>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full min-w-[560px] border-collapse">
                <thead>
                  <tr>
                    <th className="border-b border-border p-4 text-left text-[13px] font-bold uppercase tracking-wide text-muted-foreground">Option</th>
                    <th className="border-b border-border p-4 text-left text-[13px] font-bold uppercase tracking-wide text-muted-foreground">Typical annual cost</th>
                    <th className="border-b border-border p-4 text-left text-[13px] font-bold uppercase tracking-wide text-muted-foreground">Coverage</th>
                  </tr>
                </thead>
                <tbody>
                  {COST_ROWS.map((row) => (
                    <tr key={row[0]}>
                      <td className="border-b border-border/50 p-4 text-[14.5px] font-bold text-foreground">{row[0]}</td>
                      <td className="border-b border-border/50 p-4 text-[14.5px] text-muted-foreground">{row[1]}</td>
                      <td className="border-b border-border/50 p-4 text-[14.5px] text-muted-foreground">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className={p}>
              That works out to a 90 percent or greater reduction in overhead compared with a full-time hire,
              while actually expanding coverage rather than shrinking it. Industry estimates put typical
              overhead savings from switching to an AI receptionist somewhere between 40 and 60 percent even
              after accounting for software costs, training time, and occasional human escalation. For most
              small businesses, the system pays for itself the first time it captures a single appointment or
              job that would otherwise have gone to voicemail.
            </p>

            {/* ── 6 ───────────────────────────────────────────────────────── */}
            <NumberedHeading n={6} id="savings">How Businesses Are Using the Savings to Stay Afloat</NumberedHeading>
            <p className={p}>
              The businesses handling this fuel price spike best aren't the ones cutting corners on customer
              service. They're the ones freeing up cash by automating the parts of the operation that don't
              need a human touch, and putting that cash toward the parts of the business that do: fuel,
              materials, drivers, and technicians who actually deliver the service customers are paying for.
            </p>
            <p className={p}>A few practical ways this is playing out:</p>
            <ul className={ul}>
              <li className={li}>{bullet}<span><span className={strong}>Redirecting payroll savings toward fuel and logistics.</span> Every dollar not spent on front-desk salary and benefits is a dollar available to absorb rising diesel and delivery costs without raising prices on customers.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Keeping response times fast during a volatile market.</span> When customers are more price-sensitive and more likely to shop around, a business that answers instantly, day or night, holds onto more leads than one leaving callers to voicemail.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Scaling without adding headcount.</span> As call volume grows or as a business expands locations, an AI receptionist absorbs the extra load without the six-week hiring and training cycle a new employee requires.</span></li>
              <li className={li}>{bullet}<span><span className={strong}>Keeping pricing predictable and visible.</span> Businesses that held pricing steady and communicated clearly through the first quarter of the fuel crisis retained more customers than those that delayed and then raised prices all at once. Fast, consistent phone communication is part of that trust-building.</span></li>
            </ul>

            {/* Inline CTA */}
            <div className="relative mt-12 overflow-hidden rounded-2xl border border-primary/25 bg-primary px-7 py-8 text-white">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl"
              />
              <p className="relative text-lg font-bold leading-snug">
                📞 Cut staffing costs without losing a single call.
              </p>
              <p className="relative mt-3 text-[15px] leading-relaxed text-white/80">
                Callacy answers every call, books appointments, and handles routine questions 24/7, at a
                fraction of what a full-time receptionist costs. Protect your margins while fuel prices stay
                high. Try Callacy free for 30 days, no credit card required.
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

            {/* ── Closing ─────────────────────────────────────────────────── */}
            <div id="bigger-picture" className="mt-16 scroll-mt-24 border-t-2 border-primary pt-8">
              <h2 className="text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">The Bigger Picture</h2>
              <p className={p}>
                Fuel prices tied to the Iran war are not something any individual business can control, and
                nobody can say with certainty how long they'll stay elevated. What is within a business
                owner's control is how efficiently the rest of the operation runs while fuel and materials
                costs stay high. Cutting a $50,000 fixed staffing cost down to a few hundred dollars a month,
                without losing a single call or missing a single lead, is one of the few levers small
                businesses can pull right now that improves the bottom line immediately rather than months
                down the line.
              </p>
              <p className={p}>
                The companies coming out of this fuel price shock in the strongest position are the ones
                treating tools like AI receptionists not as a cost-cutting gimmick, but as a way to protect
                both margins and customer relationships at the same time.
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
              Protect your margins while fuel prices stay high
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
