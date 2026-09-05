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
  Sparkles,
  Zap,
} from "lucide-react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

/* ── Palette ────────────────────────────────────────────────────────────────
   The page alternates two grounds so the sections read as separate chapters
   without needing rules between them: a blush band and plain white. Every
   accent is a step on the same red ramp rather than a second hue, which is
   what keeps a one-colour theme from looking flat. */
const BAND = "bg-[#EFEDE8] dark:bg-white/[0.035]";
const PLAIN = "bg-[#FBFAF8] dark:bg-transparent";

/* Full-screen sections, capped on tall displays. */
const SECTION =
  "flex min-h-[min(100vh,880px)] items-center px-4 py-20 sm:px-6 lg:py-24";

const eyebrow =
  "text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B6259] dark:text-white/40";
const h2 =
  "text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold leading-[1.08] tracking-tight text-black dark:text-white";
const body =
  "text-[16.5px] leading-relaxed text-[#33302C] dark:text-gray-300";

/* Solid red pill, the page's only filled button colour. */
const btnPrimary =
  "group inline-flex items-center gap-2.5 rounded-full bg-[#D21323] py-3 pl-6 pr-2 text-[15px] font-semibold text-white shadow-[0_10px_28px_-10px_rgba(210,19,35,0.7)] transition-transform duration-300 hover:scale-[1.03] active:scale-95";
const btnGhost =
  "group inline-flex items-center gap-2.5 rounded-full border border-black/12 bg-white py-3 pl-6 pr-2 text-[15px] font-semibold text-black transition-colors hover:border-[#D21323]/45 dark:border-white/15 dark:bg-white/5 dark:text-white";

/* Drifting wash behind a section. Two orbs and the dot field, all of it
   aria-hidden and pointer-events-none, sitting under the content. Positions are
   varied per section so consecutive bands do not look stamped from one plate. */
function SectionFx({
  a = "-left-32 -top-32",
  b = "-right-28 bottom-[-8rem]",
}: {
  a?: string;
  b?: string;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden dark:opacity-40" aria-hidden>
      <div className="hv-dots hv-dots-drift absolute inset-0 opacity-40" />
      <span className={`hv-orb absolute h-[26rem] w-[26rem] rounded-full bg-[#D21323]/[0.09] blur-3xl ${a}`} />
      <span className={`hv-orb hv-orb-2 absolute h-[28rem] w-[28rem] rounded-full bg-[#8C9AA6]/[0.16] blur-3xl ${b}`} />
    </div>
  );
}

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

/* ── Content ──────────────────────────────────────────────────────────────── */

const DAY_ONE = [
  { stat: "24/7", label: "calls answered, even when you are on a rooftop unit", tint: "bg-[#EFE3CE] dark:bg-white/[0.08]" },
  { stat: "Every call", label: "screened for a no-heat or no-AC emergency", tint: "bg-[#E3E8E2] dark:bg-white/[0.06]" },
  { stat: "< 5 min", label: "to set up, keeping your existing number", tint: "bg-[#E2E6EC] dark:bg-white/[0.05]" },
];

