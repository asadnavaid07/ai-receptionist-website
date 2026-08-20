import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Check, ChevronRight } from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";
import { APP_SIGNUP } from "@/lib/api";

const CANONICAL = "https://callacy.com/case-studies/brown-bear-callacy";
const link = "font-semibold text-red-700 hover:underline dark:text-red-400";

const SECTIONS = [
  { id: "overview", label: "From missed calls to more reliable customer communication" },
  { id: "challenge", label: "The challenge: the team was busy, the phone didn't stop" },
  { id: "solution", label: "The solution: Callacy Agent as first point of contact" },
  { id: "workflow", label: "How Callacy fit into Brown Bear's workflow" },
  { id: "trial", label: "The one-month trial" },
  { id: "growth", label: "From solving missed calls to growing the business" },
  { id: "paid-customer", label: "From free trial to paid customer" },
  { id: "six-months", label: "Nearly six months of continued use" },
  { id: "why-continued", label: "Why Brown Bear continued with Callacy" },
  { id: "results", label: "The results" },
  { id: "journey", label: "The customer journey" },
  { id: "key-results", label: "Key results" },
  { id: "takeaway", label: "The takeaway" },
];

const STATS = [
  { value: "90%", label: "Of the call-handling problem solved" },
  { value: "4 → 15", label: "Approximate team growth" },
  { value: "~6 months", label: "Continued customer usage" },
];

const RESULTS = [
  { value: "90%", label: "Call-related problem solved" },
  { value: "60% → more", label: "Previously capturing only ~60% of revenue opportunities because calls weren't always answered on time" },
  { value: "4 → 15", label: "Approximate team growth" },
  { value: "$89/month", label: "Plan chosen after the free trial" },
  { value: "Under $100/mo", label: "Call handling without hiring a dedicated receptionist" },
  { value: "Natural", label: "Customers didn't feel like they were speaking with an AI" },
];

const BEFORE = [
  "Calls could be missed while the team was working.",
  "Potential customers could leave without speaking to anyone.",
  "Pricing questions could interrupt employees.",
  "Bookings depended heavily on team availability.",
  "Booking confirmations required additional effort.",
  "Customer follow-up could be difficult to manage consistently.",
  "Brown Bear estimated it was capturing only around 60% of potential revenue opportunities.",
  "Hiring a dedicated receptionist was being considered as an additional expense.",
];

const AFTER = [
  "Callacy Agent answered incoming calls.",
  "Customers had an immediate point of contact.",
  "Common questions could be handled automatically.",
  "Pricing conversations could be addressed.",
  "Customers could make bookings.",
  "Booking acknowledgment texts could be sent.",
  "Booking information was available in the CRM.",
  "Appointment reminders could be automated.",
  "More customer opportunities could be captured.",
  "The team could remain focused on its work.",
  "Brown Bear avoided the need to hire a dedicated receptionist for this workload.",
];

const TIMELINE = [
  {
    date: "February 2, 2026",
    title: "Brown Bear contacts Callacy",
    body: "Victor Odermat and the Brown Bear team discuss their problem with missed calls while employees are busy working.",
  },
  {
    date: "February 2 – March 3",
    title: "One-month free trial",
    body: "Brown Bear tests Callacy Agent with real customer calls.",
  },
  {
    date: "March 3, 2026",
    title: "Results reviewed",
    body: "Brown Bear reports that approximately 90% of its call-related problem has been solved.",
  },
  {
    date: "March 3, 2026",
    title: "Customer feedback collected",
    body: "Brown Bear gathers feedback from customers who interacted with Callacy Agent. Customers report that the conversations felt natural and they didn't feel like they were talking to an AI.",
  },
  {
    date: "March 3, 2026",
    title: "Becomes a paid customer",
    body: "Brown Bear subscribes to the $89/month plan.",
  },
  {
    date: "March – August 2026",
    title: "Business growth",
    body: "With more calls being handled and more opportunities captured, Brown Bear expands its team from approximately 4 people to around 15.",
  },
  {
    date: "August 2026",
    title: "Nearly six months later",
    body: "Brown Bear continues using Callacy with no significant problems reported.",
  },
];

