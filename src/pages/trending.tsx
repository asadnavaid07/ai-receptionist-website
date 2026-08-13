import type { ReactNode } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { ArrowUpRight, Flame, Clock, TrendingUp } from "lucide-react";
import { useSEO } from "@/lib/seo";

/**
 * /trending — an editorial rundown of the articles drawing the most attention.
 *
 * Everything renders from TRENDING_ARTICLES below, in order: index 0 becomes
 * the large featured slot, the next six fill the card grid, and anything after
 * that falls into the compact "Also rising" list. Add or remove entries and
 * the layout redistributes on its own.
 *
 * Cards here are deliberately image-free and typography-led — the rank numeral
 * carries the visual weight — so the page never reads as a copy of the /blog
 * listing and needs no artwork to look finished.
 */

export type TrendingArticle = {
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  /** Display date — free text, e.g. "August 13, 2026". */
  date: string;
  /** Internal route. Omit while the entry is still a placeholder; the card
   *  then renders inert instead of linking somewhere that doesn't exist. */
  href?: string;
};

/* ------------------------------------------------------------------------ *
 * DUMMY CONTENT — placeholders only, so the layout can be reviewed.
 * Replace each entry with a real article and add its `href` to make the card
 * clickable. Order in this array is the ranking shown on the page.
 * ------------------------------------------------------------------------ */
const TRENDING_ARTICLES: TrendingArticle[] = [
  {
    title: "US-Iran War Disrupts Global Supply Chains: How Outbound AI Keeps Businesses Connected",
    excerpt:
      "The Strait of Hormuz blockade has rippled from oil tankers into AI chip production, pharmaceuticals, and everyday retail. Here's what it means for your customers.",
    category: "Supply Chain",
    readTime: "11 min",
    date: "August 13, 2026",
    href: "/us-iran-war-supply-chain-disruption-outbound-ai",
  },
  {
    title: "Rising Fuel Prices from the Iran War: How AI Receptionists Reduce Staffing Overhead",
    excerpt:
      "Fuel costs are squeezing small business budgets. Here's how AI receptionists cut staffing overhead while keeping every call answered.",
    category: "Costs",
    readTime: "9 min",
    date: "August 13, 2026",
    href: "/rising-fuel-prices-iran-war-ai-receptionists",
  },
  {
    title: "Third Trending Article Headline",
    excerpt: "Short supporting line that previews what the article covers.",
    category: "Category",
    readTime: "14 min",
    date: "August 11, 2026",
  },
  {
    title: "Fourth Trending Article Headline",
    excerpt: "Short supporting line that previews what the article covers.",
    category: "Category",
    readTime: "7 min",
    date: "August 10, 2026",
  },
  {
    title: "Fifth Trending Article Headline",
    excerpt: "Short supporting line that previews what the article covers.",
    category: "Category",
    readTime: "11 min",
    date: "August 9, 2026",
  },
  {
    title: "Sixth Trending Article Headline",
    excerpt: "Short supporting line that previews what the article covers.",
    category: "Category",
    readTime: "16 min",
    date: "August 8, 2026",
  },
  {
    title: "Seventh Trending Article Headline",
    excerpt: "Short supporting line that previews what the article covers.",
    category: "Category",
    readTime: "8 min",
    date: "August 7, 2026",
  },
  {
    title: "Eighth Trending Article Headline",
    excerpt: "Short supporting line that previews what the article covers.",
    category: "Category",
    readTime: "10 min",
    date: "August 6, 2026",
  },
];

const [featured, ...rest] = TRENDING_ARTICLES;
const gridArticles = rest.slice(0, 6);
const listArticles = rest.slice(6);

/**
 * Links only when the entry has a destination, so placeholder cards stay inert
 * rather than pointing at a route that doesn't exist yet.
 */
function CardShell({
  href,
  className,
  children,
}: {
  href?: string;
  className: string;
  children: ReactNode;
}) {
  if (!href) return <div className={className}>{children}</div>;
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function MetaRow({ category, readTime, date }: Pick<TrendingArticle, "category" | "readTime" | "date">) {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium text-muted-foreground">
      <span className="rounded bg-primary/10 px-2 py-0.5 font-bold uppercase tracking-wider text-primary">
        {category}
      </span>
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3 w-3" />
        {readTime}
      </span>
      <span aria-hidden="true">·</span>
      <span>{date}</span>
    </div>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-primary" />
      <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">{children}</h2>
      <span aria-hidden="true" className="h-px flex-1 bg-border" />
    </div>
  );
}