const CALL_TYPES = [
  {
    title: "No-heat and no-AC triage, day or night",
    body:
      "An emergency no-heat call treated like a routine tune-up inquiry is a liability for your customer and your reputation. Callacy screens every caller for urgency the moment they ring, captures the system and symptoms, and flags true emergencies to you instantly so the high-value jobs never slip to the next HVAC company.",
    tag: "Voice · Emergency",
    caller: "My furnace stopped overnight and the house is freezing. Nothing comes on when I turn up the thermostat.",
    agent: "I am sorry, that is no fun in this cold. I am flagging this as an emergency and getting a technician headed your way now.",
    outcome: "Emergency flagged to owner",
    detail: "No heat · furnace not starting · SMS + call sent",
  },
  {
    title: "After-hours and peak-season cover",
    body:
      "Your busiest seasons hit nights and weekends hardest. Without 24/7 cover those calls go to voicemail and your competitor picks up instead. Callacy answers every one, sorts urgent from routine, and books the work while you sleep.",
    tag: "Voice · 9:12 PM",
    caller: "The AC quit and it is still 90 in here. Could someone come tomorrow?",
    agent: "You have reached Martinez Heating and Air. We are closed, but I can still help. Is this an emergency or can it wait for morning?",
    outcome: "Booking link texted",
    detail: "Routine · first slot 8:00 AM tomorrow",
  },
  {
    title: "System details and symptoms captured",
    body:
      "The AI collects system details, service history, issue description and location without ever sounding scripted, so your tech knows what they are walking into before they leave the driveway.",
    tag: "Voice · Intake",
    caller: "It is a Carrier unit, maybe eight years old. It is blowing but the air is not cold.",
    agent: "Got it, a Carrier around eight years old blowing warm air. Let me get your address and put you in for a diagnostic.",
    outcome: "Job details captured",
    detail: "Carrier · ~8 yrs · blowing warm · diagnostic booked",
  },
  {
    title: "Booking straight into your calendar",
    body:
      "Callers book directly into your dispatch calendar during the call. No callbacks, no double bookings, no scheduling gaps, and nobody re-typing a job into the system after the fact.",
    tag: "Voice · Booking",
    caller: "Do you have anything Thursday afternoon for a tune-up?",
    agent: "I have Thursday at 2:00 PM open. I will put you down and text you a confirmation right now.",
    outcome: "Appointment booked",
    detail: "Thu 2:00 PM · seasonal tune-up · confirmation sent",
  },
  {
    title: "Filtering the calls that are not a fit",
    body:
      "Your team answers the same questions dozens of times a day: service areas, pricing ranges, availability windows. Callacy handles those, and turns away work outside your area instead of filling your calendar with jobs your techs have to unpick later.",
    tag: "Voice · Screening",
    caller: "Do you cover Fairview? It is about an hour out.",
    agent: "We do not service Fairview, so I do not want to book you and waste your time. Here is who covers that area.",
    outcome: "Out of area, no slot taken",
    detail: "Screened · calendar left clear",
  },
];

const RESULTS = [
  { stat: "24/7", label: "every call answered, days, nights and weekends", bar: "bg-[#F3A0A7]" },
  { stat: "Every call", label: "screened for a no-heat or no-AC emergency", bar: "bg-[#F0454F]" },
  { stat: "End-to-end", label: "from the first ring to a booked job in your calendar", bar: "bg-[#D21323]" },
  { stat: "Zero", label: "callers sent to voicemail", bar: "bg-[#7A0A12]" },
];

const DURING_CALL = [
  { icon: Calendar, text: "Appointment booked into your calendar" },
  { icon: MessageSquare, text: "Confirmation texted to the caller" },
  { icon: FileText, text: "Job details and urgency captured on the call" },
  { icon: Mail, text: "Call summary emailed the moment they hang up" },
];

const INTEGRATIONS = ["ServiceTitan", "Housecall Pro", "Google Calendar", "HubSpot", "Salesforce", "Zapier"];

const TRUST = [
  { icon: Clock, text: "Answers every call, day or night, with no downtime." },
  { icon: Phone, text: "Keep your existing business number. Calls ring you first and only forward when you cannot answer." },
  { icon: FileText, text: "Every call recorded, transcribed and summarized for your records." },
  { icon: ShieldCheck, text: "Call data encrypted in transit and at rest, so customer and home details stay protected." },
  { icon: CheckCircle2, text: "No lock-in. Cancel anytime." },
];

const CERTS = ["SOC 2 Type II", "GDPR Compliant", "Encrypted at rest"];

