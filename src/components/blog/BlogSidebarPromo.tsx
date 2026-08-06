import { ArrowRight, Mail } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa6";
import { Link } from "wouter";

// "Want to try Callacy?" trial card for the sticky article sidebar.
// `href` lets locale pages point at their own home, e.g. "/au".
export function BlogTrialCTA({ href = "/" }: { href?: string } = {}) {
  return (
    <div
      className="relative isolate flex w-full flex-col items-center overflow-hidden rounded-2xl bg-gradient-to-b from-red-600 to-red-800 !p-5 text-center text-white shadow-lg shadow-red-900/20"
      style={{ marginTop: 20 }}
    >
      <div className="mb-3 flex h-12 w-12 flex-none items-center justify-center self-center overflow-hidden rounded-xl bg-white/10">
        <img
          src="/logo-64.webp"
          alt="Callacy"
          width={48}
          height={48}
          className="!m-0 h-12 w-12 object-contain"
        />
      </div>
      <div className="text-[18px] font-bold leading-tight">Want to try Callacy?</div>
      <div className="mx-auto my-2.5 h-[3px] w-7 rounded-full bg-white/85" />
      <p className="!mb-4 text-[12.5px] leading-relaxed !text-white/90">
        Enjoy a <strong className="font-bold">30-Day</strong> Free Trial
      </p>

      {/* Padding and link colours are forced: article shells that ship their own
          CSS reset (`.smb-page * { padding: 0 }`) and link colouring otherwise
          collapse this row and recolour the button. */}
      <div
        className="flex min-h-10 w-full items-center gap-2.5 rounded-xl bg-white !px-3.5 !py-2.5"
        style={{ marginBottom: 10 }}
      >
        <Mail className="h-[15px] w-[15px] flex-shrink-0 text-gray-400" aria-hidden="true" />
        <input
          type="email"
          placeholder="What's your work email?"
          aria-label="Work email"
          className="w-full bg-transparent text-[12.5px] text-gray-900 outline-none placeholder:text-gray-400"
        />
      </div>

      <Link
        href={href}
        className="flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-white !px-3 !py-2.5 text-[13px] font-bold !text-red-700 !no-underline shadow transition hover:-translate-y-px"
      >
        Get Started for Free
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

interface BlogShareProps {
  /** Canonical URL of the page being shared. */
  url: string;
  /** Page title, pre-filled where the network supports it. */
  title: string;
}

// "Share this content" — red circular buttons, sits under the trial card.
export function BlogShare({ url, title }: BlogShareProps) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const networks = [
    { name: "X (Twitter)", Icon: FaTwitter, href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { name: "LinkedIn", Icon: FaLinkedinIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: "Facebook", Icon: FaFacebookF, href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ];

  return (
    <div className="border-t border-gray-200 pt-4 dark:border-white/10" style={{ marginTop: 20, paddingBottom: 8 }}>
      <div className="mb-2.5 text-sm text-gray-500 dark:text-gray-400">Share this content</div>
      <div className="flex items-center gap-2">
        {networks.map(({ name, Icon, href }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${name}`}
            title={`Share on ${name}`}
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-red-600 !text-white !no-underline transition hover:-translate-y-px hover:bg-red-700"
          >
            <Icon className="h-[15px] w-[15px]" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}
