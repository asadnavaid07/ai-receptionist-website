import { useState } from "react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import { ShieldCheck, ChevronDown } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import BlogArticleSidebar from "@/components/blog/BlogArticleSidebar";

import { useSEO } from "@/lib/seo";
import { APP_SIGNUP } from "@/lib/api";

const CANONICAL = "https://callacy.com/blog/virtual-assistant-for-insurance-agencies";
const TITLE = "5 Best Virtual Assistants for Insurance Agencies (2026)";
const H1 = "The Complete Guide to Choosing a Virtual Assistant for Your Insurance Agency";
const META_DESCRIPTION =
  "Compare the top 5 virtual assistants for insurance agencies in 2026, human VAs vs AI voice agents, real costs, and how to pick the right one for your agency.";
const HERO_IMAGE = "/BlogPictures/virtual-assistant-for-insurance-agencies.webp";
const OG_IMAGE = "https://callacy.com/BlogPictures/virtual-assistant-for-insurance-agencies.webp";

const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

const headings = [
  { id: "what-it-does", title: "What a Virtual Assistant for an Insurance Agency Actually Does" },
  { id: "human", title: "Where Human Virtual Assistants Help Most" },
  { id: "ai", title: "Where AI Virtual Assistants Help Most" },
  { id: "tools", title: "5 Best Virtual Assistants for Insurance Agency" },
  { id: "callacy", title: "1. Callacy AI" },
  { id: "sonant", title: "2. Sonant AI" },
  { id: "xassure", title: "3. Xassure" },
  { id: "myoutdesk", title: "4. MyOutDesk" },
  { id: "insboss", title: "5. InsBOSS" },
  { id: "choose", title: "How to Actually Choose the Right One" },
  { id: "running", title: "What This Actually Looks Like Once It's Running" },
  { id: "mistakes", title: "Common Mistakes Agencies Make With This Setup" },
  { id: "faq", title: "Frequently Asked Questions" },
  { id: "bottom-line", title: "The Transcript Was Never the Hard Part" },
];

const APPROACHES = [
  {
    approach: "Human virtual assistant",
    availability: "Business hours",
    setup: "2-4 weeks to full productivity",
    data: "Depends on the person",
    cost: "$800-$2,500/mo",
  },
  {
    approach: "AI voice agent",
    availability: "24/7",
    setup: "Days to a couple of weeks",
    data: "Structured, logged automatically",
    cost: "Low hundreds to a few thousand/mo",
  },
  {
    approach: "Hybrid (AI + human)",
    availability: "24/7, with human backup",
    setup: "Longer, both systems need setup",
    data: "Strong across the board",
    cost: "Combined cost of both",
  },
];

const FAQ_ITEMS = [
  {
    q: "How do I use AI for my insurance agency?",
    a: "Start with the biggest pain point first. For most agencies that's missed or slow-to-answer calls. Connect an AI voice agent like Callacy to the existing business number so it answers every call, asks qualifying questions, books appointments, and logs a clean summary into the CRM. Once that's running smoothly, expand into automating renewal reminders or after-hours coverage.",
  },
  {
    q: "Can AI take over insurance agents?",
    a: "No. AI can't give coverage advice, bind a policy, or make decisions on a client's behalf, and it shouldn't try to. It can take over the repetitive work around the agent, answering calls, qualifying leads, scheduling, and data entry, so licensed agents spend their time on conversations that actually need their expertise.",
  },
  {
    q: "Will AI take insurance agent jobs?",
    a: "It's changing what the job looks like more than eliminating it. The parts of the role built around answering the phone and manually logging notes are shrinking. The parts built on trust and advice aren't something clients want from a machine, and that's where agents are spending more of their time as automation takes over the rest.",
  },
];

