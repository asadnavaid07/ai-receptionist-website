import type { ReactNode } from "react";
import { CalendarDays, Clock } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { Link } from "wouter";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Formatted from the ISO parts rather than through Date(), which parses
// "2026-07-28" as UTC midnight and shifts a day back in negative offsets.
function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export const BLOG_AUTHOR = {
  name: "Danial Malik",
  linkedin: "https://www.linkedin.com/in/danialmalik1/",
  avatar: "/authors/danial-malik.webp",
  bio: "Danial writes about AI voice agents and phone automation for small businesses at Callacy.",
};

interface BlogHeroProps {
  /** Category chip label, also the final breadcrumb crumb. */
  category: string;
  /** Icon rendered inside the category chip. */
  categoryIcon: ReactNode;
  title: string;
  /** One or two sentences under the H1. */
  deck: string;
  /** ISO date, e.g. "2026-07-28". */
  datePublished: string;
  /** e.g. "5 min". Shown beside the publish date when given. */
  readTime?: string;
  /** `aspect` overrides the default 3:2 crop - pass the image's own ratio
   *  (e.g. "aspect-[16/9]") when it must be shown whole. */
  image: { src: string; alt: string; title?: string; aspect?: string };
  /** "/blog" or "/au/blog". */
  blogHref?: string;
  /** "/" or "/au". */
  homeHref?: string;
}

// Two-column article hero: copy on the left, image on the right, on a soft band.
export default function BlogHero({
  category,
  categoryIcon,
  title,
  deck,
  datePublished,
  readTime,
  image,
  blogHref = "/blog",
  homeHref = "/",
}: BlogHeroProps) {
  return (
    <section className="border-b border-gray-200 dark:border-white/10 bg-[#FAF8F7] dark:bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-14 grid items-center gap-10 lg:gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
              <li><Link href={homeHref} className="hover:text-red-600 transition-colors">Home</Link></li>
              <li className="text-gray-400 dark:text-gray-600">&gt;</li>
              <li><Link href={blogHref} className="hover:text-red-600 transition-colors">Blog</Link></li>
              <li className="text-gray-400 dark:text-gray-600">&gt;</li>
              <li className="text-black dark:text-white">{category}</li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 mb-6">
            {categoryIcon}
            {category}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-5 text-black dark:text-white">
            {title}
          </h1>

          <p className="max-w-[60ch] text-[17px] leading-relaxed text-gray-600 dark:text-gray-400 mb-7">
            {deck}
          </p>

          <div className="flex items-start gap-3 mb-5">
            <img
              src={BLOG_AUTHOR.avatar}
              alt={BLOG_AUTHOR.name}
              width={40}
              height={40}
              className="h-10 w-10 flex-shrink-0 rounded-full object-cover"
            />
            <div>
              <div className="flex items-center gap-2 text-[14.5px] font-bold text-black dark:text-white">
                {BLOG_AUTHOR.name}
                <a
                  href={BLOG_AUTHOR.linkedin}
                  target="_blank"
                  rel="noopener noreferrer author"
                  aria-label={`${BLOG_AUTHOR.name} on LinkedIn`}
                  title={`${BLOG_AUTHOR.name} on LinkedIn`}
                  className="text-black/75 dark:text-white/75 transition-colors hover:text-[#0A66C2]"
                >
                  <FaLinkedin className="h-[15px] w-[15px]" />
                </a>
              </div>
              <p className="text-[13.5px] leading-snug text-gray-600 dark:text-gray-400">{BLOG_AUTHOR.bio}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            <time dateTime={datePublished}>Published on {formatDate(datePublished)}</time>
            {readTime && (
              <>
                <span aria-hidden="true" className="mx-1">•</span>
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{readTime} read</span>
              </>
            )}
          </div>
        </div>

        <figure className="min-w-0 m-0">
          <img
            src={image.src}
            alt={image.alt}
            title={image.title}
            loading="eager"
            className={`${image.aspect ?? "aspect-[3/2]"} w-full rounded-2xl border border-gray-200 object-cover shadow-2xl shadow-black/5 dark:border-white/10 dark:shadow-red-900/10`}
          />
        </figure>
      </div>
    </section>
  );
}
