import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";
import RelatedCaseStudies from "@/components/case-studies/RelatedCaseStudies";

const CANONICAL = "https://callacy.com/case-studies/david-lavender-callacy";

const SECTIONS = [
  { id: "may-4", label: "May 4, 2025: David started with Retell AI" },
  { id: "july-7", label: "July 7: The delay he could not ignore" },
  { id: "searching", label: "Maybe I should try another software" },
  { id: "oct-25", label: "October 25: David found Callacy" },
  { id: "testing", label: "David decided to test it himself" },
  { id: "crm", label: "I was paying for the CRM separately" },
  { id: "trial", label: "The one-month trial gave David enough time" },
  { id: "jan-2", label: "January 2, 2026: David made the switch" },
  { id: "after", label: "But January wasn't the end of the story" },
  { id: "changed", label: "What changed for David?" },
  { id: "timeline", label: "David's experience, May 2025 to August 2026" },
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

export default function DavidLavenderCaseStudy() {
  return (
    <PublicPageLayout
      title="David Lavender Switched From Retell AI to Callacy"
      description="See why Daven Electric CEO David Lavender moved from Retell AI to Callacy after slow responses started affecting customer calls and business."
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
              <span className="font-semibold text-gray-900 dark:text-white">David Lavender Case Study</span>
            </nav>

            <h1 className="mt-7 max-w-4xl text-3xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl dark:text-white">
              Why David Lavender Switched From Retell AI to Callacy
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-gray-500 dark:text-gray-400">
              <span>Case Study</span>
              <span>Electrical Services</span>
              <span>August 27, 2026</span>
            </div>

            <figure className="my-8 mx-auto max-w-3xl">
              <img
                src="/casepictures/david-lavender-callacy.webp"
                alt="Daven Electric"
                loading="lazy"
                className="mx-auto max-h-[30rem] w-auto rounded-2xl border border-gray-200 object-contain dark:border-white/10"
              />
              <figcaption className="mt-3 text-center text-[13px] text-gray-500 dark:text-gray-400">
                <strong className="font-bold text-gray-900 dark:text-white">Source image:</strong> Daven Electric
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── Body ────────────────────────────────────────────────────────── */}
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:pb-20 sm:pt-16">
          <div className="flex items-start gap-10">
            <div className="min-w-0 flex-1">

              <section className="max-w-3xl">
                <p className={P}>Running an electrical company means the phone can start ringing at any time.</p>

                <p className={P}>
                  For <strong className={B}>David Lavender, CEO of Daven Electric</strong>, that was normal. Customers called to ask about electrical services, availability, pricing, and other questions. David wanted his team to be able to handle those calls even when nobody was available to pick up.
                </p>
                <p className={PB}>That was why he decided to try an AI receptionist.</p>
              </section>

              <article className="max-w-3xl pt-2">

                <h2 id="may-4" className={H2}>May 4, 2025: David started with Retell AI</h2>

                <figure className="my-8">
                  <img
                    src="/casepictures/david-lavender-callacy-2.webp"
                    alt="David Lavender, CEO of Daven Electric"
                    loading="lazy"
                    className="mx-auto w-full max-w-sm rounded-2xl border border-gray-200 object-cover dark:border-white/10"
                  />
                  <figcaption className="mt-3 text-center text-[13px] text-gray-500 dark:text-gray-400">
                    <strong className="font-bold text-gray-900 dark:text-white">Source image:</strong> Daven Electric
                  </figcaption>
                </figure>

                <p className={P}>
                  On <strong className={B}>May 4, 2025</strong>, David started using Retell AI.
                </p>
                <p className={P}>
                  At the beginning, there was no major reason for him to look elsewhere. The AI receptionist was answering calls, and overall, things seemed to be working.
                </p>
                <p className={P}>David was happy enough to keep using it.</p>
                <p className={P}>But after a few weeks, he started listening to the calls more closely.</p>

                <h2 id="july-7" className={H2}>July 7: The delay he could not ignore</h2>
                <p className={P}>
                  And on <strong className={B}>July 7</strong>, he noticed something that became difficult to ignore.
                </p>

                <Quote who="David">
                  <p>"Overall, everything was working fine, but I started noticing a problem."</p>
                  <p>"Sometimes the AI would take around a minute and a half to answer a customer's question."</p>
                </Quote>

                <p className={P}>For David, that delay was more than just a technical issue.</p>
                <p className={P}>These were people calling his electrical company because they needed an answer.</p>
                <p className={P}>They did not want to sit on the phone waiting for the AI to figure out what to say.</p>
                <p className={PB}>Some of them simply hung up.</p>

                <Quote who="David">
                  <p>"Customers started hanging up because they weren't getting an answer quickly."</p>
                  <p>"I started seeing my work go down by around 30%."</p>
                </Quote>

                <p className={P}>That got David's attention.</p>
                <p className={P}>
                  He had brought in an AI receptionist to help with customer calls, not to make customers leave them.
                </p>
                <p className={P}>So he started thinking about what his next move should be.</p>

                <h2 id="searching" className={H2}>"Maybe I should try another software"</h2>
                <p className={P}>David did not immediately throw the old system away.</p>
                <p className={P}>
                  He had been using it for months and wanted to make sure the problem was actually the software before making a change.
                </p>
                <p className={P}>But the drop in business made the decision easier.</p>

                <Quote who="David">
                  <p>"I thought maybe I should change the software and try another AI receptionist."</p>
                </Quote>

                <p className={P}>So David started searching.</p>
                <p className={P}>
                  He wanted something that would make sense for an electrical company and, more importantly, would give customers a better experience on the phone.
                </p>
                <p className={P}>He searched for the best AI receptionist for an electrical company.</p>
                <p className={PB}>That search eventually brought him to Callacy.</p>

                <h2 id="oct-25" className={H2}>October 25: David found Callacy</h2>
                <p className={P}>
                  On <strong className={B}>October 25</strong>, David came across Callacy.
                </p>
                <p className={P}>At first, he did not immediately think, <em>This is it.</em></p>
                <p className={P}>
                  He had already tried an AI receptionist before, so seeing another AI phone system did not automatically convince him.
                </p>

                <Quote who="David">
                  <p>"When I first saw Callacy, I thought it looked similar to the other software."</p>
                </Quote>

                <p className={P}>But he had already spent time looking for another option.</p>
                <p className={P}>So instead of closing the page, he decided to ask one simple question.</p>

                <Quote who="David">
                  <p>"Do you offer a free trial?"</p>
                </Quote>

                <Quote who="Callacy">
                  <p>"Yes. You can start with our 30-minute AI Voice Test, and we also offer a one-month free trial."</p>
                </Quote>

                <p className={P}>That changed things for David.</p>
                <p className={P}>He did not have to make a decision based on a sales page or a quick demo.</p>
                <p className={P}>He could actually use the system.</p>
                <p className={PB}>And that was exactly what he wanted.</p>

                <h2 id="testing" className={H2}>David decided to test it himself</h2>
                <p className={P}>David started the free trial.</p>
                <p className={P}>
                  This time, he was not going to judge an AI receptionist after hearing it for a few minutes.
                </p>
                <p className={P}>He wanted to see how it worked in a real business environment.</p>

                <Quote who="David">
                  <p>"I wanted to use it properly before deciding."</p>
                </Quote>

                <p className={P}>So he spent the month testing Callacy.</p>
                <p className={P}>He listened to the conversations.</p>
                <p className={P}>He watched how the AI responded to customers.</p>
                <p className={P}>He paid attention to how the calls flowed.</p>
                <p className={P}>
                  And because he had already experienced the problems with Retell AI, David knew exactly what he was looking for.
                </p>
                <p className={P}>He did not want customers waiting around for answers.</p>
                <p className={P}>He wanted the calls to feel smooth.</p>
                <p className={P}>
                  He wanted the AI to handle the conversation instead of making the customer feel like they were waiting for a machine to respond.
                </p>
                <p className={P}>
                  As the trial continued, David started getting a better idea of how Callacy fit into his business.
                </p>
                <p className={P}>Then he noticed something that was not directly related to the calls.</p>
                <p className={PB}>The CRM.</p>

                <h2 id="crm" className={H2}>"I was paying for the CRM separately"</h2>
                <p className={P}>David had another problem with his previous setup.</p>
                <p className={P}>The AI receptionist was one system, but the CRM was another.</p>

                <Quote who="David">
                  <p>"I had to get the CRM separately before."</p>
                </Quote>

                <p className={P}>That meant David had another subscription to manage.</p>
                <p className={P}>Another system.</p>
                <p className={P}>Another expense.</p>
                <p className={P}>While testing Callacy, he realized the CRM was already included.</p>

                <Quote who="Callacy">
                  <p>"You don't need a separate CRM with Callacy. It's already part of the system."</p>
                </Quote>

                <p className={P}>For David, this was important.</p>
                <p className={P}>
                  He was not just comparing how two AI receptionists sounded on a phone call anymore.
                </p>
                <p className={P}>He was comparing the overall setup.</p>
                <p className={P}>
                  With Retell AI, he had needed another system to manage customer information.
                </p>
                <p className={P}>With Callacy, he could have the AI receptionist and CRM together.</p>

                <Quote who="David">
                  <p>"That was one of the things I liked."</p>
                  <p>"There were features included that I wasn't getting with the other software."</p>
                </Quote>

                <p className={P}>It was starting to make more sense why he had found Callacy worth testing.</p>

                <h2 id="trial" className={H2}>The one-month trial gave David enough time</h2>
                <p className={P}>David kept using Callacy throughout the trial.</p>
                <p className={P}>He did not rush the decision.</p>
                <p className={P}>
                  He wanted to make sure the software was actually going to work for Daven Electric before paying for it.
                </p>
                <p className={P}>
                  By the time he reached December, he had spent enough time with the system to compare it with his previous experience.
                </p>

                <Quote who="Callacy">
                  <p>"You've had some time to test Callacy. What do you think so far?"</p>
                </Quote>

                <Quote who="David">
                  <p>"After using it for the month, I realized there really are better options than Retell AI."</p>
                </Quote>

                <p className={P}>That was a big change from where David had been a few months earlier.</p>
                <p className={P}>
                  In July, he had been thinking about how to deal with customers hanging up.
                </p>
                <p className={P}>
                  Now, after testing Callacy for a full month, he had found an alternative he was comfortable with.
                </p>

                <h2 id="jan-2" className={H2}>January 2, 2026: David made the switch</h2>
                <p className={P}>David decided to stay with Callacy.</p>
                <p className={P}>
                  On <strong className={B}>January 2, 2026</strong>, he purchased the Basic plan for <strong className={B}>$89</strong>.
                </p>
                <p className={P}>The price itself was attractive, but David's decision was not based on price alone.</p>
                <p className={P}>He had already spent a month testing the software.</p>
                <p className={P}>He knew what he was getting.</p>
                <p className={P}>
                  And he liked that the plan included tools he previously had to pay for separately.
                </p>

                <Quote who="David">
                  <p>"The $89 plan was worth it."</p>
                </Quote>

                <Quote who="Callacy">
                  <p>"What made it worth it for you?"</p>
                </Quote>

                <Quote who="David">
                  <p>"The CRM was already included."</p>
                  <p>"There were a lot of things that other software wasn't providing."</p>
                </Quote>

                <p className={P}>That was one of the biggest differences for David.</p>
                <p className={P}>
                  He was not paying for an AI receptionist and then looking for another service to fill the gaps.
                </p>
                <p className={P}>He had more of the tools he needed in one place.</p>

                <h2 id="after" className={H2}>But January wasn't the end of the story</h2>
                <p className={P}>
                  David's decision would have been easy to question if he had cancelled the plan a few weeks later.
                </p>
                <p className={P}>But that did not happen.</p>
                <p className={P}>He kept using Callacy.</p>
                <p className={P}>Month after month.</p>
                <p className={P}>
                  The same system he had tested during the free trial continued to be part of his day-to-day operation.
                </p>
                <p className={P}>
                  By <strong className={B}>August 2026</strong>, David had been using Callacy since January.
                </p>
                <p className={P}>So Callacy checked in with him again.</p>

                <Quote who="Callacy">
                  <p>"You've been using Callacy since January. How has it been working for you?"</p>
                </Quote>

                <p className={P}>David had already had several months to form an opinion.</p>
                <p className={P}>He was no longer talking about a free trial.</p>
                <p className={P}>
                  He was talking about software he had been paying for and using in his business.
                </p>

                <Quote who="David">
                  <p>"It's still working really well for me."</p>
                </Quote>

                <p className={P}>That was the confirmation David was looking for when he first started the trial.</p>
                <p className={P}>He had not switched just because Callacy looked interesting.</p>
                <p className={P}>He had tested it.</p>
                <p className={P}>He had compared it with his previous experience.</p>
                <p className={P}>And after several months, he was still happy with the decision.</p>

                <h2 id="changed" className={H2}>What changed for David?</h2>
                <p className={P}>The biggest change started with a very simple problem.</p>
                <p className={PB}>Customers were waiting too long for answers.</p>
                <p className={P}>
                  David had noticed that some responses from Retell AI were taking around 1.5 minutes.
                </p>
                <p className={P}>Some customers did not wait.</p>
                <p className={P}>They hung up.</p>
                <p className={P}>
                  David saw his work drop by around 30%, and that was enough to make him start looking for something else.
                </p>
                <p className={P}>
                  Callacy gave him the opportunity to test another approach without immediately committing to it.
                </p>
                <p className={P}>First came the 30-minute AI Voice Test.</p>
                <p className={P}>Then came the one-month free trial.</p>
                <p className={P}>David used the time to actually see how the system worked.</p>
                <p className={P}>
                  And while testing it, he found that Callacy was giving him more than just an AI receptionist.
                </p>
                <p className={P}>The CRM was already included.</p>
                <p className={P}>That meant one less separate system to pay for and manage.</p>

                <h2 id="timeline" className={H2}>David's experience, from May 2025 to August 2026</h2>
                <p className={P}>
                  Looking back, David's journey was not really about Retell AI versus Callacy.
                </p>
                <p className={P}>It was about finding something that worked better for his business.</p>
                <p className={P}>
                  He started with Retell AI on <strong className={B}>May 4, 2025</strong>.
                </p>
                <p className={P}>For a while, everything seemed fine.</p>
                <p className={P}>
                  Then on <strong className={B}>July 7</strong>, he noticed the response delay.
                </p>
                <p className={P}>Customers started hanging up.</p>
                <p className={P}>His work dropped by around 30%.</p>
                <p className={P}>By October, David was ready to look at alternatives.</p>
                <p className={P}>
                  On <strong className={B}>October 25</strong>, he found Callacy.
                </p>

                <Quote who="David">
                  <p>"I thought, why not try it?"</p>
                </Quote>

                <p className={P}>He asked about the trial.</p>

                <Quote who="Callacy">
                  <p>"You can try the 30-minute AI Voice Test and the one-month free trial."</p>
                </Quote>

                <p className={P}>David took the opportunity.</p>
                <p className={P}>
                  He tested Callacy through the month and continued evaluating it into December.
                </p>
                <p className={P}>Then he made his decision.</p>
                <p className={P}>
                  On <strong className={B}>January 2, 2026</strong>, he purchased the $89 Basic plan.
                </p>
                <p className={P}>
                  And by <strong className={B}>August 2026</strong>, he was still using it.
                </p>

                <Quote who="Callacy">
                  <p>"Looking back now, was switching worth it?"</p>
                </Quote>

                <Quote who="David Lavender · CEO, Daven Electric">
                  <p>"Yes. I've been using it since January, and it's still working really well for me."</p>
                </Quote>

                <p className={P}>For David, that is what made the difference.</p>
                <p className={P}>He did not have to take anyone's word for it.</p>
                <p className={P}>He tried Callacy himself.</p>
                <p className={P}>He gave it a full month.</p>
                <p className={P}>He compared it with what he had been using.</p>
                <p className={P}>
                  And after several months of using the $89 plan, he was still happy with the switch.
                </p>
                <p className={P}>
                  Sometimes the easiest way to know whether a new system is better is simply to use it yourself. David did exactly that.
                </p>
              </article>

            </div>
            <TableOfContents />
          </div>
        </div>

        <RelatedCaseStudies currentSlug="/case-studies/david-lavender-callacy" />
      </div>
    </PublicPageLayout>
  );
}
