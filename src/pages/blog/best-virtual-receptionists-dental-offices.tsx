import { useState } from "react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import { Link } from 'wouter';
import { ChevronDown, Phone } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import BlogArticleSidebar from "@/components/blog/BlogArticleSidebar";

import { useSEO } from "@/lib/seo";

const CANONICAL = "https://callacy.com/blog/best-virtual-receptionists-dental-offices";
const TITLE = "5 Best Virtual Receptionists for Dental Offices (2026)";
const META_DESCRIPTION =
  "Compare the 5 best virtual receptionists for dental offices, including Weave and Callacy, and see which one actually books emergency calls.";
/* Kept separate from META_DESCRIPTION on purpose: this is the deck the reader
   sees under the headline, not the snippet search engines show. */
const DECK =
  "Discover the top virtual receptionist services for dental practices. Learn how 24/7 emergency call handling boosts booking rates and fills your schedule.";
const HERO_IMAGE = "/BlogPictures/best-virtual-receptionists-dental-offices.webp";
const OG_IMAGE = "https://callacy.com/BlogPictures/best-virtual-receptionists-dental-offices.webp";

const link = "text-red-600 dark:text-red-400 hover:underline";
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

const headings = [
  { id: "five-best", title: "5 Best Virtual Receptionist for Dental Office" },
  { id: "what-is", title: "What a virtual receptionist means for a dental office" },
  { id: "gaps", title: "The operational gaps virtual reception solves" },
  { id: "weave", title: "How Weave supports a virtual receptionist dental office" },
  { id: "patients", title: "How patients benefit from virtual reception" },
  { id: "team", title: "Team efficiency and burnout reduction" },
  { id: "growth", title: "Virtual reception as a growth lever" },
  { id: "evaluate", title: "How to evaluate virtual reception options" },
  { id: "getting-started", title: "Getting started with a virtual receptionist" },
  { id: "in-action", title: "See virtual reception in action" },
  { id: "conclusion", title: "The Bottom Line" },
];

/* `a` is the plain string the FAQPage schema needs; `aNode` is what the page
   renders when an answer carries a link. Keeping them separate means the
   structured data stays valid JSON while the visible copy can still link out. */
const FAQ_ITEMS: { q: string; a: string; aNode?: JSX.Element }[] = [
  {
    q: "Is there an AI assistant available for dental offices?",
    a: "Yes. Several platforms now offer virtual receptionists built specifically for dental practices, ranging from general-purpose answering tools configured for dental use to purpose-built platforms with native practice management integration, like Weave. The right choice depends on how deep your integration needs are and whether you want AI-only coverage or a hybrid model with human backup.",
  },
  {
    q: "Who is the best virtual receptionist for dentists?",
    a: "It depends on your practice's size, call volume, and how tightly you need the system connected to your scheduling software. A platform built specifically for dental workflows, rather than a generic answering service, tends to perform better on the calls that matter most.",
    aNode: (
      <>
        It depends on your practice's size, call volume, and how tightly you need the system
        connected to your{" "}
        <Link href="/blog/best-ai-scheduling-assistant-software" className={link}>
          scheduling software
        </Link>
        . A platform built specifically for dental workflows, rather than a generic answering
        service, tends to perform better on the calls that matter most.
      </>
    ),
  },
  {
    q: "How much does a dental virtual receptionist typically cost?",
    a: "Pricing varies by provider and depends on call volume, the depth of practice management integration, and whether human backup is included. Most practices find it costs a fraction of adding another front-desk hire.",
  },
  {
    q: "Can a virtual receptionist actually handle a genuine emergency call correctly?",
    a: "A well-built system can, provided it's been tested against real emergency scenarios and clear urgency criteria before going live. This is exactly why a staged rollout, starting with routine calls and expanding gradually, matters so much.",
  },
];

