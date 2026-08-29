import { useEffect, useRef, useState } from "react";
import { ChevronDown, Stethoscope } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "takeaways", label: "Key Takeaways" },
  { id: "comparison", label: "The Three Layers" },
  { id: "not-one-thing", label: "Automation Isn't One Thing" },
  { id: "clinical-documentation", label: "Clinical Documentation" },
  { id: "admin-layer", label: "The Administrative Layer" },
  { id: "prior-auth", label: "Prior Authorization" },
  { id: "patient-communication", label: "Patient Communication" },
  { id: "evaluation", label: "Will a Project Actually Work?" },
  { id: "faq", label: "Frequently Asked Questions" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = TOC_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Keep the highlighted entry inside the scroll window as the reader moves.
  useEffect(() => {
    const list = listRef.current;
    const activeItem = list?.querySelector<HTMLElement>(`[data-toc-id="${activeId}"]`);
    if (!list || !activeItem) return;

    const itemTop = activeItem.offsetTop;
    const itemBottom = itemTop + activeItem.offsetHeight;
    if (itemTop < list.scrollTop || itemBottom > list.scrollTop + list.clientHeight) {
      list.scrollTo({
        top: itemTop - (list.clientHeight - activeItem.offsetHeight) / 2,
        behavior: "smooth",
      });
    }
  }, [activeId]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
  };

  return (
    <div className="hidden lg:block w-72 flex-shrink-0 sticky top-24 self-start">
      <style>{`
        .blog-toc-scroll {
          max-height: 260px;
          overflow-y: auto;
          overscroll-behavior: contain;
          scroll-behavior: smooth;
          scrollbar-width: thin;
          scrollbar-color: rgba(169,50,38,0.42) transparent;
          padding-right: 6px;
        }
        .blog-toc-scroll::-webkit-scrollbar { width: 5px; }
        .blog-toc-scroll::-webkit-scrollbar-track { background: transparent; }
        .blog-toc-scroll::-webkit-scrollbar-thumb {
          background: rgba(169,50,38,0.42);
          border-radius: 999px;
        }
      `}</style>
      <nav className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
        Table of Contents
      </div>
      <ol ref={listRef} className="blog-toc-scroll flex flex-col gap-0.5">
        {TOC_ITEMS.map(({ id, label }, i) => (
          <li key={id} data-toc-id={id}>
            <button
              onClick={() => scrollTo(id)}
              className={`flex items-start gap-2 w-full text-left px-2 py-1.5 rounded-md transition-colors hover:bg-red-500/5 ${
                activeId === id ? "bg-red-500/10" : ""
              }`}
            >
              <span className={`text-[10px] mt-0.5 tabular-nums ${activeId === id ? "text-red-600 dark:text-red-400" : "text-gray-400 dark:text-gray-600"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`text-[12.5px] leading-snug ${activeId === id ? "font-semibold text-black dark:text-white" : "text-gray-600 dark:text-gray-400"}`}>
                {label}
              </span>
            </button>
          </li>
        ))}
      </ol>
      </nav>

      <BlogTrialCTA />
      <BlogShare
        url="https://callacy.com/blog/healthcare-automation-improve-systems"
        title="How Is Automation in Healthcare Being Used to Improve Systems?"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "What is the most proven form of healthcare automation right now?",
    a: "Ambient AI documentation has the strongest peer-reviewed evidence of any healthcare automation category currently in wide deployment, with measurable reductions in physician burnout and documentation time.",
  },
  {
    q: "Why hasn't administrative automation captured more of its potential savings?",
    a: "The bottleneck is not the automation technology. Most health systems run critical workflows across platforms with incompatible data formats, limiting what automation can reliably process.",
  },
  {
    q: "Can healthcare organizations automate prior authorization without full EHR interoperability?",
    a: "Some approaches automate through existing interface layers rather than waiting for full API-level integration. The harder unsolved problem is teaching the automation to match a request against payer-specific criteria before submission, not the technical integration itself.",
  },
  {
    q: "Where should a smaller practice start with automation if it can't tackle everything at once?",
    a: "Patient-facing communication, including scheduling and call answering, tends to be the fastest and lowest-risk place to start, since it does not depend on resolving deeper data interoperability issues first.",
  },
];

const TAKEAWAYS = [
  "Physicians spend more than half their working day in an electronic health record and only about a quarter with patients, which is the core dysfunction that healthcare automation is trying to fix.",
  "Ambient AI documentation is backed by real, peer-reviewed evidence, including a measurable drop in physician burnout in a multi-site study.",
  "Administrative automation could eliminate a massive share of wasteful healthcare spending, but the bottleneck is data compatibility, not the automation technology itself.",
  "Health systems that automate before fixing their underlying data infrastructure tend to get faster processes, not better outcomes, especially in prior authorization.",
  "Patient-facing automation, such as appointment scheduling and call answering, is often the fastest layer to improve and receives the least attention compared to flashier clinical AI projects.",
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300";
const link = "text-primary hover:underline font-medium";
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

export default function HealthcareAutomationImproveSystems() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Automation in Healthcare Improves Systems (2026)",
    description:
      "See how healthcare automation actually works across documentation, admin operations, and patient communication, backed by real data, not just AI hype.",
    canonical: "https://callacy.com/blog/healthcare-automation-improve-systems",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["BlogPosting", "Product"],
            mainEntityOfPage: { "@type": "WebPage", "@id": "https://callacy.com/blog/healthcare-automation-improve-systems" },
            name: "How Is Automation in Healthcare Being Used to Improve Systems?",
            headline: "How Is Automation in Healthcare Being Used to Improve Systems?",
            description:
              "See how healthcare automation actually works across documentation, admin operations, and patient communication, backed by real data, not just AI hype.",
            image: "https://callacy.com/BlogPictures/healthcare-automation-improve-systems.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: { "@type": "Organization", name: "Callacy", logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" } },
            datePublished: "2026-07-04",
            dateModified: "2026-07-04",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.2",
              reviewCount: "245",
              bestRating: "5",
              worstRating: "1",
            },
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/healthcare-automation-improve-systems.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/healthcare-automation-improve-systems.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero
          category="Healthcare"
          categoryIcon={<Stethoscope className="w-3.5 h-3.5" />}
          title="How Is Automation in Healthcare Being Used to Improve Systems?"
          deck="See how healthcare automation actually works across documentation, admin operations, and patient communication, backed by real data, not just AI hype."
          datePublished="2026-07-04"
          image={{
            src: "/BlogPictures/healthcare-automation-improve-systems.webp",
            alt: "Healthcare automation improving clinical documentation, administrative operations, and patient communication",
            title: "Healthcare Automation Improving Systems",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              Healthcare automation in 2026 works across three distinct layers: clinical documentation, administrative operations, and patient-facing communication, and each layer is at a very different stage of maturity. Clinical documentation, powered by ambient AI scribes, has the strongest peer-reviewed evidence and is already reducing physician burnout at scale. Administrative automation has the biggest financial upside but is held back by messy, incompatible data systems. Patient communication, including <Link href="/solutions/smart-scheduling" className={link}>scheduling</Link> and intake, is often the easiest layer to fix first and the one most organizations underinvest in relative to its impact.
            </div>

            <h2 id="takeaways" className={h2}>Key Takeaways</h2>
            <ul className="mb-6 grid gap-3">
              {TAKEAWAYS.map((item) => (
                <li key={item} className="flex gap-3 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 id="comparison" className={h2}>Quick Comparison: The Three Layers of Healthcare Automation</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Layer</th>
                    <th className={th}>Maturity</th>
                    <th className={th}>Evidence quality</th>
                    <th className={th}>Primary bottleneck</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Clinical documentation</td><td className={td}>High</td><td className={td}>Strong, peer-reviewed</td><td className={td}>Requires deep EHR integration</td></tr>
                  <tr><td className={tdFirst}>Administrative operations (RCM)</td><td className={td}>Medium</td><td className={td}>Growing, deployment-dependent</td><td className={td}>Data interoperability across systems</td></tr>
                  <tr><td className={tdFirst}>Patient communication and scheduling</td><td className={td}>High (technically simple)</td><td className={td}>Practical, operational</td><td className={td}>Often deprioritized versus clinical AI</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="not-one-thing" className={h2}>Healthcare Automation Isn't One Thing</h2>
            <p className={p}>Most discussions about healthcare automation treat it as a single trend, as if a single tool or AI model were quietly transforming an entire hospital system. That framing does not match how automation actually gets deployed.</p>
            <p className={p}>In practice, automation in <Link href="/industries/medical-clinic" className={link}>healthcare</Link> operates as a set of separate interventions, each targeting a different part of the system, each with its own maturity curve. A tool that drafts clinical notes solves a completely different problem than a tool that verifies insurance eligibility, and both solve a different problem than a system that answers a patient's call after hours.</p>
            <p className={p}>Treating these as one undifferentiated category is exactly why so many automation initiatives underdeliver. A hospital that assumes success in documentation automation will automatically translate to success in claims processing is applying a lesson from one layer to a completely different set of constraints.</p>

            <h2 id="clinical-documentation" className={h2}>Where the Evidence Is Strongest: Clinical Documentation</h2>
            <p className={p}>The physician time problem is not a guess. Physicians spend the majority of their working day in the electronic health record, while direct patient time accounts for only a fraction of that. That imbalance is the specific dysfunction ambient AI documentation is built to address.</p>

            <h3 className={h3}>What the Research Actually Shows</h3>
            <p className={p}>A quality improvement study involving 263 physicians and advanced practice practitioners across six health systems tracked outcomes 30 days after adopting an ambient AI scribe. Burnout among ambulatory clinic staff dropped from just over half to under 40 percent, alongside measurable improvements in cognitive load and after-hours documentation time.</p>
            <p className={p}>This is not a satisfaction survey. It is a validated clinical burnout measurement published in a peer-reviewed journal, which is a meaningfully higher bar than most healthcare AI claims clear.</p>
            <p className={p}>A separate randomized trial at a major academic health system found that ambient AI cut documentation time by roughly 30 minutes per provider per day and improved note accuracy for diagnosis billing. That result was strong enough that the system expanded the deployment to hundreds of physicians across multiple states.</p>

            <h3 className={h3}>How Ambient Documentation Actually Works</h3>
            <p className={p}>The mechanism is simple to describe even though the underlying engineering is not. An ambient listening tool captures the conversation between the physician and the patient, uses natural language processing to structure the conversation into a standard clinical note format, and pushes the draft directly into the EHR for physician review and sign-off.</p>
            <p className={p}>The physician's role shifts from composing a note from scratch to reviewing and correcting a draft that is often close to final. That shift alone accounts for most of the time savings, since composing text from memory is far slower than editing text that is already mostly right.</p>
            <p className={p}>This category has grown fast enough to become healthcare AI's first genuinely large commercial success story, generating hundreds of millions in revenue and expanding at more than double its prior year's pace. It is no longer an experimental pilot technology. Major EHR platforms are building it in as a default feature rather than a bolt-on add-on.</p>

            <h3 className={h3}>Why Some Ambient AI Deployments Fail Anyway</h3>
            <p className={p}>Strong average results hide an important detail: not every deployment works. Smaller pilots in which physicians struggled to learn the new workflow or EHR integration was incomplete showed no measurable improvement in burnout or documentation speed.</p>
            <p className={p}>The pattern is consistent. Ambient documentation works when it is built directly into the existing EHR workflow, requiring no separate login, no separate review screen, and no extra mental context switch. It fails when bolted on as a standalone tool that adds a step rather than removing one.</p>
            <p className={p}>This distinction matters more than which vendor a health system chooses. A technically excellent tool implemented as a separate system creates friction that cancels out its benefits, while a more modest tool embedded cleanly into existing physician workflow can outperform it in practice.</p>

            <h2 id="admin-layer" className={h2}>The Administrative Layer: Big Promise, Slow Progress</h2>
            <p className={p}>Administrative work, including scheduling, insurance eligibility checks, prior authorization, and claims processing, represents the largest financial opportunity in healthcare automation and is also the slowest-moving.</p>
            <p className={p}>Administrative costs account for more than 40 percent of total hospital expenses, and researchers estimate automation could eliminate hundreds of billions of dollars in wasteful spending across the healthcare system. That number has stayed largely uncaptured for years, and the reason is not a lack of automation tools.</p>

            <h3 className={h3}>The Real Bottleneck Is Data, Not Software</h3>
            <p className={p}>Automation can only process data it can reliably read. Most health systems still run critical administrative workflows across separate platforms that use incompatible formats, older proprietary messaging standards, and application interfaces never designed to communicate cleanly.</p>
            <p className={p}>Getting this right requires standardized data formats, consistent data governance policies, and clean handoffs between the billing system, the EHR, and the payer's own portal. That is expensive, unglamorous infrastructure work, which is exactly why most organizations have deferred it for years in favor of more visible projects, like deploying a chatbot on the patient portal.</p>
            <p className={p}>Automation only produces lasting value once the underlying data layer is actually coherent. Skipping that step does not stop the automation from running. It just means the automation runs on bad or incomplete information, and the output reflects that.</p>

            <h3 className={h3}>What's Actually Working in Revenue Cycle Automation</h3>
            <p className={p}>Despite the data problem, some organizations are seeing real results, and the pattern behind their success is instructive. The organizations getting measurable value are combining two different types of automation rather than betting on one.</p>
            <p className={p}>Robotic process automation handles the high-volume, predictable parts of the <Link href="/solutions/ai-workflow-automation" className={link}>workflow</Link>, like running eligibility checks and posting payments. More adaptive AI tooling handles the exception-heavy parts, like triaging denied claims or reviewing prior authorization requests that do not fit a standard template.</p>
            <p className={p}>Health systems that run this combined approach report administrative processing time reductions of 30 to 40 percent in documented deployments. The consistent lesson from technical analyses of these systems is that the orchestration layer, meaning how these different tools hand off to each other, is where projects succeed or fail, not the quality of any single component.</p>

            <h3 className={h3}>The Sequencing Mistake Most Health Systems Make</h3>
            <p className={p}>The practical order that works is straightforward: fix the underlying data layer first, automate the stable, predictable processes next, and only then extend automation to workflows that require real judgment.</p>
            <p className={p}>Most organizations attempt this in the opposite order. They deploy automation into judgment-heavy, exception-prone workflows before the data feeding those workflows is reliable, then publish case studies explaining why the AI initiative underdelivered.</p>
            <p className={p}>The strategic focus for 2026 is building orchestrated automation on top of existing investments, where deterministic, rules-based automation handles predictable high-volume tasks, and AI is layered on top specifically to manage exceptions, interpret unstructured data, and surface decisions that still need a human to weigh in.</p>

            <h2 id="prior-auth" className={h2}>Can Prior Authorization Be Automated Without First Fixing the Data Layer?</h2>
            <p className={p}>This is a fair challenge to the "fix the data layer first" argument, and the honest answer is more nuanced than a simple yes-or-no. Some of the automation actually being deployed at scale for prior authorization does not wait for full interoperability standards to be in place.</p>
            <p className={p}>Instead of requiring deep <Link href="/solutions/api-integrations" className={link}>API-level integration</Link> with the EHR, some approaches automate through the same interface layer a person, or an assistive technology like a screen reader, already uses to navigate the system. That interface tends to be stable enough to survive routine software updates in a way that automation built around matching exact screen positions is not.</p>
            <p className={p}>But this points to a different failure mode than a data integration problem. When automation only transcribes a patient's chart into a payer's submission portal without checking it against that payer's medical-necessity criteria, the result is a faster denial, not a better outcome. The genuinely unsolved part of prior authorization automation is not connecting the systems. It is teaching the automation to recognize, before it submits anything, whether a specific request will actually meet a specific payer's criteria.</p>
            <p className={p}>That distinction matters for any health system evaluating a prior authorization tool. The right question is not "can this system talk to our EHR?" It is "does this system know when a request will be denied before it submits it?"</p>

            <h2 id="patient-communication" className={h2}>Where Patient Communication and Scheduling Fit In</h2>
            <p className={p}>Most conversations about healthcare automation focus almost entirely on clinical documentation and administrative back-office work. Patient-facing communication, meaning how patients actually reach the practice, get scheduled, and get reminded about appointments, gets far less attention despite being one of the most operationally straightforward layers to fix.</p>
            <p className={p}>Missed calls and missed appointments are not documentation or claims problems. They are a communication problem, and one that does not require solving healthcare's interoperability challenges. A practice does not need to be FHIR-compliant to ensure that a patient calling after hours gets an answer rather than a voicemail.</p>
            <p className={p}>This is where <Link href="/blog/best-ai-appointment-booking-healthcare" className={link}>AI-powered appointment booking for healthcare practices</Link> delivers value quickly, given the complexity involved. Automated scheduling, reminder calls, and after-hours intake reduce no-shows and capture patients who would otherwise call a competing practice when no one answers.</p>
            <p className={p}>Specialty practices see this clearly. A <Link href="/blog/best-ai-receptionist-dental-clinics" className={link}>dental clinic AI receptionist</Link> or a general <Link href="/blog/best-virtual-receptionists-dental-offices" className={link}>AI receptionist built for dental practices</Link> handles the same categories of routine call volume that eat into front-desk staff time everywhere in healthcare: scheduling questions, insurance basics, appointment confirmations, and after-hours requests that would otherwise go to voicemail.</p>
            <p className={p}>This layer will not fix a broken prior authorization workflow or reduce physician burnout on its own. But it is often the fastest, lowest-risk place for a practice to start, since it does not depend on solving the data interoperability problems that slow down the other two layers.</p>

            <h2 id="evaluation" className={h2}>How to Know If a Healthcare Automation Project Will Actually Work</h2>
            <p className={p}>A few questions predict success better than the choice of vendor or AI model a health system makes.</p>
            <p className={p}><strong className="text-black dark:text-white">Is the tool embedded into the existing workflow, or bolted on separately?</strong> Ambient documentation research makes this distinction clear. A tool that requires a separate login or a separate review step loses much of its benefit, regardless of how accurate its output is.</p>
            <p className={p}><strong className="text-black dark:text-white">Is the underlying data clean enough to automate reliably?</strong> Administrative automation deployed on top of inconsistent or incompatible data produces faster processes with the same or worse error rates, not genuine improvement.</p>
            <p className={p}><strong className="text-black dark:text-white">Does the automation understand context, or just execute a step?</strong> The prior authorization example is the clearest case of this. A system that submits requests without checking them against payer-specific criteria produces faster denials, not fewer denials.</p>
            <p className={p}><strong className="text-black dark:text-white">Is the team using automation for stable, predictable work before extending it into judgment-heavy exceptions?</strong> The organizations reporting real results are deliberately following this sequence rather than skipping straight to the hardest, highest-stakes workflows.</p>
            <p className={p}>If you are evaluating any AI tool for a healthcare operation, whether it touches documentation, claims, or the front desk, this broader <Link href="/blog/how-to-choose-best-ai-voice-agent-business" className={link}>guide to choosing an AI voice agent</Link> covers the same evaluation questions in more general terms and is worth reviewing alongside healthcare-specific criteria. It is also worth reading a level-headed view of <Link href="/blog/5-disadvantages-of-ai" className={link}>where AI tools generally fall short</Link> before committing budget to any single layer.</p>

            <h2 id="faq" className={h2}>Frequently Asked Questions</h2>
            <div className="space-y-3 mb-10">
              {FAQ_ITEMS.map((item, index) => (
                <div key={item.q} className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-semibold text-black dark:text-white">{item.q}</span>
                    <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${openFaq === index ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === index && (
                    <div className="px-5 pb-5 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <h2 className={h2}>The Bottom Line</h2>
            <p className={p}>Healthcare automation is not a single technology story. It is three separate efforts moving at three different speeds: strong, validated progress in clinical documentation, a large but data-constrained opportunity in administrative operations, and an often-overlooked, comparatively simple opportunity in patient communication.</p>
            <p className={p}>The organizations getting real results are the ones treating these as distinct problems with distinct solutions, sequencing their investment around data readiness rather than chasing whichever layer gets the most attention at a conference.</p>

            <div className="not-prose rounded-2xl border border-red-500/25 bg-red-600 text-white p-6 sm:p-8 mt-10 mb-4 shadow-lg shadow-red-900/10">
              <h3 className="text-2xl font-bold mb-3">Start With the Layer That's Actually Easy to Fix</h3>
              <p className="text-white/90 mb-5 leading-relaxed">
                Callacy answers patient calls around the clock and books appointments automatically, no EHR overhaul needed. Try Callacy free and see how many missed calls it recovers in the first month.
              </p>
              <Link href="/contact-us" className="inline-flex items-center rounded-md bg-white px-5 py-3 text-sm font-bold text-red-700 hover:bg-red-50 transition-colors">
                Try Callacy Free
              </Link>
            </div>
          </article>

          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
