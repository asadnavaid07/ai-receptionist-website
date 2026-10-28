/**
 * Client for the SEO Automation blog API. Only live (published, past publish
 * date) articles are ever returned, so nothing here needs to filter drafts.
 */
const API_BASE = import.meta.env.VITE_BLOG_API_BASE || "https://a69ecfb0-c65e-4060-9e55-00b15facc488-00-1deg0b4zhi9hj.picard.replit.dev";

/** Region path prefix ("" = main US site) → site key. The keys are public. */
export const BLOG_SITE_KEYS = {
  "": "0a44c779b07f605f95", // callacy.com/blog (US)
  au: "9136eed7a500a48de4",
  ca: "895baa18f2f44b30eb",
  nz: "7291457f459b6b82af",
  uk: "44ffb7cda318f2ab0b",
} as const;
export type BlogRegion = keyof typeof BLOG_SITE_KEYS;
export const BLOG_REGIONS = Object.keys(BLOG_SITE_KEYS) as BlogRegion[];

/** Where a region's blog lives: "/blog" or "/au/blog". */
export const blogPath = (region: BlogRegion) => (region ? `/${region}/blog` : "/blog");

/** A region's landing page: "/" or "/au". */
export const homePath = (region: BlogRegion) => (region ? `/${region}` : "/");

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

export async function listBlogs(region: BlogRegion, page = 1, limit = 50) {
  const res = await fetch(`${API_BASE}/api/seo/v1/blogs?site=${BLOG_SITE_KEYS[region]}&page=${page}&limit=${limit}`);
  if (!res.ok) throw new Error(`Blog list failed (${res.status})`);
  return (await res.json()) as {
    articles: BlogSummary[];
    pagination: { page: number; limit: number; total: number; totalPages: number };
  };
}

/** Returns null when the article doesn't exist or isn't published (404). */
export async function getBlog(region: BlogRegion, slug: string): Promise<BlogArticle | null> {
  const res = await fetch(`${API_BASE}/api/seo/v1/blogs/${encodeURIComponent(slug)}?site=${BLOG_SITE_KEYS[region]}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Blog article failed (${res.status})`);
  return ((await res.json()) as { article: BlogArticle }).article;
}

/** About 220 words per minute, as the API docs suggest. */
export function readTimeFor(wordCount: number): string {
  return `${Math.max(1, Math.round(wordCount / 220))} min`;
}

/** Fetches every page of a region's live articles, newest first. */
export async function listAllBlogs(region: BlogRegion): Promise<BlogSummary[]> {
  const first = await listBlogs(region, 1);
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, first.pagination.totalPages - 1) }, (_, i) => listBlogs(region, i + 2))
  );
  return [first, ...rest].flatMap((r) => r.articles);
}

/** Canonical URL on this site for an API article. */
export function canonicalFor(region: BlogRegion, slug: string): string {
  return `https://callacy.com${blogPath(region)}/${slug}`;
}
