import type { CSSProperties } from "react";
import { Link } from "wouter";
import { ArrowRight, Quote as QuoteIcon, Star } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import PublicPageLayout from "@/components/public-page-layout";
import { APP_SIGNUP } from "@/lib/api";

const CANONICAL = "https://callacy.com/testimonials";

/* ─────────────────────────────────────────────────────────────────────────────
   Every entry below is already published elsewhere on this site, in the
   landing page testimonial section or on /about. The two named case-study customers are deliberately not repeated
   here — they have their own pages, linked from the story deck further down.
   Do not add an entry that isn't a real customer with permission to be quoted
   by name; a testimonials page is exactly where invented praise becomes a legal
   problem rather than an editorial one.
   ───────────────────────────────────────────────────────────────────────────── */
type Testimonial = {
  quote: string;
  name: string;
  initials: string;
  role: string;
  company: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Our lead response time used to be measured in hours. Now it's measured in seconds. The CRM and dialer work together automatically, and we've booked 40% more showings since switching.",
    name: "Marcus Johnson",
    initials: "MJ",
    role: "Broker",
    company: "Premier Realty",
  },
  {
    quote:
      "After-hours calls used to either go to voicemail or wake somebody up. Emergencies get routed straight through now, and the routine stuff is handled without anyone losing sleep.",
    name: "Linda Martinez",
    initials: "LM",
    role: "Owner",
    company: "QuickFix Plumbing",
  },
  {
    quote:
      "Our front desk used to drown in the phone. Now they barely touch it. Bookings happen automatically, scripts get routed where they need to go, and the team can actually look after the patients standing right in front of them.",
    name: "Dr. Priya Kapoor",
    initials: "PK",
    role: "Practice Manager",
    company: "North Shore Family Clinic",
  },
  {
    quote:
      "We were watching inquiries walk to the agent who answered fastest. Callacy answers fastest. Every time. Our conversion on first-call leads has more than doubled since switching.",
    name: "Liam Bennett",
    initials: "LB",
    role: "Director",
    company: "Bennett Property Group",
  },
  {
    quote:
      "We kept missing calls whenever we were out on a job. Callacy picks up now, takes down the details, and gets the message to the right tradie before we're even back at the van.",
    name: "Mick Sullivan",
    initials: "MS",
    role: "Trade Business Owner",
    company: "Hamilton",
  },
  {
    quote:
      "I thought it would feel robotic. It does not. My customers have no idea they are speaking to an AI front desk and honestly neither would I if I did not know. Setup was painless and the difference it has made to how smoothly my business runs is significant.",
    name: "Business Owner",
    initials: "AB",
    role: "Home Services",
    company: "Alberta",
  },
  {
    quote:
      "Being a mortgage broker means I am always on a call when new clients try to reach me. Callacy handles those inbound calls now, qualifies the basics, and drops me a summary. Three new clients in the first month came through calls I would have missed without it.",
    name: "Mortgage Broker",
    initials: "BC",
    role: "Independent",
    company: "British Columbia",
  },
  {
    quote:
      "Callacy answers every rental enquiry the moment it comes in, qualifies the caller, and books the viewing straight into our calendar. Our agents walk into every open home already briefed.",
    name: "Sales Manager",
    initials: "AP",
    role: "Sales Manager",
    company: "Auckland Property Group",
  },
  {
    quote:
      "We were losing four or five new patient calls a week just because the front desk was slammed. Callacy handles the overflow, and our schedule has been fully booked since week one.",
    name: "Sarah K.",
    initials: "SK",
    role: "Practice Owner",
    company: "Dental Clinic",
  },
];

/* The published case studies, cycled by the deck beside "Our customer stories".
   Figures here must match the case study each card points at. */
const STORY_DECK = [
  {
    company: "Brown Bear",
    industry: "Car wash",
    headline: "90% of the call-handling problem, solved",
    delay: "0s",
    stats: [
      { value: "90%", label: "Problem solved" },
      { value: "4 → 15", label: "Team growth" },
      { value: "~6 mo", label: "Still running" },
    ],
  },
  {
    company: "Master Locksmith Oxnard",
    industry: "Locksmith",
    headline: "Nights covered, technicians left on the job",
    delay: "-5s",
    stats: [
      { value: "3 → 9", label: "Team growth" },
      { value: "$89", label: "Monthly plan" },
      { value: "2 mo", label: "No major issues" },
    ],
  },
  {
    company: "Read them in full",
    industry: "More stories",
    headline: "What each business was losing to the phone",
    delay: "-10s",
    stats: [
      { value: "24/7", label: "Coverage" },
      { value: "0", label: "Calls to voicemail" },
      { value: "1 mo", label: "Free trial" },
    ],
  },
];

