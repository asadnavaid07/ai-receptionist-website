import { useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

/**
 * Article card for the /blog and /au/blog grids: cover image, category pill,
 * title, excerpt, then a date · read-time footer above the "Read more"
 * affordance. AU posts carry no publish date, so the date half of the footer
 * is optional.
 */

/* Cover art is stored as /BlogPictures/<slug>.webp for most posts. The ones
   whose image file is named differently are listed here rather than adding an
   `image` field to all 160-odd entries across the two catalogues. A slug with
   no file at all still renders — the <img> onError swaps in the icon tile. */
const COVER_OVERRIDES: Record<string, string> = {
  // /blog
  "/blog/best-ai-chatbot-shopify-customer-support": "/BlogPictures/ai-powered-chatbots-help-businesses.webp",
  "/blog/mistakes-to-avoid-customer-service-outsourcing": "/BlogPictures/what-to-avoid-customer-service-outsourcing-company.webp",
  "/blog/best-ai-receptionist-small-business-in-2026": "/BlogPictures/AI-receptionist-for-small-business.webp",
  // /au/blog
  "/au/blog/the-anatomy-of-an-ai-phone-agent": "/BlogPictures/ai-phone-agents-ultimate-guide-scaling-business-calls.webp",
  "/au/blog/agentic-ai-handling-calls-without-human-help": "/BlogPictures/Agentic-ai-handling-calls-without-human-help.webp",
  "/au/blog/ai-receptionists-vs-human-employees-business-growth": "/BlogPictures/AI-Receptionists-vs-Human-Employees.webp",
  "/au/blog/how-voice-ai-powers-smarter-call-management-for-receptionists": "/BlogPictures/How-Voice-AI-Powers-Smarter-Call-Management-for-Receptionists.webp",
  "/au/blog/ai-agents-customer-service": "/BlogPictures/ai-agents-in-modern-customer-support.webp",
  "/au/blog/what-is-an-ai-voice-agent": "/BlogPictures/what-is-an-ai-voice-agent-2.webp",
  "/au/blog/ai-powered-scheduling-software": "/BlogPictures/what-is-ai-powered-scheduling-software.webp",
  "/au/blog/ai-receptionists-work-in-australia": "/BlogPictures/how-ai-receptionists-work-australia.webp",
};

export function coverFor(slug: string): string {
  const file = slug.replace(/^\/(?:au\/)?(?:blog|resources)\//, "");
  return COVER_OVERRIDES[slug] ?? `/BlogPictures/${file}.webp`;
}

/* Pill palette. The colour is picked by hashing the category name, so a given
   category is always the same colour across both catalogues and a new one
   needs no entry here. */
const PILLS = [
  "bg-blue-500/10 text-blue-600 ring-blue-500/20 dark:text-blue-400",
  "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20 dark:text-emerald-400",
  "bg-violet-500/10 text-violet-600 ring-violet-500/20 dark:text-violet-400",
  "bg-amber-500/10 text-amber-600 ring-amber-500/20 dark:text-amber-400",
  "bg-rose-500/10 text-rose-600 ring-rose-500/20 dark:text-rose-400",
  "bg-sky-500/10 text-sky-600 ring-sky-500/20 dark:text-sky-400",
];

function pillFor(category: string): string {
  let h = 0;
  for (let i = 0; i < category.length; i++) h = (h * 31 + category.charCodeAt(i)) >>> 0;
  return PILLS[h % PILLS.length];
}

/** "2026-08-25" → "Aug 25, 2026", parsed as a plain date so the label can't
 *  slip a day in timezones behind UTC. */
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogPostCard({
  slug,
  title,
  excerpt,
  category,
  date,
  readTime,
  icon: Icon,
  color,
  image,
}: {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** Omitted by the AU catalogue, which does not record publish dates. */
  date?: string;
  /** Omitted when the read time is unknown (e.g. API posts in the list). */
  readTime?: string;
  icon: LucideIcon;
  color: string;
  /** Explicit cover URL; API-driven posts carry their own image. */
  image?: string;
}) {
  /* A missing cover falls back to the post's icon on its gradient, so a card
     never renders as a broken image. */
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <Link
      href={slug}
      className="group flex h-full flex-col rounded-3xl border border-border bg-card p-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_40px_-16px_rgba(15,23,42,0.35)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted">
        {coverFailed ? (
          <span
            aria-hidden="true"
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${color}`}
          >
            <Icon className="h-10 w-10 text-white/90" />
          </span>
        ) : (
          <img
            src={image ?? coverFor(slug)}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setCoverFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-1 pt-5">
        <span
          className={`w-fit rounded-full px-3 py-1 text-[11px] font-medium ring-1 ring-inset ${pillFor(category)}`}
        >
          {category}
        </span>

        <h3 className="mt-4 text-[17px] font-bold leading-snug tracking-tight text-foreground line-clamp-2">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
          {excerpt}
        </p>

        {/* Pushes the footer to the card bottom so a grid row stays aligned
            regardless of how long each title and excerpt run. */}
        <div className="mt-auto pt-6">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {date && <time dateTime={date}>{formatDate(date)}</time>}
            {date && readTime && <span aria-hidden="true">•</span>}
            {readTime && <span>{readTime} read</span>}
          </div>

          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
            Read more
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
