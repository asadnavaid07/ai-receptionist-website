import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

/* ── Types ──────────────────────────────────────────────────────────────────
   One layout, one config per trade. Everything an industry actually differs on
   is a field here; everything it does not (the during-the-call checklist, the
   security list, the section furniture) stays shared, so a change to the design
   lands on every trade page at once. */

/** A headline split so the middle word can be set in red italic. */
export interface SplitHeading {
  lead: string;
  accent: string;
  tail?: string;
}

export interface CallType {
  title: string;
  body: string;
  /** Right-hand label on the transcript, e.g. "Voice · Emergency". */
  tag: string;
  caller: string;
  agent: string;
  outcome: string;
  detail: string;
}

export interface IndustryConfig {
  seo: {
    title: string;
    description: string;
    canonical: string;
    service?: { name: string; ratingValue: string; reviewCount: string };
  };
  /** Pill above the H1. */
  badge: string;
  h1: SplitHeading;
  heroBody: string;
  /** One line under the hero copy, set apart in brand red. */
  heroHighlight?: string;
  /** Small print under the hero buttons. */
  heroFine: string;
  /** Optional button wording; each falls back to the shared default. */
  buttons?: { primary?: string; secondary?: string; talk?: string };
  /** Section furniture. Every field is optional and falls back to the shared
      wording, so a trade only overrides the lines it actually rewrites. */
  sections?: {
    callTypes?: SplitHeading;
    results?: SplitHeading;
    integrationsEyebrow?: string;
    integrations?: SplitHeading;
    toolsLabel?: string;
    trustEyebrow?: string;
    trust?: SplitHeading;
    securityCta?: string;
    faq?: SplitHeading;
  };
  /** What lands during the call; defaults to the shared four. */
  duringCall?: string[];
  certs?: string[];

  missed: {
    heading: SplitHeading;
    body: string;
    punch: string;
  };
  dayOne: { stat: string; label: string }[];

  callTypes: CallType[];
  /** Photo behind each transcript card. */
  photo: { src: string; srcSet: string; alt: string };

  results: { stat: string; label: string }[];
  proof: {
    eyebrow: string;
    heading: string;
    body: string;
    rows: [string, string][];
    /** Button wording; falls back to the shared default. */
    cta?: string;
  };

  integrationsBody: string;
  integrations: string[];

  /** Overrides the shared security list where a trade needs its own wording. */
  trust?: string[];
  faqs: { question: string; answer: string }[];

  cta: {
    heading: SplitHeading;
    body: string;
  };
  related: [string, string][];
}

/* ── Shared chrome ──────────────────────────────────────────────────────────
   The page alternates two grounds so the sections read as separate chapters
   without needing rules between them. Every accent is a step on the same red
   ramp rather than a second hue, which is what keeps a one-colour theme from
   looking flat. */
const BAND = "bg-[#F5F2EB] dark:bg-white/[0.035]";
const PLAIN = "bg-[#FDFCFA] dark:bg-transparent";

/* Full-screen sections, capped on tall displays. */
const SECTION =
  "flex min-h-[min(100vh,880px)] items-center px-4 py-20 sm:px-6 lg:py-24";

const eyebrow =
  "text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B6259] dark:text-white/40";
const h2 =
  "text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-tight text-black dark:text-white";
const body = "text-[16.5px] leading-relaxed text-[#33302C] dark:text-gray-300";

const btnPrimary =
  "group inline-flex items-center gap-2.5 rounded-full bg-[#D21323] py-3 pl-6 pr-2 text-[15px] font-semibold text-white shadow-[0_10px_28px_-10px_rgba(210,19,35,0.7)] transition-transform duration-300 hover:scale-[1.03] active:scale-95";
const btnGhost =
  "group inline-flex items-center gap-2.5 rounded-full border border-black/12 bg-white py-3 pl-6 pr-2 text-[15px] font-semibold text-black transition-colors hover:border-[#D21323]/45 dark:border-white/15 dark:bg-white/5 dark:text-white";

/* The three "day one" tints and the four result rails, in fixed order - they
   belong to the layout, not to any one trade. */
const DAY_ONE_TINTS = [
  "bg-[#EFE3CE] dark:bg-white/[0.08]",
  "bg-[#E3E8E2] dark:bg-white/[0.06]",
  "bg-[#E2E6EC] dark:bg-white/[0.05]",
];
const RESULT_BARS = ["bg-[#F3A0A7]", "bg-[#F0454F]", "bg-[#D21323]", "bg-[#7A0A12]"];

