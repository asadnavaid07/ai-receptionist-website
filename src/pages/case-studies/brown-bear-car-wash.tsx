import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CalendarCheck,
  Check,
  PhoneCall,
  Quote,
  Sparkles,
  Car,
} from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";
import { APP_SIGNUP } from "@/lib/api";

const STATS = [
  { value: "$8,000", label: "Revenue increase in 3 months" },
  { value: "24/7", label: "Front desk availability" },
  { value: "30 sec", label: "Average response time" },
];

const FEATURES = [
  { Icon: PhoneCall, label: "24/7 call answering" },
  { Icon: Sparkles, label: "Service and pricing information" },
  { Icon: CalendarCheck, label: "Appointment and membership booking" },
  { Icon: BarChart3, label: "Call analytics" },
];

const RESULTS = [
  {
    lead: "$8,000 increase in revenue",
    rest: "directly tied to calls that were previously missed",
  },
  {
    lead: "30-second average response time",
    rest: "on every incoming call",
  },
  {
    lead: "Zero missed calls",
    rest: "during peak hours and after closing",
  },
  {
    lead: "Noticeable rise in new membership sign-ups",
    rest: "from callers who previously would have gone elsewhere",
  },
];

export default function BrownBearCarWashCaseStudy() {
  return (
    <PublicPageLayout
      title="Brown Bear Car Wash: $8K Revenue Boost in 3 Months"
      description="See how Brown Bear Car Wash stopped missing calls and added $8,000 in revenue in just 3 months with a 24/7 AI front desk receptionist."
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
                <Car className="h-3.5 w-3.5 shrink-0" />
                Automotive case study
              </span>
            </div>

            <h1 className="mt-6 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
              How Brown Bear Car Wash boosted revenue by{" "}
              <span className="bg-gradient-to-r from-red-500 to-rose-400 bg-clip-text text-transparent">$8,000</span>{" "}
              in just three months
            </h1>

            <figure className="mt-8 border-l-[3px] border-red-500 pl-5">
              <blockquote className="text-[15.5px] italic leading-8 text-gray-300 sm:text-lg">
                “Before Callacy, half our calls went unanswered during busy hours. Customers would
                just hang up and go somewhere else. Now every call gets picked up, and we're not
                losing business anymore.”
              </blockquote>
              <figcaption className="mt-3 text-[13.5px] font-bold text-white">
                Victor Odermat
                <span className="font-medium text-gray-400"> · Owner, Brown Bear Car Wash</span>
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
            Brown Bear Car Wash was a busy local car wash getting steady walk-in traffic, but phone
            calls were falling through the cracks. Staff were often occupied washing cars or handling
            customers on-site, so incoming calls about pricing, membership plans, and appointment
            slots frequently went to voicemail. Many callers simply hung up and called a competitor
            instead.
          </p>

          <h2 className="mt-14 text-2xl font-extrabold tracking-tight sm:text-3xl">The solution</h2>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Brown Bear Car Wash brought in Callacy as their AI front desk receptionist. The system
            was set up to handle common customer questions, explain service packages and pricing, and
            book appointments automatically, all without a single call going unanswered.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Now, whether it's a quick question about a wash package or someone wanting to sign up for
            a monthly membership, Callacy answers immediately, gives accurate information, and books
            the customer in on the spot.
          </p>

          {/* Pull quote */}
          <figure className="mt-14 rounded-3xl border border-gray-200 bg-gray-50 p-7 dark:border-white/10 dark:bg-white/[0.03] sm:p-9">
            <Quote className="h-6 w-6 text-red-700/30 dark:text-red-400/30" />
            <blockquote className="mt-3 text-[17px] italic leading-9 text-gray-800 dark:text-gray-200">
              “Callacy has been a game changer for us. We used to worry about missing calls during
              our busiest hours. Now we don't even think about it. Every customer gets answered right
              away, and we're seeing real numbers to prove it's working.”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-red-700/10 text-[13px] font-black text-red-700 dark:text-red-400">
                VO
              </span>
              <span>
                <span className="block text-[14px] font-bold text-gray-900 dark:text-white">Victor Odermat</span>
                <span className="block text-[13px] text-gray-500 dark:text-gray-400">Owner</span>
              </span>
            </figcaption>
          </figure>

          <h2 className="mt-14 text-2xl font-extrabold tracking-tight sm:text-3xl">The results</h2>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Within three months of going live, Brown Bear Car Wash saw clear, measurable growth:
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
            The team now spends less time juggling the phone and more time focused on delivering
            quality service to customers already on-site.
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
            <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">About Brown Bear Car Wash</h2>
            <p className="mt-4 text-[15.5px] leading-8 text-gray-700 dark:text-gray-300">
              Brown Bear Car Wash is a locally owned car wash known for quality service and quick
              turnaround times. Under the ownership of Victor Odermat, the business has built a loyal
              customer base through consistent, reliable service and a focus on customer
              satisfaction.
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
              Every missed call is a customer going somewhere else
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-8 text-gray-300">
              Try Callacy free for one month, capped at 90 minutes, before connecting it to your
              business line.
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
