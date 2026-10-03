import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { ArrowRight, Newspaper, Search } from "lucide-react";
import { useSEO } from "@/lib/seo";
import { blogPosts } from "@/data/blog-posts";
import BlogPostCard from "@/components/blog/BlogPostCard";
import { BlogCardSkeletons } from "@/components/blog/BlogSkeletons";
import { listAllBlogs, blogPath, FALLBACK_BLOG_IMAGE, type BlogSummary } from "@/lib/blogApi";

/** Category shown on cards for SEO Automation API articles. */
const API_CATEGORY = "Blog";

/** Category chips, "All" first then each real category in post order. */
const CATEGORIES = ["All", ...Array.from(new Set(blogPosts.map((p) => p.category)))];

/**
 * /blog — the full article listing.
 *
 * Shows every post in one flat grid, filterable by category chip and search.
 * /resources presents the same catalogue grouped by industry and content type;
 * this page is the complete index.
 */
export default function BlogIndex() {
  useSEO({
    title: "Blog | AI Receptionist & Voice AI Insights | Callacy",
    description:
      "Every Callacy article in one place — AI phone answering, call automation, industry guides and platform comparisons for growing businesses.",
    canonical: "https://callacy.com/blog",
  });

  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [apiArticles, setApiArticles] = useState<BlogSummary[]>([]);
  const [apiLoading, setApiLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    listAllBlogs("")
      .then((articles) => { if (!cancelled) setApiArticles(articles); })
      .catch(() => { /* API down: the static catalogue still renders */ })
      .finally(() => { if (!cancelled) setApiLoading(false); });
    return () => { cancelled = true; };
  }, []);

  // API articles (newest first) sit above the hand-written catalogue. A slug
  // that already exists as a static page keeps its static entry.
  const staticSlugs = new Set(blogPosts.map((p) => p.slug));
  const apiPosts = apiArticles
    .map((a) => ({ ...a, href: `${blogPath("")}/${a.slug}` }))
    .filter((a) => !staticSlugs.has(a.href));

  const categoryCount = CATEGORIES.length - 1; // exclude "All"

  const q = query.trim().toLowerCase();
  // Newest first, using the publish date each post's page declares.
  const filteredPosts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date)).filter((p) => {
    const catOk = category === "All" || p.category === category;
    const queryOk =
      q === "" ||
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q);
    return catOk && queryOk;
  });
  const filteredApiPosts = apiPosts.filter((a) => {
    const catOk = category === "All" || category === API_CATEGORY;
    const queryOk =
      q === "" ||
      a.title.toLowerCase().includes(q) ||
      (a.excerpt ?? "").toLowerCase().includes(q);
    return catOk && queryOk;
  });
  const resultCount = filteredApiPosts.length + filteredPosts.length;

  return (
    <>
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        {/* pt clears the h-20 fixed nav */}
        <main className="mx-auto max-w-7xl px-6 pb-24 pt-32 lg:px-8">
          {/* ── Hero ───────────────────────────────────────────────────────── */}
          <div className="relative isolate">
            {/* Ambient wash, clipped to the hero so the negative offsets can't
                push the page into horizontal scroll. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute -top-16 left-1/3 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />
              <div className="absolute -right-16 top-0 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Every Article
                </span>
              </div>

              <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                The Callacy{" "}
                <span className="bg-gradient-to-r from-primary via-rose-500 to-pink-500 bg-clip-text text-transparent">
                  Blog
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Expert insights on AI voice automation, call handling strategies, and building
                the future of business communication.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <div className="flex items-baseline gap-2 rounded-2xl border border-border/70 bg-card/50 px-4 py-2.5 backdrop-blur-sm">
                  <span className="font-serif text-2xl font-semibold tabular-nums">
                    {blogPosts.length + apiPosts.length}
                  </span>
                  <span className="text-xs text-muted-foreground">Articles</span>
                </div>
                <div className="flex items-baseline gap-2 rounded-2xl border border-border/70 bg-card/50 px-4 py-2.5 backdrop-blur-sm">
                  <span className="font-serif text-2xl font-semibold tabular-nums">
                    {categoryCount}
                  </span>
                  <span className="text-xs text-muted-foreground">Categories</span>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-border/70 bg-card/50 px-4 py-2.5 backdrop-blur-sm">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-xs text-muted-foreground">Updated weekly</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── Filter bar: search + category chips ─────────────────────────── */}
          <section className="mt-14">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Category chips */}
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    aria-pressed={category === cat}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      category === cat
                        ? "bg-primary text-white shadow-sm"
                        : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search */}
              <label className="relative block w-full lg:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles..."
                  className="w-full rounded-xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
                />
              </label>
            </div>
          </section>

          {/* ── Articles ───────────────────────────────────────────────────── */}
          <section className="mt-8">
            <div className="mb-5 flex items-baseline gap-3">
              <h2 className="whitespace-nowrap font-serif text-lg font-semibold tracking-tight">
                {category === "All" ? "All Articles" : category}
              </h2>
              <span className="whitespace-nowrap text-xs text-muted-foreground">
                {resultCount} {resultCount === 1 ? "guide" : "guides"}
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-border/70" />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {/* API articles land at the top of the grid, so hold their place while they load. */}
              {apiLoading && category === "All" && q === "" && <BlogCardSkeletons />}
              {filteredApiPosts.map((a) => (
                <BlogPostCard
                  key={a.href}
                  slug={a.href}
                  title={a.title}
                  excerpt={a.excerpt ?? a.meta.description}
                  category={API_CATEGORY}
                  date={a.publishedAt.slice(0, 10)}
                  icon={Newspaper}
                  color="from-rose-500 to-red-600"
                  image={a.image?.url ?? FALLBACK_BLOG_IMAGE}
                />
              ))}
              {filteredPosts.map((post) => (
                <BlogPostCard
                  key={post.slug}
                  slug={post.slug}
                  title={post.title}
                  excerpt={post.excerpt}
                  category={post.category}
                  date={post.date}
                  readTime={post.readTime}
                  icon={post.icon}
                  color={post.color}
                />
              ))}
            </div>

            {resultCount === 0 && !apiLoading && (
              <p className="py-16 text-center text-sm text-muted-foreground">
                No articles match{query ? ` “${query}”` : ""}
                {category !== "All" ? ` in ${category}` : ""}.
              </p>
            )}
          </section>

          {/* ── CTA ────────────────────────────────────────────────────────── */}
          <div className="mt-20 overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-rose-500 to-pink-600 p-10 text-center md:p-14">
            <h2 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
              Ready to Transform Your Business Calls?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-white/80 sm:text-base">
              Join thousands of businesses using Callacy's AI phone agents to automate call
              handling and drive real outcomes.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-white text-primary shadow-xl hover:bg-white/90">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <Link href="/resources">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/50 bg-white/20 !text-black backdrop-blur-sm hover:bg-white/30"
                >
                  Browse by Topic
                </Button>
              </Link>
            </div>
          </div>
        </main>

        <PublicFooter />
      </div>
    </>
  );
}