const FAQS = [
  {
    question: "What is an AI receptionist for HVAC contractors?",
    answer:
      "It is a voice AI that answers your phone 24/7, screens each caller for a no-heat or no-AC emergency versus routine work, captures the system details, and books the visit or texts your booking link. Instead of sending callers to voicemail, every furnace failure or dead AC unit is captured with full context, even during a cold snap at 2am.",
  },
  {
    question: "Can it tell an emergency from a routine service call?",
    answer:
      "Yes. Emergency calls are identified automatically based on what the caller describes. No heat, no cooling, system alarms and carbon monoxide concerns are all flagged immediately, and your on-call technician receives an alert with full call details and the customer location.",
  },
  {
    question: "Does it work after hours and through peak season?",
    answer:
      "Our HVAC after-hours answering service operates identically to your regular business hours, with the same professional greeting, triage logic and dispatch capability. Your customers never know it is after hours, and your on-call team gets exactly the information they need.",
  },
  {
    question: "Can it book appointments directly into our system?",
    answer:
      "Yes. Our HVAC appointment scheduling integration works with most major dispatch and field service management platforms. Appointments are booked in real time during the call with no manual entry required on your end.",
  },
  {
    question: "Can calls be routed to specific staff members?",
    answer:
      "Yes. You define the routing rules: emergency dispatch, routine scheduling, warranty calls and billing inquiries each follow their own path based on your preferences.",
  },
  {
    question: "Is customer data kept secure?",
    answer:
      "All call data is encrypted in transit and at rest, so your customers' personal and home information stays fully protected at all times.",
  },
];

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

/* ── Page ─────────────────────────────────────────────────────────────────── */

