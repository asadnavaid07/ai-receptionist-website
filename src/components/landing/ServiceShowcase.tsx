import { useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import {
  BarChart3,
  CalendarCheck,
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

          {/* End-to-end business cycle: symmetrical 2x4 (mobile), 4x2 (tablet),
              and single-row 8-step connected timeline on desktop (zero orphans). */}
          <div
            aria-label="End-to-end business workflow"
            className="relative mx-auto mt-7 max-w-6xl"
          >
            {/* Continuous subtle connecting rail on desktop behind the numbered nodes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[6.25%] right-[6.25%] top-[1.125rem] hidden h-[2px] rounded-full bg-gradient-to-r from-rose-200 via-red-400/70 to-emerald-400/70 lg:block dark:from-white/10 dark:via-rose-500/40 dark:to-emerald-500/40"
            />

            <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8 lg:gap-2">
              {[
                { step: "1", label: "Buy a domain", tab: "website-seo" },
                { step: "2", label: "Build website", tab: "website-seo" },
                { step: "3", label: "Rank on Google", tab: "website-seo" },
                { step: "4", label: "Post on socials", tab: "leads-social" },
                { step: "5", label: "Find leads", tab: "leads-social" },
                { step: "6", label: "Book jobs", tab: "customers-bookings" },
                { step: "7", label: "Get paid", tab: "quotes-invoices" },
                { step: "8", label: "Track expenses", tab: "expenses-reports" },
              ].map(({ step, label, tab }) => {
                const isStepActive = active === tab;

                return (
                  <li key={label} className="relative">
                    <button
                      type="button"
                      onClick={() => setActive(tab)}
                      className={`group relative flex w-full items-center gap-2 overflow-hidden rounded-xl border px-3 py-2 text-left transition-all duration-200 lg:flex-col lg:items-center lg:gap-2 lg:border-transparent lg:bg-transparent lg:px-1 lg:py-0 lg:text-center lg:shadow-none ${
                        isStepActive
                          ? "border-red-300/90 bg-rose-50/90 shadow-sm dark:border-rose-500/40 dark:bg-rose-500/15 lg:dark:border-transparent lg:dark:bg-transparent"
                          : "border-rose-200/70 bg-white/90 shadow-sm hover:border-red-300 hover:bg-rose-50/50 dark:border-white/10 dark:bg-zinc-900/70 dark:hover:border-rose-500/30 lg:hover:bg-transparent lg:dark:bg-transparent"
                      }`}
                    >
                      <span
                        className={`relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-black transition-all duration-200 lg:h-9 lg:w-9 ${
                          isStepActive
                            ? "bg-gradient-to-br from-red-700 to-rose-600 text-white shadow-[0_8px_20px_-6px_rgba(185,28,28,0.65)] ring-4 ring-rose-100 dark:ring-rose-500/20"
                            : "border border-rose-200/90 bg-white text-red-800 shadow-sm group-hover:-translate-y-0.5 group-hover:border-red-400 group-hover:bg-rose-50 dark:border-white/15 dark:bg-zinc-900 dark:text-rose-300"
                        }`}
                      >
                        {step}
                      </span>
                      <span
                        className={`min-w-0 truncate text-xs font-bold leading-snug transition-colors lg:whitespace-nowrap lg:text-[0.75rem] ${
                          isStepActive
                            ? "text-red-800 dark:text-rose-300"
                            : "text-slate-700 group-hover:text-red-700 dark:text-slate-200 dark:group-hover:text-rose-300"
                        }`}
                      >
                        {label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </m.div>

        <div className="relative mt-10">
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
                    onClick={() => setActive(id)}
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
