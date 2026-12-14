import { type CSSProperties, useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import {
  BarChart3,
  CalendarCheck,
  Check,
  ChevronRight,
  Globe,
  Headphones,
  ReceiptText,
  Share2,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  InvoiceQuoteVisual,
  PhoneAnsweringVisual,
  QuoteBuilderVisual,
  SocialAutopostVisual,
} from "@/components/HeroVisuals";
import {
  AutoReportsVisual,
  ExpenseTrackerVisual,
  FrontOfficeChannelsVisual,
  FullCrmVisual,
  LeadGenOutreachVisual,
  SeoRankingVisual,
  SmartBookingVisual,
  WebsiteJourneyVisual,
} from "@/components/ShowcaseVisuals";
import { fadeInUp, getAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

/* Strictly 6 tabs so the desktop single-row folder-tab bar and mobile 3x2 grid
   stay clean and balanced. Every tab pairs two positive, explanatory animations
   covering both halves of the capability. Only the active tab's visuals are
   mounted, keeping animation overhead bounded. */
type ServiceTab = {
  id: string;
  label: string;
  /* Shown in the stacked 3x2 mobile grid where the full label will not fit. */
  short: string;
  icon: LucideIcon;
  LeftVisual: () => JSX.Element;
  leftLabel: string;
  Visual: () => JSX.Element;
  rightLabel: string;
};

const cycleSteps = [
  { label: "Buy a domain", line1: "Buy a", line2: "domain", tab: "website-seo" },
  { label: "Build your website", line1: "Build your", line2: "website", tab: "website-seo" },
  { label: "Get found on Google", line1: "Get found", line2: "on Google", tab: "website-seo" },
  { label: "Post on socials", line1: "Post on", line2: "socials", tab: "leads-social" },
  { label: "Find leads", line1: "Find", line2: "leads", tab: "leads-social" },
  { label: "Book jobs", line1: "Book", line2: "jobs", tab: "customers-bookings" },
  { label: "Get paid", line1: "Get", line2: "paid", tab: "quotes-invoices" },
  { label: "Track expenses", line1: "Track", line2: "expenses", tab: "expenses-reports" },
] as const;

const serviceTabs: ServiceTab[] = [
  {
    id: "front-office",
    label: "AI Front Office",
    short: "Front Office",
    icon: Headphones,
    LeftVisual: FrontOfficeChannelsVisual,
    leftLabel: "SMS, Email, Chat & Social",
    Visual: PhoneAnsweringVisual,
    rightLabel: "AI Voice Receptionist",
  },
  {
    id: "website-seo",
    label: "Website & SEO",
    short: "Web & SEO",
    icon: Globe,
    LeftVisual: WebsiteJourneyVisual,
    leftLabel: "Buy Domain → Build Site",
    Visual: SeoRankingVisual,
    rightLabel: "Start Google Ranking",
  },
  {
    id: "leads-social",
    label: "Leads & Social",
    short: "Leads & Social",
    icon: Share2,
    LeftVisual: SocialAutopostVisual,
    leftLabel: "Auto-Publishing",
    Visual: LeadGenOutreachVisual,
    rightLabel: "AI Lead Generation",
  },
  {
    id: "customers-bookings",
    label: "Customers & Bookings",
    short: "CRM & Bookings",
    icon: CalendarCheck,
    LeftVisual: SmartBookingVisual,
    leftLabel: "Automated Bookings",
    Visual: FullCrmVisual,
    rightLabel: "Full AI CRM",
  },
  {
    id: "quotes-invoices",
    label: "Quotes & Invoices",
    short: "Quotes",
    icon: ReceiptText,
    LeftVisual: QuoteBuilderVisual,
    leftLabel: "Quote on site",
    Visual: InvoiceQuoteVisual,
    rightLabel: "Invoiced & paid",
  },
  {
    id: "expenses-reports",
    label: "Expenses & Reports",
    short: "Expenses",
    icon: BarChart3,
    LeftVisual: ExpenseTrackerVisual,
    leftLabel: "Smart Expenses",
    Visual: AutoReportsVisual,
    rightLabel: "Automated & Custom Reports",
  },
];

export default function ServiceShowcase() {
  const shouldReduce = useShouldReduceAnimations();
  const [active, setActive] = useState(serviceTabs[0].id);
  const [cycleIdx, setCycleIdx] = useState(0);
  const pauseUntilRef = useRef(0);
  const touchStartXRef = useRef<number | null>(null);

  const current = serviceTabs.find((tab) => tab.id === active) ?? serviceTabs[0];
  const { Visual, LeftVisual } = current;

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

  /* Auto-step the mobile 1..8 journey carousel with a crisp pause on each step
     (distinct from a continuous linear marquee). Pauses briefly on user tap/swipe. */
  useEffect(() => {
    if (!started || shouldReduce) return;
    const timer = window.setInterval(() => {
      if (Date.now() < pauseUntilRef.current) return;
      setCycleIdx((prev) => (prev + 1) % cycleSteps.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [started, shouldReduce]);

  const selectCycleStep = (idx: number) => {
    const bounded = (idx + cycleSteps.length) % cycleSteps.length;
    pauseUntilRef.current = Date.now() + 7000;
    setCycleIdx(bounded);
    setActive(cycleSteps[bounded].tab);
  };

  const selectServiceTab = (tabId: string) => {
    setActive(tabId);
    const matchingIdx = cycleSteps.findIndex((s) => s.tab === tabId);
    if (matchingIdx !== -1) {
      pauseUntilRef.current = Date.now() + 7000;
      setCycleIdx(matchingIdx);
    }
  };

  const progressPct = 8 + (cycleIdx / (cycleSteps.length - 1)) * 88;

  return (
    <section
      ref={sectionRef}
      id="channels"
      aria-label="See Callacy working, feature by feature"
      className="cv-auto relative overflow-hidden px-5 py-10 lg:px-8"
    >
      <div className="absolute -left-32 top-40 -z-10 h-[380px] w-[380px] rounded-full bg-viz/10 blur-[130px]" />
      <div className="absolute -right-28 bottom-0 -z-10 h-[320px] w-[320px] rounded-full bg-rose-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl">
        <m.div
          {...getAnimation(shouldReduce, fadeInUp)}
          viewport={{ once: true }}
          className="mx-auto max-w-6xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-200/80 bg-rose-50/90 px-4 py-1.5 text-sm font-semibold text-red-800 shadow-sm dark:border-rose-500/25 dark:bg-rose-500/15 dark:text-rose-200">
            <Sparkles className="h-4 w-4 text-red-700 dark:text-rose-300" />
            One platform. One subscription.
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight leading-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
            Start, run and{" "}
            <span className="bg-gradient-to-r from-red-700 via-red-700 to-rose-700 bg-clip-text text-transparent">
              grow your business
            </span>
          </h2>

          {/* End-to-end business workflow:
              - Desktop (lg+): single unbroken frosted-glass capsule.
              - Mobile/Tablet (<lg): stepped centered pill spotlight + progress slider bar. */}
          <div aria-label="End-to-end business workflow" className="mt-6 flex justify-center">
            {/* Desktop: single unbroken frosted-glass capsule */}
            <div className="relative hidden items-center gap-1 overflow-hidden rounded-full border border-rose-200/80 bg-gradient-to-r from-white via-rose-50/45 to-white px-4 py-1.5 shadow-[0_12px_32px_-16px_rgba(185,28,28,0.25)] ring-1 ring-inset ring-white lg:inline-flex xl:gap-1.5 xl:px-5 dark:border-white/15 dark:from-zinc-900 dark:via-rose-950/25 dark:to-zinc-900 dark:ring-white/5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-rose-400/55 to-transparent"
              />
              {cycleSteps.map(({ label, tab }, i) => (
                <span key={label} className="inline-flex items-center gap-1 xl:gap-1.5">
                  <button
                    type="button"
                    onClick={() => selectServiceTab(tab)}
                    style={{ "--step-delay": `${i * 1.5}s` } as CSSProperties}
                    className="animate-cycle-glow whitespace-nowrap rounded-full px-2 py-1 text-[12px] font-semibold tracking-[-0.01em] text-slate-800 transition-colors hover:bg-rose-100/80 hover:text-red-800 xl:px-2.5 xl:text-[13px] dark:text-slate-200 dark:hover:bg-white/10 dark:hover:text-rose-200"
                  >
                    {label}
                  </button>
                  {i < cycleSteps.length - 1 && (
                    <ChevronRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-red-500/80 dark:text-rose-400/75"
                      strokeWidth={2.4}
                    />
                  )}
                </span>
              ))}
            </div>

            {/* Mobile & Tablet (<lg): STEP X OF 8 centered pill carousel + progress slider */}
            <div
              className="flex w-full max-w-md flex-col items-center lg:hidden"
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartXRef.current === null) return;
                const deltaX = (e.changedTouches[0]?.clientX ?? touchStartXRef.current) - touchStartXRef.current;
                touchStartXRef.current = null;
                if (Math.abs(deltaX) > 28) {
                  selectCycleStep(deltaX < 0 ? cycleIdx + 1 : cycleIdx - 1);
                }
              }}
            >
              {/* Step counter */}
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-900/55 dark:text-rose-200/60">
                Step {cycleIdx + 1} of {cycleSteps.length}
              </span>

              {/* Edge-masked centered pill stage */}
              <div
                className="relative mt-2.5 h-[4.45rem] w-full overflow-hidden"
                style={{
                  maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                  WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                }}
              >
                <div
                  className="absolute left-1/2 top-1.5 flex items-center gap-[0.625rem] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: `translate3d(calc(-3.375rem - ${cycleIdx * 7.375}rem), 0, 0)`,
                  }}
                >
                  {cycleSteps.map(({ label, line1, line2 }, i) => {
                    const isCenter = i === cycleIdx;
                    const isDone = i < cycleIdx;

                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => selectCycleStep(i)}
                        aria-label={`Step ${i + 1}: ${label}`}
                        className={`relative flex h-[3.35rem] w-[6.75rem] shrink-0 flex-col items-center justify-center rounded-full border px-2.5 text-center leading-[1.18] transition-all duration-300 ${
                          isCenter
                            ? "scale-[1.03] border-red-300/90 bg-gradient-to-b from-white via-rose-50/55 to-rose-100/80 text-[12.5px] font-bold text-slate-900 shadow-[0_12px_24px_-8px_rgba(210,19,35,0.36)] dark:border-rose-500/50 dark:from-zinc-900 dark:via-rose-950/40 dark:to-rose-900/40 dark:text-white"
                            : "border-zinc-200/90 bg-white/85 text-[12px] font-medium text-slate-500 hover:border-rose-200 hover:text-slate-700 dark:border-white/10 dark:bg-zinc-900/75 dark:text-white/55"
                        }`}
                      >
                        {/* Active red indicator dot at top-left */}
                        {isCenter && (
                          <span
                            aria-hidden="true"
                            className="absolute left-2.5 top-0.5 h-2.5 w-2.5 rounded-full bg-[#D21323] shadow-sm ring-2 ring-white dark:ring-zinc-950"
                          />
                        )}

                        {/* Completed subtle checkmark at top-right */}
                        {isDone && (
                          <span
                            aria-hidden="true"
                            className="absolute -top-0.5 right-2 grid h-4 w-4 place-items-center rounded-full bg-white/95 text-slate-400 shadow-sm ring-1 ring-zinc-200/80 dark:bg-zinc-900 dark:text-white/45 dark:ring-white/10"
                          >
                            <Check className="h-2.5 w-2.5" strokeWidth={2.8} />
                          </span>
                        )}

                        <span className="block">{line1}</span>
                        <span className="block">{line2}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Vertical hairline connecting center pill to progress track */}
              <span
                aria-hidden="true"
                className="h-2.5 w-px bg-gradient-to-b from-rose-300/80 to-zinc-200 dark:from-rose-500/40 dark:to-white/10"
              />

              {/* Interactive red progress slider bar with knob */}
              <div className="relative h-5 w-full max-w-[19.5rem] px-1">
                <div className="relative top-1/2 h-2 w-full -translate-y-1/2 rounded-full bg-zinc-200/85 shadow-inner dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#D21323] to-rose-500 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ width: `${progressPct}%` }}
                  />
                  {/* Red circular knob with crisp white ring */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D21323] shadow-[0_3px_10px_rgba(210,19,35,0.5)] ring-[3px] ring-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:ring-zinc-900"
                    style={{ left: `${progressPct}%` }}
                  />
                </div>

                {/* 8 invisible tap zones along the slider track */}
                <div className="absolute inset-0 grid grid-cols-8">
                  {cycleSteps.map(({ label }, idx) => (
                    <button
                      key={label}
                      type="button"
                      aria-label={`Jump to step ${idx + 1}: ${label}`}
                      onClick={() => selectCycleStep(idx)}
                      className="h-full w-full"
                    />
                  ))}
                </div>
              </div>

              {/* Subtle vertical connector leading down to the tabs card */}
              <span
                aria-hidden="true"
                className="h-4 w-px bg-gradient-to-b from-zinc-200 to-slate-200 dark:from-white/10 dark:to-white/10"
              />
            </div>
          </div>
        </m.div>

        <div className="relative mt-0 lg:mt-10">
          {/* Upward centered pointer notch on mobile connecting the tabs box to the stepper */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 left-1/2 z-10 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-slate-200 bg-white lg:hidden dark:border-white/10 dark:bg-zinc-950"
          />
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_40px_90px_-45px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
            {/* Strict 6-tab bar: 3x2 wrapped grid on mobile/tablet so nothing
                overflows or scrolls sideways, and a single seamless folder-tab
                row on desktop (lg+). */}
            <div
              className="flex flex-wrap justify-center gap-2 border-b border-slate-200 p-3 sm:gap-3 sm:p-4 lg:flex-nowrap lg:gap-1 lg:p-0 lg:px-3 lg:pt-3 dark:border-white/10"
              role="tablist"
              aria-label="Explore what Callacy handles"
            >
              {serviceTabs.map(({ id, label, short, icon: Icon }) => {
                const isActive = id === active;

                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectServiceTab(id)}
                    className={`group relative flex min-w-0 shrink-0 grow-0 basis-[calc((100%-1rem)/3)] flex-col items-center justify-center gap-2 rounded-2xl border px-2 py-3.5 text-xs font-bold transition sm:basis-[calc((100%-1.5rem)/3)] sm:flex-row sm:gap-2.5 sm:px-3 sm:py-3 sm:text-sm lg:-mb-px lg:basis-auto lg:rounded-b-none lg:border-b-0 lg:px-3.5 lg:py-3 xl:px-4 ${
                      isActive
                        ? "border-viz/40 bg-gradient-to-b from-viz/15 to-viz/5 text-ink shadow-[0_10px_24px_-14px_rgb(var(--viz-rgb))] lg:border-slate-200 lg:bg-white lg:bg-none lg:shadow-none dark:text-white lg:dark:border-white/10 lg:dark:bg-zinc-900"
                        : "border-slate-200 bg-white/50 text-ink/55 hover:-translate-y-0.5 hover:border-viz/25 hover:bg-viz/5 hover:text-ink lg:translate-y-0 lg:border-transparent lg:bg-transparent lg:hover:translate-y-0 lg:hover:border-transparent dark:border-white/10 dark:bg-white/[0.03] dark:text-white/55 dark:hover:bg-white/[0.07] dark:hover:text-white lg:dark:border-transparent lg:dark:bg-transparent"
                    }`}
                  >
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

            {/* Body: two explanatory halves side by side (stacked on mobile). */}
            <div className="bg-white p-6 sm:p-10 dark:bg-zinc-900">
              <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
                <div
                  key={`${current.id}-left`}
                  className="animate-panel-swap relative flex min-h-[30rem] min-w-0 flex-col items-center justify-center gap-4 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-gradient-to-br from-viz/[0.07] via-transparent to-rose-500/[0.07] p-4 sm:px-8 sm:pb-8 sm:pt-12 dark:border-white/10 dark:from-viz/15 dark:via-transparent dark:to-rose-500/15"
                  role="group"
                  aria-label={current.leftLabel}
                >
                  <span className="_pill-glow-brand relative z-10 flex items-center gap-1.5 self-center overflow-hidden rounded-full bg-white/85 px-2.5 py-1 text-xs font-black text-viz shadow-sm backdrop-blur sm:absolute sm:right-4 sm:top-4 sm:self-auto dark:bg-white/10">
                    <span
                      aria-hidden="true"
                      className="_pill-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3"
                    />
                    <span className="call-dot relative z-10 h-1.5 w-1.5 rounded-full bg-viz" />
                    <span className="relative z-10">{current.leftLabel}</span>
                  </span>

                  <div className="relative w-full min-w-0 max-w-2xl overflow-hidden">
                    {started && <LeftVisual />}
                  </div>
                </div>

                <div
                  key={`${current.id}-right`}
                  className="animate-panel-swap relative flex min-h-[30rem] min-w-0 flex-col items-center justify-center gap-4 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-gradient-to-br from-viz/[0.07] via-transparent to-rose-500/[0.07] p-4 sm:px-8 sm:pb-8 sm:pt-12 dark:border-white/10 dark:from-viz/15 dark:via-transparent dark:to-rose-500/15"
                  role="tabpanel"
                  aria-label={current.rightLabel}
                >
                  <span className="_pill-glow-brand relative z-10 flex items-center gap-1.5 self-center overflow-hidden rounded-full bg-white/85 px-2.5 py-1 text-xs font-black text-viz shadow-sm backdrop-blur sm:absolute sm:right-4 sm:top-4 sm:self-auto dark:bg-white/10">
                    <span
                      aria-hidden="true"
                      className="_pill-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3"
                    />
                    <span className="call-dot relative z-10 h-1.5 w-1.5 rounded-full bg-viz" />
                    <span className="relative z-10">{current.rightLabel}</span>
                  </span>

                  <div className="relative w-full min-w-0 max-w-2xl">
                    {started && <Visual />}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
