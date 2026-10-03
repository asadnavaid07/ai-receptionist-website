/**
 * Loading placeholders for API-driven blog content. They mirror the shape of
 * the real thing (BlogPostCard, BlogHero + article) so the page doesn't jump
 * when the SEO Automation API responds.
 */

const BAR = "rounded bg-slate-200 dark:bg-white/10";

/** Placeholder with the same footprint as a BlogPostCard. */
export function BlogCardSkeleton() {
  return (
    <div className="flex h-full animate-pulse flex-col rounded-3xl border border-border bg-card p-3" aria-hidden="true">
      <div className="aspect-[4/3] w-full rounded-2xl bg-slate-200 dark:bg-white/10" />
      <div className="flex flex-1 flex-col px-2 pb-1 pt-5">
        <div className={`h-6 w-20 rounded-full ${BAR}`} />
        <div className={`mt-4 h-5 w-full ${BAR}`} />
        <div className={`mt-2 h-5 w-3/4 ${BAR}`} />
        <div className={`mt-4 h-3.5 w-full ${BAR}`} />
        <div className={`mt-2 h-3.5 w-full ${BAR}`} />
        <div className={`mt-2 h-3.5 w-2/3 ${BAR}`} />
        <div className={`mt-8 h-3.5 w-32 ${BAR}`} />
        <div className={`mt-4 h-4 w-24 ${BAR}`} />
      </div>
    </div>
  );
}

/** A row of card placeholders for a blog grid that is still fetching. */
export function BlogCardSkeletons({ count = 3 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => <BlogCardSkeleton key={i} />)}
    </>
  );
}

/** Full-page placeholder for an article: hero band, body copy and sidebar. */
export function BlogArticleSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading article">
      <section className="border-b border-gray-200 dark:border-white/10 bg-[#FAF8F7] dark:bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-14 grid animate-pulse items-center gap-10 lg:gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div className="min-w-0">
            <div className={`h-3.5 w-44 ${BAR}`} />
            <div className={`mt-6 h-7 w-28 rounded-full ${BAR}`} />
            <div className={`mt-6 h-10 w-full ${BAR}`} />
            <div className={`mt-3 h-10 w-4/5 ${BAR}`} />
            <div className={`mt-6 h-4 w-full ${BAR}`} />
            <div className={`mt-2 h-4 w-5/6 ${BAR}`} />
            <div className="mt-7 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-slate-200 dark:bg-white/10" />
              <div className="flex-1">
                <div className={`h-4 w-32 ${BAR}`} />
                <div className={`mt-2 h-3.5 w-2/3 ${BAR}`} />
              </div>
            </div>
            <div className={`mt-5 h-4 w-56 ${BAR}`} />
          </div>
          <div className="aspect-[3/2] w-full rounded-2xl bg-slate-200 dark:bg-white/10" />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex animate-pulse gap-12 items-start">
          <div className="min-w-0 flex-1 space-y-4">
            {[100, 96, 92, 100, 70].map((w, i) => <div key={i} className={`h-4 ${BAR}`} style={{ width: `${w}%` }} />)}
            <div className={`!mt-10 h-7 w-2/3 ${BAR}`} />
            {[100, 94, 98, 88, 100, 60].map((w, i) => <div key={i} className={`h-4 ${BAR}`} style={{ width: `${w}%` }} />)}
            <div className={`!mt-10 h-7 w-1/2 ${BAR}`} />
            {[97, 100, 90, 75].map((w, i) => <div key={i} className={`h-4 ${BAR}`} style={{ width: `${w}%` }} />)}
          </div>
          <div className="hidden w-72 flex-shrink-0 space-y-4 lg:block">
            <div className="h-56 rounded-2xl bg-slate-200 dark:bg-white/10" />
            <div className="h-44 rounded-2xl bg-slate-200 dark:bg-white/10" />
          </div>
        </div>
      </div>
      <span className="sr-only">Loading article…</span>
    </div>
  );
}
