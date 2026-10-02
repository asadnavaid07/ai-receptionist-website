/**
 * Client for the SEO Automation blog API. Only live (published, past publish
 * date) articles are ever returned, so nothing here needs to filter drafts.
 */
const API_BASE = import.meta.env.VITE_BLOG_API_BASE || "https://seo-automation-sooty.vercel.app";
const SITE_KEY = import.meta.env.VITE_BLOG_SITE_KEY || "cfb50662ca04a026a6";

/** AU blog path the API articles are served under on this site. */
export const API_BLOG_BASE = "/au/blog";

/** Cover used when an API article has no featured image yet. */
export const FALLBACK_BLOG_IMAGE = "/BlogPictures/ai-receptionist-australia-answers-every-call.webp";

export interface BlogSummary {
  slug: string;
  title: string;
  excerpt: string | null;
  url: string;
  publishedAt: string;
  updatedAt: string;
  meta: { title: string; description: string; canonicalUrl: string };
  image: { url: string; alt: string } | null;
  primaryKeyword: string;
}

/** Text fields may contain `**bold**` and `[label](https://callacy.com/...)`. */
export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "callout"; text: string };

export interface ArticleContent {
  title: string;
  metaTitle: string;
  metaDescription: string;
  slug: string;
  intro: string[];
  sections: { heading: string; level: 2 | 3; blocks: ContentBlock[] }[];
  faq: { question: string; answer: string }[];
  cta: { heading: string; text: string; buttonLabel: string; buttonUrl: string };
}

export interface BlogArticle extends BlogSummary {
  wordCount: number;
  content: ArticleContent;
  html: string;
  faq: { question: string; answer: string }[];
  schema: Record<string, unknown>[];
}

export async function listBlogs(page = 1, limit = 50) {
  const res = await fetch(`${API_BASE}/api/v1/blogs?site=${SITE_KEY}&page=${page}&limit=${limit}`);
  if (!res.ok) throw new Error(`Blog list failed (${res.status})`);
  return (await res.json()) as {
    articles: BlogSummary[];
    pagination: { page: number; limit: number; total: number; totalPages: number };
  };
}

/** Returns null when the article doesn't exist or isn't published (404). */
export async function getBlog(slug: string): Promise<BlogArticle | null> {
  const res = await fetch(`${API_BASE}/api/v1/blogs/${encodeURIComponent(slug)}?site=${SITE_KEY}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Blog article failed (${res.status})`);
  return ((await res.json()) as { article: BlogArticle }).article;
}

/** About 220 words per minute, as the API docs suggest. */
export function readTimeFor(wordCount: number): string {
  return `${Math.max(1, Math.round(wordCount / 220))} min`;
}

/** Canonical URL on this site for an API article. */
export function canonicalFor(slug: string): string {
  return `https://callacy.com${API_BLOG_BASE}/${slug}`;
}