const COMPARISON = [
  { factor: "Answers during peak in-office hours", desk: "Inconsistent", basic: "Yes", real: "Yes" },
  { factor: "Tells routine calls from true emergencies", desk: "Depends on staff training", basic: "Rarely", real: "Yes, by design" },
  { factor: "Books same-day slots on the call itself", desk: "Sometimes", basic: "No, takes a message", real: "Yes" },
  { factor: "Covers evenings and weekends", desk: "Rarely", basic: "Sometimes", real: "Yes" },
  { factor: "Hands off with full clinical context", desk: "Varies", basic: "No", real: "Yes" },
];

export default function BestVirtualReceptionistsDentalOffices() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({ title: TITLE, description: META_DESCRIPTION, canonical: CANONICAL });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":CANONICAL},"name":TITLE,"headline":TITLE,"description":META_DESCRIPTION,"image":OG_IMAGE,"author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-08-20","dateModified":"2026-08-31","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.7","reviewCount":"118","bestRating":"5","worstRating":"1"}}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQ_ITEMS.map((item) => ({"@type":"Question","name":item.q,"acceptedAnswer":{"@type":"Answer","text":item.a}}))}) }} />

      <meta property="og:type" content="article" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={OG_IMAGE} />

      <div className="min-h-screen bg-white dark:bg-transparent text-black dark:text-white">
        <PublicHeader />
        <BlogHero
          category="Dental Virtual Receptionist Guide"
          categoryIcon={<Phone className="w-3.5 h-3.5" />}
          title="Best Virtual Receptionists for Dental Offices That Actually Convert Emergency Calls into Bookings"
          deck={DECK}
          datePublished="2026-08-31"
          image={{ src: HERO_IMAGE, alt: "Best virtual receptionists for dental offices" }}
        />

        <main className="relative py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-10 items-start">

              <article className="flex-1 min-w-0 prose prose-lg prose-gray dark:prose-invert max-w-4xl">

                <p>
                  When a patient calls with a cracked tooth or sudden pain, they need a confirmed appointment, not a promise that someone will call them back later. Most dental practices treat this as a staffing issue, when really it comes down to something more specific: answering the phone and actually converting that caller into a booked patient are two different skills, and a lot of practices are only doing the first one.
                </p>

                <div className="not-prose rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 my-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
                  <strong className="text-black dark:text-white">Quick summary:</strong> Dental offices lose more patients to slow or incomplete phone handling than most owners realize, because a call that gets picked up still isn't a win if it ends without an appointment on the books. The front desk is usually split between the patient at the counter and the phone ringing at the same time, after-hours calls often go uncovered entirely, and many dentists are still unsure whether an automated system can handle a nervous, in-pain caller without sounding robotic or missing something important. This guide breaks down what a virtual receptionist for a dental office actually needs to get right, and how to judge any option against your own practice.
                </div>

                <h2>Key takeaways</h2>
                <ul>
                  <li>A busy front desk, not a lack of effort, is the real reason most dental calls get missed.</li>
                  <li>A call that ends in "we'll call you back" isn't much better than voicemail for a patient in genuine pain.</li>
                  <li>After-hours coverage is usually the biggest gap, since most practices have no real plan for evening or weekend emergencies.</li>
                  <li>Trust in AI for sensitive patient conversations is a fair concern, and it should shape how any system gets introduced, not get brushed aside.</li>
                  <li>What the team receives after the call matters just as much as how the call itself was handled.</li>
                </ul>

                <h2>Quick comparison: what actually matters for emergency calls</h2>
                <div className="not-prose overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 my-8">
                  <table className="w-full border-collapse">
                    <thead className="bg-gray-50 dark:bg-white/5">
                      <tr>
                        <th className={th}>Factor</th>
                        <th className={th}>Front Desk Alone</th>
                        <th className={th}>Basic Answering Service</th>
                        <th className={th}>Real Virtual Reception System</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON.map((row) => (
                        <tr key={row.factor}>
                          <td className={tdFirst}>{row.factor}</td>
                          <td className={td}>{row.desk}</td>
                          <td className={td}>{row.basic}</td>
                          <td className={td}>{row.real}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2 id="five-best">5 Best Virtual Receptionist for Dental Office</h2>
                <p>
                  Not every option in this category works the same way, and the right pick depends on how deep you want the integration and whether you want AI-only coverage or a human backup layered in. Here are five worth putting on your shortlist.
                </p>

                <h3>Weave</h3>
                <p>
                  A unified communication platform built specifically for dental and <Link href="/industries/healthcare" className={link}>healthcare practices</Link>, combining VoIP phones, texting, reminders, reviews, and payments with an AI receptionist layer. Its biggest strength is native integration with practice management systems like Dentrix, Eaglesoft, and Open Dental, so calls, texts, and appointments all live in one dashboard the front desk already uses.
                </p>
                <p>
                  <strong>Pros:</strong> Everything lives in one system, so nothing gets lost between a call, a text, and the schedule; strong native connections to major dental PMS platforms; useful for practices that want to consolidate tools rather than add another one.
                </p>
                <p>
                  <strong>Cons:</strong> Because it's a broader communication suite, the AI receptionist features are less specialized than a purpose-built voice tool; it can feel like more platform than a small, single-provider office actually needs.
                </p>

                <h3>Callacy</h3>
                <p>
                  An AI voice agent focused specifically on emergency call triage and same-day booking for dental offices. It's built around detecting urgency on the call itself, distinguishing a <Link href="/solutions/automated-quoting" className={link}>routine scheduling question</Link> from a patient in real pain, and handing off a structured summary to staff rather than a vague message. Practices comparing a lighter, purpose-built tool against an all-in-one suite often put Callacy and Weave side by side.
                </p>
                <p>
                  <strong>Pros:</strong> Purpose-built for urgency detection, which is exactly the scenario that costs the most missed patients; lightweight to set up compared to a full communication platform; handoff notes are structured rather than a plain transcript.
                </p>
                <p>
                  <strong>Cons:</strong> Narrower scope than an all-in-one suite, so practices wanting texting, reviews, and reminders in the same tool will need to pair it with something else; newer to the market than some longer-established competitors.
                </p>

                <h3>Smith.ai</h3>
                <p>
                  A hybrid model that pairs AI call handling with live North American receptionists who step in when a call gets too complex or sensitive for automation alone. It tends to suit practices that want a human safety net for anxious patients or complicated insurance conversations, though it generally costs more than AI-only tools.
                </p>
                <p>
                  <strong>Pros:</strong> Human backup for calls that genuinely need a person, which helps with trust for sensitive or emotional conversations; consistent quality on complex or unusual calls that a pure AI system might mishandle.
                </p>
                <p>
                  <strong>Cons:</strong> Pricing runs higher than AI-only options, which matters for smaller practices watching costs closely; live agent availability can still be tied to business hours depending on the plan.
                </p>

                <h3>Arini AI</h3>
                <p>
                  A Y Combinator-backed voice agent built specifically for dental scheduling, with real-time write access to several practice management systems. It focuses narrowly on answering calls and booking appointments with natural-sounding conversation, making it a good fit for practices that want a fast, lightweight deployment rather than a full communication suite.
                </p>
                <p>
                  <strong>Pros:</strong> Real-time, direct write-back into scheduling systems rather than a delayed sync; fast to deploy since it does one job well instead of bundling in extra features.
                </p>
                <p>
                  <strong>Cons:</strong> Being narrowly focused means less coverage for texting, reviews, or broader patient communication; as a newer, smaller company, long-term support and roadmap stability are worth confirming directly.
                </p>

                <h3>NexHealth</h3>
                <p>
                  Built around online scheduling and patient self-service, with call handling and reminders layered on top. It works well for practices whose patients are already comfortable booking and managing appointments digitally, and it connects with several major dental scheduling systems.
                </p>
                <p>
                  <strong>Pros:</strong> Strong for practices leaning into online self-scheduling and patient-facing digital tools; solid integrations across several major dental scheduling systems.
                </p>
                <p>
                  <strong>Cons:</strong> Voice-call handling is less of the core focus compared to purpose-built call triage tools, so practices with a high volume of urgent phone calls may find the phone experience less specialized; best suited to patients who are already comfortable booking online, which isn't every demographic.
                </p>
                <p>
                  Weigh these against your practice's actual call volume, scheduling complexity, and how much human backup you want before committing to one.
                </p>

                <h2 id="what-is">What a virtual receptionist means for a dental office</h2>
                <p>
                  A virtual receptionist is software, sometimes paired with a live remote team, that answers a dental practice's calls, figures out what the patient actually needs, and takes the next step: booking a visit, triaging urgency, or capturing details for a callback, without a staff member physically taking that call.
                </p>
                <p>
                  The category covers a wide range of depth. A basic version just takes a message and stops there. A real system reads live schedule availability, understands the difference between appointment types, and can book a same-day emergency slot directly during the call, which is exactly the difference that matters when a patient is calling in pain.
                </p>
                <p>
                  The thing worth checking before comparing any options is how deeply the system connects to your actual scheduling setup. A system that only sees a generic open calendar block misses the appointment-type and provider-specific logic a real front desk applies automatically, every single day.
                </p>

                <h2 id="gaps">The operational gaps that virtual reception solves in dental practices</h2>
                <p>
                  Most conversations about phone coverage stop at "did someone answer?" That's the wrong finish line, and it's why practices already paying for some kind of answering coverage still lose patients they assumed they'd captured.
                </p>
                <p>
                  <strong>The front desk can't be in two places at once.</strong> Checking in a patient, coordinating a treatment plan, or verifying insurance all stop the moment the phone rings, and something has to give. A single front-desk line can only manage one caller at a time, and small practices rarely have a second set of hands free during the busiest part of the day. This isn't something staff can simply work faster to fix. One person physically cannot be at the counter and fully present on a phone call at the same time, especially one involving real clinical detail.
                </p>
                <p>
                  <strong>After-hours calls disappear without a trace.</strong> Dental emergencies don't wait for office hours. A patient in real pain at 8pm on a weekday, or Saturday morning before a trip, doesn't get a lesser version of care just because the office is closed, yet that's often exactly what happens: a generic voicemail greeting, followed by a call to the next practice in their search results. This gap rarely shows up in a practice's own reporting, because a call that's never logged never registers as a missed opportunity in the first place.
                </p>
                <p>
                  <strong>Routine and urgent calls get treated the same.</strong> Rescheduling requests, insurance questions, and reminder calls compete for the same line as a patient with real pain. Without a way to sort by urgency, everyone waits the same amount of time, which isn't fair to the caller who genuinely needs to be seen today.
                </p>

                <h2 id="weave">How Weave supports a virtual receptionist dental office</h2>
                <p>
                  Weave builds virtual reception directly into the same system a dental practice already uses for scheduling and patient communication, instead of adding another disconnected tool on top of everything else. That connection is what separates a system that just logs calls from one that actually converts them.
                </p>
                <p>
                  <strong>It understands scheduling the way a front desk does.</strong> A cleaning, a new patient exam, and an emergency extraction all need different amounts of time and sometimes different equipment, and Weave's integration means bookings respect that instead of treating every slot as interchangeable. Provider-specific rules, like which days a provider sees new patients or handles certain procedures, get factored in too, rather than the system just checking whether a time block looks open.
                </p>
                <p>
                  <strong>It reads urgency correctly.</strong> Severe pain, facial swelling, or trauma get recognized and escalated immediately, while a routine "can I move my cleaning" question doesn't trigger the same response. When a call describes something genuinely unusual, outside a standard pattern, the system is built to recognize its own limits and route to a person rather than guessing its way through.
                </p>
                <p>
                  <strong>It hands off information your team can actually use.</strong> Instead of a vague note like "patient called about pain," staff get the specific symptom, when it started, and what's already been discussed, so a follow-up call starts with context instead of the patient having to explain everything again. Because Weave keeps this inside the same dashboard the front desk already checks, nothing gets lost between the call and the callback.
                </p>

                <h2 id="patients">How patients benefit from virtual reception in dentistry</h2>
                <p>
                  The value isn't only about what virtual reception does for the practice. It changes what the patient actually experiences on the other end of the line, and that experience is often the deciding factor in whether they book at all.
                </p>
                <ul>
                  <li>Calls get answered consistently, not just when the front desk happens to be free.</li>
                  <li>A patient in real pain leaves the call with a confirmed appointment, not a callback promise.</li>
                  <li>After-hours callers get a real next step instead of a generic voicemail greeting.</li>
                  <li>Wait times shrink, which matters a great deal to someone calling because they're in discomfort.</li>
                  <li>Nervous callers, including anxious parents describing a child's symptoms, get the time they need without being rushed.</li>
                </ul>
                <p>
                  None of this replaces the relationship a practice builds with patients over years of care. It simply makes sure that relationship gets the chance to start, or continue, instead of ending the moment a call goes unanswered.
                </p>

                <h2 id="team">Team efficiency and burnout reduction</h2>
                <p>
                  Front-desk staff are often responsible for scheduling, patient communication, treatment coordination, and the phone, all at the same time, and the phone is usually the first thing to suffer when the office gets busy.
                </p>
                <p>
                  When virtual reception absorbs the routine calls, confirmations, reschedules, and simple questions, staff aren't pulled away from the patient standing in front of them every time the phone rings. That alone reduces the mental switching between tasks that tends to be one of the more exhausting parts of front-desk work.
                </p>
                <p>
                  The effect compounds over a full day. Fewer interruptions mean shorter check-in times, fewer mistakes, and a calmer environment for patients and staff alike. Practices that make this shift often notice it shows up less as a productivity number and more as a team that isn't running on empty by mid-afternoon, which matters for retention in a role that already sees a lot of turnover.
                </p>

                <h2 id="growth">Virtual reception as a growth lever for dental practices</h2>
                <p>
                  Deciding whether to bring in virtual reception or simply add staff comes up constantly, and it's worth being specific about which problem you're actually solving before choosing either path.
                </p>
                <p>
                  If the core issue is phone coverage, calls going unanswered during busy hours or evenings, a virtual receptionist built for this usually solves it faster and at a fraction of the cost of a new hire, since it doesn't need training, doesn't call in sick, and scales instantly during a surge in volume.
                </p>
                <p>
                  If the real bottleneck is broader than the phone, treatment coordination, insurance follow-up, or general in-office workflow, adding staff may still be the right call, potentially alongside phone automation rather than in place of it.
                </p>
                <p>
                  The growth math tends to be straightforward once a practice tracks it honestly. A missed emergency patient is worth far more in lifetime value than a month of virtual reception, and that gap usually becomes visible within the first few weeks of paying attention to it. Practices in high-population, competitive markets tend to see the fastest, most visible payback, simply because call volume runs higher and the cost of a missed call compounds faster when patients have plenty of other options to search away.
                </p>

                <h2 id="evaluate">How to evaluate virtual reception options for your dental office</h2>
                <p>
                  Start with your actual call pattern, not a generic assumption. A single-provider practice with a steady schedule has different needs than a multi-provider office juggling several appointment types and constant same-day requests.
                </p>
                <p>
                  Weigh how much of the personal touch genuinely needs to stay human. Some practices are comfortable with full <Link href="/blog/healthcare-automation-improve-systems" className={link}>automation for routine calls</Link> and a live handoff for anything sensitive. Others want a person involved earlier, and that preference should shape the setup rather than get overridden by a platform's default configuration.
                </p>
                <p>
                  Confirm the scheduling logic actually matches how your practice books. Ask specifically whether the system understands appointment-type duration and provider-specific availability, not just whether a time slot looks open on a calendar.
                </p>
                <p>
                  Test escalation before trusting it with a real patient. Describe a genuine emergency scenario and time how quickly the system recognizes urgency and offers a same-day option instead of a routine appointment days out. Then ask it something slightly unusual, an odd insurance question or a scheduling conflict that doesn't fit a simple pattern, and watch whether it asks a clarifying question or breaks down. Testing under real conditions, background noise, a rushed or anxious tone, matters more than how it performs in a clean demo.
                </p>
                <p>
                  Look past the demo to the handoff. Read the summary a staff member would actually receive afterward, and ask honestly whether it's enough to act on immediately, or whether someone still has to reconstruct the conversation from scratch.
                </p>

                <h2 id="getting-started">Getting started with a virtual receptionist for a dental office</h2>
                <p>
                  <Link href="/blog/low-cost-virtual-receptionist" className={link}>Rolling out virtual reception</Link> doesn't have to mean automating every call on day one. Most practices see better results starting narrow and expanding once they've built real confidence in how the system performs.
                </p>
                <p>
                  A reasonable starting point is routine scheduling calls only, reviewing transcripts for a few weeks before expanding into after-hours coverage and emergency triage. This staged approach avoids the most common mistakes practices run into:
                </p>
                <ul>
                  <li>Automating everything at once, which makes it hard to tell what's actually working and what needs adjusting.</li>
                  <li>Never defining what counts as an emergency, which leads the system to either escalate everything or miss something that genuinely needed attention.</li>
                  <li>Judging the system purely on how natural the voice sounds, when what actually matters is whether calls end in a confirmed booking and a usable handoff.</li>
                  <li>Skipping a real stress test before going live, since a system that handles a calm, clearly worded question well can still struggle with a rushed, anxious real patient.</li>
                  <li>Assuming one setup fits every practice, when a solo office and a multi-provider group have genuinely different scheduling needs.</li>
                </ul>
                <p>
                  Here's what this tends to look like in practice. A four-chair office recovering its lunchtime emergency calls, where the busiest hour used to be exactly when calls went unanswered, now gets a same-day slot confirmed on the call itself. A solo practitioner closing the after-hours gap, where evening and weekend calls used to go to a generic voicemail, keeps a meaningful share of patients who would have otherwise called elsewhere. A growing group practice building trust in stages starts with routine scheduling only, reviews transcripts weekly for a month, and expands to emergency triage once the team has genuinely confirmed the system handles real conversations well.
                </p>

                <h2 id="in-action">See virtual reception in action</h2>
                <p>
                  Reading about virtual reception only goes so far. The clearest way to know whether it fits your practice is to watch it handle a real call, from the first ring to a confirmed appointment on the schedule.
                </p>

                <div id="faq" className="not-prose border-t border-gray-200 dark:border-white/10">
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
                        <p className="pb-5 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">{item.aNode ?? item.a}</p>
                      )}
                    </div>
                  ))}
                </div>

                <h2 id="conclusion">The Bottom Line</h2>
                <p>
                  A dental practice doesn't actually solve its phone problem by making sure calls get answered. It solves it when a patient in real pain ends that call with a confirmed appointment, not a promise, and when the front desk stops being torn between the counter and the phone every time both need attention at once.
                </p>
                <p>
                  Test any system against your real emergency scenarios, your actual scheduling complexity, and your genuine urgency criteria before trusting it with patients, and build confidence in stages rather than automating everything on day one.
                </p>

                <div className="not-prose mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
                  <h3 className="text-2xl font-bold mb-3">See it handle a real emergency call.</h3>
                  <p className="text-white/90 mb-6 text-[15.5px] max-w-xl mx-auto">
                    See how real urgency detection and same-day booking actually work on a live call. Try Callacy free for one month, capped at 90 minutes, before connecting it to your practice's line.
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
                  >
                    Get Started with Callacy →
                  </Link>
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
