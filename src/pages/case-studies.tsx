import { useMemo, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  Award,
  Quote,
  Sparkles,
} from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";
import { APP_SIGNUP } from "@/lib/api";

/* ─────────────────────────────────────────────────────────────────────────────
   PLACEHOLDER CONTENT.

   Every figure, quote and attribution below is illustrative. Nothing here is a
   real customer record. Replace each entry with a verifiable case study — and
   with the customer's written permission for their name and numbers — before
   this page is linked from anywhere public. Publishing invented results as
   genuine customer outcomes is a legal exposure, not just an editorial one.
   ───────────────────────────────────────────────────────────────────────────── */

type Study = {
  industry: string;
  title: string;
  summary: string;
  results: { value: string; label: string }[];
  quote: string;
  attribution: string;
  featured?: boolean;
  /* Full write-up, where one has been published. */
  story?: string;
};

const STUDIES: Study[] = [
  {
    industry: "Locksmith",
    title: "Master Locksmith Oxnard stops missing calls and grows from 3 to 9",
    summary:
      "Daniel had a receptionist for five morning hours, but nights went uncovered and his technicians were out on jobs all day. Callacy answered the calls nobody else could take, and the team grew from three people to nine.",
    results: [
      { value: "3 → 9", label: "Team growth" },
      { value: "$200 → $89", label: "Receptionist cost to Callacy plan" },
      { value: "2 months", label: "Continued use, no major issues" },
    ],
    quote:
      "My receptionist handles the morning. My team handles the locksmith jobs. Callacy handles the calls when nobody else is available.",
    attribution: "Daniel · Owner, Master Locksmith Oxnard",
    featured: true,
    story: "/case-studies/master-locksmith-oxnard-callacy",
  },
  {
    industry: "Car Wash",
    title: "Brown Bear solves 90% of its call-handling problem with Callacy",
    summary:
      "The team was too busy working to answer every call, so pricing questions and bookings went unanswered. After a one-month free trial, Brown Bear reported that roughly 90% of its call-handling problem was solved, and the business grew from around 4 people to about 15.",
    results: [
      { value: "90%", label: "Of the call-handling problem solved" },
      { value: "4 → 15", label: "Approximate team growth" },
      { value: "~6 months", label: "Continued customer usage" },
    ],
    quote:
      "The team focuses on the work. Callacy Agent makes sure the phone keeps working for the business.",
    attribution: "Victor Odermat · Owner, Brown Bear Car Wash",
    featured: true,
    story: "/case-studies/brown-bear-callacy",
  },
  {
    industry: "HVAC",
    title: "Five-truck HVAC company stops losing peak-season calls",
    summary:
      "A July heatwave tripled inbound volume. Callacy answered every call, triaged the genuine emergencies to the on-call tech, and booked the rest straight into the dispatch calendar.",
    results: [
      { value: "3x", label: "Peak call volume absorbed" },
      { value: "0", label: "Calls to voicemail" },
      { value: "24/7", label: "Emergency routing" },
    ],
    quote:
      "The phones stopped being the bottleneck. Nobody in the office spends the morning rebuilding the run sheet any more.",
    attribution: "Operations manager · 5-truck HVAC company, Arizona",
    featured: true,
  },
  {
    industry: "Plumbing",
    title: "Emergency plumber converts the 2am calls it used to miss",
    summary:
      "Out-of-hours calls previously hit voicemail and the caller moved on. Callacy now qualifies the job, confirms the callout fee, and wakes the on-call plumber only when it is a real emergency.",
    results: [
      { value: "100%", label: "After-hours answered" },
      { value: "< 1s", label: "Time to answer" },
      { value: "1 in 4", label: "Night calls booked" },
    ],
    quote:
      "We were paying for an answering service that took messages. This one books the job while the customer is still on the phone.",
    attribution: "Owner · emergency plumbing business",
    featured: true,
  },
  {
    industry: "Dental",
    title: "Dental practice cuts no-shows with automated reminders",
    summary:
      "Reminder calls went out consistently for the first time, with a one-touch reschedule instead of a voicemail nobody returned.",
    results: [
      { value: "-38%", label: "No-show rate" },
      { value: "6 hrs", label: "Front-desk time saved weekly" },
      { value: "2 min", label: "Average rebooking time" },
    ],
    quote: "Reception stopped choosing between the person at the desk and the phone ringing.",
    attribution: "Practice manager · multi-chair dental clinic",
  },
  {
    industry: "Salon & Spa",
    title: "Salon doubles bookings taken outside opening hours",
    summary:
      "Stylists no longer break mid-appointment to answer the phone. Evening and Sunday enquiries convert instead of going cold.",
    results: [
      { value: "2x", label: "Out-of-hours bookings" },
      { value: "0 min", label: "Caller wait time" },
      { value: "15 hrs", label: "Staff time saved weekly" },
    ],
    quote: "My stylists focus on the client in the chair, not the phone on the counter.",
    attribution: "Owner · two-location salon",
  },
  {
    industry: "Auto Repair",
    title: "Workshop books more jobs without adding front-desk staff",
    summary:
      "Every enquiry gets a quote range and a slot while the caller is still interested, rather than a callback promise that arrives after they booked elsewhere.",
    results: [
      { value: "+27%", label: "Quote-to-booking rate" },
      { value: "100%", label: "Calls answered in bay hours" },
      { value: "$0", label: "Added headcount" },
    ],
    quote: "The techs stopped wiping their hands to answer a phone that was usually a price question.",
    attribution: "Service manager · independent workshop",
  },
  {
    industry: "Real Estate",
    title: "Agency responds to every portal enquiry within a minute",
    summary:
      "Speed-to-lead was the whole problem. Callacy calls new enquiries immediately, qualifies budget and timing, and books the inspection.",
    results: [
      { value: "< 60s", label: "Speed to first contact" },
      { value: "3x", label: "Inspections booked" },
      { value: "24/7", label: "Enquiry coverage" },
    ],
    quote: "Whoever calls first wins. We are now always first.",
    attribution: "Principal · residential sales agency",
  },
  {
    industry: "Electrical",
    title: "Electrical contractor recovers quotes that used to go cold",
    summary:
      "Automated follow-up touches every quote over the following fortnight, so nothing depends on someone remembering to chase it.",
    results: [
      { value: "+31%", label: "Quotes followed up" },
      { value: "3", label: "Touches per quote" },
      { value: "0", label: "Manual chasing" },
    ],
    quote: "We were not losing work on price. We were losing it on silence.",
    attribution: "Director · commercial electrical contractor",
  },
  {
    industry: "Roofing",
    title: "Roofer keeps storm-season enquiries from overflowing",
    summary:
      "Storm weeks bring a month of calls in three days. Every one gets answered, qualified, and queued for inspection in order of urgency.",
    results: [
      { value: "5x", label: "Storm-week volume handled" },
      { value: "100%", label: "Enquiries captured" },
      { value: "1 day", label: "Setup time" },
    ],
    quote: "The busiest week of the year used to be the one where we lost the most work.",
    attribution: "Owner · residential roofing company",
  },
];

