import { Link } from "wouter";
import { ArrowRight, type LucideIcon } from "lucide-react";

/**
 * Shared directory card, used by the /resources listing and the /guide
 * industry directory so both grids stay visually identical.
 */

/** Accent per card, cycled by index. Each drives the border wash, the corner
 *  glow, and the icon chip so a card reads as one colour. All are shown at
 *  rest; hover only adds lift and moves the arrow. */
export const CARD_TINTS = [
  { border: "from-sky-500/70",     blob: "bg-sky-500/25",     chip: "bg-sky-500/10 ring-sky-500/20",         icon: "text-sky-600 dark:text-sky-400" },
  { border: "from-amber-500/70",   blob: "bg-amber-500/25",   chip: "bg-amber-500/10 ring-amber-500/20",     icon: "text-amber-600 dark:text-amber-400" },
  { border: "from-violet-500/70",  blob: "bg-violet-500/25",  chip: "bg-violet-500/10 ring-violet-500/20",   icon: "text-violet-600 dark:text-violet-400" },
  { border: "from-rose-500/70",    blob: "bg-rose-500/25",    chip: "bg-rose-500/10 ring-rose-500/20",       icon: "text-rose-600 dark:text-rose-400" },
  { border: "from-emerald-500/70", blob: "bg-emerald-500/25", chip: "bg-emerald-500/10 ring-emerald-500/20", icon: "text-emerald-600 dark:text-emerald-400" },
  { border: "from-blue-500/70",    blob: "bg-blue-500/25",    chip: "bg-blue-500/10 ring-blue-500/20",       icon: "text-blue-600 dark:text-blue-400" },
];

export type CardTint = (typeof CARD_TINTS)[number];

/**
 * Gradient-border shell: the 1px padding reveals the layer beneath, which
 * carries the accent colour — same idiom the category chips used.
 */
export function DirectoryCard({
  href,
  icon: Icon,
  title,
  description,
  meta,
  tint,
  headingClass,
}: {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
  meta: string;
  tint: CardTint;
  headingClass?: string;
}) {
  return (
    <Link
      href={href}
      className="group relative block rounded-2xl p-px transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(15,23,42,0.35)]"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br via-border/60 to-border/60 ${tint.border}`}
      />

      <div className="relative flex h-full flex-col overflow-hidden rounded-[15px] bg-card p-5">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full blur-2xl ${tint.blob}`}
        />

        <div className="relative flex items-center gap-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset transition-transform duration-300 group-hover:scale-110 ${tint.chip}`}
          >
            <Icon className={`h-4 w-4 ${tint.icon}`} />
          </span>
          <h3 className={headingClass ?? "text-sm font-semibold leading-snug tracking-tight"}>
            {title}
          </h3>
        </div>

        <p className="relative mt-3 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>

        <div className="relative mt-auto pt-5">
          <div className="flex items-center justify-between border-t border-border/60 pt-3">
            <span className="text-[11px] font-medium text-muted-foreground">{meta}</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted transition-colors duration-300 group-hover:bg-primary">
              <ArrowRight className="h-3 w-3 text-muted-foreground transition-all duration-300 group-hover:translate-x-px group-hover:text-white" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