const DURING_CALL_ICONS = [Calendar, MessageSquare, FileText, Mail];
const DURING_CALL_DEFAULT = [
  "Appointment booked into your calendar",
  "Confirmation texted to the caller",
  "Job details and urgency captured on the call",
  "Call summary emailed the moment they hang up",
];

const SECTION_DEFAULT = {
  callTypes: { lead: "Every kind of call,", accent: "handled" },
  results: { lead: "Results you can", accent: "count on" },
  integrationsEyebrow: "Integrations",
  integrations: { lead: "Books straight into your", accent: "calendar" },
  toolsLabel: "Connects to what you already run",
  trustEyebrow: "Trust & reliability",
  trust: { lead: "Dependable when it", accent: "matters", tail: "most" },
  securityCta: "Learn more about security",
  faq: { lead: "Frequently asked", accent: "questions" },
};

const TRUST_DEFAULT = [
  "Answers every call, day or night, with no downtime.",
  "Keep your existing business number. Calls ring you first and only forward when you cannot answer.",
  "Every call recorded, transcribed and summarized for your records.",
  "Call data encrypted in transit and at rest, so customer and property details stay protected.",
  "No lock-in. Cancel anytime.",
];
const TRUST_ICONS = [Clock, Phone, FileText, ShieldCheck, CheckCircle2];
const CERTS_DEFAULT = ["SOC 2 Type II", "GDPR Compliant", "Encrypted at rest"];