export default function Hvac() {
  const [activeCall, setActiveCall] = useState(0);
  const callRefs = useRef<(HTMLElement | null)[]>([]);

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
  }, []);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const results = useInView<HTMLDivElement>();
  const proof = useInView<HTMLDivElement>();

  useSEO({
    title: "AI Phone Answering Service for HVAC Companies | Callacy",
    description:
      "Answer every HVAC service call 24/7, book jobs, and text customers updates automatically. Stop missing calls and start winning more work.",
    canonical: "https://callacy.com/industries/hvac",
    service: { name: "HVAC", ratingValue: "4.0", reviewCount: "319" },
  });

  const call = CALL_TYPES[activeCall];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }),
        }}
      />

      <style>{`
        /* Dot field behind the hero and the closing band. A background-image
           rather than hundreds of elements, and it sits under the content at
           low contrast so it reads as texture, not pattern. */
        .hv-dots {
          background-image: radial-gradient(rgba(40,34,28,0.13) 1px, transparent 1px);
          background-size: 22px 22px;
        }
        .dark .hv-dots {
          background-image: radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1px);
        }

        /* Three washes drifting behind the hero. Long, offset durations so
           they never sync up into an obvious loop, and transform/opacity only
           so the whole thing stays on the compositor. */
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

        /* The dot field creeps, which is what stops the hero reading as a still
           image without anything actually moving in the foreground. */
        .hv-dots-drift { animation: hvDots 40s linear infinite; }
        @keyframes hvDots {
          from { background-position: 0 0; }
          to   { background-position: 220px 220px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hv-orb, .hv-orb-2, .hv-orb-3, .hv-dots-drift { animation: none; }
        }

        /* Reveal. Held at opacity 0 until the parent is marked in-view, so the
           cards deal in rather than being already on the table. Transform and
           opacity only, which the compositor can run without a reflow. */
        .hv-rise { opacity: 0; }
        .hv-in .hv-rise {
          animation: hvRise 620ms cubic-bezier(0.4, 0, 0.2, 1) both;
        }
        @keyframes hvRise {
          from { opacity: 0; transform: translateY(22px) scale(0.97); }
          to   { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hv-rise, .hv-in .hv-rise { animation: none; opacity: 1; }
        }

      `}</style>

      <PublicHeader />

      <div className="min-h-screen bg-white dark:bg-transparent text-black dark:text-white">

        {/* ── Hero ───────────────────────────────────────────────────────── */}
        <section className={`relative flex min-h-[min(100vh,880px)] items-center overflow-hidden ${BAND}`}>
          <div
            className="hv-dots hv-dots-drift absolute inset-0 opacity-70"
            style={{ maskImage: "linear-gradient(to bottom, transparent 0, transparent 6rem, black 11rem)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0, transparent 6rem, black 11rem)" }}
            aria-hidden
          />
          <span aria-hidden className="hv-orb pointer-events-none absolute -left-24 top-32 h-[26rem] w-[26rem] rounded-full bg-[#D21323]/[0.13] blur-3xl" />
          <span aria-hidden className="hv-orb hv-orb-2 pointer-events-none absolute -right-28 top-1/2 h-[30rem] w-[30rem] rounded-full bg-[#9AA7B3]/[0.20] blur-3xl" />
          <span aria-hidden className="hv-orb hv-orb-3 pointer-events-none absolute bottom-[-8rem] left-1/3 h-[24rem] w-[24rem] rounded-full bg-[#7A8B7F]/[0.12] blur-3xl" />
          {/* Two faint brackets, echoing the reference's line accents. They sit
              outside the text column so they never crowd the headline. */}
          <span aria-hidden className="pointer-events-none absolute left-[6%] top-[38%] hidden h-24 w-40 border-b border-l border-black/10 lg:block dark:border-white/10" />
          <span aria-hidden className="pointer-events-none absolute right-[6%] top-[32%] hidden h-24 w-40 border-r border-t border-black/10 lg:block dark:border-white/10" />

          <div className="relative mx-auto w-full max-w-4xl px-4 pb-20 pt-28 text-center sm:px-6 sm:pt-32">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-black shadow-sm dark:bg-white/10 dark:text-white">
              <Phone className="h-3.5 w-3.5 text-[#D21323]" strokeWidth={2.4} />
              Callacy AI receptionist for HVAC
            </span>

            <h1 className="mt-8 text-[clamp(2.3rem,5.4vw,4.2rem)] font-bold leading-[1.03] tracking-tight text-black dark:text-white">
              Turn missed calls into{" "}
              <em className="not-italic font-bold text-[#D21323]">
                <span className="italic">booked</span> service calls
              </em>
            </h1>

            <p className={`mx-auto mt-6 max-w-2xl ${body}`}>
              When you are on a rooftop unit or inside an attic, your AI receptionist answers the call,
              screens no-heat and no-AC emergencies from routine work, captures the system details, and
              books the job. You get qualified service calls, not voicemails.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href="/pricing" className={btnPrimary}>
                Try risk free
                <BtnArrow />
              </Link>
              <a href="#how-it-works" className={btnGhost}>
                See how it works
                <BtnArrow dark={false} />
              </a>
            </div>

            <p className="mt-6 text-[13px] font-medium text-[#57534E] dark:text-gray-400">
              Keep your number. Set up in under 5 minutes. Cancel anytime.
            </p>
          </div>
        </section>

        {/* ── The real cost of a missed call ─────────────────────────────── */}
        <section className={`relative ${PLAIN} ${SECTION}`}>
          <SectionFx a="-left-40 top-[-6rem]" b="-right-32 bottom-[-10rem]" />
          <div className="relative mx-auto w-full max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <h2 className={h2}>
                The <span className="italic text-[#D21323]">real</span> cost of a missed call
              </h2>
              <div>
                <p className={body}>
                  When it is 20 degrees outside and a furnace will not start, the customer will not leave a
                  voicemail and wait three hours for a callback. They dial the next HVAC contractor in the
                  search results. By the time you finish the current service call and check your messages,
                  the emergency repair is already booked with whoever answered live.
                </p>
                <p className="mt-5 text-[16.5px] font-bold leading-relaxed text-black dark:text-white">
                  Every missed call is a service call that goes somewhere else.
                </p>
              </div>
            </div>

            <p className={`mt-16 ${eyebrow}`}>What you get from day one</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {DAY_ONE.map((c) => (
                <div key={c.stat} className={`rounded-2xl p-7 ${c.tint}`}>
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
              Every kind of call, <span className="italic text-[#D21323]">handled</span>
            </h2>

            <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              {/* Pinned index. Only the row being read carries its copy, so the
                  five stay a scannable list of what the AI covers. */}
              <ol className="min-w-0 lg:sticky lg:top-28 lg:self-start">
                {CALL_TYPES.map((item, i) => {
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

              {/* The scroller. One card per call type, stacked; whichever is
                  crossing the middle of the viewport drives the index. */}
              <div className="space-y-16 lg:space-y-28">
                {CALL_TYPES.map((item, i) => (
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
                      src="/industries/hvacagent-900.webp"
                      srcSet="/industries/hvacagent-480.webp 480w, /industries/hvacagent-900.webp 900w"
                      sizes="(min-width: 1024px) 520px, 100vw"
                      alt="HVAC technician on a service call"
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
              Results HVAC pros can <span className="italic text-[#D21323]">count on</span>
            </h2>

            <div
              ref={results.ref}
              className={`mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 ${results.seen ? "hv-in" : ""}`}
            >
              {RESULTS.map((r, i) => (
                <div
                  key={r.stat}
                  className="hv-rise relative rounded-2xl bg-white py-8 pl-8 pr-6 shadow-[0_14px_34px_-22px_rgba(15,23,42,0.45)] transition-transform duration-300 hover:-translate-y-1.5 dark:bg-white/[0.05]"
                  style={{ animationDelay: `${i * 110}ms` }}
                >
                  {/* Inset pill rather than a flush edge, so the rail reads as
                      part of the card instead of a border on it. */}
                  <span className={`absolute inset-y-3 left-3 w-[7px] rounded-full ${r.bar}`} aria-hidden />
                  <p className="text-[30px] font-bold leading-none tracking-tight text-black dark:text-white">
                    {r.stat}
                  </p>
                  <p className="mt-6 text-[13.5px] leading-relaxed text-[#57534E] dark:text-gray-400">
                    {r.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Proof block. Dark card so it reads as a quoted result rather than
                another feature tile. */}
            <div
              ref={proof.ref}
              className={`relative mt-8 overflow-hidden rounded-3xl bg-[#17110F] px-8 py-10 text-white lg:px-12 ${proof.seen ? "hv-in" : ""}`}
            >
              {/* Brand wash in the corner and a lit top edge, so the card has
                  depth of its own instead of sitting flat. */}
              <span aria-hidden className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-[#D21323]/25 blur-3xl" />
              <span aria-hidden className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-[#D21323] to-transparent" />

              <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
                <div className="hv-rise">
                  <span className={`${eyebrow} text-white/45`}>Why HVAC teams switch</span>
                  <h3 className="mt-4 text-[26px] font-bold leading-tight">
                    Peak season without hiring a seasonal receptionist
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/70">
                    One or two front-desk staff cannot absorb peak-season call volume. Callacy takes every
                    call at once, so a summer heatwave or the first cold snap does not require hiring and
                    training temporary staff.
                  </p>
                  <Link
                    href="/pricing"
                    className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-white py-3 pl-6 pr-2 text-[14.5px] font-bold text-black transition-transform hover:scale-[1.03]"
                  >
                    See plans and pricing
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D21323] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
                    </span>
                  </Link>
                </div>

                <dl className="divide-y divide-white/10">
                  {[
                    ["Calls answered on the first ring", "Every one"],
                    ["Callers sent to voicemail", "Zero"],
                    ["Time to set up, keeping your number", "< 5 min"],
                  ].map(([k, v], i) => (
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
                <span className={eyebrow}>Integrations</span>
                <h2 className={`mt-4 ${h2}`}>
                  Books straight into your <span className="italic text-[#D21323]">calendar</span>
                </h2>
                <p className={`mt-5 ${body}`}>
                  Callacy books into the dispatch board you already run, texts the caller a confirmation,
                  and sends every call summary to your inbox. No new systems to learn. No double entry.
                </p>
              </div>

              <div className="rounded-3xl bg-white p-3 shadow-[0_30px_70px_-45px_rgba(15,23,42,0.6)] dark:bg-white/[0.05]">
                <div className="rounded-2xl bg-[#F3EDE2] p-5 dark:bg-transparent">
                  <p className={eyebrow}>During the call</p>
                  <ul className="mt-4 space-y-2.5">
                    {DURING_CALL.map(({ icon: Icon, text }) => (
                      <li
                        key={text}
                        className="flex items-center gap-3 rounded-xl bg-white px-4 py-3.5 dark:bg-white/[0.06]"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-[#D21323]" strokeWidth={2.2} />
                        <span className="flex-1 text-[14px] font-medium text-black dark:text-white">{text}</span>
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" strokeWidth={2.4} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-14 border-t border-black/10 pt-9 dark:border-white/10">
              <p className={eyebrow}>Connects to what you already run</p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {INTEGRATIONS.map((name) => (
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
              <span className={eyebrow}>Trust &amp; reliability</span>
              <h2 className={`mt-4 ${h2}`}>
                Dependable when it <span className="italic text-[#D21323]">matters</span> most
              </h2>
              <Link href="/security" className={`mt-8 ${btnPrimary}`}>
                Learn more about security
                <BtnArrow />
              </Link>
            </div>

            <div>
              <ul className="divide-y divide-black/10 dark:divide-white/10">
                {TRUST.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-4 py-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3EDE2] text-[#D21323] dark:bg-white/[0.06]">
                      <Icon className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                    <span className="pt-1.5 text-[15.5px] leading-relaxed text-[#33302C] dark:text-gray-300">{text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {CERTS.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-[13px] font-semibold text-gray-700 dark:border-white/12 dark:text-gray-300"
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
              Frequently asked <span className="italic text-[#D21323]">questions</span>
            </h2>

            <div className="divide-y divide-black/10 dark:divide-white/10">
              {FAQS.map((f, i) => {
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
                      <p className="pb-6 pr-12 text-[15px] leading-relaxed text-[#3A3630] dark:text-gray-400">
                        {f.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Closing CTA ────────────────────────────────────────────────── */}
        <section className={`relative flex min-h-[min(100vh,880px)] items-center overflow-hidden ${BAND} px-4 py-24 text-center sm:px-6`}>
          <div className="hv-dots hv-dots-drift absolute inset-0 opacity-50" aria-hidden />
          <span aria-hidden className="hv-orb pointer-events-none absolute -left-32 top-[-6rem] h-[28rem] w-[28rem] rounded-full bg-[#D21323]/[0.12] blur-3xl" />
          <span aria-hidden className="hv-orb hv-orb-3 pointer-events-none absolute -right-32 bottom-[-8rem] h-[26rem] w-[26rem] rounded-full bg-[#9AA7B3]/[0.18] blur-3xl" />
          {/* Concentric rings, centred on the headline. Pure borders, so they
              cost nothing and scale with the section. */}
          {[420, 620, 820].map((d) => (
            <span
              key={d}
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D21323]/12 sm:block dark:border-white/10"
              style={{ width: d, height: d }}
            />
          ))}

          <div className="relative mx-auto w-full max-w-3xl">
            {/* Waveform tick, the same motif as the product's call UI. */}
            <span className="mx-auto mb-8 flex items-end justify-center gap-1" aria-hidden>
              {[6, 12, 20, 9, 16, 7].map((h, i) => (
                <span key={i} className="w-[3px] rounded-full bg-[#D21323]" style={{ height: h }} />
              ))}
            </span>

            <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.08] tracking-tight text-black dark:text-white">
              Ready to stop losing peak-season jobs to{" "}
              <span className="italic text-[#D21323]">missed</span> calls?
            </h2>
            <p className="mx-auto mt-5 max-w-md text-[15.5px] leading-relaxed text-[#33302C] dark:text-gray-300">
              Set up in under 5 minutes. Keep your number. Cancel anytime.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/pricing" className={btnPrimary}>
                Try risk free
                <BtnArrow />
              </Link>
              <Link href="/contact-us" className={btnGhost}>
                Talk to us
                <BtnArrow dark={false} />
              </Link>
            </div>

            <p className="mt-6 flex items-center justify-center gap-2 text-[13px] font-medium text-[#57534E] dark:text-gray-400">
              <Sparkles className="h-3.5 w-3.5 text-[#D21323]" strokeWidth={2.4} />
              Answering HVAC calls 24/7, from the first ring to a booked job.
            </p>
          </div>
        </section>

        {/* Quiet internal links, kept for crawlers and for anyone who lands here
            from a search that was not quite HVAC. */}
        <section className={`${PLAIN} border-t border-black/[0.07] px-4 py-12 sm:px-6 dark:border-white/10`}>
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3">
            <span className={eyebrow}>Related</span>
            {[
              ["AI receptionist", "/solutions/ai-receptionist"],
              ["Smart scheduling", "/solutions/smart-scheduling"],
              ["Plumbing", "/industries/plumbing"],
              ["Electrician", "/industries/electrician"],
              ["Pricing", "/pricing"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="group inline-flex items-center gap-1 text-[14.5px] font-semibold text-gray-600 transition-colors hover:text-[#D21323] dark:text-gray-400"
              >
                {label}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </section>

        <PublicFooter />
      </div>
    </>
  );
}