const SOCIALS = [
  { Icon: FaFacebookF, label: "Facebook", href: "https://www.facebook.com/share/1ADVJcQ5Ts/?mibextid=wwXIfr" },
  { Icon: FaXTwitter, label: "X", href: "https://x.com/callacyofficial?s=21" },
  { Icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/callacyofficial?igsh=cDFnMGZkdGU1bjc1&utm_source=qr" },
  { Icon: FaLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com/company/callacyai/about/?viewAsMember=true" },
];

export default function TestimonialsPage() {
  return (
    <PublicPageLayout
      title="Customer Testimonials | What Businesses Say About Callacy"
      description="Real businesses on what changed after Callacy started answering the phone — fewer missed calls, faster response, and teams that stay on the job."
    >
      <div className="min-h-screen bg-[#f6f6fb] text-gray-900 dark:bg-black dark:text-white">
        {/* ── Hero ──────────────────────────────────────────────────────────
            A light section rather than a dark slab: soft brand washes bloom in
            from the corners, a faint grid fades out before it reaches the copy,
            and the whole thing falls off into the page ground below. */}
        <section className="relative isolate overflow-hidden bg-white px-4 py-24 dark:bg-zinc-950 sm:py-32">
          {/* Primary wash, centred above the headline. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[38rem] w-[80rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(220,38,38,0.14),transparent)] dark:bg-[radial-gradient(closest-side,rgba(220,38,38,0.34),transparent)]"
          />
          {/* Offset companions, so the light reads as depth and not a spotlight. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-20 h-[26rem] w-[26rem] rounded-full bg-rose-400/20 blur-[120px] dark:bg-rose-600/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-10 h-[24rem] w-[24rem] rounded-full bg-amber-300/20 blur-[120px] dark:bg-orange-500/10"
          />
          {/* Grid, masked so it never runs under the copy. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(75%_60%_at_50%_45%,transparent,black)] dark:opacity-[0.18] dark:[background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)]"
          />
          {/* Hairline of brand across the top edge. */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent dark:via-red-500/60"
          />
          {/* Falloff into the page ground below. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent dark:from-zinc-950"
          />

          <div className="relative mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white">
              We could tell you it works.{" "}
              <span className="bg-gradient-to-r from-red-600 to-rose-500 bg-clip-text text-transparent dark:from-red-500 dark:to-rose-400">
                They already have.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-8 text-gray-600 dark:text-gray-300">
              Owners who were losing calls to voicemail, job sites and after-hours gaps, on what
              actually changed once Callacy started answering the phone.
            </p>
          </div>
        </section>

        {/* ── Testimonials grid ─────────────────────────────────────────────── */}
        <section className="px-4 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-4 py-1.5 text-[13px] font-bold text-amber-700 dark:text-amber-400">
                <Star aria-hidden="true" className="h-3.5 w-3.5 fill-current" />
                Trusted by growing businesses
              </span>
              <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Testimonials from our customers
              </h2>
              <p className="mt-4 text-[16px] leading-8 text-gray-600 dark:text-gray-400">
                We could tell you a lot about why answering every call matters. But the people already
                running their phone lines on Callacy make the point better than we can, so we'll let them
                do the talking.
              </p>
            </div>

            <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TESTIMONIALS.map(({ quote, name, initials, role, company }) => (
                <li
                  key={name + company}
                  className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-red-700/10 text-[15px] font-black text-red-700 dark:text-red-400"
                    >
                      {initials}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[15px] font-bold text-gray-900 dark:text-white">
                        {name}
                      </span>
                      <span className="block truncate text-[13px] font-semibold text-red-700 dark:text-red-400">
                        {role} · {company}
                      </span>
                    </span>
                  </div>

                  <blockquote className="mt-5 flex-1 text-[15px] italic leading-7 text-gray-700 dark:text-gray-300">
                    “{quote}”
                  </blockquote>

                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Case studies: the long version of the same stories ────────────── */}
        <section className="bg-white px-4 py-16 dark:bg-white/[0.02] sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Our customer stories</h2>
              <p className="mt-4 text-[16px] leading-8 text-gray-600 dark:text-gray-400">
                If you'd like more than a quote, the full write-ups walk through what each business was
                losing to the phone, what changed after Callacy answered it, and the numbers they were
                willing to put their name to.
              </p>
              <Link
                href="/case-studies"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-red-700 px-7 py-3.5 text-[14px] font-bold uppercase tracking-wide text-white shadow-lg shadow-red-700/25 transition hover:bg-red-800"
              >
                View our case studies
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            {/* The published stories, cycling in place. Each card holds the
                front of the stack for a third of a shared 15s clock. */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="relative h-[19rem]">
                {STORY_DECK.map(({ company, industry, headline, stats, delay }) => (
                  <article
                    key={company}
                    style={{ "--card-delay": delay } as CSSProperties}
                    className="animate-story-card absolute inset-0 flex flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-xl shadow-gray-900/10 dark:border-white/10 dark:bg-zinc-900 dark:shadow-black/40"
                  >
                    <span className="text-[11px] font-black uppercase tracking-[0.14em] text-red-700 dark:text-red-400">
                      {industry}
                    </span>
                    <h3 className="mt-3 text-[19px] font-extrabold leading-tight tracking-tight text-gray-900 dark:text-white">
                      {headline}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] font-semibold text-gray-500 dark:text-gray-400">
                      {company}
                    </p>

                    <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-gray-100 pt-5 dark:border-white/10">
                      {stats.map(({ value, label }) => (
                        <div key={label}>
                          <dt className="text-[19px] font-extrabold tracking-tight text-red-700 dark:text-red-400">
                            {value}
                          </dt>
                          <dd className="mt-1 text-[11.5px] leading-4 text-gray-500 dark:text-gray-400">
                            {label}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </article>
                ))}
              </div>

              <div className="mt-5 flex justify-center gap-2" aria-hidden="true">
                {STORY_DECK.map(({ company, delay }) => (
                  <span
                    key={company}
                    style={{ "--card-delay": delay } as CSSProperties}
                    className="animate-story-pip h-1.5 w-6 rounded-full bg-white/20"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Free trial card ───────────────────────────────────────────────── */}
        <section className="px-4 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-3xl bg-amber-50 px-8 py-10 dark:bg-amber-950/20 sm:px-12 sm:py-12">
              <div className="relative max-w-2xl">
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Start free and hear it for yourself
                </h2>
                <p className="mt-3 text-[15.5px] leading-8 text-gray-700 dark:text-gray-300">
                  Try Callacy free for one month, capped at 90 minutes, before connecting it to your
                  business line. No card, no commitment, and your own messiest call as the test.
                </p>
                <a
                  href={APP_SIGNUP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-red-700 px-7 py-3.5 text-[14px] font-bold uppercase tracking-wide text-white shadow-lg shadow-red-700/25 transition hover:bg-red-800"
                >
                  Start free trial
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>

              {/* Quiet brand mark rather than an illustration we don't have. */}
              <QuoteIcon
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 right-4 hidden h-40 w-40 text-red-700/10 lg:block dark:text-red-400/10"
              />
            </div>
          </div>
        </section>

        {/* ── Questions ─────────────────────────────────────────────────────── */}
        <section className="bg-white px-4 py-16 dark:bg-white/[0.02] sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Still have questions about Callacy?
              </h2>
              <p className="mt-4 text-[16px] leading-8 text-gray-600 dark:text-gray-400">
                Send us a message and a real person will get back to you. You can also reach us on social
                if that's easier.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-7 py-3.5 text-[14px] font-bold uppercase tracking-wide text-white shadow-lg shadow-red-700/25 transition hover:bg-red-800"
                >
                  Get in touch
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>

                <div className="flex items-center gap-2">
                  {SOCIALS.map(({ Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-gray-200 text-gray-600 transition hover:border-red-700/40 hover:text-red-700 dark:border-white/10 dark:text-gray-400 dark:hover:text-red-400"
                    >
                      <Icon aria-hidden="true" className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* The source is a 232x324 portrait, so it sits contained and
                centred inside the circle rather than being cropped to fill it. */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="grid aspect-square place-items-center overflow-hidden rounded-full bg-red-700/10">
                <img
                  src="/new32.webp"
                  alt=""
                  loading="lazy"
                  width={232}
                  height={324}
                  className=" w-full max-w-full object-cover pt-2"
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </PublicPageLayout>
  );
}