export default function Trending() {
  useSEO({
    title: "Trending on Callacy | Most-Read Guides Right Now",
    description:
      "The Callacy guides drawing the most attention right now — AI phone answering, call automation, and voice AI for growing businesses.",
    canonical: "https://callacy.com/trending",
  });

  return (
    <>
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        {/* ── Hero: full-bleed dark band ───────────────────────────────────── */}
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
            className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/25 blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-36 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <div className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-3 py-1.5">
                <Flame className="h-3.5 w-3.5 text-primary" />
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">Trending Now</span>
              </div>

              <h1 className="mt-7 max-w-4xl text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
                What everyone's
                <br />
                reading
                <span className="text-primary">.</span>
              </h1>

              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/60">
                The guides drawing the most attention across Callacy this week, ranked.
              </p>
            </motion.div>
          </div>
        </section>

        <main className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
          {TRENDING_ARTICLES.length === 0 ? (
            <p className="py-32 text-center text-sm text-muted-foreground">
              Nothing trending just yet — check back soon.
            </p>
          ) : (
            <>
              {/* ── Featured: oversized numeral beside the copy ────────────── */}
              <section className="-mt-14">
                <CardShell
                  href={featured.href}
                  className="group relative grid overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-xl shadow-black/5 transition-all hover:-translate-y-1 hover:border-primary/40 sm:p-12 lg:grid-cols-[auto_1fr] lg:gap-12"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
                  />

                  {/* The rank does the work an image would normally do. */}
                  <span className="relative select-none text-6xl font-black leading-none tracking-tighter text-primary sm:text-8xl lg:text-[9rem]">
                    01
                  </span>

                  <div className="relative mt-6 flex flex-col justify-center lg:mt-0">
                    <MetaRow category={featured.category} readTime={featured.readTime} date={featured.date} />
                    <h2 className="mt-4 max-w-2xl text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                      {featured.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                      {featured.excerpt}
                    </p>
                    <span className="mt-7 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-widest text-primary">
                      Read the guide
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </CardShell>
              </section>

              {/* ── Grid: typographic cards, ranks 2+ ─────────────────────── */}
              {gridArticles.length > 0 && (
                <section className="mt-16">
                  <SectionLabel>Also Trending</SectionLabel>

                  <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {gridArticles.map((article, i) => (
                      <CardShell
                        key={article.title}
                        href={article.href}
                        className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-black/5"
                      >
                        {/* Left accent wipes in on hover, standing in for artwork. */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-primary transition-transform duration-300 group-hover:scale-y-100"
                        />

                        <div className="flex items-start justify-between gap-4">
                          <span className="select-none text-4xl font-black leading-none tracking-tighter text-muted-foreground/25 transition-colors group-hover:text-primary/70">
                            {String(i + 2).padStart(2, "0")}
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                        </div>

                        <h3 className="mt-5 line-clamp-2 text-[17px] font-bold leading-snug tracking-tight">
                          {article.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                          {article.excerpt}
                        </p>

                        <div className="mt-auto pt-5">
                          <MetaRow category={article.category} readTime={article.readTime} date={article.date} />
                        </div>
                      </CardShell>
                    ))}
                  </div>
                </section>
              )}

              {/* ── Overflow: compact numbered rows ────────────────────────── */}
              {listArticles.length > 0 && (
                <section className="mt-16">
                  <SectionLabel>Also Rising</SectionLabel>

                  <ol className="mt-6 border-t border-border">
                    {listArticles.map((article, i) => (
                      <li key={article.title}>
                        <CardShell
                          href={article.href}
                          className="group flex items-center gap-5 border-b border-border py-4 transition-colors hover:bg-muted/50"
                        >
                          <span className="w-10 shrink-0 select-none text-xl font-black tabular-nums text-muted-foreground/35 transition-colors group-hover:text-primary">
                            {String(gridArticles.length + i + 2).padStart(2, "0")}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[15px] font-bold tracking-tight">
                              {article.title}
                            </span>
                            <span className="mt-1.5 block">
                              <MetaRow
                                category={article.category}
                                readTime={article.readTime}
                                date={article.date}
                              />
                            </span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                        </CardShell>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
            </>
          )}
        </main>

        {/* ── Closing band ─────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-neutral-950 py-20 text-white">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
            <TrendingUp className="mx-auto h-7 w-7 text-primary" />
            <h2 className="mt-5 text-2xl font-extrabold uppercase tracking-tight sm:text-4xl">
              Stop losing jobs to a ringing phone
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/60">
              Callacy answers every call, books the appointment, and keeps the record straight from
              the first ring.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:opacity-90"
            >
              Get Started with Callacy
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <PublicFooter />
      </div>
    </>
  );
}
