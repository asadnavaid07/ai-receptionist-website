import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BellRing,
  CalendarCheck,
  Check,
  Database,
  PhoneCall,
  Quote,
  Scale,
  UserCheck,
} from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";
import { APP_SIGNUP } from "@/lib/api";

/* ─────────────────────────────────────────────────────────────────────────────
   PLACEHOLDER CASE STUDY.

   The firm, the person, the quotes and every figure below are illustrative —
   this is the page template, not a real customer record. Before this page is
   published or linked from anywhere public, replace it with a real customer's
   verified numbers and their written sign-off on the quote and attribution.
   Presenting invented results as a genuine customer outcome is a legal
   exposure (FTC endorsement rules), not just an editorial one.
   ───────────────────────────────────────────────────────────────────────────── */

const STATS = [
  { value: "340%", label: "Increase in client intake" },
  { value: "24/7", label: "Lead capture availability" },
  { value: "45 sec", label: "Average response time" },
];

/* What the firm actually switched on. */
const FEATURES = [
  { Icon: PhoneCall, label: "24/7 call answering" },
  { Icon: UserCheck, label: "Lead qualification" },
  { Icon: CalendarCheck, label: "Consultation scheduling" },
  { Icon: BellRing, label: "Urgent case alerts" },
  { Icon: Database, label: "CRM integration" },
  { Icon: BarChart3, label: "Call analytics" },
];

const RESULTS = [
  {
    lead: "340% increase in qualified leads",
    rest: "from after-hours calls that were previously missed",
  },
  {
    lead: "45-second average response time",
    rest: "compared to 4+ hours previously",
  },
  {
    lead: "$2.1M additional revenue",
    rest: "in the first year from captured cases",
  },
  {
    lead: "Zero missed calls",
    rest: "during nights, weekends, and holidays",
  },
];

