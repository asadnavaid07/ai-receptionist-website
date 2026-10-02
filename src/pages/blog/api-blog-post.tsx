import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { BookOpen, ChevronDown } from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import BlogHero from "@/components/blog/BlogHero";
import BlogArticleSidebar from "@/components/blog/BlogArticleSidebar";
import { useSEO } from "@/lib/seo";
import {
  getBlog,
  readTimeFor,
  canonicalFor,
  API_BLOG_BASE,
  FALLBACK_BLOG_IMAGE,
  type BlogArticle,
  type ContentBlock,
} from "@/lib/blogApi";

/**
 * AU blog article served from the SEO Automation API, laid out like the
 * hand-written /au/blog posts: BlogHero, prose article, sticky TOC sidebar,
 * accordion FAQ and the red CTA box. It renders from `article.content` (the
 * structured JSON) rather than `article.html`, so the API's own <h1> and image
 * aren't duplicated under the hero. Hand-written /au/blog/* routes match first.
 */

const CATEGORY = "Guide";
const LINK = "text-red-600 dark:text-red-400 hover:underline";
const CELL = "border border-slate-300 dark:border-slate-600 px-4 py-2 text-left align-top";

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** callacy.com links become in-app routes; the bare homepage goes to /au. */
function toInternalPath(url: string): string | null {
  const m = url.match(/^https?:\/\/(?:www\.)?callacy\.com(\/[^\s]*)?$/i);
  if (!m) return null;
  const path = m[1] && m[1] !== "/" ? m[1] : "/au";
  return path;
}

/** Renders the API's two inline formats: **bold** and [label](url). Everything
 *  else stays plain text, so React escapes it. */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(<strong key={m.index}>{m[1]}</strong>);
    } else {
      const internal = toInternalPath(m[3]);
      out.push(
        internal ? (
          <Link key={m.index} href={internal} className={LINK}>{m[2]}</Link>
        ) : (
          <a key={m.index} href={m[3]} target="_blank" rel="noopener noreferrer" className={LINK}>{m[2]}</a>
        )
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p>{inline(block.text)}</p>;
    case "list": {
      const items = block.items.map((item, i) => <li key={i}>{inline(item)}</li>);
      return block.ordered ? <ol>{items}</ol> : <ul>{items}</ul>;
    }
    case "table":
      return (
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full border-collapse border border-slate-300 dark:border-slate-600 text-[15px]">
            <thead>
              <tr className="bg-slate-100 dark:bg-black">
                {block.headers.map((h, i) => <th key={i} className={`${CELL} font-semibold`}>{inline(h)}</th>)}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => <td key={c} className={`${CELL} text-gray-700 dark:text-gray-300`}>{inline(cell)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout":
      return (
        <div className="not-prose my-6 rounded-r-xl border-l-4 border-red-600 bg-red-500/5 px-5 py-4 text-[16px] leading-relaxed text-gray-800 dark:text-gray-200">
          {inline(block.text)}
        </div>
      );
  }
}

/** Head tags useSEO doesn't cover. Removed again when the page unmounts. */
function useHeadTags(article: BlogArticle | null | undefined, pageUrl: string, image: string) {
  useEffect(() => {
    if (article === undefined) return;
    const added: Element[] = [];
    const meta = (key: string, content: string, isProp: boolean) => {
      document.head.querySelector(isProp ? `meta[property="${key}"]` : `meta[name="${key}"]`)?.remove();
      const el = document.createElement("meta");
      el.setAttribute(isProp ? "property" : "name", key);
      el.content = content;
      document.head.appendChild(el);
      added.push(el);
    };

    if (article === null) {
      meta("robots", "noindex", false);
    } else {
      meta("og:type", "article", true);
      meta("og:site_name", "Callacy", true);
      meta("og:locale", "en_AU", true);
      meta("og:image", image, true);
      meta("article:published_time", article.publishedAt, true);
      meta("article:modified_time", article.updatedAt, true);
      meta("article:section", CATEGORY, true);
      meta("twitter:card", "summary_large_image", false);
      meta("twitter:image", image, false);

      const breadcrumb = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://callacy.com/au" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://callacy.com/au/blog" },
          { "@type": "ListItem", position: 3, name: article.title, item: pageUrl },
        ],
      };
      for (const s of [...article.schema, breadcrumb]) {
        const el = document.createElement("script");
        el.type = "application/ld+json";
        el.textContent = JSON.stringify(s);
        document.head.appendChild(el);
        added.push(el);
      }
    }
    return () => added.forEach((el) => el.remove());
  }, [article, pageUrl, image]);
}