/* Sidebar index that tracks the reader's position through the story. */
function TableOfContents() {
  const [activeId, setActiveId] = useState(SECTIONS[0].id);

  useEffect(() => {
    const els = SECTIONS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-100px 0px -65% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: "smooth" });
  };

  return (
    <aside className="sticky top-24 hidden w-72 shrink-0 self-start lg:block">
      <nav className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
        <p className="border-b border-gray-200 pb-3 text-[15px] font-bold text-gray-900 dark:border-white/10 dark:text-white">
          Table of contents
        </p>
        <ol className="mt-3 flex flex-col gap-0.5">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className={`w-full rounded-md px-2 py-1.5 text-left text-[13px] leading-snug transition-colors hover:bg-red-500/5 ${
                  activeId === id
                    ? "font-bold text-red-700 dark:text-red-400"
                    : "text-gray-600 dark:text-gray-400"
                }`}
              >
                {label}
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  );
}

/* One step in a "a to b to c" flow. The highlight flag marks the Callacy path. */
function FlowRow({ steps, highlight }: { steps: React.ReactNode[]; highlight?: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-2 gap-y-2 rounded-xl border px-4 py-3 ${
        highlight
          ? "border-red-600/30 bg-red-50/70 dark:border-red-500/30 dark:bg-red-950/20"
          : "border-gray-200 bg-white dark:border-white/10 dark:bg-white/[0.03]"
      }`}
    >
      {steps.map((step, i) => (
        <span key={i} className="flex items-center gap-2">
          <span
            className={`text-[14.5px] font-bold ${
              highlight ? "text-red-700 dark:text-red-400" : "text-gray-900 dark:text-white"
            }`}
          >
            {step}
          </span>
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="text-gray-400 dark:text-gray-600">
              →
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

export default function BrownBearCallacyCaseStudy() {
  return (
    <PublicPageLayout
      title="Brown Bear Case Study: 90% Fewer Call Problems"
      description="See how Brown Bear used Callacy Agent to solve 90% of its call-handling problems, automate bookings, and stay responsive while the team stayed busy."
    >
      <div className="min-h-screen bg-[#f6f6fb] text-gray-900 dark:bg-black dark:text-white">
        {/* ── Hero ────────────────────────────────────────────────────────── */}
        <section className="px-4 pt-10 sm:pt-14">
          <div className="mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px]">
              <Link href="/case-studies" className="font-semibold text-red-700 underline hover:no-underline dark:text-red-400">
                AI Case Studies
              </Link>
              <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-gray-400" />
              <span className="font-semibold text-gray-900 dark:text-white">Brown Bear AI Call Handling Case Study</span>
            </nav>

            <h1 className="mt-7 max-w-4xl text-3xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl dark:text-white">
              How Brown Bear solved{" "}
              <span className="bg-gradient-to-r from-red-500 to-rose-400 bg-clip-text text-transparent">90%</span> of
              its call-handling problem with Callacy
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-gray-500 dark:text-gray-400">
              <span>Case Study</span>
              <span>Automotive</span>
              <span>August 20, 2026</span>
            </div>

            <figure className="mt-8 max-w-4xl">
              <img
                src="/casepictures/brown-bear-callacy.webp"
                alt="Brown Bear Car Wash location"
                loading="eager"
                className="aspect-[16/9] w-full rounded-2xl border border-gray-200 object-cover shadow-xl shadow-gray-900/10 dark:border-white/10 dark:shadow-black/35"
              />
              <figcaption className="mt-3 text-[13px] text-gray-500 dark:text-gray-400">
                <strong className="font-bold text-gray-900 dark:text-white">Source image:</strong>{" "}
                <a href="https://brownbear.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  brownbear.com
                </a>
              </figcaption>
            </figure>

            <figure className="mt-8 max-w-4xl rounded-r-xl border-l-4 border-red-600 bg-red-50/70 px-6 py-5 dark:border-red-500 dark:bg-red-950/20">
              <blockquote className="text-[15.5px] italic leading-8 text-gray-800 sm:text-lg dark:text-gray-200">
                “Before Callacy, half our calls went unanswered during busy hours. Customers would
                just hang up and go somewhere else. Now every call gets picked up, and we're not
                losing business anymore.”
              </blockquote>
              <figcaption className="mt-4 text-[13.5px] font-bold text-gray-900 dark:text-white">
                <a
                  href="https://www.linkedin.com/in/victor-odermat-5544511b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Victor Odermat
                </a>
                <span className="font-medium text-gray-500 dark:text-gray-400"> · Owner, Brown Bear Car Wash</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── Stats ───────────────────────────────────────────────────────── */}
        <section className="px-4 pt-10">
          <dl className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-3">
            {STATS.map(({ value, label }) => (
              <div key={label} className="rounded-2xl border border-gray-200 bg-white px-6 py-5 dark:border-white/10 dark:bg-white/[0.03]">
                <dt className="text-3xl font-extrabold tracking-tight text-red-700 sm:text-4xl dark:text-red-400">
                  {value}
                </dt>
                <dd className="mt-1.5 text-[13px] font-medium text-gray-500 dark:text-gray-400">{label}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── Body ────────────────────────────────────────────────────────── */}
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:pb-20 sm:pt-16">
          <div className="flex items-start gap-10">
            <div className="min-w-0 flex-1">

        <section className="max-w-3xl">
          <h2 id="overview" className="border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">
            From Missed Calls to More Reliable Customer Communication
          </h2>
          <div className="mt-5 space-y-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            <p>
              Brown Bear's team was often too busy working to answer every customer call. After
              trying Callacy Agent through a one-month free trial, the team reported that
              approximately <strong className="font-bold text-gray-900 dark:text-white">90% of their call-handling problem had been solved.</strong>
            </p>
            <p>But the results went beyond simply answering missed calls.</p>
            <p>
              After the trial, Brown Bear's owner, <a href="https://www.linkedin.com/in/victor-odermat-5544511b/" target="_blank" rel="noopener noreferrer" className={link}>Victor Odermat</a>, also gathered feedback
              from customers who had interacted with Callacy Agent. The response was particularly
              encouraging: customers said the conversation felt natural and <strong className="font-bold text-gray-900 dark:text-white">didn't feel like they were speaking with an AI.</strong>
            </p>
            <p>
              The impact also extended to the business itself. By reducing missed opportunities and
              making sure more customer calls were handled, Brown Bear was able to take on more work
              and grow its team significantly.
            </p>
            <p>
              Impressed by the results, Brown Bear moved to Callacy's <strong className="font-bold text-gray-900 dark:text-white">$89/month plan</strong> and has
              continued using the platform for nearly six months.
            </p>
          </div>
        </section>

        <article className="max-w-3xl pt-12">
          <h2 id="challenge" className="border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">The challenge</h2>
          <p className="mt-2 text-[15px] font-semibold text-red-700 dark:text-red-400">
            The team was busy. The phone didn't stop ringing.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            On February 2, 2026, Victor Odermat, owner of Brown Bear, reached out to Callacy to discuss a problem his
            team was experiencing.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Brown Bear is a busy{" "}
            <Link href="/blog/car-wash-missed-calls-ai-answering" className={link}>car wash business</Link>, and the team
            was often focused on serving customers and handling day-to-day work. Because of this, they couldn't always
            stop to answer incoming customer calls.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            When everyone was occupied, a customer could call and find that nobody was available to answer.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            For a busy <Link href="/industries/automotive" className={link}>automotive business</Link>, that creates a
            real risk: a customer who is ready to ask a question, discuss pricing, or make a booking may simply move on
            if nobody answers.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Victor explained that missed calls were having a direct impact on the business. At the time, Brown Bear
            estimated that it was capturing only around 60% of the revenue opportunities available to it, largely
            because the team couldn't always respond to customers at the right time.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The problem wasn't a lack of demand.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The problem was being available to handle that demand.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Brown Bear needed a way to remain available to customers without constantly interrupting the work its team
            was already doing.
          </p>

          <h2 id="solution" className="mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">The solution</h2>
          <p className="mt-2 text-[15px] font-semibold text-red-700 dark:text-red-400">
            Callacy Agent became the first point of contact
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            During the conversation on February 2, we recommended Callacy Agent as a way to handle incoming customer
            calls while the Brown Bear team remained focused on their work.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Instead of asking Brown Bear to immediately commit to a paid plan, we offered a{" "}
            <a href={APP_SIGNUP} target="_blank" rel="noopener noreferrer" className={link}>one-month free trial</a>.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The approach was simple:
          </p>
          <p className="mt-5 rounded-xl border border-gray-200 bg-white px-5 py-4 text-[16.5px] font-bold leading-8 text-gray-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-white">
            Try Callacy for a month, see how much of the problem it solves, and then decide whether it's right for your business.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Brown Bear agreed to test Callacy Agent with real customer calls.
          </p>

          <h3 className="mt-12 text-xl font-extrabold tracking-tight sm:text-2xl">
            Why Callacy made more sense than hiring another person
          </h3>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Before trying Callacy, Victor was also considering hiring a human receptionist to handle the company's
            calls, bookings, and routine customer communication.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The idea made sense, but adding another employee came with an additional monthly cost. Victor estimated that
            a receptionist would cost him around <strong className="font-bold text-gray-900 dark:text-white">$150+ per month</strong>, making it another ongoing expense for the business.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            He wanted a solution that could handle the same core workload without adding another person to the team.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            That's when the{" "}
            <a href={APP_SIGNUP} target="_blank" rel="noopener noreferrer" className={link}>Callacy trial</a> became
            especially valuable.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            During the free trial, Brown Bear was able to see how Callacy Agent handled real
            customer conversations, bookings, questions, and follow-ups.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The results were strong enough that Victor realized he didn't need to hire a dedicated receptionist just to
            keep the phone covered.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            At <Link href="/pricing" className={link}>$89/month</Link>, Callacy gave Brown Bear a
            way to handle its incoming calls and bookings for under $100 per month, without the hiring process or the
            ongoing responsibility of managing another employee.
          </p>

          <p className="mt-6 text-[16.5px] font-bold leading-8 text-gray-900 dark:text-white">The decision became simple:</p>
          <div className="mt-3 space-y-2.5">
            <FlowRow steps={["Hire another person", "additional cost and management"]} />
            <FlowRow
              highlight
              steps={[
                "Use Callacy",
                <>
                  <Link href="/pricing" className={link}>$89/month</Link> and no additional hire
                </>,
              ]}
            />
          </div>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            For Brown Bear, Callacy wasn't just solving the missed-call problem.
          </p>
          <p className="mt-5 text-[16.5px] font-bold leading-8 text-gray-900 dark:text-white">
            It was also a more affordable way to add phone coverage without immediately increasing headcount.
          </p>

          <h2 id="workflow" className="mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">
            How Callacy fit into Brown Bear's workflow
          </h2>

          <h3 className="mt-8 text-xl font-extrabold tracking-tight">Callacy Agent answered incoming calls</h3>
          <p className="mt-4 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            When Brown Bear's team was busy, <strong className="font-bold text-gray-900 dark:text-white">Callacy Agent answered the phone.</strong>
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Customers could still reach the business without requiring someone from the team to stop what they were doing.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">The workflow changed from:</p>
          <div className="mt-3">
            <FlowRow steps={["Team busy", "Call missed", "Potential customer lost"]} />
          </div>
          <p className="mt-3 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">to:</p>
          <div className="mt-3">
            <FlowRow highlight steps={["Team busy", "Callacy Agent answers", "Customer gets assistance"]} />
          </div>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            This allowed the team to stay focused on their work while customers still had someone available to speak with.
          </p>

          <h3 className="mt-8 text-xl font-extrabold tracking-tight">Customer questions were handled naturally</h3>
          <p className="mt-4 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Callacy Agent could communicate directly with customers and handle common questions.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The goal wasn't simply to provide automated answers. It was to have a natural conversation with the
            customer, understand what they were asking, and respond appropriately.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            This became one of the most important parts of Brown Bear's experience.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            During and after the trial, customers interacted directly with Callacy Agent without needing to know that
            the conversation was being handled by AI.
          </p>

          <h3 className="mt-8 text-xl font-extrabold tracking-tight">Pricing questions could be addressed</h3>
          <p className="mt-4 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Customers could ask about pricing during their conversations with Callacy Agent.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The AI could handle relevant pricing discussions and provide customers with the information they needed
            without requiring a team member to stop working.
          </p>

          <h3 className="mt-8 text-xl font-extrabold tracking-tight">Customers could make bookings</h3>
          <p className="mt-4 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Callacy Agent could also help customers make bookings over the phone.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            This meant customers calling with the
            intention of scheduling an appointment didn't necessarily have to wait for a team member to become
            available.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The booking could be handled naturally during the conversation.
          </p>

          <h3 className="mt-8 text-xl font-extrabold tracking-tight">Booking confirmation was automated</h3>
          <figure className="mx-auto my-10 max-w-sm">
            <img
              src="/casepictures/brown-bear-callacy-2.webp"
              alt="Automated booking confirmation text sent to a Brown Bear customer"
              loading="lazy"
              className="w-full rounded-2xl border border-gray-200 object-cover dark:border-white/10"
            />
            <figcaption className="mt-3 text-center text-[13px] text-gray-500 dark:text-gray-400">
              <strong className="font-bold text-gray-900 dark:text-white">Source image:</strong>{" "}
              <a href="https://brownbear.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                brownbear.com
              </a>
            </figcaption>
          </figure>
          <p className="mt-4 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The customer experience didn't stop once a booking was made.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Callacy could send an{" "}
            <Link href="/solutions/ai-text-messaging" className={link}>automated text message</Link> acknowledging the
            booking, giving the customer confirmation that their appointment had been received and recorded.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">The process became:</p>
          <div className="mt-3">
            <FlowRow
              highlight
              steps={[
                "Customer calls",
                "Callacy Agent answers",
                "Questions handled",
                "Booking made",
                "Confirmation text sent",
              ]}
            />
          </div>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            For Brown Bear, this removed another manual task from the team's workload while giving customers additional reassurance.
          </p>

          <h3 className="mt-8 text-xl font-extrabold tracking-tight">Appointment follow-up</h3>
          <p className="mt-4 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Brown Bear could review upcoming bookings through its CRM when the team had time to step away from their
            work.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Callacy could also follow up with customers around their scheduled appointment date and remind them that
            their booking was coming up.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            This created another customer touchpoint without requiring the Brown Bear team to manually remember and
            contact every customer.
          </p>

          <h2 id="trial" className="mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">The one-month trial</h2>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Brown Bear used Callacy Agent throughout the one-month free trial.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            On March 3, 2026, Victor and the Brown Bear team returned to discuss their experience.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The feedback was clear.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Brown Bear reported that approximately <strong className="font-bold text-gray-900 dark:text-white">90% of its call-related problems had been solved.</strong>
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The problem they originally came to Callacy to address — missing customer calls while the team was busy —
            had been substantially reduced.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            But Victor wanted to understand something beyond the team's internal experience:
          </p>
          <p className="mt-5 text-[16.5px] font-bold leading-8 text-gray-900 dark:text-white">
            How did customers actually feel about speaking with the AI?
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            So Brown Bear gathered feedback from customers who had interacted with Callacy Agent.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The response was particularly encouraging.
          </p>

          <figure className="my-10">
            <img
              src="/casepictures/brown-bear-callacy-3.webp"
              alt="A Brown Bear team member talking with a customer on site"
              loading="lazy"
              className="w-full rounded-2xl border border-gray-200 object-cover dark:border-white/10"
            />
            <figcaption className="mt-3 text-center text-[13px] text-gray-500 dark:text-gray-400">
              <strong className="font-bold text-gray-900 dark:text-white">Source image:</strong>{" "}
              <a href="https://brownbear.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                brownbear.com
              </a>
            </figcaption>
          </figure>

          <h3 className="mt-12 text-xl font-extrabold tracking-tight sm:text-2xl">
            Customers didn't feel like they were talking to AI
          </h3>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            One of the biggest concerns businesses have when introducing an AI phone agent is whether customers will
            immediately notice that they're speaking with AI.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">Brown Bear wanted to find out for itself.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            After speaking with customers who had interacted with Callacy Agent, Victor found that they{" "}
            <strong className="font-bold text-gray-900 dark:text-white">didn't feel like they were talking to an AI.</strong>
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Customers described the conversations as natural and human-like. The AI asked questions, responded to what
            customers were saying, and maintained a conversational flow rather than sounding like a{" "}
            <Link href="/blog/ai-voice-agent-vs-traditional-ivr-small-business" className={link}>
              traditional automated phone system
            </Link>
            .
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">For Brown Bear, this was an important validation.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">The goal wasn't simply to have <em>something</em> answer the phone.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The goal was to have something that could <strong className="font-bold text-gray-900 dark:text-white">actually communicate naturally with customers.</strong>
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            And based on the feedback Brown Bear received, Callacy was able to do exactly that.
          </p>

          <h2 id="growth" className="mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">
            From solving missed calls to growing the business
          </h2>
          <figure className="my-10">
            <img
              src="/casepictures/brown-bear-callacy-4.webp"
              alt="Brown Bear grew from around 4 employees to about 15 after solving its missed-call problem"
              loading="lazy"
              className="w-full rounded-2xl border border-gray-200 object-cover dark:border-white/10"
            />
          </figure>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The impact of Callacy didn't stop at better call handling.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Once more customer calls were being answered, Brown Bear was able to capture more opportunities that previously could have been missed.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            According to Victor, the business had previously been capturing only around <strong className="font-bold text-gray-900 dark:text-white">60% of its potential revenue opportunities</strong> because calls weren't always being answered on time.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            With Callacy handling those calls, Brown Bear was able to respond to more customers, take on more work, and
            increase its capacity.
          </p>
          <p className="mt-5 text-[16.5px] font-bold leading-8 text-gray-900 dark:text-white">
            The growth eventually showed up in the size of the team.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Before Callacy, Brown Bear had around <strong className="font-bold text-gray-900 dark:text-white">4 people</strong> working in the business.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            As the number of opportunities and jobs increased, the company expanded its workforce to approximately <strong className="font-bold text-gray-900 dark:text-white">15 people.</strong>
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            That's a significant change from a small team of 4 to a team of around 15.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            For Brown Bear, Callacy wasn't simply solving a phone problem.
          </p>
          <p className="mt-5 text-[16.5px] font-bold leading-8 text-gray-900 dark:text-white">
            It helped remove a bottleneck that was limiting the business's ability to handle more demand.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">The progression was:</p>

          {/* The chain, drawn rather than described. */}
          <ol className="mt-8 space-y-2">
            {[
              "Fewer missed calls",
              "More customer conversations",
              "More bookings and opportunities",
              "More work coming into the business",
              "Greater operational capacity",
              "4-person team → approximately 15-person team",
            ].map((step, i, all) => (
              <li key={step} className="flex items-center gap-3">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-700/10 text-[11px] font-black text-red-700 dark:text-red-400">
                  {i + 1}
                </span>
                <span
                  className={`text-[15.5px] ${
                    i === all.length - 1
                      ? "font-bold text-gray-900 dark:text-white"
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {step}
                </span>
              </li>
            ))}
          </ol>

          <h2 id="paid-customer" className="mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">From free trial to paid customer</h2>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The combination of operational results, customer feedback, and business growth gave Brown Bear the
            confidence to continue.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            On March 3, 2026, after completing the free trial, Brown Bear subscribed to the{" "}
            <Link href="/pricing" className={link}>$89/month</Link> Callacy plan.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The decision was based on their own experience. They had tested Callacy Agent with real customer
            interactions, gathered feedback from customers, seen the impact on their workflow, and experienced the
            difference in the number of opportunities they could handle.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The result was strong enough for Brown Bear to make Callacy part of its ongoing customer communication
            process.
          </p>

          <h2 id="six-months" className="mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">Nearly six months of continued use</h2>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Brown Bear's story didn't end when the free trial ended. The company continued using Callacy Agent as part
            of its day-to-day operations.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            As of August 2026, Brown Bear is approaching six months of continued use, with no significant problems
            reported.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            That makes this more than a successful trial.
          </p>
          <p className="mt-5 text-[16.5px] font-bold leading-8 text-gray-900 dark:text-white">
            It's a long-term customer relationship built around solving a real operational problem.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-[13.5px] font-bold text-gray-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-300">
            {[
              "Real problem",
              "Free trial",
              "90% improvement",
              "Customer validation",
              "More opportunities",
              "Team growth",
              "Paid customer",
              "Long-term use",
            ].map((stage, i, all) => (
              <span key={stage} className="flex items-center gap-2">
                <span className={i === all.length - 1 ? "text-red-700 dark:text-red-400" : undefined}>{stage}</span>
                {i < all.length - 1 && <span aria-hidden="true" className="text-gray-400 dark:text-gray-600">→</span>}
              </span>
            ))}
          </div>

          <h2 id="why-continued" className="mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">Why Brown Bear continued with Callacy</h2>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            <a href="https://brownbear.com/" target="_blank" rel="noopener noreferrer" className={link}>Brown Bear</a> came to Callacy with a very specific problem.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">They weren't looking for another complicated piece of software.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">They needed a reliable way to make sure customer calls were handled when their team was busy.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">The free trial gave them the opportunity to test Callacy in their own environment.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            After one month, they reported that approximately <strong className="font-bold text-gray-900 dark:text-white">90% of their call-related problem had been solved.</strong>
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">Then they asked their own customers how the conversations felt.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The feedback confirmed that the AI sounded natural enough that customers <strong className="font-bold text-gray-900 dark:text-white">didn't feel like they were speaking with an AI.</strong>
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">At the same time, Brown Bear was able to capture more customer opportunities and grow its workforce significantly.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">And by choosing Callacy at <strong className="font-bold text-gray-900 dark:text-white">$89/month</strong>, Brown Bear was able to add this capability without hiring a dedicated receptionist.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">That combination of operational improvement, customer satisfaction, cost efficiency, and business growth led Brown Bear to become a long-term Callacy customer.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">Nearly six months later, they continue using Callacy Agent.</p>

          {/* ── Results ─────────────────────────────────────────────────── */}
          <h2 id="results" className="mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">The results</h2>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            According to Brown Bear's feedback, Callacy addressed approximately 90% of the call-related problems they
            were experiencing.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="text-[13px] font-black uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Before Callacy
              </h3>
              <ul className="mt-4 space-y-2.5">
                {BEFORE.map((item) => (
                  <li key={item} className="text-[14.5px] leading-6 text-gray-600 dark:text-gray-400">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-red-700/25 bg-red-50 p-6 dark:bg-red-950/20">
              <h3 className="text-[13px] font-black uppercase tracking-wider text-red-700 dark:text-red-400">
                With Callacy Agent
              </h3>
              <ul className="mt-4 space-y-2.5">
                {AFTER.map((item) => (
                  <li key={item} className="flex gap-2 text-[14.5px] leading-6 text-gray-700 dark:text-gray-300">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-red-700 dark:text-red-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3 className="mt-12 text-xl font-extrabold tracking-tight sm:text-2xl">The business impact</h3>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The biggest improvement wasn't simply that Callacy Agent answered the phone.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            It was that Brown Bear's team no longer had to constantly choose between doing their work and answering
            customer calls.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The team could remain focused on their customers and operations while Callacy handled incoming
            conversations.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            At the same time, more calls were being answered, more customers were being engaged, and more opportunities
            could move forward.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            That increased demand gave Brown Bear the ability to expand its team from around 4 people to approximately
            15.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            The phone stopped being a bottleneck and became part of the growth engine.
          </p>

          {/* ── Timeline ────────────────────────────────────────────────── */}
          <h2 id="journey" className="mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">The customer journey</h2>
          <ol className="mt-8 space-y-0 border-l border-gray-200 dark:border-white/10">
            {TIMELINE.map(({ date, title, body }) => (
              <li key={title} className="relative pb-8 pl-7 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-red-700 dark:bg-red-500" />
                <p className="text-[12px] font-black uppercase tracking-wider text-red-700 dark:text-red-400">{date}</p>
                <p className="mt-1 text-[16px] font-bold text-gray-900 dark:text-white">{title}</p>
                <p className="mt-1.5 text-[15px] leading-7 text-gray-600 dark:text-gray-400">{body}</p>
              </li>
            ))}
          </ol>

          {/* ── Key results ─────────────────────────────────────────────── */}
          <h2 id="key-results" className="mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">Key results</h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10">
            <table className="w-full border-collapse bg-white dark:bg-white/[0.03]">
              <thead className="bg-zinc-900 dark:bg-zinc-800">
                <tr>
                  <th className="p-4 text-left text-[13px] font-bold uppercase tracking-wide text-white">Outcome</th>
                  <th className="p-4 text-left text-[13px] font-bold uppercase tracking-wide text-white">Detail</th>
                </tr>
              </thead>
              <tbody>
                {RESULTS.map(({ value, label }) => (
                  <tr key={label}>
                    <td className="w-1/3 border-b border-gray-100 p-4 align-top text-[15px] font-bold text-gray-900 dark:border-white/5 dark:text-white">
                      {value}
                    </td>
                    <td className="border-b border-gray-100 p-4 align-top text-[14.5px] leading-6 text-gray-700 dark:border-white/5 dark:text-gray-300">
                      {label}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ── Takeaway ────────────────────────────────────────────────── */}
          <h2 id="takeaway" className="mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500">The takeaway</h2>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            Brown Bear's problem started with something simple:
          </p>
          <p className="mt-5 text-[16.5px] font-bold leading-8 text-gray-900 dark:text-white">Their team was busy working, customers were calling, and they couldn't always answer.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">But the consequences went beyond missed calls.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">Those missed calls were limiting the number of customers Brown Bear could engage with and the amount of work the business could take on.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">Callacy Agent changed that.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">
            It answered incoming calls, handled customer conversations, asked questions,
            supported pricing discussions, helped take bookings, sent booking acknowledgment texts, and supported
            appointment reminders.
          </p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">Before Callacy, Victor was even considering hiring a receptionist to handle this workload.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">After experiencing Callacy through the free trial, he found that the AI could provide the phone coverage he needed for <strong className="font-bold text-gray-900 dark:text-white">$89/month</strong>, without adding another employee.</p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">After one month, Brown Bear reported that approximately <strong className="font-bold text-gray-900 dark:text-white">90% of its call-handling problem had been solved.</strong></p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">Victor then went a step further and asked customers about their experience with the AI. The feedback showed that customers felt the conversations were natural and <strong className="font-bold text-gray-900 dark:text-white">didn't feel like they were talking to an AI.</strong></p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">As more calls were handled, Brown Bear was able to capture more opportunities and expand its team from approximately <strong className="font-bold text-gray-900 dark:text-white">4 people to around 15.</strong></p>
          <p className="mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300">Brown Bear then chose the <strong className="font-bold text-gray-900 dark:text-white">$89/month plan</strong> and has continued using Callacy for nearly six months.</p>
          <p className="mt-10 rounded-r-xl border-l-4 border-red-600 bg-red-50/70 px-6 py-5 text-xl font-extrabold leading-tight tracking-tight dark:border-red-500 dark:bg-red-950/20 sm:text-2xl">The team focuses on the work. Callacy Agent makes sure the phone keeps working for the business.</p>
        </article>

            </div>
            <TableOfContents />
          </div>
        </div>

        {/* ── CTA ─────────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-zinc-950 px-4 py-16 text-white sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] bg-[radial-gradient(60%_100%_at_50%_100%,rgba(220,38,38,0.22),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
              Your team focuses on the work. Callacy handles the phone.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[15.5px] leading-8 text-gray-300">
              Try Callacy free for one month, capped at 90 minutes, before connecting it to your business line — the
              same way Brown Bear did.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={APP_SIGNUP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-8 py-4 text-[15px] font-bold text-white shadow-lg shadow-red-700/25 transition hover:bg-red-800"
              >
                Start free trial <ArrowRight className="h-4 w-4" />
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
