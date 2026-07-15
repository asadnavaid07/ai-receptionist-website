import { FaLinkedinIn, FaFacebookF, FaXTwitter } from "react-icons/fa6";

interface SharePostProps {
  /** Canonical URL of the page being shared. */
  url: string;
  /** Page title, used as the pre-filled text where the network supports it. */
  title: string;
  /** Compact layout for tight spaces: smaller icons, single row. */
  compact?: boolean;
  /** Heading override, e.g. "Share this page". */
  heading?: string;
}

// "Share this post" — opens the current page in a network's share composer.
// Mirrors the ExploreAISummary layout so the two can sit side by side.
export default function SharePost({ url, title, compact = false, heading = "Share this post" }: SharePostProps) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const networks = [
    {
      name: "LinkedIn",
      Icon: FaLinkedinIn,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
      color: "#0a66c2",
    },
    {
      name: "Facebook",
      Icon: FaFacebookF,
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      color: "#1877f2",
    },
    {
      name: "X",
      Icon: FaXTwitter,
      href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`,
      color: "#000000",
    },
  ];

  return (
    <div className={`not-prose rounded-2xl dark:bg-black ${compact ? "my-4" : "my-8 p-5 sm:p-6"}`}>
      <h2 className={`font-bold text-slate-900 dark:text-white ${compact ? "text-sm mb-3" : "text-lg mb-1"}`}>
        {heading}
      </h2>

      <div className={`flex items-center ${compact ? "gap-2" : "flex-wrap gap-3"}`}>
        {networks.map(({ name, Icon, href, color }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${name}`}
            title={`Share on ${name}`}
            className={`group flex items-center justify-center rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300 dark:hover:border-white/20 ${
              compact ? "h-9 w-9" : "h-12 w-12"
            }`}
          >
            <Icon
              className={`text-slate-600 dark:text-white/70 transition-colors group-hover:[color:var(--share-color)] dark:group-hover:[color:var(--share-color-dark)] ${
                compact ? "h-4 w-4" : "h-5 w-5"
              }`}
              style={{
                ["--share-color" as string]: color,
                // X's brand black is invisible on a dark background.
                ["--share-color-dark" as string]: name === "X" ? "#ffffff" : color,
              }}
            />
          </a>
        ))}
      </div>
    </div>
  );
}
