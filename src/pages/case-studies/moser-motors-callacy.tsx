import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";
import RelatedCaseStudies from "@/components/case-studies/RelatedCaseStudies";

const CANONICAL = "https://callacy.com/case-studies/moser-motors-callacy";
const link = "font-semibold text-red-700 hover:underline dark:text-red-400";

const SECTIONS = [
  { id: "one-question", label: "Jim had one question before switching" },
  { id: "trial", label: "January 21: Jim started the free trial" },
  { id: "after-the-call", label: "The difference was what happened after the call" },
  { id: "tested-more", label: "Jim tested more than just the AI voice" },
  { id: "answer", label: "February 21: Jim had his answer" },
  { id: "one-package", label: "One package instead of multiple add-ons" },
  { id: "role-changed", label: "Jim's role changed too" },
  { id: "growth", label: "Moser's Motors grew 230%" },
  { id: "two-months", label: "Two months later, the workflow is simpler" },
  { id: "why-switch", label: "What made Jim switch?" },
  { id: "takeaway", label: "Jim's take on Callacy" },
];

const STATS = [
  { value: "230%", label: "Business growth in ~2 months" },
  { value: "$89/mo", label: "One plan, CRM included" },
  { value: "4 → 1", label: "Add-on charges replaced by one package" },
];

const ADD_ONS = [
  { item: "CRM", cost: "+$50" },
  { item: "Automated email", cost: "+$40" },
  { item: "Text messaging", cost: "+$30" },
];