const HERO_STATS = [
  { value: "24/7", label: "Answering, every day of the year" },
  { value: "< 1s", label: "Average time to answer" },
  { value: "$89", label: "Starting monthly cost" },
  { value: "1 day", label: "Typical time to go live" },
];

/* Each chip routes to its industry page — all twelve exist. */
const INDUSTRIES = [
  { name: "Legal", href: "/industries/law-firm" },
  { name: "Dental", href: "/industries/dental" },
  { name: "HVAC", href: "/industries/hvac" },
  { name: "Salon & Spa", href: "/industries/salon-and-spa" },
  { name: "Plumbing", href: "/industries/plumbing" },
  { name: "Real Estate", href: "/industries/real-estate" },
  { name: "Electrical", href: "/industries/electrician" },
  { name: "Roofing", href: "/industries/roofing" },
  { name: "Auto Repair", href: "/industries/automotive" },
  { name: "Medical", href: "/industries/medical-clinic" },
  { name: "Locksmith", href: "/industries/locksmith" },
  { name: "Veterinary", href: "/industries/vet" },
];

function SectionLabel({ index, children }: { index: string; children: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-red-700/20 bg-red-50 px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-red-700 dark:border-red-500/25 dark:bg-red-950/30 dark:text-red-400">
      <Sparkles className="h-3.5 w-3.5" />
      [{index}] {children}
    </span>
  );
}

function Heading({ lead, tail }: { lead: string; tail: string }) {
  return (
    <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
      <span className="text-gray-900 dark:text-white">{lead} </span>
      <span className="text-gray-400 dark:text-gray-500">{tail}</span>
    </h2>
  );
}