function BtnArrow({ dark = true }: { dark?: boolean }) {
  return (
    <span
      className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${
        dark ? "bg-black/85 text-white" : "bg-[#D21323] text-white"
      }`}
    >
      <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
    </span>
  );
}

/* Drifting wash behind a section. Two orbs and the dot field, all of it
   aria-hidden and pointer-events-none, sitting under the content. Positions are
   varied per section so consecutive bands do not look stamped from one plate.
   The clipping lives here rather than on the section: overflow-hidden on a
   section makes it the containing block for any sticky descendant without being
   scrollable, which silently kills the sticky. */
function SectionFx({
  a = "-left-32 -top-32",
  b = "-right-28 bottom-[-8rem]",
}: {
  a?: string;
  b?: string;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden dark:opacity-40" aria-hidden>
      <span className={`hv-orb absolute h-[26rem] w-[26rem] rounded-full bg-[#D21323]/[0.09] blur-3xl ${a}`} />
      <span className={`hv-orb hv-orb-2 absolute h-[28rem] w-[28rem] rounded-full bg-[#8C9AA6]/[0.16] blur-3xl ${b}`} />
    </div>
  );
}

/* Fires once, the first time an element reaches the viewport, so the reveal
   plays on arrival rather than on mount - a section three screens down would
   otherwise finish animating before anyone saw it. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);

  return { ref, seen };
}

function Heading({ h }: { h: SplitHeading }) {
  return (
    <>
      {h.lead} <span className="italic text-[#D21323]">{h.accent}</span>
      {h.tail ? ` ${h.tail}` : ""}
    </>
  );
}

/* ── Page ─────────────────────────────────────────────────────────────────── */

export default function IndustryLanding({ config }: { config: IndustryConfig }) {
  const [activeCall, setActiveCall] = useState(0);
  const callRefs = useRef<(HTMLElement | null)[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const results = useInView<HTMLDivElement>();
  const proof = useInView<HTMLDivElement>();

  useSEO(config.seo);

  /* The right column scrolls and the left index follows it. rootMargin
     collapses the viewport to a band across its middle, so the active entry is
     whichever card is crossing the centre line - steadier than reacting to
     whatever is merely on screen, since two cards are often visible at once. */
  useEffect(() => {
    const cards = callRefs.current.filter(Boolean) as HTMLElement[];
    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = cards.indexOf(entry.target as HTMLElement);
          if (i >= 0) setActiveCall(i);
        }
      },
      { rootMargin: "-48% 0px -48% 0px", threshold: 0 },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [config.callTypes.length]);

  const trust = config.trust ?? TRUST_DEFAULT;
  const labelPrimary = config.buttons?.primary ?? "Try risk free";
  const labelSecondary = config.buttons?.secondary ?? "See how it works";
  const labelTalk = config.buttons?.talk ?? "Talk to us";
  const sec = { ...SECTION_DEFAULT, ...(config.sections ?? {}) };
  const duringCall = config.duringCall ?? DURING_CALL_DEFAULT;
  const certs = config.certs ?? CERTS_DEFAULT;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: config.faqs.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }),
        }}
      />

      <style>{`
        /* Dot field behind the sections. A background-image rather than hundreds
           of elements, and it sits under the content at low contrast so it reads
           as texture, not pattern. */
        .hv-dots {
          background-image: radial-gradient(rgba(38,32,26,0.16) 1.2px, transparent 1.2px);
          background-size: 26px 26px;
        }
        .dark .hv-dots {
          background-image: radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1px);
        }

        /* Three washes drifting behind the page. Long, offset durations so they
           never sync up into an obvious loop, and transform/opacity only so the
           whole thing stays on the compositor. */
        .hv-orb { animation: hvDrift 26s ease-in-out infinite; will-change: transform; }
        .hv-orb-2 { animation: hvDrift2 32s ease-in-out infinite; }
        .hv-orb-3 { animation: hvDrift3 22s ease-in-out infinite; }
        @keyframes hvDrift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50%      { transform: translate3d(6%, -8%, 0) scale(1.12); }
        }
        @keyframes hvDrift2 {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1.05); }
          50%      { transform: translate3d(-8%, 6%, 0) scale(0.95); }
        }
        @keyframes hvDrift3 {
          0%, 100% { transform: translate3d(0, 0, 0) scale(0.95); }
          50%      { transform: translate3d(4%, 10%, 0) scale(1.1); }
        }

        /* A short dash and a long one running the same track. pathLength=100
           makes the dash array a percentage of the path, so one array works for
           both rules regardless of their actual geometry: 4 long, 12 gap, 20
           long, 64 gap. Linear, because a travelling light does not ease. */
        .hv-run {
          stroke-dasharray: 4 12 20 64;
          animation: hvRun 7s linear infinite;
        }
        .hv-run-late { animation-delay: 2.4s; }
        @keyframes hvRun {
          from { stroke-dashoffset: 0; }
          to   { stroke-dashoffset: -100; }
        }

        /* Reveal. Held at opacity 0 until the parent is marked in-view, so the
           cards deal in rather than being already on the table. */
        .hv-rise { opacity: 0; }
        .hv-in .hv-rise { animation: hvRise 620ms cubic-bezier(0.4, 0, 0.2, 1) both; }
        @keyframes hvRise {
          from { opacity: 0; transform: translateY(22px) scale(0.97); }
          to   { opacity: 1; transform: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hv-orb, .hv-orb-2, .hv-orb-3 { animation: none; }
          .hv-run { animation: none; stroke-dasharray: none; }
          .hv-rise, .hv-in .hv-rise { animation: none; opacity: 1; }
        }
      `}</style>

      <PublicHeader />

      <div className="min-h-screen bg-white dark:bg-transparent text-black dark:text-white">

        {/* ── Hero ───────────────────────────────────────────────────────── */}
        <section className={`relative flex min-h-[min(100vh,880px)] items-center overflow-hidden ${BAND}`}>
          {/* Masked at the top: the navbar is transparent with a backdrop blur,
              so anything painted in the first 6rem shows through it as a band. */}
          <div
            className="hv-dots absolute inset-0"
            style={{
              maskImage: "linear-gradient(to bottom, transparent 0, transparent 6rem, black 11rem)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0, transparent 6rem, black 11rem)",
            }}
            aria-hidden
          />
          <span aria-hidden className="hv-orb pointer-events-none absolute -left-24 top-32 h-[26rem] w-[26rem] rounded-full bg-[#D21323]/[0.13] blur-3xl" />
          <span aria-hidden className="hv-orb hv-orb-2 pointer-events-none absolute -right-28 top-1/2 h-[30rem] w-[30rem] rounded-full bg-[#9AA7B3]/[0.20] blur-3xl" />
          <span aria-hidden className="hv-orb hv-orb-3 pointer-events-none absolute bottom-[-8rem] left-1/3 h-[24rem] w-[24rem] rounded-full bg-[#7A8B7F]/[0.12] blur-3xl" />

          {/* Stepped rules that draw themselves in. Borders cannot be animated
              along their length, so these are stroked paths: pathLength={100}
              makes the dash array a percentage, and the offset runs 100 -> 0 to
              draw and 0 -> -100 to clear, which gives one continuous cycle. */}
          <svg
            aria-hidden
            viewBox="0 0 160 96"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-[6%] top-[38%] hidden h-24 w-40 lg:block"
          >
            <path
              d="M1 1 V60 H80 V95 H159"
              className="stroke-black/25 dark:stroke-white/20"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Two dashes of different lengths chasing along the same track. */}
            <path
              d="M1 1 V60 H80 V95 H159"
              pathLength={100}
              className="hv-run stroke-black/70 dark:stroke-white/70"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            aria-hidden
            viewBox="0 0 160 96"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute right-[6%] top-[32%] hidden h-24 w-40 lg:block"
          >
            <path
              d="M159 95 V36 H80 V1 H1"
              className="stroke-black/25 dark:stroke-white/20"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Two dashes of different lengths chasing along the same track. */}
            <path
              d="M159 95 V36 H80 V1 H1"
              pathLength={100}
              className="hv-run hv-run-late stroke-black/70 dark:stroke-white/70"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="relative mx-auto w-full max-w-4xl px-4 pb-20 pt-28 text-center sm:px-6 sm:pt-32">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-black shadow-sm dark:bg-white/10 dark:text-white">
              <Phone className="h-3.5 w-3.5 text-[#D21323]" strokeWidth={2.4} />
              {config.badge}
            </span>

            <h1 className="mt-8 text-[clamp(2.3rem,5.4vw,4.2rem)] font-bold leading-[1.03] tracking-tight text-black dark:text-white">
              <Heading h={config.h1} />
            </h1>

            <p className={`mx-auto mt-6 max-w-2xl ${body}`}>{config.heroBody}</p>

            {config.heroHighlight && (
              <p className="mx-auto mt-4 max-w-xl text-[14.5px] font-semibold leading-snug text-[#4A443D] dark:text-gray-400">
                {config.heroHighlight}
              </p>
            )}

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href="/pricing" className={btnPrimary}>
                {labelPrimary}
                <BtnArrow />
              </Link>
              <a href="#how-it-works" className={btnGhost}>
                {labelSecondary}
                <BtnArrow dark={false} />
              </a>
            </div>

            <p className="mt-6 text-[13px] font-medium text-[#57534E] dark:text-gray-400">{config.heroFine}</p>
          </div>
        </section>

        {/* ── The real cost of a missed call ─────────────────────────────── */}
        <section className={`relative ${PLAIN} ${SECTION}`}>
          <SectionFx a="-left-40 top-[-6rem]" b="-right-32 bottom-[-10rem]" />
          <div className="relative mx-auto w-full max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <h2 className={h2}>
                <Heading h={config.missed.heading} />
              </h2>
              <div>
                <p className={body}>{config.missed.body}</p>
                <p className="mt-5 text-[16.5px] font-bold leading-relaxed text-black dark:text-white">
                  {config.missed.punch}
                </p>
              </div>
            </div>

            <p className={`mt-16 ${eyebrow}`}>What you get from day one</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {config.dayOne.map((c, i) => (
                <div key={c.stat} className={`rounded-2xl p-7 ${DAY_ONE_TINTS[i % DAY_ONE_TINTS.length]}`}>
                  <p className="text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold leading-none tracking-tight text-black dark:text-white">
                    {c.stat}
                  </p>
                  <p className="mt-4 text-[14px] font-medium leading-snug text-[#33302C] dark:text-gray-300">
                    {c.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Every kind of call, handled ────────────────────────────────── */}
        <section id="how-it-works" className={`relative ${BAND} px-4 py-20 sm:px-6 lg:py-24`}>
          <SectionFx a="-left-32 top-1/4" b="-right-36 bottom-1/4" />
          <div className="relative mx-auto w-full max-w-6xl">
            <h2 className={h2}>
              <Heading h={sec.callTypes} />
            </h2>

            <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              {/* Pinned index. Only the row being read carries its copy, so the
                  list stays a scannable summary of what the AI covers. */}
              <ol className="min-w-0 lg:sticky lg:top-28 lg:self-start">
                {config.callTypes.map((item, i) => {
                  const active = i === activeCall;
                  return (
                    <li key={item.title} className="border-b border-black/10 last:border-0 dark:border-white/10">
                      <button
                        onClick={() => callRefs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" })}
                        className="flex w-full items-baseline gap-4 py-4 text-left"
                      >
                        <span
                          className={`text-[12px] font-bold tabular-nums transition-colors duration-500 ${
                            active ? "text-[#D21323]" : "text-gray-400 dark:text-gray-600"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`text-[18.5px] font-semibold leading-snug transition-colors duration-500 ${
                            active ? "text-black dark:text-white" : "text-gray-400 dark:text-gray-500"
                          }`}
                        >
                          {item.title}
                        </span>
                      </button>

                      {/* Height, not display, so the row opens and closes as a
                          slide rather than snapping the list around it. */}
                      <div
                        className={`grid transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                          active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <p className="overflow-hidden pb-5 pl-8 pr-2 text-[15.5px] leading-relaxed text-[#33302C] dark:text-gray-300">
                          {item.body}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              {/* The scroller. One card per call type; whichever is crossing the
                  middle of the viewport drives the index. */}
              <div className="space-y-16 lg:space-y-28">
                {config.callTypes.map((item, i) => (
                  <article
                    key={item.title}
                    ref={(el) => { callRefs.current[i] = el; }}
                    className={`relative overflow-hidden rounded-3xl bg-zinc-900 shadow-[0_26px_60px_-36px_rgba(15,23,42,0.6)] transition-opacity duration-500 ${
                      i === activeCall ? "opacity-100" : "lg:opacity-55"
                    }`}
                  >
                    {/* The photo is the card. It sits behind rather than above,
                        so the panel floats on it and the card height follows the
                        transcript instead of a fixed image height. */}
                    <img
                      src={config.photo.src}
                      srcSet={config.photo.srcSet}
                      sizes="(min-width: 1024px) 520px, 100vw"
                      alt={config.photo.alt}
                      width={900}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <span aria-hidden className="absolute inset-0 bg-black/25" />

                    <div className="relative px-5 py-16 sm:px-7 sm:py-20">
                      <div className="rounded-2xl bg-white p-6 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.45)] dark:bg-zinc-900">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gray-500 dark:text-gray-400">
                            Transcript
                          </span>
                          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                            <Phone className="h-3.5 w-3.5" strokeWidth={2.2} />
                            {item.tag}
                          </span>
                        </div>

                        <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-400">Caller</p>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-[#33302C] dark:text-gray-200">{item.caller}</p>

                        <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#D21323]">AI Agent</p>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-black dark:text-white">{item.agent}</p>

                        <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#F4F3F1] px-4 py-3.5 dark:bg-white/[0.06]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" strokeWidth={2.4} />
                          <span>
                            <span className="block text-[13.5px] font-bold text-black dark:text-white">{item.outcome}</span>
                            <span className="block text-[12.5px] text-gray-500 dark:text-gray-400">{item.detail}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Results ────────────────────────────────────────────────────── */}
        <section className={`relative ${PLAIN} ${SECTION}`}>
          <SectionFx a="left-1/4 -top-40" b="-right-28 bottom-[-8rem]" />
          <div className="relative mx-auto w-full max-w-6xl">
            <h2 className={`text-center ${h2}`}>
              <Heading h={sec.results} />
            </h2>

            <div
              ref={results.ref}
              className={`mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 ${results.seen ? "hv-in" : ""}`}
            >
              {config.results.map((r, i) => (
                <div
                  key={r.stat}
                  className="hv-rise relative rounded-2xl bg-white py-8 pl-8 pr-6 shadow-[0_14px_34px_-22px_rgba(15,23,42,0.45)] transition-transform duration-300 hover:-translate-y-1.5 dark:bg-white/[0.05]"
                  style={{ animationDelay: `${i * 110}ms` }}
                >
                  {/* Inset pill rather than a flush edge, so the rail reads as
                      part of the card instead of a border on it. */}
                  <span className={`absolute inset-y-3 left-3 w-[7px] rounded-full ${RESULT_BARS[i % RESULT_BARS.length]}`} aria-hidden />
                  <p className="text-[30px] font-bold leading-none tracking-tight text-black dark:text-white">{r.stat}</p>
                  <p className="mt-6 text-[13.5px] leading-relaxed text-[#57534E] dark:text-gray-400">{r.label}</p>
                </div>
              ))}
            </div>

            {/* Proof block. Dark card so it reads as a quoted result rather than
                another feature tile. */}
            <div
              ref={proof.ref}
              className={`relative mt-8 overflow-hidden rounded-3xl bg-[#17110F] px-8 py-10 text-white lg:px-12 ${proof.seen ? "hv-in" : ""}`}
            >
              <span aria-hidden className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-[#D21323]/25 blur-3xl" />
              <span aria-hidden className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-[#D21323] to-transparent" />

              <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
                <div className="hv-rise">
                  <span className={`${eyebrow} text-white/45`}>{config.proof.eyebrow}</span>
                  <h3 className="mt-4 text-[26px] font-bold leading-tight">{config.proof.heading}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/70">{config.proof.body}</p>
                  <Link
                    href="/pricing"
                    className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-white py-3 pl-6 pr-2 text-[14.5px] font-bold text-black transition-transform hover:scale-[1.03]"
                  >
                    {config.proof.cta ?? "See plans and pricing"}
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D21323] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
                    </span>
                  </Link>
                </div>

                <dl className="divide-y divide-white/10">
                  {config.proof.rows.map(([k, v], i) => (
                    <div
                      key={k}
                      className="hv-rise group flex items-center justify-between gap-6 rounded-xl px-3 py-5 transition-colors duration-300 hover:bg-white/[0.04]"
                      style={{ animationDelay: `${140 + i * 120}ms` }}
                    >
                      <dt className="text-[14.5px] text-white/60">{k}</dt>
                      <dd className="text-[22px] font-bold text-[#FF6B75] transition-transform duration-300 group-hover:-translate-y-0.5">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ── Integrations ───────────────────────────────────────────────── */}
        <section className={`relative ${BAND} ${SECTION}`}>
          <SectionFx a="-left-28 bottom-[-6rem]" b="-right-32 -top-28" />
          <div className="relative mx-auto w-full max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div>
                <span className={eyebrow}>{sec.integrationsEyebrow}</span>
                <h2 className={`mt-4 ${h2}`}>
                  <Heading h={sec.integrations} />
                </h2>
                <p className={`mt-5 ${body}`}>{config.integrationsBody}</p>
              </div>

              <div className="rounded-3xl bg-white p-3 shadow-[0_30px_70px_-45px_rgba(15,23,42,0.6)] dark:bg-white/[0.05]">
                <div className="rounded-2xl bg-[#F3EDE2] p-5 dark:bg-transparent">
                  <p className={eyebrow}>During the call</p>
                  <ul className="mt-4 space-y-2.5">
                    {duringCall.map((text, i) => {
                      const Icon = DURING_CALL_ICONS[i % DURING_CALL_ICONS.length];
                      return (
                      <li key={text} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3.5 dark:bg-white/[0.06]">
                        <Icon className="h-4 w-4 shrink-0 text-[#D21323]" strokeWidth={2.2} />
                        <span className="flex-1 text-[14px] font-medium text-black dark:text-white">{text}</span>
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" strokeWidth={2.4} />
                      </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-14 border-t border-black/10 pt-9 dark:border-white/10">
              <p className={eyebrow}>{sec.toolsLabel}</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {config.integrations.map((name) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2.5 text-[14px] font-semibold text-black dark:border-white/12 dark:bg-white/5 dark:text-white"
                  >
                    <Zap className="h-3.5 w-3.5 text-[#D21323]" strokeWidth={2.4} />
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Trust ──────────────────────────────────────────────────────── */}
        <section className={`relative ${PLAIN} ${SECTION}`}>
          <SectionFx a="-left-36 top-[-4rem]" b="right-1/4 bottom-[-10rem]" />
          <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className={eyebrow}>{sec.trustEyebrow}</span>
              <h2 className={`mt-4 ${h2}`}>
                <Heading h={sec.trust} />
              </h2>
              <Link href="/security" className={`mt-8 ${btnPrimary}`}>
                {sec.securityCta}
                <BtnArrow />
              </Link>
            </div>

            <div>
              <ul className="divide-y divide-black/10 dark:divide-white/10">
                {trust.map((text, i) => {
                  const Icon = TRUST_ICONS[i % TRUST_ICONS.length];
                  return (
                    <li key={text} className="flex items-start gap-4 py-5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3EDE2] text-[#D21323] dark:bg-white/[0.06]">
                        <Icon className="h-4 w-4" strokeWidth={2.2} />
                      </span>
                      <span className="pt-1.5 text-[15.5px] leading-relaxed text-[#33302C] dark:text-gray-300">{text}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {certs.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-[13px] font-semibold text-[#57534E] dark:border-white/12 dark:text-gray-300"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#D21323]" strokeWidth={2.4} />
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ────────────────────────────────────────────────────────── */}
        <section className={`relative ${BAND} ${SECTION}`}>
          <SectionFx a="left-[-8rem] bottom-[-8rem]" b="right-[-10rem] top-[-6rem]" />
          <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <h2 className={h2}>
              <Heading h={sec.faq} />
            </h2>

            <div className="divide-y divide-black/10 dark:divide-white/10">
              {config.faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div key={f.question}>
                    <button
                      onClick={() => setOpenFaq(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="text-[16.5px] font-semibold text-black dark:text-white">{f.question}</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white dark:border-white/12 dark:bg-white/5">
                        <ChevronDown
                          className={`h-4 w-4 text-[#D21323] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                          strokeWidth={2.4}
                        />
                      </span>
                    </button>
                    {open && (
                      <p className="pb-6 pr-12 text-[15px] leading-relaxed text-[#3A3630] dark:text-gray-400">{f.answer}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Closing CTA ────────────────────────────────────────────────── */}
        <section className={`relative flex min-h-[min(100vh,880px)] items-center overflow-hidden ${BAND} px-4 py-24 text-center sm:px-6`}>
          <span aria-hidden className="hv-orb pointer-events-none absolute -left-32 top-[-6rem] h-[28rem] w-[28rem] rounded-full bg-[#D21323]/[0.12] blur-3xl" />
          <span aria-hidden className="hv-orb hv-orb-3 pointer-events-none absolute -right-32 bottom-[-8rem] h-[26rem] w-[26rem] rounded-full bg-[#9AA7B3]/[0.18] blur-3xl" />

          {/* Concentric rings, centred on the headline. Pure borders, so they
              cost nothing and scale with the section. */}
          {[520, 760, 1000].map((d) => (
            <span
              key={d}
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D21323]/12 sm:block dark:border-white/10"
              style={{ width: d, height: d }}
            />
          ))}

          {/* A bordered panel rather than copy floating on the band: a closing
              CTA has to read as a thing you act on, and the border is what
              separates it from the decoration behind it. */}
          <div className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-[28px] border border-black/10 bg-white/85 px-6 py-14 shadow-[0_30px_70px_-40px_rgba(15,23,42,0.45)] backdrop-blur-sm sm:px-16 dark:border-white/12 dark:bg-white/[0.05]">
            {/* Lit top edge, so the panel has an origin rather than sitting flat. */}
            <span aria-hidden className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#D21323] to-transparent" />

            {/* Waveform tick, the same motif as the product's call UI. */}
            <span className="mx-auto mb-7 flex items-end justify-center gap-1" aria-hidden>
              {[6, 12, 20, 9, 16, 7].map((h, i) => (
                <span key={i} className="w-[3px] rounded-full bg-[#D21323]" style={{ height: h }} />
              ))}
            </span>

            <h2 className="text-[clamp(1.8rem,3.6vw,2.7rem)] font-bold leading-[1.08] tracking-tight text-black dark:text-white">
              <Heading h={config.cta.heading} />
            </h2>
            <p className="mx-auto mt-5 max-w-md text-[15.5px] leading-relaxed text-[#33302C] dark:text-gray-300">
              {config.cta.body}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/pricing" className={btnPrimary}>
                {labelPrimary}
                <BtnArrow />
              </Link>
              <Link href="/contact-us" className={btnGhost}>
                {labelTalk}
                <BtnArrow dark={false} />
              </Link>
            </div>

          </div>
        </section>

        {/* Related trades. Centred, and as chips rather than a bare link row -
            at the foot of the page this is a menu, not a footnote. */}
        <section className={`${PLAIN} border-t border-black/[0.07] px-4 py-14 sm:px-6 dark:border-white/10`}>
          <div className="mx-auto max-w-6xl text-center">
            <p className={eyebrow}>Related industries</p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {config.related.map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="group inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-5 py-2.5 text-[14.5px] font-semibold text-[#33302C] transition-colors hover:border-[#D21323]/45 hover:text-[#D21323] dark:border-white/12 dark:bg-white/5 dark:text-gray-300"
                >
                  {label}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <PublicFooter />
      </div>
    </>
  );
}