export default function VirtualAssistantForInsuranceAgencies() {
  useSEO({ title: TITLE, description: META_DESCRIPTION, canonical: CANONICAL });

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":CANONICAL},"name":TITLE,"headline":TITLE,"description":META_DESCRIPTION,"image":OG_IMAGE,"author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-08-27","dateModified":"2026-08-27","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.8","reviewCount":"132","bestRating":"5","worstRating":"1"}}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQ_ITEMS.map((item) => ({"@type":"Question","name":item.q,"acceptedAnswer":{"@type":"Answer","text":item.a}}))}) }} />

      <meta property="og:type" content="article" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={OG_IMAGE} />

      <div className="min-h-screen bg-white text-black dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed dark:text-white">
        <PublicHeader />
        <BlogHero
          category="Insurance"
          categoryIcon={<ShieldCheck className="w-3.5 h-3.5" />}
          title={H1}
          deck={META_DESCRIPTION}
          datePublished="2026-08-27"
          image={{ src: HERO_IMAGE, alt: "Virtual assistants for insurance agencies in 2026" }}
        />

        <main className="relative py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-10 items-start">

              <article className="flex-1 min-w-0 prose prose-lg prose-gray dark:prose-invert max-w-4xl">

                <p>
                  Every insurance agency runs on the phone. A caller wants a quote, a client wants a claims update, a lead sees an ad and wants to talk to someone right now. The agencies that answer fast keep the business. The ones that don't lose it to whoever picks up next.
                </p>
                <p>
                  Most agencies still handle this with a small front desk team stretched across calls, renewals, and paperwork. A virtual assistant, whether a trained person working remotely or an AI voice agent answering the phone directly, gives that team room to breathe and gives callers a faster response than they'd get otherwise.
                </p>
                <p>
                  This guide walks through how human and AI virtual assistants actually differ, ranks five options agencies are using in 2026, and covers what it takes to set one up properly.
                </p>

                <div className="not-prose rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 my-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
                  <strong className="text-black dark:text-white">TL;DR:</strong> Human virtual assistants are strong at admin work, renewals, and follow-up that needs judgment. AI virtual assistants are strong at answering every call instantly and turning that conversation into a clean CRM update, at any hour. Most agencies that get real results use AI to catch every call first, then route the ones that need a person to a person. Callacy is built specifically for that first job, answering the call, capturing what matters, and writing it into the CRM without anyone retyping a word.
                </div>

                <h2>Key Takeaways</h2>
                <ul>
                  <li>Human virtual assistants handle admin, renewals, and relationship-driven follow-up well, but they work fixed hours.</li>
                  <li>AI virtual assistants answer every call around the clock and log the conversation automatically, but they should never give coverage advice or bind a policy.</li>
                  <li>The five providers covered below split roughly between AI voice agents and trained human VA teams, each suited to a different problem.</li>
                  <li>Cost matters less than speed to value. A cheap assistant that misses calls or creates messy CRM data costs more in lost business than it saves in fees.</li>
                  <li>Most growing agencies end up combining both: AI handling volume and consistency, people handling anything that needs real judgment.</li>
                </ul>

                <h2>Quick Comparison Table</h2>
                <div className="not-prose overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 my-8">
                  <table className="w-full border-collapse">
                    <thead className="bg-gray-50 dark:bg-white/5">
                      <tr>
                        <th className={th}>Approach</th>
                        <th className={th}>Availability</th>
                        <th className={th}>Setup Time</th>
                        <th className={th}>CRM Data Quality</th>
                        <th className={th}>Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      {APPROACHES.map((row) => (
                        <tr key={row.approach}>
                          <td className={tdFirst}>{row.approach}</td>
                          <td className={td}>{row.availability}</td>
                          <td className={td}>{row.setup}</td>
                          <td className={td}>{row.data}</td>
                          <td className={td}>{row.cost}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2 id="what-it-does">What a Virtual Assistant for an Insurance Agency Actually Does</h2>
                <p>
                  The term covers two very different jobs. A human virtual assistant works remotely and handles tasks like certificate of insurance requests, renewal reminders, claims follow-up, and CRM data entry, usually trained specifically on insurance workflows and agency management systems.
                </p>
                <p>
                  An AI virtual assistant, usually a voice agent connected to the agency's phone line, picks up the call itself. It asks the right questions, books appointments based on real calendar availability, and writes a structured summary into the CRM the moment the call ends. Neither one replaces a licensed agent. Both exist to handle the volume of work around that agent so the agent's time goes toward clients who actually need their expertise.
                </p>

                <h2 id="human">Where Human Virtual Assistants Help Most</h2>
                <p>
                  Human VAs do their best work on tasks that need context and patience rather than speed. That includes preparing documents, chasing down missing information, calling a client back about a lapsing policy, or managing the kind of messy data entry where someone has to interpret what a form actually meant.
                </p>
                <p>
                  The tradeoff is availability. A VA working business hours simply isn't there for a call that comes in at 9pm or on a weekend, and ramping a new VA up to full productivity typically takes a few weeks.
                </p>

                <h2 id="ai">Where AI Virtual Assistants Help Most</h2>
                <p>
                  AI voice agents are built for a narrower, higher-volume job: answering the phone the moment it rings, every time, without hold music or voicemail. They ask qualifying questions, book appointments, and match the caller to the correct existing record in the CRM instead of creating a duplicate.
                </p>
                <p>
                  What they shouldn't do is give coverage advice or make decisions for a client. A well-built AI system recognizes when a call needs a real person and hands it off instead of trying to fake its way through it.
                </p>

                <h2 id="tools">5 Best Virtual Assistants for Insurance Agency</h2>

                <h2 id="callacy">1. Callacy AI</h2>
                <p>
                  Callacy answers every call the moment it comes in, connected directly to the agency's existing business number. What separates it from a basic phone bot is what happens after the call: the conversation turns into a structured update, outcome, next step, callback date, all logged straight into the CRM, with the caller matched to their existing record instead of a duplicate being created.
                </p>
                <p>
                  <strong>Best for:</strong> Agencies losing leads to missed calls or spending hours manually entering call notes into the CRM.
                </p>

                <h2 id="sonant">2. Sonant AI</h2>
                <p>
                  Sonant AI is another AI voice agent, built around lead qualification and appointment booking for insurance workflows. It asks rule-based qualifying questions, books appointments directly onto an agent's calendar, and integrates with several agency management systems.
                </p>
                <p>
                  <strong>Best for:</strong> Agencies that want AI specifically for qualifying leads and booking appointments alongside an existing AMS.
                </p>

                <h2 id="xassure">3. Xassure</h2>
                <p>
                  Xassure provides trained human virtual assistants who work inside an agency's actual systems, including HawkSoft, EZLynx, and Applied Epic. Their teams handle certificate of insurance requests, renewal processing, and AMS data entry, with licensed and unlicensed staff structures kept clearly separated.
                </p>
                <p>
                  <strong>Best for:</strong> Agencies that need ongoing administrative support inside their AMS, not just phone coverage.
                </p>

                <h2 id="myoutdesk">4. MyOutDesk</h2>
                <p>
                  MyOutDesk places pre-vetted, full-time remote staff with agencies for scheduling, data entry, and general back-office work, priced with flat monthly fees. Because they operate at scale, adding more VA capacity as an agency grows tends to happen quickly.
                </p>
                <p>
                  <strong>Best for:</strong> Growing agencies that want dedicated full-time human support without handling recruitment themselves.
                </p>

                <h2 id="insboss">5. InsBOSS</h2>
                <p>
                  InsBOSS runs every completed task through a QA audit before calling it done. Their VAs handle claims follow-up, policy checking, and renewal reminders, with the review layer designed to catch errors before they become compliance or E&O issues.
                </p>
                <p>
                  <strong>Best for:</strong> Agencies with high transaction volume that want documented quality control on every task.
                </p>

                <h2 id="choose">How to Actually Choose the Right One</h2>
                <p>
                  Start with what's actually costing the agency business. If calls go unanswered outside office hours or during busy periods, an AI voice agent fixes that fastest since it never clocks out. If the real issue is paperwork, renewals, or follow-up that needs a person thinking it through, a trained VA fits better.
                </p>
                <p>
                  Before committing to any provider, confirm two things directly: how fast can it realistically go live, and does it connect cleanly to the CRM or AMS already in use. A tool that looks impressive in a demo but takes a month to set up, or leaves data that needs cleaning up afterward, costs more time than it saves.
                </p>

                <div className="not-prose my-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-9 text-center text-white shadow-xl shadow-rose-500/20">
                  <p className="mx-auto max-w-xl text-[16px] leading-8 text-white/95">
                    Callacy answers the call, captures what matters, and writes structured data straight into your CRM, no retyping, no dropped leads.
                  </p>
                  <a
                    href={APP_SIGNUP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
                  >
                    Get Started with Callacy →
                  </a>
                </div>

                <h2 id="running">What This Actually Looks Like Once It's Running</h2>
                <p>
                  A call comes in after hours. The AI voice agent answers immediately, asks a few qualifying questions, and books the caller onto the next available slot on an agent's calendar. Before the agent even opens their laptop the next morning, the CRM already shows a new contact, a clean summary of what was discussed, and a scheduled appointment. No voicemail to check, no notes to transcribe, no manual entry.
                </p>
                <p>
                  For tasks that need a person, like following up on a certificate of insurance or explaining a coverage change, a human VA works through their queue during business hours, updating the AMS as they go with the documentation an agency needs on file.
                </p>

                <h2 id="mistakes">Common Mistakes Agencies Make With This Setup</h2>
                <ul>
                  <li>Treating it as a one-time setup. Scripts and escalation rules need occasional tuning as the agency changes.</li>
                  <li>Ignoring what happens after the call. A great conversation that never reaches the CRM properly is wasted effort.</li>
                  <li>Choosing based on price alone. A cheap option that misses calls or logs bad data ends up costing more in lost business than it saves in fees.</li>
                  <li>Skipping a real test period. Run actual call volume through a trial before rolling anything out agency-wide.</li>
                </ul>

                <h2 id="faq">Frequently Asked Questions</h2>
                <div className="not-prose border-t border-gray-200 dark:border-white/10">
                  {FAQ_ITEMS.map((item, i) => (
                    <div key={item.q} className="border-b border-gray-200 dark:border-white/10">
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        aria-expanded={openFaq === i}
                        className="w-full flex items-center justify-between gap-4 py-5 text-left text-[16.5px] font-semibold text-black dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors"
                      >
                        {item.q}
                        <ChevronDown className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                      </button>
                      {openFaq === i && (
                        <p className="pb-5 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">{item.a}</p>
                      )}
                    </div>
                  ))}
                </div>

                <h2 id="bottom-line">The Transcript Was Never the Hard Part</h2>
                <p>
                  Answering the call was always going to happen one way or another. The real work is what happens after: getting the details into the CRM correctly, without anyone retyping a word. Callacy answers the call, captures what matters, and writes it straight into the system, no retyping, no dropped leads.
                </p>

                <div className="not-prose mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
                  <h3 className="text-2xl font-bold mb-3">Put it in front of your own call volume.</h3>
                  <p className="mx-auto mb-6 max-w-xl text-[15.5px] text-white/90">
                    Test Callacy against real quote requests and claims calls. Free for one month, capped at 90 minutes, before connecting it to your agency's line.
                  </p>
                  <a
                    href={APP_SIGNUP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
                  >
                    Get Started with Callacy →
                  </a>
                </div>

              </article>

              <BlogArticleSidebar items={headings.map(({ id, title }) => ({ id, label: title }))} url={CANONICAL} title={TITLE} />
            </div>
          </div>
        </main>

        <PublicFooter />
      </div>
    </>
  );
}