export default function CaseStudiesPage() {
  const [filter, setFilter] = useState("All");

  const tabs = useMemo(() => ["All", ...Array.from(new Set(STUDIES.map((s) => s.industry)))], []);
  const visible = useMemo(
    () => (filter === "All" ? STUDIES : STUDIES.filter((s) => s.industry === filter)),
    [filter],
  );
  const featured = visible.filter((s) => s.featured);
  const rest = visible.filter((s) => !s.featured);

  return (
    <PublicPageLayout
      title="Case Studies"
      description="See how businesses use Callacy AI to answer every call, book more jobs, and cut no-shows — with the numbers behind each result."
    >
      <div className="min-h-screen overflow-x-hidden bg-white text-gray-900 dark:bg-black dark:text-white">
        {/* ── 01 Hero ─────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-zinc-950 px-4 py-20 text-white sm:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(70%_100%_at_50%_0%,rgba(220,38,38,0.22),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:56px_56px]"
          />

          <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.18em] text-red-400">
              <Award className="h-3.5 w-3.5" />
              [01] Success stories
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              <span className="text-white">Real businesses, </span>
              <span className="bg-gradient-to-r from-red-500 to-rose-400 bg-clip-text text-transparent">
                real numbers
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg">
              How teams across trades, clinics and agencies use Callacy to answer every call, book
              more work, and stop losing the jobs that used to go to voicemail.
            </p>

            <dl className="mt-12 grid w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {HERO_STATS.map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-5 text-left transition-colors hover:border-white/20"
                >
                  <dt className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{value}</dt>
                  <dd className="mt-1.5 text-[13px] leading-snug text-gray-400">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Filter ──────────────────────────────────────────────────────── */}
        <div className="sticky top-16 z-30 border-b border-gray-200 bg-white/85 backdrop-blur dark:border-white/10 dark:bg-black/85">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-4">
            {tabs.map((tab) => {
              const active = tab === filter;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-[13px] font-bold transition ${
                    active
                      ? "bg-red-700 text-white shadow-lg shadow-red-700/25"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900 dark:bg-white/[0.06] dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 02 Featured ─────────────────────────────────────────────────── */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <SectionLabel index="02">Featured</SectionLabel>
              <Heading lead="Featured" tail="case studies" />
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-gray-600 dark:text-gray-400">
                The full story behind the numbers, start to finish.
              </p>
            </div>

            {featured.length === 0 ? (
              <p className="mt-12 text-center text-sm text-gray-500">
                No featured story for this industry yet — see the others below.
              </p>
            ) : (
              <div className="mt-12 grid gap-6 lg:grid-cols-2">
                {featured.map((study) => (
                  <article
                    key={study.title}
                    className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white transition-all hover:-translate-y-1 hover:border-red-700/30 hover:shadow-[0_30px_60px_-35px_rgba(185,28,28,0.45)] dark:border-white/10 dark:bg-white/[0.02]"
                  >
                    <div className="border-b border-gray-100 px-6 py-6 dark:border-white/10">
                      <div className="flex items-center gap-2 text-[12px] font-bold">
                        <span className="text-red-700 dark:text-red-400">{study.industry}</span>
                        <span className="text-gray-300 dark:text-gray-600">•</span>
                        <span className="text-gray-500 dark:text-gray-400">Case study</span>
                      </div>
                      <h3 className="mt-3 text-xl font-extrabold leading-snug tracking-tight text-gray-900 sm:text-2xl dark:text-white">
                        {study.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-7 text-gray-600 dark:text-gray-400">
                        {study.summary}
                      </p>
                    </div>

                    <div className="px-6 py-6">
                      <p className="text-[11px] font-black uppercase tracking-[0.16em] text-gray-400 dark:text-gray-500">
                        Key results
                      </p>
                      <dl className="mt-4 grid grid-cols-3 gap-3">
                        {study.results.map(({ value, label }) => (
                          <div
                            key={label}
                            className="rounded-xl bg-gray-50 px-3 py-4 text-center dark:bg-white/[0.04]"
                          >
                            <dt className="text-xl font-extrabold text-red-700 sm:text-2xl dark:text-red-400">
                              {value}
                            </dt>
                            <dd className="mt-1 text-[11.5px] leading-tight text-gray-500 dark:text-gray-400">
                              {label}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      <figure className="mt-6 border-l-[3px] border-red-700 pl-4 dark:border-red-500">
                        <Quote className="h-4 w-4 text-red-700/40 dark:text-red-400/40" />
                        <blockquote className="mt-2 text-[14.5px] italic leading-7 text-gray-700 dark:text-gray-300">
                          “{study.quote}”
                        </blockquote>
                        <figcaption className="mt-2 text-[12.5px] font-semibold text-gray-500 dark:text-gray-400">
                          — {study.attribution}
                        </figcaption>
                      </figure>

                      {study.story && (
                        <>
                          <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-red-700 transition-transform group-hover:translate-x-0.5 dark:text-red-400">
                            Read full story <ArrowRight className="h-4 w-4" />
                          </span>
                          {/* Covers the card, so the whole thing is the target. */}
                          <Link
                            href={study.story}
                            className="absolute inset-0 z-10 rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                          >
                            <span className="sr-only">Read the full story: {study.title}</span>
                          </Link>
                        </>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── 03 More stories ─────────────────────────────────────────────── */}
        <section className="bg-gray-50 px-4 py-20 sm:py-24 dark:bg-white/[0.02]">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <SectionLabel index="03">More stories</SectionLabel>
              <Heading lead="More" tail="success stories" />
              <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-gray-600 dark:text-gray-400">
                Businesses of every size are seeing the same thing: the calls stop going missing.
              </p>
            </div>

            {rest.length === 0 ? (
              <p className="mt-12 text-center text-sm text-gray-500">
                Nothing else in this industry yet — try another filter.
              </p>
            ) : (
              <div className="mt-12 grid gap-5 md:grid-cols-2">
                {rest.map((study) => (
                  <article
                    key={study.title}
                    className="group relative flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-red-700/30 hover:shadow-xl dark:border-white/10 dark:bg-black"
                  >
                    <div className="flex items-center gap-2 text-[12px] font-bold">
                      <span className="text-red-700 dark:text-red-400">{study.industry}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold leading-snug tracking-tight text-gray-900 dark:text-white">
                      {study.title}
                    </h3>

                    <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-gray-100 py-4 dark:border-white/10">
                      {study.results.map(({ value, label }) => (
                        <div key={label}>
                          <dt className="text-lg font-extrabold text-red-700 dark:text-red-400">{value}</dt>
                          <dd className="mt-0.5 text-[11px] leading-tight text-gray-500 dark:text-gray-400">
                            {label}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <blockquote className="mt-4 text-[13.5px] italic leading-6 text-gray-600 dark:text-gray-400">
                      “{study.quote}”
                    </blockquote>
                    <p className="mt-2 text-[12px] font-semibold text-gray-500 dark:text-gray-500">
                      — {study.attribution}
                    </p>

                    {study.story && (
                      <>
                        <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-bold text-red-700 transition-transform group-hover:translate-x-0.5 dark:text-red-400">
                          Read full story <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                        <Link
                          href={study.story}
                          className="absolute inset-0 z-10 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
                        >
                          <span className="sr-only">Read the full story: {study.title}</span>
                        </Link>
                      </>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── 04 Industries ───────────────────────────────────────────────── */}
        <section className="px-4 py-20 sm:py-24">
          <div className="mx-auto max-w-4xl text-center">
            <SectionLabel index="04">Industries</SectionLabel>
            <Heading lead="Trusted across" tail="every service business" />
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-7 text-gray-600 dark:text-gray-400">
              From trades to clinics to agencies, the problem is the same — the phone rings while
              everyone is already busy.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {INDUSTRIES.map(({ name, href }) => (
                <Link
                  key={name}
                  href={href}
                  className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-[13px] font-semibold text-gray-700 transition-all hover:-translate-y-0.5 hover:border-red-700/30 hover:text-red-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300 dark:hover:text-red-400"
                >
                  {name}
                </Link>
              ))}
            </div>

            <Link
              href="/industries"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-red-50 px-6 py-3 text-[14px] font-bold text-red-700 transition hover:bg-red-100 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-950/50"
            >
              View all industries <ArrowRight className="h-4 w-4" />
            </Link>

          </div>
        </section>

        {/* ── 05 CTA ──────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-zinc-950 px-4 py-20 text-white sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] bg-[radial-gradient(60%_100%_at_50%_100%,rgba(220,38,38,0.22),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <span className="text-[11px] font-black uppercase tracking-[0.18em] text-gray-400">
              [05] Get started
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              <span className="text-white">Ready to write </span>
              <span className="text-gray-500">the next one?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-gray-300">
              Try Callacy free for one month, capped at 90 minutes. No card, no setup project — most
              businesses are live the same day.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={APP_SIGNUP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-8 py-4 text-[15px] font-bold text-white shadow-lg shadow-red-700/25 transition hover:bg-red-800"
              >
                Get started <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </PublicPageLayout>
  );
}