export default function ApiBlogPost({ slug }: { slug: string }) {
  // undefined = loading, null = not found / not published
  const [article, setArticle] = useState<BlogArticle | null | undefined>(undefined);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const pageUrl = canonicalFor(slug);

  useEffect(() => {
    let cancelled = false;
    setArticle(undefined);
    getBlog(slug)
      .then((a) => { if (!cancelled) setArticle(a); })
      .catch(() => { if (!cancelled) setArticle(null); });
    return () => { cancelled = true; };
  }, [slug]);

  const image = article?.image?.url ?? FALLBACK_BLOG_IMAGE;
  const absImage = image.startsWith("http") ? image : `https://callacy.com${image}`;

  useSEO({
    title: article ? article.meta.title : article === null ? "Article not found | Callacy" : "Callacy Blog",
    description: article?.meta.description ?? "",
    canonical: pageUrl,
  });
  useHeadTags(article, pageUrl, absImage);

  // h2 sections form the table of contents; FAQ is appended when present.
  const toc = useMemo(() => {
    if (!article) return [];
    const items = article.content.sections
      .filter((s) => s.level === 2)
      .map((s) => ({ id: slugify(s.heading), label: s.heading }));
    if (article.content.faq.length) items.push({ id: "faq", label: "Frequently Asked Questions" });
    return items;
  }, [article]);

  return (
    <div className="min-h-screen bg-white dark:bg-transparent text-black dark:text-white">
      <PublicHeader />

      {article === undefined && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 animate-pulse" aria-busy="true">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="space-y-5">
              <div className="h-4 w-40 rounded bg-muted" />
              <div className="h-12 w-full rounded bg-muted" />
              <div className="h-12 w-2/3 rounded bg-muted" />
              <div className="h-4 w-5/6 rounded bg-muted" />
            </div>
            <div className="aspect-[3/2] w-full rounded-2xl bg-muted" />
          </div>
        </div>
      )}

      {article === null && (
        <main className="max-w-3xl mx-auto px-4 pt-40 pb-32 text-center">
          <h1 className="text-3xl font-bold">Article not found</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-400">This article doesn't exist or isn't published yet.</p>
          <Link href={API_BLOG_BASE} className={`mt-6 inline-block font-semibold ${LINK}`}>Browse all articles</Link>
        </main>
      )}

      {article && (
        <>
          <BlogHero
            category={CATEGORY}
            categoryIcon={<BookOpen className="w-3.5 h-3.5" />}
            title={article.title}
            deck={article.excerpt ?? article.meta.description}
            datePublished={article.publishedAt.slice(0, 10)}
            homeHref="/au"
            blogHref={API_BLOG_BASE}
            image={{ src: image, alt: article.image?.alt ?? article.title, title: article.title }}
          />

          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex gap-12 items-start">
              <article className="flex-1 min-w-0 prose prose-lg prose-gray dark:prose-invert max-w-none">
                <p className="not-prose mb-6 text-sm text-gray-500 dark:text-gray-400">{readTimeFor(article.wordCount)} read</p>

                {article.content.intro.map((p, i) => <p key={i}>{inline(p)}</p>)}

                {article.content.sections.map((section, i) => (
                  <Fragment key={i}>
                    {section.level === 2
                      ? <h2 id={slugify(section.heading)}>{section.heading}</h2>
                      : <h3 id={slugify(section.heading)}>{section.heading}</h3>}
                    {section.blocks.map((block, j) => <Block key={j} block={block} />)}
                  </Fragment>
                ))}

                {article.content.faq.length > 0 && (
                  <>
                    <h2 id="faq">Frequently Asked Questions</h2>
                    <div className="not-prose border-t border-gray-200 dark:border-white/10">
                      {article.content.faq.map((item, i) => (
                        <div key={item.question} className="border-b border-gray-200 dark:border-white/10">
                          <button
                            onClick={() => setOpenFaq(openFaq === i ? null : i)}
                            aria-expanded={openFaq === i}
                            className="w-full flex items-center justify-between gap-4 py-5 text-left text-[16.5px] font-semibold text-black dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors"
                          >
                            {item.question}
                            <ChevronDown className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                          </button>
                          {openFaq === i && (
                            <p className="pb-5 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">{inline(item.answer)}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                )}

                <div className="not-prose mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
                  <h3 className="text-2xl font-bold mb-3">{article.content.cta.heading}</h3>
                  <p className="text-[15.5px] text-white/90 max-w-xl mx-auto mb-6">{article.content.cta.text}</p>
                  {(() => {
                    const cta = article.content.cta;
                    const internal = toInternalPath(cta.buttonUrl);
                    const cls = "inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105";
                    return internal ? (
                      <Link href={internal} className={cls}>{cta.buttonLabel} &rarr;</Link>
                    ) : (
                      <a href={cta.buttonUrl} target="_blank" rel="noopener noreferrer" className={cls}>{cta.buttonLabel} &rarr;</a>
                    );
                  })()}
                </div>
              </article>

              <BlogArticleSidebar items={toc} url={pageUrl} title={article.title} trialHref="/au" />
            </div>
          </main>
        </>
      )}

      <PublicFooter />
    </div>
  );
}