export default function WilsonLawGroupCaseStudy() {
  return (
    <PublicPageLayout
      title="Wilson Law Group Case Study"
      description="How a personal injury firm grew client intake 340% by answering every after-hours call with Callacy AI."
    >
      <div className="min-h-screen bg-white text-gray-900 dark:bg-black dark:text-white">
        {/* ── Hero ────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-zinc-950 px-4 pb-16 pt-14 text-white sm:pb-20 sm:pt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(70%_100%_at_50%_0%,rgba(220,38,38,0.22),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:56px_56px]"
          />

          <div className="relative mx-auto max-w-4xl">
            {/* Both of these are inline-flex, so the chip needs its own block
                or it sits on the same line as the back link. */}
            <div>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-gray-400 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                All case studies
              </Link>
            </div>

            <div className="mt-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-red-500/25 bg-red-500/10 px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-red-400">
                <Scale className="h-3.5 w-3.5 shrink-0" />
                Legal case study
              </span>
            </div>

            <h1 className="mt-6 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
              How Wilson Law Group increased client intake by{" "}
              <span className="bg-gradient-to-r from-red-500 to-rose-400 bg-clip-text text-transparent">340%</span>
            </h1>

            <figure className="mt-8 border-l-[3px] border-red-500 pl-5">
              <blockquote className="text-[15.5px] italic leading-8 text-gray-300 sm:text-lg">
                “We were losing cases we should have won simply because we couldn't answer the phone.
                Now every call gets answered, day or night.”
              </blockquote>
              <figcaption className="mt-3 text-[13.5px] font-bold text-white">
                Michael Wilson
                <span className="font-medium text-gray-400"> · Managing Partner, Wilson Law Group · Chicago, IL</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── Stats ───────────────────────────────────────────────────────── */}
        <section className="border-b border-gray-200 bg-gray-50 px-4 py-10 dark:border-white/10 dark:bg-white/[0.02]">
          <dl className="mx-auto grid max-w-4xl grid-cols-1 gap-6 text-center sm:grid-cols-3">
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <dt className="text-3xl font-extrabold tracking-tight text-red-700 sm:text-4xl dark:text-red-400">
                  {value}
                </dt>
                <dd className="mt-1.5 text-[13px] font-medium text-gray-500 dark:text-gray-400">{label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── Body ────────────────────────────────────────────────────────── */}
        <article className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">The challenge</h2>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Wilson Law Group, a personal injury firm in Chicago, was losing potential clients to
            competitors who responded faster. With calls coming in at all hours — especially after
            accidents — they were missing critical opportunities whenever the office was closed.
          </p>
        

          <h2 className="mt-14 text-2xl font-extrabold tracking-tight sm:text-3xl">The solution</h2>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The firm deployed Callacy as its 24/7 intake line. The AI receptionist was trained on
            their specific practice areas, qualification criteria, and intake procedures.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Now when a potential client calls, day or night, Callacy answers within seconds, gathers
            the essential case information, qualifies the lead, and schedules a consultation. Urgent
            cases trigger an immediate alert to the on-call attorney.
          </p>

          {/* Pull quote */}
          <figure className="mt-14 rounded-3xl border border-gray-200 bg-gray-50 p-7 dark:border-white/10 dark:bg-white/[0.03] sm:p-9">
            <Quote className="h-6 w-6 text-red-700/30 dark:text-red-400/30" />
            <blockquote className="mt-3 text-[17px] italic leading-9 text-gray-800 dark:text-gray-200">
              “Callacy transformed our practice. We're now capturing leads we never knew we were
              missing. Our intake is up 340%, and the ROI has been incredible. It's like having a
              tireless intake specialist who never sleeps.”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-red-700/10 text-[13px] font-black text-red-700 dark:text-red-400">
                MW
              </span>
              <span>
                <span className="block text-[14px] font-bold text-gray-900 dark:text-white">Michael Wilson</span>
                <span className="block text-[13px] text-gray-500 dark:text-gray-400">Managing Partner</span>
              </span>
            </figcaption>
          </figure>

          <h2 className="mt-14 text-2xl font-extrabold tracking-tight sm:text-3xl">The results</h2>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Within 90 days of going live, Wilson Law Group saw measurable results:
          </p>
          <ul className="mt-6 space-y-3.5">
            {RESULTS.map(({ lead, rest }) => (
              <li key={lead} className="flex gap-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red-700/10 text-red-700 dark:text-red-400">
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-[16px] leading-7 text-gray-700 dark:text-gray-300">
                  <strong className="font-bold text-gray-900 dark:text-white">{lead}</strong> {rest}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-7 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The firm has since grown from three attorneys to seven, attributing that growth directly
            to the increased case volume.
          </p>

          <h2 className="mt-14 text-2xl font-extrabold tracking-tight sm:text-3xl">Features used</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {FEATURES.map(({ Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-red-700/10 text-red-700 dark:text-red-400">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-[14.5px] font-semibold text-gray-800 dark:text-gray-200">{label}</span>
              </li>
            ))}
          </ul>

          <section className="mt-14 rounded-3xl border border-gray-200 bg-gray-50 p-7 dark:border-white/10 dark:bg-white/[0.03] sm:p-8">
            <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">About Wilson Law Group</h2>
            <p className="mt-4 text-[15.5px] leading-8 text-gray-700 dark:text-gray-300">
              Wilson Law Group is a personal injury firm serving the greater Chicago area since 2018.
              They specialise in auto accidents, slip and fall cases, and workplace injuries. With a
              team of seven attorneys and a commitment to client advocacy, they've recovered over $50
              million for their clients.
            </p>
          </section>
        </article>

        {/* ── CTA ─────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-zinc-950 px-4 py-16 text-white sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] bg-[radial-gradient(60%_100%_at_50%_100%,rgba(220,38,38,0.22),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
              Every missed call is a case going somewhere else
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-8 text-gray-300">
              Try Callacy free for one month, capped at 90 minutes, before connecting it to your
              firm's line.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={APP_SIGNUP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-8 py-4 text-[15px] font-bold text-white shadow-lg shadow-red-700/25 transition hover:bg-red-800"
              >
                Get started <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/case-studies"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-8 py-4 text-[15px] font-bold text-white transition hover:bg-white/10"
              >
                Read more stories
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PublicPageLayout>
  );
}
