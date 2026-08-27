import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";
import RelatedCaseStudies from "@/components/case-studies/RelatedCaseStudies";
import { APP_SIGNUP } from "@/lib/api";

const CANONICAL = "https://callacy.com/case-studies/laurie-branch-callacy";
const link = "font-semibold text-red-700 hover:underline dark:text-red-400";

const SECTIONS = [
  { id: "june-2", label: "June 2: Laurie came to Callacy with a problem" },
  { id: "monitored", label: "Laurie personally monitored the AI" },
  { id: "july-2", label: "July 2: Laurie had seen enough" },
  { id: "spam", label: "Spam calls were separated from real leads" },
  { id: "revenue", label: "Revenue increased by 130%" },
  { id: "plan", label: "Laurie chose the $89 Callacy plan" },
  { id: "what-tested", label: "What Laurie tested before deciding" },
  { id: "takeaway", label: "Laurie's takeaway" },
];

/* `bold` is the fragment the source document emphasises; `after` is whatever
   trails it. Items with neither render as plain text. */
const TESTED: { before: string; bold?: string; after?: string }[] = [
  { before: "Came to Callacy on ", bold: "June 2" },
  { before: "Explained the problem of handling thousands of insurance calls" },
  { before: "Tested the ", bold: "30-minute AI Voice Test" },
  { before: "Used the ", bold: "one-month free trial" },
  { before: "Personally monitored the AI" },
  { before: "Tested Callacy while his receptionists were off" },
  { before: "Checked how it handled customer questions" },
  { before: "Saw spam and verified calls separated into different lists" },
  { before: "Saw company revenue increase by ", bold: "130%" },
  { before: "Chose the ", bold: "$89 Callacy plan" },
  { before: "Moved the receptionist workload to Callacy's AI Front Desk" },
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

/* Quoted speech, set apart from the narration around it. */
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
const B = "font-bold text-gray-900 dark:text-white";

export default function LaurieBranchCaseStudy() {
  return (
    <PublicPageLayout
      title="Laurie Branch Had a Call Problem. Callacy Helped Ironpeak Fix It."
      description="See how Ironpeak CEO Laurie Branch used Callacy to handle thousands of insurance calls, organize leads, and increase company revenue by 130%."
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
              <span className="font-semibold text-gray-900 dark:text-white">Laurie Branch Case Study</span>
            </nav>

            <h1 className="mt-7 max-w-4xl text-3xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl dark:text-white">
              Why Ironpeak CEO Laurie Branch Turned to Callacy for Thousands of Insurance Calls
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-gray-500 dark:text-gray-400">
              <span>Case Study</span>
              <span>Insurance</span>
              <span>August 25, 2026</span>
            </div>
                <figure className="my-8 mx-auto max-w-3xl">
                  <img
                    src="/casepictures/laurie-branch-callacy-2.webp"
                    alt="Ironpeak"
                    loading="lazy"
                    className="mx-auto max-h-64 w-auto rounded-2xl border border-gray-200 object-contain dark:border-white/10"
                  />
                  <figcaption className="mt-3 text-center text-[13px] text-gray-500 dark:text-gray-400">
                    <strong className="font-bold text-gray-900 dark:text-white">Source image:</strong>{" "}
                    <a href="https://www.linkedin.com/in/laurie-branch-a666461" target="_blank" rel="noopener noreferrer" className="hover:underline">
                      Ironpeak
                    </a>
                  </figcaption>
                </figure>
          </div>
        </section>

        {/* ── Body ────────────────────────────────────────────────────────── */}
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:pb-20 sm:pt-16">
          <div className="flex items-start gap-10">
            <div className="min-w-0 flex-1">

              <section className="max-w-3xl">
                <p className={P}>
                  For{" "}
                  <strong className={B}>
                    <a href="https://www.linkedin.com/in/laurie-branch-a666461" target="_blank" rel="noopener noreferrer" className={link}>Laurie Branch, CEO of Ironpeak</a>
                  </strong>
                  , the problem was not getting enough calls.
                </p>
                <p className={PB}>It was handling them all.</p>


                <p className={P}>
                  Ironpeak was receiving thousands of insurance-related calls, and two receptionists were doing their best to keep up.
                </p>
                <p className={P}>But there was only so much two people could handle.</p>
                <p className={P}>
                  Calls kept coming in. Customers had questions about insurance, wanted information, or needed help with their next step.
                </p>
                <p className={P}>Some calls were missed.</p>
                <p className={P}>
                  And when a good potential customer could not get an answer, Laurie knew what could happen next.
                </p>
                <p className={PB}>They could simply move on.</p>
              </section>

              <article className="max-w-3xl pt-2">

                <h2 id="june-2" className={H2}>June 2: Laurie came to Callacy with a problem</h2>

                <figure className="my-8">
                  <img
                    src="/casepictures/laurie-branch-callacy.webp"
                    alt="Laurie Branch, CEO of Ironpeak"
                    loading="lazy"
                    className="mx-auto w-full max-w-sm rounded-2xl border border-gray-200 object-cover dark:border-white/10"
                  />
                  <figcaption className="mt-3 text-center text-[13px] text-gray-500 dark:text-gray-400">
                    <strong className="font-bold text-gray-900 dark:text-white">Source image:</strong>{" "}
                    <a href="https://www.linkedin.com/in/laurie-branch-a666461" target="_blank" rel="noopener noreferrer" className="hover:underline">
                      linkedin.com/in/laurie-branch-a666461
                    </a>
                  </figcaption>
                </figure>

                <p className={P}>
                  When Laurie spoke with Callacy on <strong className={B}>June 2</strong>, he explained the situation.
                </p>

                <Quote who="Laurie">
                  <p>"We're getting thousands of calls about insurance."</p>
                  <p>"My receptionists can't handle all of them."</p>
                  <p>"We're losing good customers because we can't answer every call."</p>
                </Quote>

                <p className={P}>There was another problem too.</p>
                <p className={P}>The two receptionists were already doing everything they could.</p>

                <Quote who="Laurie">
                  <p>"Even with two receptionists, it's difficult to keep up."</p>
                  <p>"They can't pick up thousands of calls every day and answer every question about insurance."</p>
                </Quote>

                <p className={P}>It was not a question of effort.</p>
                <p className={P}>There were simply too many calls for two people to handle at once.</p>

                <Quote who="Callacy">
                  <p>"Why don't you try the AI Voice Test for 30 minutes?"</p>
                  <p>"Then you can use the one-month free trial and see how it handles your calls."</p>
                </Quote>

                <p className={P}>Laurie agreed.</p>
                <p className={P}>But he did not want to simply turn the system on and forget about it.</p>
                <p className={PB}>He wanted to see how it performed himself.</p>

                <h2 id="monitored" className={H2}>Laurie personally monitored the AI</h2>
                <p className={P}>
                  Laurie started testing Callacy and personally monitored how it handled the calls.
                </p>
                <p className={P}>
                  He wanted to know if the AI could actually deal with the questions his customers were asking.
                </p>
                <p className={P}>Not just answer the phone.</p>
                <p className={P}>Not just take a message.</p>
                <p className={PB}>Actually handle the conversation.</p>
                <p className={P}>Over the next few weeks, Laurie kept an eye on the system.</p>
                <p className={P}>
                  He also wanted to compare it with what happened when his receptionists handled the calls.
                </p>
                <p className={P}>So he tested it in a practical way.</p>
                <p className={P}>
                  A few times, he gave his receptionists the day off and let{" "}
                  <Link href="/" className={link}>Callacy</Link> handle the calls.
                </p>
                <p className={P}>Then he watched what happened.</p>

                <h2 id="july-2" className={H2}>July 2: Laurie had seen enough</h2>
                <p className={P}>
                  By <strong className={B}>July 2</strong>, Laurie had spent enough time testing Callacy to form an opinion.
                </p>

                <Quote who="Laurie">
                  <p>"It works very smoothly."</p>
                </Quote>

                <p className={P}>
                  He had seen the <Link href="/solutions/ai-receptionist" className={link}>AI handle calls</Link> without his receptionists having to be available for every single conversation.
                </p>
                <p className={P}>But then Laurie noticed something else.</p>
                <p className={P}>Callacy was not only helping with the calls.</p>
                <p className={PB}>It was helping organize the information coming from them.</p>

                <h2 id="spam" className={H2}>Spam calls were separated from real leads</h2>
                <p className={P}>
                  During the trial, Laurie noticed that the system was separating the spam calls from verified calls.
                </p>
                <p className={P}>
                  Instead of having everything mixed together, the data was being organized so the team could see which calls were worth following up on.
                </p>

                <Quote who="Laurie">
                  <p>"It separated the spam list from the verified list and gave us proper data."</p>
                </Quote>

                <p className={P}>That made a difference.</p>
                <p className={P}>
                  His team was no longer looking at a huge list of calls and trying to figure out which ones mattered.
                </p>
                <p className={P}>They could focus on the calls that had real potential.</p>
                <p className={P}>And according to Laurie, that started showing up in the company's numbers.</p>

                <h2 id="revenue" className={H2}>Revenue increased by 130%</h2>
                <p className={P}>
                  After implementing Callacy, Laurie saw a significant change in the company's results.
                </p>

                <Quote who="Laurie">
                  <p>"Our revenue increased by 130%."</p>
                </Quote>

                <p className={P}>
                  The improvement was not simply about having someone answer the phone.
                </p>
                <p className={P}>
                  Laurie had a system that could handle the volume, organize the incoming information, and help the team focus on genuine opportunities.
                </p>
                <p className={P}>At that point, Laurie had another decision to make.</p>
                <p className={PB}>Did he still need two receptionists handling the same work?</p>

                <h2 id="plan" className={H2}>Laurie chose the $89 Callacy plan</h2>
                <p className={P}>
                  After testing the system for himself, Laurie decided to move forward with Callacy.
                </p>
                <p className={P}>
                  He chose the <Link href="/pricing" className={link}>$89 plan</Link>.
                </p>
                <p className={P}>
                  The role that had previously required his receptionists was now being handled by Callacy's AI Front Desk.
                </p>
                <p className={P}>
                  For Laurie, the decision came down to what he had already seen during the{" "}
                  <a href={APP_SIGNUP} target="_blank" rel="noopener noreferrer" className={link}>trial</a>.
                </p>
                <p className={P}>He had tested the system himself.</p>
                <p className={P}>He had monitored the calls.</p>
                <p className={P}>He had let his receptionists take time off and watched Callacy handle the calls.</p>
                <p className={P}>He had seen how the system separated spam from verified calls.</p>
                <p className={P}>And he had seen the impact on revenue.</p>

                <h2 id="what-tested" className={H2}>What Laurie tested before making the decision</h2>
                <p className={P}>Laurie did not make the decision after one demo.</p>
                <p className={P}>He:</p>
                <ul className="mt-6 space-y-2.5">
                  {TESTED.map(({ before, bold, after }) => (
                    <li key={before + (bold ?? "")} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-700 dark:bg-red-500" />
                      <span className="text-[15.5px] leading-7 text-gray-700 dark:text-gray-300">
                        {before}
                        {bold && <strong className={B}>{bold}</strong>}
                        {after}
                      </span>
                    </li>
                  ))}
                </ul>

                <h2 id="takeaway" className={H2}>Laurie's takeaway</h2>
                <p className={P}>
                  For Laurie, the problem was never that his receptionists were not working hard enough.
                </p>
                <p className={PB}>The problem was volume.</p>
                <p className={P}>
                  Thousands of calls are difficult for two people to handle, especially when customers are calling with questions that need an answer.
                </p>
                <p className={P}>Laurie wanted to see whether AI could actually handle that workload.</p>
                <p className={P}>So he tested it himself.</p>
                <p className={P}>He monitored the calls.</p>
                <p className={P}>He gave his receptionists time off and let Callacy take over.</p>
                <p className={P}>
                  And by <strong className={B}>July 2</strong>, he had his answer.
                </p>

                <Quote who="Laurie Branch · CEO, Ironpeak">
                  <p>"It works very smoothly."</p>
                </Quote>

                <p className={P}>Then came the bigger result.</p>
                <p className={P}>
                  The calls were being handled, spam and verified leads were being separated, the data was easier to work with, and Laurie reported a{" "}
                  <strong className={B}>130% increase in revenue</strong>.
                </p>
                <p className={P}>That was enough for him to make the switch.</p>
                <p className={P}>
                  Today, Ironpeak is using the <strong className={B}>$89 Callacy plan</strong>, with the AI Front Desk handling the calls that two receptionists previously had to manage.
                </p>
              </article>

            </div>
            <TableOfContents />
          </div>
        </div>

        <RelatedCaseStudies currentSlug="/case-studies/laurie-branch-callacy" />
      </div>
    </PublicPageLayout>
  );
}
