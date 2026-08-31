import { useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import { Bot, LayoutDashboard, Mail, MessageSquareText, PhoneCall, ReceiptText, Share2, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  AbandonedChatVisual,
  InvoiceQuoteVisual,
  MissedCallVisual,
  MissedThreadVisual,
  PhoneAnsweringVisual,
  QuoteBuilderVisual,
  ReplyDeskVisual,
  SiteWidgetVisual,
  SocialAutopostVisual,
  SocialConnectedVisual,
  StalledInboxVisual,
  ThreadStreamVisual,
} from "@/components/HeroVisuals";
import { fadeInUp, getAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

/* Every channel argues the same way: the same enquiry, handled without Callacy
   on the left and by Callacy on the right. Only the active tab's visuals are
   mounted, which keeps the animation count on the page bounded no matter how
   many channels are listed here. */
type ServiceTab = {
  id: string;
  label: string;
  /* Shown in the stacked mobile grid, where the full label will not fit. */
  short: string;
  icon: LucideIcon;
  /* Every other tab argues with a pair of animated panels. CRM is a still of
     the product itself, so it carries an image instead and renders through its
     own branch below. */
  image?: { light: string; dark: string; alt: string };
  /* Phones only. The desktop layout already shows the dashboard elsewhere, and
     the tab row is a single fitted line at lg - a seventh entry would break it. */
  mobileOnly?: boolean;
  Visual?: () => JSX.Element;
  LeftVisual?: () => JSX.Element;
  leftLabel?: string;
  /* The left panel is normally the problem half and wears the warning palette.
     "brand" marks the exception: two halves of one job rather than a contrast. */
  leftTone?: "brand" | "warning";
};

const serviceTabs: ServiceTab[] = [
  {
    id: "crm",
    label: "Callacy CRM",
    short: "CRM",
    icon: LayoutDashboard,
    mobileOnly: true,
    image: {
      light: "/dash/whitedash.webp",
      dark: "/dash/blackdash.webp",
      alt: "The Callacy CRM dashboard",
    },
  },
  {
    id: "phone",
    label: "AI Phone Answering",
    short: "Phone",
    icon: PhoneCall,
    Visual: PhoneAnsweringVisual,
    LeftVisual: MissedCallVisual,
    leftLabel: "Without Callacy",
  },
  {
    id: "text",
    label: "AI Text Messaging",
    short: "Text",
    icon: MessageSquareText,
    Visual: ThreadStreamVisual,
    LeftVisual: MissedThreadVisual,
    leftLabel: "Without Callacy",
  },
  {
    id: "email",
    label: "AI Email Responder",
    short: "Email",
    icon: Mail,
    Visual: ReplyDeskVisual,
    LeftVisual: StalledInboxVisual,
    leftLabel: "Without Callacy",
  },
  {
    id: "chat",
    label: "AI Chat Bot",
    short: "Chat",
    icon: Bot,
    Visual: SiteWidgetVisual,
    LeftVisual: AbandonedChatVisual,
    leftLabel: "Without Callacy",
  },
  {
    id: "invoicing",
    label: "Invoicing & Quoting",
    short: "Invoicing",
    icon: ReceiptText,
    Visual: InvoiceQuoteVisual,
    // Not a contrast like the tabs above — the two halves of the same job,
    // quote then invoice — so it takes the brand palette and its own label.
    LeftVisual: QuoteBuilderVisual,
    leftLabel: "Quote on site",
    leftTone: "brand",
  },
  {
    id: "social",
    label: "AI Social Posting",
    short: "Social",
    icon: Share2,
    // Like Invoicing, this tab is not a contrast — it is two halves of one
    // job. The clip publishing itself, and the accounts it publishes into.
    Visual: SocialConnectedVisual,
    LeftVisual: SocialAutopostVisual,
    leftLabel: "Publishes for you",
    leftTone: "brand",
  },
];

export default function ServiceShowcase() {
  const shouldReduce = useShouldReduceAnimations();
  /* CRM leads on phones and is skipped on desktop, where its tab is hidden.
     Decided in the initialiser rather than an effect so desktop never mounts
     the CRM panel for a frame first. Safe to read matchMedia here: the app
     client-renders through createRoot, so there is no server markup to match. */
  const [active, setActive] = useState(() => {
    const firstReachable = serviceTabs.find((t) => !t.mobileOnly)!.id;
    if (typeof window === "undefined") return firstReachable;
    return window.matchMedia("(min-width: 1024px)").matches
      ? firstReachable
      : serviceTabs[0].id;
  });
  const current = serviceTabs.find((tab) => tab.id === active) ?? serviceTabs[0];
  const { Visual, LeftVisual } = current;
  const leftIsBrand = current.leftTone === "brand";

  /* Each scene plays through once rather than looping, so it has to start when
     the section is reached instead of when the page loads — otherwise anyone
     who scrolls down to it arrives after the story has already finished.
     Switching tabs replays it, because the panels are keyed on the tab id. */
  /* The CRM tab has no button above lg, so a viewport that grows past that
     - a rotated tablet, a resized window - would strand the reader on a panel
     they can no longer switch away from. Send them back to the first tab that
     is actually reachable. */
  useEffect(() => {
    if (!current.mobileOnly) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => {
      if (mq.matches) setActive(serviceTabs.find((t) => !t.mobileOnly)!.id);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [current.mobileOnly]);

  const sectionRef = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || started) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setStarted(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [started]);

  return (
    <section
      ref={sectionRef}
      id="channels"
      aria-label="See Callacy working, channel by channel"
      className="cv-auto relative overflow-hidden px-5 py-10 lg:px-8"
    >
      <div className="absolute -left-32 top-40 -z-10 h-[380px] w-[380px] rounded-full bg-viz/10 blur-[130px]" />
      <div className="absolute -right-28 bottom-0 -z-10 h-[320px] w-[320px] rounded-full bg-rose-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        <m.div
          {...getAnimation(shouldReduce, fadeInUp)}
          viewport={{ once: true }}
          className="mx-auto max-w-5xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-gradient-to-r from-red-700/10 to-red-800/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            One front desk, every channel
          </span>
          <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
            See it working,{" "}
            <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
              channel by channel
            </span>
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Pick a channel to watch what your customers actually experience.
          </p>
        </m.div>

        {/* One shell holds the tabs and what they switch. The active tab shares
            the body's background and sits on top of the divider, so the two
            read as a single control rather than two stacked blocks. */}
        <div className="relative mt-10">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_40px_90px_-45px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
            {/* Below lg the five tabs cannot sit in one row, so they wrap three
                to a row — every option stays on screen instead of hiding half
                of them behind a sideways scroll. Wrapping flex rather than a
                grid so the leftover pair on the second row centres under the
                first three; a grid would pin them to the left columns. At lg
                they fit, and become one centred row of folder tabs joined to
                the body below. */}
            <div
              className="flex flex-wrap justify-center gap-2 border-b border-slate-200 p-3 sm:gap-3 sm:p-4 lg:flex-nowrap lg:gap-1 lg:p-0 lg:px-3 lg:pt-3 dark:border-white/10"
              role="tablist"
              aria-label="Explore what Callacy handles"
            >
              {serviceTabs.map(({ id, label, short, icon: Icon, mobileOnly }, i) => {
                const isActive = id === active;
                /* Seven tabs below lg. Three on the first row, four on the
                   second - the basis is derived from the gap so the row always
                   fills exactly: three items span two gaps, four span three. */
                const basis =
                  i < 3
                    ? "basis-[calc((100%-1rem)/3)] sm:basis-[calc((100%-1.5rem)/3)]"
                    : "basis-[calc((100%-1.5rem)/4)] sm:basis-[calc((100%-2.25rem)/4)]";

                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(id)}
                    className={`${mobileOnly ? "lg:hidden" : ""} ${basis} group relative flex min-w-0 shrink-0 grow-0 flex-col items-center justify-center gap-2 rounded-2xl border px-2 py-3.5 text-xs font-bold transition sm:flex-row sm:gap-2.5 sm:px-3 sm:py-3 sm:text-sm lg:-mb-px lg:basis-auto lg:rounded-b-none lg:border-b-0 lg:px-4 lg:py-3 ${
                      isActive
                        ? "border-viz/40 bg-gradient-to-b from-viz/15 to-viz/5 text-ink shadow-[0_10px_24px_-14px_rgb(var(--viz-rgb))] lg:border-slate-200 lg:bg-white lg:bg-none lg:shadow-none dark:text-white lg:dark:border-white/10 lg:dark:bg-zinc-900"
                        : "border-slate-200 bg-white/50 text-ink/55 hover:-translate-y-0.5 hover:border-viz/25 hover:bg-viz/5 hover:text-ink lg:translate-y-0 lg:border-transparent lg:bg-transparent lg:hover:translate-y-0 lg:hover:border-transparent dark:border-white/10 dark:bg-white/[0.03] dark:text-white/55 dark:hover:bg-white/[0.07] dark:hover:text-white lg:dark:border-transparent lg:dark:bg-transparent"
                    }`}
                  >
                    {/* Folder-tab trimmings — only meaningful in the single
                        desktop row, where the active tab meets the body. */}
                    {isActive && (
                      <>
                        <span className="absolute inset-x-4 top-0 hidden h-0.5 rounded-full bg-gradient-to-r from-viz to-deep lg:block" />
                        <span className="absolute -bottom-px left-0 right-0 hidden h-px bg-white lg:block dark:bg-zinc-900" />
                      </>
                    )}

                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition sm:h-8 sm:w-8 ${
                        isActive
                          ? "bg-gradient-to-br from-viz to-deep text-white shadow-glow"
                          : "bg-viz/10 text-viz group-hover:bg-viz/15"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="hidden max-w-full truncate lg:inline">{label}</span>
                    <span className="max-w-full truncate lg:hidden">{short}</span>
                  </button>
                );
              })}
            </div>

            {/* Body. Same white as the active tab, so the join is seamless. */}
            <div
              className={`bg-white dark:bg-zinc-900 ${
                current.image ? "p-3 sm:p-5" : "p-6 sm:p-10"
              }`}
            >
              {/* The two halves of the argument, side by side. No copy between
                  the tab and what it switches — the animations carry the point.
                  The grid stretches both panels to the taller of the two, so
                  the pair always reads as one comparison. */}
              {current.image ? (
                /* One still, full width. Two <img> tags rather than a single
                   swapped src: the theme is a CSS class, not React state, so
                   letting CSS pick means no re-render and no flash on toggle.
                   The hidden one is never fetched, because a display:none img
                   is not a load the browser makes. */
                <div
                  key={`${current.id}-shot`}
                  className="animate-panel-swap overflow-hidden rounded-[1.5rem] border border-slate-200 dark:border-white/10"
                  role="tabpanel"
                  aria-label={current.label}
                >
                  <img
                    src={current.image.light}
                    alt={current.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="block w-full dark:hidden"
                  />
                  <img
                    src={current.image.dark}
                    alt={current.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="hidden w-full dark:block"
                  />
                </div>
              ) : (
              <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
                <div
                  key={`${current.id}-left`}
                  className={`animate-panel-swap relative flex min-h-[30rem] flex-col items-center justify-center gap-4 overflow-hidden rounded-[1.5rem] border border-slate-200 p-4 sm:p-8 dark:border-white/10 ${
                    leftIsBrand
                      ? "bg-gradient-to-br from-viz/[0.07] via-transparent to-rose-500/[0.07] dark:from-viz/15 dark:via-transparent dark:to-rose-500/15"
                      : "bg-gradient-to-br from-rose-500/[0.07] via-transparent to-amber-500/[0.06] dark:from-rose-500/15 dark:via-transparent dark:to-amber-500/10"
                  }`}
                  role="group"
                  aria-label={current.leftLabel}
                >
                  {/* Sits above the mock on phones, where there is no spare
                      corner to float it over. z-10 keeps it clear of the mock,
                      which is positioned too and would otherwise paint over it
                      once it floats into the corner. */}
                  <span
                    className={`relative z-10 flex items-center gap-1.5 self-center overflow-hidden rounded-full bg-white/80 px-2.5 py-1 text-xs font-black shadow-sm backdrop-blur sm:absolute sm:right-4 sm:top-4 sm:self-auto dark:bg-white/10 ${
                      leftIsBrand ? "text-viz _pill-glow-brand" : "text-rose-500 _pill-glow"
                    }`}
                  >
                    {/* Same sweep the CTA buttons use, tinted by currentColor. */}
                    <span
                      aria-hidden="true"
                      className="_pill-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3"
                    />
                    <span
                      className={`call-dot relative z-10 h-1.5 w-1.5 rounded-full ${
                        leftIsBrand ? "bg-viz" : "bg-rose-500"
                      }`}
                    />
                    <span className="relative z-10">{current.leftLabel}</span>
                  </span>

                  <div className="relative w-full min-w-0 max-w-2xl">
                    {started && LeftVisual && <LeftVisual />}
                  </div>
                </div>

                <div
                  key={`${current.id}-right`}
                  className="animate-panel-swap relative flex min-h-[30rem] flex-col items-center justify-center gap-4 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-gradient-to-br from-viz/[0.07] via-transparent to-rose-500/[0.07] p-4 sm:p-8 dark:border-white/10 dark:from-viz/15 dark:via-transparent dark:to-rose-500/15"
                  role="tabpanel"
                  aria-label={current.label}
                >
                  <span className="_pill-glow-brand relative z-10 flex items-center gap-1.5 self-center overflow-hidden rounded-full bg-white/80 px-2.5 py-1 text-xs font-black text-viz shadow-sm backdrop-blur sm:absolute sm:right-4 sm:top-4 sm:self-auto dark:bg-white/10">
                    {/* Same sweep the CTA buttons use, tinted by currentColor. */}
                    <span
                      aria-hidden="true"
                      className="_pill-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3"
                    />
                    <span className="call-dot relative z-10 h-1.5 w-1.5 rounded-full bg-viz" />
                    <span className="relative z-10">With Callacy</span>
                  </span>

                  <div className="relative w-full min-w-0 max-w-2xl">
                    {started && Visual && <Visual />}
                  </div>
                </div>
              </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
