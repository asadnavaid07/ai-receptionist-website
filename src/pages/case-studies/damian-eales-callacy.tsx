import { useEffect, useState } from "react";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";
import RelatedCaseStudies from "@/components/case-studies/RelatedCaseStudies";
import { APP_SIGNUP } from "@/lib/api";

const CANONICAL = "https://callacy.com/case-studies/damian-eales-callacy";
const link = "font-semibold text-red-700 hover:underline dark:text-red-400";

const SECTIONS = [
  { id: "march-18", label: "March 18: Damian started testing Callacy" },
  { id: "real-customers", label: "He put Callacy in front of real customers" },
  { id: "asked-customers", label: "Then Damian asked his customers" },
  { id: "kept-listening", label: "Damian kept listening" },
  { id: "april-5", label: "April 5: Damian gave his feedback" },
  { id: "what-tested", label: "What Damian tested" },
  { id: "real-test", label: "The real test was the customer" },
  { id: "takeaway", label: "Damian's takeaway" },
];

/* `bold` is the fragment the source document emphasises; `after` is whatever
   trails it. Items with neither render as plain text. */
const TESTED: { before: string; bold?: string; after?: string }[] = [
  { before: "Started testing Callacy on ", bold: "March 18" },
  { before: "Used it with real customer conversations" },
  { before: "Tested different microphone setups" },
  { before: "Tried the outbound calling feature" },
  { before: "Generated ", bold: "15 leads around March 25 to 26" },
  { before: "Asked customers if they knew they were speaking with AI" },
  { before: "Heard one customer say, ", bold: '"No. I thought I was talking to a lady."' },
  { before: "Continued testing the system for several weeks" },
  { before: "Shared his feedback on ", bold: "April 5" },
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

export default function DamianEalesCaseStudy() {
  return (
    <PublicPageLayout
      title="Damian Eales Tried Rosie AI. Then he found Callacy."
      description="See how Damian Eales, CEO of Realtor.com, tested Callacy after Rosie AI felt too robotic, generated 15 leads, and found conversations customers thought were human."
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
              <span className="font-semibold text-gray-900 dark:text-white">Damian Eales Case Study</span>
            </nav>

            <h1 className="mt-7 max-w-4xl text-3xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl dark:text-white">
              Why Damian Eales chose Callacy for more natural customer conversations
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-gray-500 dark:text-gray-400">
              <span>Case Study</span>
              <span>Real Estate</span>
              <span>August 22, 2026</span>
            </div>
          </div>
        </section>

        {/* ── Body ────────────────────────────────────────────────────────── */}
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-14 sm:pb-20 sm:pt-16">
          <div className="flex items-start gap-10">
            <div className="min-w-0 flex-1">

              <section className="max-w-3xl">
                <p className={P}>
                  For{" "}
                  <strong className="font-bold text-gray-900 dark:text-white">
                    Damian Eales, CEO of{" "}
                    <a href="https://www.realtor.com" target="_blank" rel="noopener noreferrer" className={link}>Realtor.com</a>
                  </strong>
                  , customer calls are a big part of the business.
                </p>
                <p className={P}>
                  With so many people reaching out to Realtor.com, there is always a chance that calls come in when the team is already busy or unavailable.
                </p>
                <p className={P}>Damian had an idea.</p>
                <p className={PB}>Why not let AI handle some of those calls?</p>
                <p className={P}>
                  He had already tried Rosie AI, so he knew the idea could work. But the conversations were not quite what he wanted.
                </p>

                <Quote who="Damian">
                  <p>"Rosie could answer the calls, but she had limited options."</p>
                  <p>"The way it talked to customers felt like a bot."</p>
                  <p>"Customers could tell it was AI and sometimes they would just hang up."</p>
                </Quote>

                <p className={P}>That was the part Damian wanted to fix.</p>
                <p className={P}>An answered call does not mean much if the customer hangs up a few seconds later.</p>
                <p className={P}>
                  He wanted an AI that could actually talk with people without making the conversation feel robotic.
                </p>
                <p className={PB}>That's when he came across Callacy.</p>
              </section>

              <article className="max-w-3xl pt-2">

                <h2 id="march-18" className={H2}>March 18: Damian started testing Callacy</h2>
                <p className={P}>Damian started testing Callacy on <strong className="font-bold text-gray-900 dark:text-white">March 18</strong>.</p>
                <p className={P}>
                  He explained what he had experienced with Rosie and what he was looking for this time.
                </p>
                <p className={P}>He did not want another demo telling him how good an AI could be.</p>
                <p className={PB}>He wanted to hear it himself.</p>

                <Quote who="Callacy">
                  <p>"Try it yourself and see how the conversations feel."</p>
                </Quote>

                <p className={P}>So he did.</p>
                <p className={P}>
                  Damian tested different microphone setups to see which sounded best in his environment. He also got a{" "}
                  <a href={APP_SIGNUP} target="_blank" rel="noopener noreferrer" className={link}>one-month free trial</a>,
                  giving him enough time to actually use the system instead of making a decision after one call.
                </p>

                <h2 id="real-customers" className={H2}>He put Callacy in front of real customers</h2>
                <p className={P}>Damian wanted to know what would happen when real customers started using it.</p>
                <p className={P}>So he started testing Callacy with actual conversations.</p>
                <p className={P}>
                  He listened to the calls and paid attention to the way customers responded.
                </p>
                <p className={P}>He also tried the outbound calling feature..</p>
                <p className={P}>
                  Around <strong className="font-bold text-gray-900 dark:text-white">March 25 to 26, Damian generated 15 leads through outbound calls.</strong>
                </p>
                <p className={P}>That was a good start.</p>
                <p className={P}>But Damian had another question in mind.</p>
                <p className={PB}>Could customers tell they were talking to AI?</p>
                <p className={P}>There was only one way to find out.</p>
                <p className={PB}>Ask them.</p>

                <h2 id="asked-customers" className={H2}>Then Damian asked his customers</h2>
                <p className={P}>After customers spoke with Callacy, Damian asked:</p>

                <Quote who="Damian">
                  <p>"Did you know you were talking to AI?"</p>
                </Quote>

                <p className={P}>One customer's answer caught him off guard.</p>

                <Quote who="A Realtor.com customer">
                  <p>"No. I thought I was talking to a lady."</p>
                </Quote>

                <p className={P}>That was interesting.</p>
                <p className={P}>She did not say the AI sounded like a bot.</p>
                <p className={P}>She did not say she knew it was AI.</p>
                <p className={PB}>She thought she was talking to a real woman.</p>
                <p className={P}>For Damian, that said a lot more than a product demo could.</p>

                <h2 id="kept-listening" className={H2}>Damian kept listening</h2>
                <p className={P}>He continued testing Callacy and listening to how the conversations went.</p>
                <p className={P}>
                  Customers could explain what they needed, ask questions, and keep talking without the call feeling like a series of scripted responses.
                </p>
                <p className={P}>Then Damian shared what he was noticing.</p>

                <Quote who="Damian">
                  <p>"The conversation is very smooth."</p>
                  <p>"It doesn't feel like the usual AI phone experience."</p>
                </Quote>

                <p className={P}>That was the kind of difference he had been looking for.</p>
                <p className={P}>The AI was there, but it did not have to become the focus of the call.</p>
                <p className={PB}>The customer could simply talk.</p>

                <h2 id="april-5" className={H2}>April 5: Damian gave his feedback</h2>
                <p className={P}>By <strong className="font-bold text-gray-900 dark:text-white">April 5</strong>, Damian had been testing Callacy for a few weeks.</p>
                <p className={P}>Callacy checked in with him.</p>

                <Quote who="Callacy">
                  <p>"You've had some time to test the software. What do you think?"</p>
                </Quote>

                <p className={P}>Damian's answer was straightforward.</p>

                <Quote who="Damian">
                  <p>"Your software is really good."</p>
                  <p>"The conversation is very smooth."</p>
                </Quote>

                <p className={P}>
                  By then, he had already tested the system himself, used it with customers, <Link href="/solutions/ai-outbound-calling" className={link}>tried outbound calls</Link>, and generated 15 leads.
                </p>
                <p className={P}>He had also asked customers directly what they thought.</p>
                <p className={P}>That gave him a pretty good idea of how Callacy was performing.</p>

                <h2 id="what-tested" className={H2}>What Damian tested</h2>
                <p className={P}>During the trial, Damian:</p>
                <ul className="mt-6 space-y-2.5">
                  {TESTED.map(({ before, bold, after }) => (
                    <li key={before + (bold ?? "")} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-700 dark:bg-red-500" />
                      <span className="text-[15.5px] leading-7 text-gray-700 dark:text-gray-300">
                        {before}
                        {bold && (
                          <strong className="font-bold text-gray-900 dark:text-white">{bold}</strong>
                        )}
                        {after}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className={P}>But the numbers were not the only thing Damian was looking at.</p>
                <p className={PB}>The conversations mattered just as much.</p>

                <h2 id="real-test" className={H2}>The real test was the customer</h2>
                <p className={P}>Damian already knew AI could answer a phone.</p>
                <p className={P}>Rosie had proved that.</p>
                <p className={P}>
                  What he wanted to know was whether customers would actually stay on the phone and have a conversation.
                </p>
                <p className={P}>That was why he asked them directly.</p>
                <p className={P}>And one customer's answer said it all:</p>

                <Quote who="A Realtor.com customer">
                  <p>"No. I thought I was talking to a lady."</p>
                </Quote>

                <p className={P}>For Damian, that was the experience he had been trying to find.</p>

                <h2 id="takeaway" className={H2}>Damian's takeaway</h2>
                <p className={P}>
                  Damian Eales came to Callacy after testing Rosie AI and finding that customers could quickly tell they were talking to a bot.
                </p>
                <p className={P}>
                  As <strong className="font-bold text-gray-900 dark:text-white">CEO of Realtor.com</strong>, he wanted something that could handle customer conversations naturally, especially in a business where calls come in throughout the day.
                </p>
                <p className={P}>He started testing Callacy on <strong className="font-bold text-gray-900 dark:text-white">March 18</strong>.</p>
                <p className={P}>
                  By <strong className="font-bold text-gray-900 dark:text-white">March 25 to 26</strong>, he had generated <strong className="font-bold text-gray-900 dark:text-white">15 leads through outbound calls</strong>.
                </p>
                <p className={P}>He kept testing.</p>
                <p className={P}>He asked customers what they thought.</p>
                <p className={P}>And on <strong className="font-bold text-gray-900 dark:text-white">April 5</strong>, he shared his feedback:</p>

                <Quote who="Damian Eales · CEO, Realtor.com">
                  <p>"Your software is really good."</p>
                  <p>"The conversation is very smooth."</p>
                </Quote>

                <p className={P}>For Damian, that was the real test.</p>
                <p className={P}>
                  Could an AI answer the phone without making the customer feel like they were talking to a machine?
                </p>
                <p className={PB}>His customers gave him the answer.</p>
              </article>

            </div>
            <TableOfContents />
          </div>
        </div>

        <RelatedCaseStudies currentSlug="/case-studies/damian-eales-callacy" />
      </div>
    </PublicPageLayout>
  );
}
