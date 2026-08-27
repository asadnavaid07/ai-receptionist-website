import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { STUDIES } from "@/data/case-studies";

/**
 * "Related case studies" — the foot of every published write-up.
 *
 * Lists two other studies, so a reader who finished one story lands on the next
 * rather than on a repeated signup pitch. `currentSlug` drops the page's own
 * entry; if only one study exists the section renders nothing at all. Capped at
 * two so the section stays a nudge onward rather than a second index — the
 * "View all case studies" link covers the rest.
 */
const RELATED_LIMIT = 2;

export default function RelatedCaseStudies({ currentSlug }: { currentSlug: string }) {
  const related = STUDIES.filter((s) => s.story && s.story !== currentSlug).slice(0, RELATED_LIMIT);
  if (related.length === 0) return null;

  return (
    <section className="border-t border-gray-200 bg-white px-4 py-16 dark:border-white/10 dark:bg-white/[0.02] sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Related case studies</h2>
            <p className="mt-2 text-[15px] text-gray-600 dark:text-gray-400">
              Other businesses that put Callacy on the phone.
            </p>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-red-700 hover:underline dark:text-red-400"
          >
            View all case studies
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Deliberately thin: the industry, the headline, and one number. The
            full detail is on the page the card leads to. */}
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {related.map((study) => (
            <li key={study.story}>
              {/* The whole card is the target, so the link stretches over it. */}
              <article className="group relative flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-red-700/30 hover:shadow-xl dark:border-white/10 dark:bg-black">
                <div className="flex items-center gap-2.5">
                  <span className="text-[11px] font-black uppercase tracking-[0.14em] text-red-700 dark:text-red-400">
                    {study.industry}
                  </span>
                  {study.results[0] && (
                    <>
                      <span aria-hidden="true" className="text-gray-300 dark:text-gray-700">
                        ·
                      </span>
                      <span className="text-[12px] font-bold text-gray-500 dark:text-gray-400">
                        {study.results[0].value} {study.results[0].label.toLowerCase()}
                      </span>
                    </>
                  )}
                </div>

                <h3 className="mt-3 text-[17px] font-extrabold leading-snug tracking-tight text-gray-900 dark:text-white">
                  {study.title}
                </h3>

                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-[13px] font-bold text-red-700 transition-transform group-hover:translate-x-0.5 dark:text-red-400">
                  Read the full story
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </span>

                <Link
                  href={study.story!}
                  className="absolute inset-0 z-10 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                >
                  <span className="sr-only">Read the full story: {study.title}</span>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
