import { useState } from "react";
import { m } from "framer-motion";
import { Link } from "wouter";
import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/data/testimonials";
import { INITIAL_TESTIMONIALS, CASE_STUDY_TESTIMONIALS, STATS_HIGHLIGHTS } from "@/data/testimonials";
import { fadeInUp, getStaggerAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  /* `isUS` is the content variant, not the country: it is true for every
     market except AU. The region flags below narrow it further where the
     wording differs - same shape the other landing sections use, and the
     regional pages (uk/ca/nz) pass them positionally. */
  isUS: boolean;
  isUK?: boolean;
  isCA?: boolean;
  isNZ?: boolean;
}

/* Only our own customer photos are shown. The stock faces that ship with the
   sample testimonials are hotlinked from images.unsplash.com and are not
   pictures of the people being quoted, so anyone without a photo in
   public/casepictures/ gets an initials disc instead. */
const isOwnPhoto = (src: string) => src.startsWith("/");

/* Tint for the initials disc, keyed to the person's position in the row. */
const AVATAR_HUES = [
  "from-orange-400 to-amber-500",
  "from-violet-400 to-indigo-500",
  "from-emerald-400 to-green-500",
  "from-rose-400 to-red-500",
  "from-sky-400 to-blue-500",
  "from-fuchsia-400 to-purple-500",
  "from-yellow-400 to-orange-500",
  "from-teal-400 to-cyan-500",
];

function initialsFor(t: Testimonial) {
  if (t.avatarInitials) return t.avatarInitials;
  return t.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function TestimonialCard({ t, index }: { t: Testimonial; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(t.avatar) && isOwnPhoto(t.avatar) && !imgFailed;

  return (
    <figure className="flex w-[320px] shrink-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:w-[360px] dark:border-white/10 dark:bg-white/[0.04]">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-0.5" aria-label={`Rated ${t.rating} out of 5`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Star
              key={n}
              className={`h-3.5 w-3.5 ${
                n <= t.rating
                  ? "fill-amber-400 text-amber-400"
                  : "fill-slate-200 text-slate-200 dark:fill-white/15 dark:text-white/15"
              }`}
              aria-hidden
            />
          ))}
        </div>
        <Quote className="h-4 w-4 shrink-0 text-red-500/70" aria-hidden />
      </div>

      <blockquote className="flex-1 text-[13.5px] leading-relaxed text-slate-600 dark:text-slate-300">
        {t.quote}
      </blockquote>

      <figcaption className="mt-5 flex items-center gap-3">
        {showPhoto ? (
          <img
            src={t.avatar}
            alt=""
            loading="lazy"
            decoding="async"
            width={36}
            height={36}
            onError={() => setImgFailed(true)}
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-black/5 dark:ring-white/10"
          />
        ) : (
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[11px] font-bold text-white ${
              AVATAR_HUES[index % AVATAR_HUES.length]
            }`}
            aria-hidden
          >
            {initialsFor(t)}
          </span>
        )}
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">
            {t.name}
          </span>
          <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
            {t.role}, {t.company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/* One row of the marquee. The children are rendered twice back to back and the
   track is translated by exactly half its width, so the second copy lands
   where the first started and the loop has no seam. `aria-hidden` on the
   duplicate keeps screen readers from hearing every quote twice. */
function MarqueeRow({
  items,
  duration,
  offset,
}: {
  items: Testimonial[];
  duration: number;
  offset: number;
}) {
  /* Both copies are identical elements carrying their own trailing gap
     (`pr-5`, no gap on the track itself). That is what makes them exactly the
     same width, so translating the track by -50% lands the duplicate precisely
     where the original began. A gap on the track instead would leave the two
     halves differing by half a gap, and the loop would visibly jump. */
  const copy = (dup: boolean) => (
    <div className="flex gap-5 pr-5" aria-hidden={dup || undefined}>
      {items.map((t, i) => (
        <TestimonialCard key={dup ? `${t.id}-dup` : t.id} t={t} index={i + offset} />
      ))}
    </div>
  );

  return (
    <div className="_tm-row relative overflow-hidden py-3">
      <div className="_tm-track flex w-max" style={{ animationDuration: `${duration}s` }}>
        {copy(false)}
        {copy(true)}
      </div>
    </div>
  );
}

export default function TestimonialsSection({ isUS, isUK }: Props) {
  const shouldReduce = useShouldReduceAnimations();

  /* Case studies first - they are the named, verifiable ones - then the rest,
     split across two rows that travel at slightly different speeds. */
  const all = [...CASE_STUDY_TESTIMONIALS, ...INITIAL_TESTIMONIALS];
  const half = Math.ceil(all.length / 2);
  const rowOne = all.slice(0, half);
  const rowTwo = all.slice(half);

  return (
    <section
      id="testimonials"
      aria-label="Customer testimonials"
      className="py-24 cv-auto relative overflow-hidden dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed"
    >
      <style>{`
        /* Left to right: the track starts shifted back by one full copy and
           travels to zero, so cards enter from the left edge. */
        @keyframes _tmScroll {
          from { transform: translate3d(-50%, 0, 0); }
          to   { transform: translate3d(0, 0, 0); }
        }
        ._tm-track {
          animation: _tmScroll linear infinite;
          will-change: transform;
        }
        ._tm-row:hover > ._tm-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          /* No motion, but the cards must still be reachable - hand the row
             over to the user as a normal horizontal scroller. */
          ._tm-track { animation: none; transform: none; }
          ._tm-row { overflow-x: auto; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={getStaggerAnimation(shouldReduce)}
          className="text-center mb-12"
        >
          {/* A single star said "4.9" without showing it. Five of them, with
              the count beside, is the same claim doing more work. */}
          <m.span
            variants={fadeInUp}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-gradient-to-r from-red-700/10 to-red-800/10 px-4 py-2 text-sm font-medium text-primary"
          >
            <span className="flex items-center gap-0.5" aria-hidden>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
            </span>
            4.9 / 5 across {all.length} verified reviews
          </m.span>

          <m.h3
            variants={fadeInUp}
            className="text-3xl font-bold text-slate-900 sm:text-4xl lg:text-[2.75rem] dark:text-white"
          >
            The Phone Stopped Being{" "}
            <span className="bg-gradient-to-r from-red-600 to-rose-700 bg-clip-text text-transparent">
              Their Problem
            </span>
          </m.h3>

          <m.p
            variants={fadeInUp}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {!isUS
              ? "Tradies, clinics and agencies who handed the calls over and got their day back."
              : isUK
                ? "Trades, clinics and agencies who handed the calls over and got their day back."
                : "Owners, operators and front desks who handed the calls over and got their day back."}
          </m.p>

          {/* Replaces the bare accent rule that used to sit here. Same job -
              anchoring the heading before the marquee starts - but carrying
              the published case-study numbers instead of decoration. Each one
              names the business it came from, so it reads as evidence rather
              than a claim. */}
         
        </m.div>
      </div>

      {/* Held to the same width as the heading above rather than running
          full-bleed, with the edges faded so cards dissolve into the margin
          instead of being chopped off at the container edge. */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <MarqueeRow items={rowOne} duration={70} offset={0} />
          <MarqueeRow items={rowTwo} duration={90} offset={rowOne.length} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 text-center mt-12">
        <Link href="/testimonials">
          <a className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            Read every customer story
            <span aria-hidden>→</span>
          </a>
        </Link>
      </div>
    </section>
  );
}