const WHY = [
  {
    title: "Less cost",
    body: "No need to keep adding separate charges for every feature.",
  },
  {
    title: "More automation",
    body: "Calls, emails, texts and bookings can be handled within the same workflow.",
  },
  {
    title: "Natural conversations",
    body: "Jim personally tested the AI Front Desk and found the conversations smooth and natural.",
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
        <ol className="mt-3 flex max-h-[26rem] flex-col gap-0.5 overflow-y-auto pr-1">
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

/* Jim's own words, set apart from the narration around them. */
function Quote({ children, who }: { children: React.ReactNode; who?: string }) {
  return (
    <figure className="my-6 rounded-r-xl border-l-4 border-red-600 bg-red-50/70 px-6 py-5 dark:border-red-500 dark:bg-red-950/20">
      <blockquote className="space-y-3 text-[16px] italic leading-8 text-gray-800 dark:text-gray-200">
        {children}
      </blockquote>
      {who && (
        <figcaption className="mt-4 text-[13.5px] font-bold text-gray-900 dark:text-white">{who}</figcaption>
      )}
    </figure>
  );
}

/* Shared paragraph rhythm for the narration. */
const P = "mt-5 text-[16.5px] leading-8 text-gray-700 dark:text-gray-300";
const PB = "mt-5 text-[16.5px] font-bold leading-8 text-gray-900 dark:text-white";
const H2 = "mt-14 border-b-2 border-red-600 pb-3 text-2xl font-extrabold tracking-tight sm:text-3xl dark:border-red-500";

export default function MoserMotorsCaseStudy() {
  return (
    <PublicPageLayout
      title="Moser's Motors Cut AI Receptionist Costs by Switching to Callacy"
      description="How one auto shop replaced Smith.ai's stacked add-on fees with one $89/month plan, CRM included, and grew bookings 230% in two months."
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
              <span className="font-semibold text-gray-900 dark:text-white">Moser's Motors Case Study</span>
            </nav>

            <h1 className="mt-7 max-w-4xl text-3xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl dark:text-white">
              How Moser's Motors cut the cost of its AI front desk with Callacy
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-gray-500 dark:text-gray-400">
              <span>Case Study</span>
              <span>Auto Repair</span>
              <span>August 21, 2026</span>
            </div>

            <figure className="mx-auto mt-8 max-w-3xl">
              <img
                src="/casepictures/moser-motors-callacy.webp"
                alt="Moser's Motors"
                loading="eager"
                width={547}
                height={365}
                className="h-auto w-full rounded-2xl border border-gray-200 bg-white object-contain shadow-xl shadow-gray-900/10 dark:border-white/10 dark:shadow-black/35"
              />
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
                <p className={P}>
                  Jim Eicher was not new to{" "}
                  <Link href="/solutions/ai-receptionist" className={link}>AI receptionists</Link>.
                </p>
                <p className={P}>
                  Before Callacy, Moser's Motors was already using Smith.ai to handle incoming calls. The
                  system worked, and Jim had no major complaints about the basic call answering.
                </p>
                <p className={PB}>The problem started when he wanted more.</p>
                <p className={P}>
                  As Jim added features such as CRM,
                  automated emails and text messaging,
                  his monthly costs kept increasing.
                </p>
                <p className={P}>That made Jim start looking for a simpler option.</p>
              </section>

              <article className="max-w-3xl pt-2">

                <h2 id="one-question" className={H2}>Jim had one question before switching</h2>
                <figure className="mb-10 mt-8">
                  <img
                    src="/casepictures/moser-motors-callacy-2.webp"
                    alt="Moser's Motors workshop"
                    loading="lazy"
                    width={1999}
                    height={1333}
                    className="w-full rounded-2xl border border-gray-200 object-cover dark:border-white/10"
                  />
                </figure>
                <p className={P}>On January 21, Jim reached out to Callacy.</p>
                <p className={P}>
                  He explained that Smith.ai was working, but the additional charges were becoming
                  difficult to justify.
                </p>

                <Quote who="Jim">
                  <p>"Smith.ai was working fine for me. My problem was all the extra charges."</p>
                  <p>"The CRM was another $50. Automated email was another $40, and text messaging was another $30."</p>
                  <p>"Once you add everything together, it gets expensive."</p>
                </Quote>

                {/* The add-on stack, as Jim described it. */}
                <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10">
                  <table className="w-full border-collapse bg-white dark:bg-white/[0.03]">
                    <caption className="sr-only">Add-on charges on Jim's previous setup</caption>
                    <tbody>
                      {ADD_ONS.map(({ item, cost }) => (
                        <tr key={item}>
                          <td className="border-b border-gray-100 p-4 text-[15px] text-gray-700 dark:border-white/5 dark:text-gray-300">
                            {item}
                          </td>
                          <td className="border-b border-gray-100 p-4 text-right text-[15px] font-bold text-gray-900 dark:border-white/5 dark:text-white">
                            {cost}
                          </td>
                        </tr>
                      ))}
                      <tr>
                        <td className="p-4 text-[15px] font-bold text-red-700 dark:text-red-400">
                          With Callacy, all included
                        </td>
                        <td className="p-4 text-right text-[15px] font-bold text-red-700 dark:text-red-400">
                          $89/mo
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className={P}>Jim wasn't looking for fewer features.</p>
                <p className={PB}>He wanted more of them without paying separately for each one.</p>
                <p className={P}>So before doing anything else, Jim asked Callacy a straightforward question.</p>

                <Quote who="Jim">
                  <p>"Do you have any hidden charges?"</p>
                </Quote>

                <Quote who="Callacy chatbot">
                  <p>
                    "No. The features you need, including CRM, automated emails, text messaging and
                    booking, are included in the{" "}
                    <Link href="/pricing" className={link}>Callacy package</Link>."
                  </p>
                </Quote>

                <p className={P}>Jim still wasn't completely convinced.</p>
                <p className={P}>
                  He had already been using another AI receptionist, so he wanted to see how Callacy
                  actually performed before making a decision.
                </p>

                <Quote who="Callacy chatbot">
                  <p>
                    "If you're still unsure, you can try Callacy free for one month and test the AI Front
                    Desk yourself."
                  </p>
                </Quote>

                <p className={P}>That was enough for Jim to give it a try.</p>

                <h2 id="trial" className={H2}>January 21: Jim started the free trial</h2>
                <p className={P}>Jim started using Callacy on January 21.</p>
                <p className={P}>
                  He kept his existing workflow and began testing the AI Front Desk himself.
                </p>
                <p className={P}>His first priority was the phone experience.</p>
                <p className={PB}>Would it actually sound natural?</p>
                <p className={P}>Or would customers immediately know they were talking to AI?</p>

                <Quote who="Jim">
                  <p>"That was something I really wanted to test myself."</p>
                  <p>"I didn't want customers talking to something that sounded robotic."</p>
                </Quote>

                <p className={P}>So Jim started interacting with the AI Front Desk.</p>
                <p className={P}>He asked questions.</p>
                <p className={P}>He tested different conversations.</p>
                <p className={P}>He paid attention to how the system responded.</p>
                <p className={P}>And the more he tested it, the more comfortable he became with it.</p>

                <Quote who="Jim">
                  <p>"I was actually impressed."</p>
                  <p>"The AI Front Desk talks very smoothly. It doesn't really feel like you're talking to AI."</p>
                </Quote>

                <p className={P}>For Jim, that was important.</p>
                <p className={P}>
                  But the conversation was only one part of what he wanted Callacy to handle.
                </p>

                <h2 id="after-the-call" className={H2}>The difference was what happened after the call</h2>
                <p className={P}>Jim had already experienced an AI receptionist with Smith.ai.</p>
                <p className={P}>So answering calls alone wasn't enough to impress him.</p>
                <p className={P}>
                  He wanted to know what happened after a customer contacted the business.
                </p>
                <p className={P}>With Smith.ai, Jim mainly used it for calls.</p>
                <p className={P}>
                  When he wanted more manual assistance, he could also use a human receptionist, but that
                  came with additional costs.
                </p>

                <Quote who="Jim">
                  <p>"With Smith.ai, I was mostly using it for the calls."</p>
                  <p>"They also told me that if I wanted things handled manually, I could get a human receptionist."</p>
                  <p>"But that was getting too expensive for me."</p>
                </Quote>

                <p className={P}>
                  Jim explained that he wanted the system to do more without requiring him to manually
                  handle every step.
                </p>
                <p className={P}>
                  That's where Callacy started to stand out.
                </p>

                <h2 id="tested-more" className={H2}>Jim tested more than just the AI voice</h2>
                <p className={P}>
                  Once Jim was comfortable with the AI Front Desk, he started looking at the rest of the
                  workflow.
                </p>
                <p className={P}>
                  Could <Link href="/solutions/automated-email" className={link}>Callacy handle emails</Link>?
                </p>
                <p className={P}>Could it send texts?</p>
                <p className={P}>
                  Could it{" "}
                  <Link href="/solutions/ai-appointment-booking" className={link}>manage bookings</Link>?
                </p>
                <p className={P}>Could it keep customer information organized?</p>
                <p className={P}>And most importantly, would Jim have to manually manage all of it?</p>

                <Quote who="Jim">
                  <p>"I wanted to see if I would still have to do everything myself."</p>
                </Quote>

                <p className={P}>The answer became clear as he continued using the platform.</p>

                <Quote who="Jim">
                  <p>"I don't really have to manually do all of that anymore."</p>
                  <p>"It handles the emails, texts and bookings."</p>
                  <p>"I can just go into the dashboard and see what's happening."</p>
                </Quote>

                <p className={PB}>That was the change Jim was looking for.</p>

                <h2 id="answer" className={H2}>February 21: Jim had his answer</h2>
                <p className={P}>
                  One month after starting the trial, Jim had enough experience to make a decision.
                </p>
                <p className={P}>On February 21, he shared his experience with Callacy.</p>

                <Quote who="Callacy">
                  <p>"You've been using Callacy for a month now. How has it been compared with your previous setup?"</p>
                </Quote>

                <Quote who="Jim">
                  <p>"The software is really good."</p>
                  <p>"I tested the AI Front Desk myself, and it works really smoothly."</p>
                  <p>"It honestly doesn't feel like AI."</p>
                </Quote>

                <p className={P}>
                  But the bigger benefit was the amount of work Jim no longer had to do himself.
                </p>

                <Quote who="Jim">
                  <p>"Before, I was mainly checking calls."</p>
                  <p>"Now I can just check the dashboard, look at the bookings and see what's going on."</p>
                </Quote>

                <p className={P}>
                  That difference made Callacy much more useful to Jim than simply having another AI
                  answering service.
                </p>

                <h2 id="one-package" className={H2}>One package instead of multiple add-ons</h2>
                <p className={P}>
                  Jim also came back to the issue that originally brought him to Callacy.
                </p>
                <p className={PB}>The pricing.</p>
                <p className={P}>
                  With his previous setup, each additional feature could mean another charge.
                </p>
                <p className={P}>Callacy gave him those core functions within one package.</p>

                <Quote who="Jim">
                  <p>"That's what I like about Callacy."</p>
                  <p>"I'm getting the CRM, emails, texts, bookings and the AI Front Desk together."</p>
                  <p>"I'm not constantly adding another charge every time I need something."</p>
                </Quote>

                <p className={P}>
                  At $89, Jim felt the overall value was much
                  better.
                </p>

                <Quote who="Jim">
                  <p>"For $89, Callacy gives me a lot."</p>
                  <p>"If you had a human doing all of these things, you'd be paying much more."</p>
                </Quote>

                <h2 id="role-changed" className={H2}>Jim's role changed too</h2>
                <p className={P}>The biggest change wasn't just what Callacy could do.</p>
                <p className={PB}>It was what Jim no longer had to do.</p>
                <p className={P}>
                  Before, he had to monitor calls and think about how additional customer communication
                  would be handled.
                </p>
                <p className={P}>Now, he could simply check the dashboard.</p>

                <Quote who="Jim">
                  <p>"I don't have to manually handle everything anymore."</p>
                  <p>"I just check the dashboard and look at the bookings."</p>
                  <p>"The system handles the rest."</p>
                </Quote>

                <p className={P}>
                  That gave Jim more time to focus on Moser's Motors instead of managing every customer
                  interaction manually.
                </p>

                <h2 id="growth" className={H2}>Moser's Motors grew 230%</h2>
                <p className={P}>
                  Around two months after Jim started using Callacy, Moser's Motors had grown by 230%.
                </p>
                <p className={P}>The growth made automation even more important.</p>
                <p className={P}>More customers meant more calls, more bookings and more follow-up.</p>

                <Quote who="Jim">
                  <p>"The business has increased by around 230%."</p>
                  <p>"When you're growing like that, you need something that can keep up with the amount of work."</p>
                </Quote>

                <p className={P}>
                  Callacy gave Jim a system that could handle more customer interactions without requiring
                  him to add another person for every new task.
                </p>

                <h2 id="two-months" className={H2}>Two months later, Jim's workflow is simpler</h2>
                <p className={P}>Jim has now been using Callacy for around two months.</p>
                <p className={P}>His day-to-day process is straightforward.</p>

                <ol className="mt-6 space-y-2">
                  {[
                    "Customers contact Moser's Motors.",
                    "Callacy's AI Front Desk handles the conversation.",
                    "The system manages the follow-up, including emails, texts and bookings.",
                    "Jim checks the dashboard.",
                  ].map((step, i) => (
                    <li key={step} className="flex items-center gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-red-700/10 text-[11px] font-black text-red-700 dark:text-red-400">
                        {i + 1}
                      </span>
                      <span className="text-[15.5px] text-gray-700 dark:text-gray-300">{step}</span>
                    </li>
                  ))}
                </ol>

                <p className={PB}>That's it.</p>

                <Quote who="Jim">
                  <p>"I don't have to sit there and manually do everything."</p>
                  <p>"I just look at the dashboard, check the bookings and see what's happening."</p>
                  <p>"That's much easier for me."</p>
                </Quote>

                <h2 id="why-switch" className={H2}>What made Jim switch?</h2>
                <p className={P}>For Jim, the decision came down to three things.</p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {WHY.map(({ title, body }) => (
                    <div
                      key={title}
                      className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]"
                    >
                      <h3 className="text-[16px] font-extrabold tracking-tight text-red-700 dark:text-red-400">
                        {title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-6 text-gray-600 dark:text-gray-400">{body}</p>
                    </div>
                  ))}
                </div>

                <h2 id="takeaway" className={H2}>Jim's take on Callacy</h2>
                <p className={P}>After two months, Jim's recommendation is simple.</p>

                <Quote who="Jim Eicher · Moser's Motors">
                  <p>"Callacy gives me a lot for $89."</p>
                  <p>"I tested the AI myself, and it works really well."</p>
                  <p>"I don't have to manually handle everything anymore. I can just check the dashboard."</p>
                </Quote>

                <p className={P}>
                  For Jim, <Link href="/" className={link}>Callacy</Link> wasn't simply another AI receptionist.
                </p>
                <p className={P}>
                  It gave Moser's Motors a complete front desk system without turning every additional
                  feature into another monthly charge.
                </p>
                <p className={P}>
                  And as the business grew by 230%, Jim had one less thing to worry about.
                </p>
                <p className={P}>
                  The phone, follow-ups and bookings could keep moving while he focused on the business.
                </p>
              </article>

            </div>
            <TableOfContents />
          </div>
        </div>

        <RelatedCaseStudies currentSlug="/case-studies/moser-motors-callacy" />
      </div>
    </PublicPageLayout>
  );
}
