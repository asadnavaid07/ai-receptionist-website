import { useState } from "react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import { Link } from 'wouter';
import { ChevronDown, Wrench } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import BlogArticleSidebar from "@/components/blog/BlogArticleSidebar";

import { useSEO } from "@/lib/seo";
import { APP_SIGNUP } from "@/lib/api";

const CANONICAL = "https://callacy.com/blog/ai-answering-service-auto-repair";
const TITLE = "AI Answering Service for Auto Repair Shops (2026 Guide)";
const H1 = "AI Answering Services for Auto Repair Shops";
const META_DESCRIPTION =
  "Stop losing repair orders to missed calls. See the 5 best AI answering services for auto repair shops in 2026, real pricing, and what to avoid.";
const HERO_IMAGE = "/BlogPictures/ai-answering-service-auto-repair.webp";
const OG_IMAGE = "https://callacy.com/BlogPictures/ai-answering-service-auto-repair.webp";

const link = "text-red-600 dark:text-red-400 hover:underline";
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

const headings = [
  { id: "best-services", title: "The 5 Best AI Answering Services for Auto Repair Shops in 2026" },
  { id: "what-is", title: "What Is an AI Answering Service for an Auto Repair Shop, Really?" },
  { id: "real-problem", title: "The Real Problem Isn't the Missed Call" },
  { id: "harder", title: "Why Repair Shop Calls Are Harder to Automate" },
  { id: "more-tools", title: "Why More Tools Don't Mean More Automation" },
  { id: "answering-vs-booking", title: "Answering the Phone vs. Actually Booking the Job" },
  { id: "vehicle-matching", title: "The Vehicle-Matching Problem Nobody Talks About" },
  { id: "small-shops", title: "Why Small Shops Miss Out on This Entirely" },
  { id: "setup", title: "How to Actually Set This Up End to End" },
  { id: "running", title: "What This Looks Like Once It's Running" },
  { id: "built-in", title: "Built-in Features vs. Third-Party Tools" },
  { id: "mistakes", title: "Common Mistakes Teams Make With This Setup" },
  { id: "faq", title: "Frequently Asked Questions" },
  { id: "bottom-line", title: "The Bottom Line" },
];

const FAQ_ITEMS = [
  {
    q: "What is an AI answering service for an auto repair shop?",
    a: "It's a voice system that answers your shop's phone, captures the caller's vehicle and repair details through a real conversation, and either creates a repair order directly in your shop management system or flags the call for a service advisor to finish, depending on urgency.",
  },
  {
    q: "Does it actually create a repair order, or just take a message?",
    a: "Depends entirely on the tool. Some systems stop at a transcript and summary, and you still build the repair order by hand. Others write structured fields, vehicle, symptom, urgency, contact, straight into your shop management system. That gap is worth testing before you commit to anything.",
  },
  {
    q: "How does it handle repeat customers calling from a different number?",
    a: "A well-built system searches for an existing match by name, vehicle, or account details instead of assuming every unfamiliar number belongs to a new customer, which keeps your records from fragmenting over time.",
  },
  {
    q: "What happens with an emergency or tow-in call?",
    a: "It should get recognized right away and routed to a live person immediately, not logged as a routine message for someone to review later.",
  },
  {
    q: "Is this worth it for a single-location independent shop?",
    a: "Usually, yes. The time you save by not retyping vehicle details into your shop system on every single call adds up faster than most shops expect going in.",
  },
];

const COMPARISON = [
  {
    approach: "Voicemail",
    setup: "None",
    accuracy: "Whatever the caller says, if they even leave a message",
    lands: "Nowhere, until someone listens and retypes it",
  },
  {
    approach: "Human answering service",
    setup: "Moderate",
    accuracy: "Depends on the operator catching every detail",
    lands: "A message, not a repair order",
  },
  {
    approach: "Standalone AI answering tool",
    setup: "Moderate, needs setup",
    accuracy: "Transcript-based, often needs manual review",
    lands: "An inbox or dashboard, separate from your shop system",
  },
  {
    approach: "AI receptionist with native shop-system sync",
    setup: "Low",
    accuracy: "Structured fields: vehicle, symptom, urgency, contact",
    lands: "Directly in your shop management system",
  },
];

export default function AIAnsweringServiceAutoRepair() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({ title: TITLE, description: META_DESCRIPTION, canonical: CANONICAL });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":CANONICAL},"name":TITLE,"headline":TITLE,"description":META_DESCRIPTION,"image":OG_IMAGE,"author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-08-22","dateModified":"2026-08-22","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.7","reviewCount":"112","bestRating":"5","worstRating":"1"}}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQ_ITEMS.map((item) => ({"@type":"Question","name":item.q,"acceptedAnswer":{"@type":"Answer","text":item.a}}))}) }} />

      <meta property="og:type" content="article" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={OG_IMAGE} />

      <div className="min-h-screen bg-white text-black dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed dark:text-white">
        <PublicHeader />
        <BlogHero
          category="Auto Repair Guide"
          categoryIcon={<Wrench className="w-3.5 h-3.5" />}
          title={H1}
          deck={META_DESCRIPTION}
          datePublished="2026-08-22"
          image={{ src: HERO_IMAGE, alt: "AI answering service for auto repair shops" }}
        />

        <main className="relative py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-10 items-start">

              <article className="flex-1 min-w-0 prose prose-lg prose-gray dark:prose-invert max-w-4xl">

                <p>
                  Most AI answering tools started out built for restaurants and salons, then got relabeled for auto repair. Someone answers the phone, jots a note, and somewhere between hanging up and the technician hearing about it, a person still has to type the whole repair order in by hand.
                </p>

                <h2>Introduction</h2>
                <p>
                  A call ends and the real work starts. Someone has to remember the year, make, and model, open the shop system, type it all in, and hand it off to a service advisor before the caller forgets they even reached out. Most repair shops still do that part by hand, even after paying for a tool that was supposed to fix it.
                </p>

                <div className="not-prose rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 my-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
                  <strong className="text-black dark:text-white">TL;DR:</strong> AI answering services for auto repair shops sound like a solved problem, but most tools on the market were built for generic small business calls, not vehicle intake. A technician mid-repair can't stop to answer the phone, a service advisor shouldn't have to retype a caller's vehicle details into three different systems, and a transcript sitting in an inbox isn't a repair order sitting on the counter. This guide walks through what these tools actually need to do, where most of them fall short, and how to set one up so the call and the shop system update together instead of turning into two separate jobs.
                </div>

                <h2>Key Takeaways</h2>
                <ul>
                  <li>Regular phone calls are harder to automate than <Link href="/solutions/ai-appointment-booking" className={link}>scheduled bookings</Link>, because nobody warns the system a call is coming.</li>
                  <li>A transcript in your inbox isn't a repair order update. You need the vehicle details, the symptom, and the urgency to land directly in the system your counter already runs.</li>
                  <li>Matching a caller to the right customer record matters as much as handling the call itself, especially with repeat customers, multiple vehicles, and family members calling from different numbers.</li>
                  <li>Stacking a separate answering tool on top of your shop management system usually creates more retyping, not less.</li>
                  <li>Shops that fold call handling and repair order creation into one system cut the retyping step out entirely.</li>
                </ul>

                <h2>Quick Comparison Table</h2>
                <div className="not-prose overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 my-8">
                  <table className="w-full border-collapse">
                    <thead className="bg-gray-50 dark:bg-white/5">
                      <tr>
                        <th className={th}>Approach</th>
                        <th className={th}>Setup Complexity</th>
                        <th className={th}>Repair Order Accuracy</th>
                        <th className={th}>Where Details Land</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON.map((row) => (
                        <tr key={row.approach}>
                          <td className={tdFirst}>{row.approach}</td>
                          <td className={td}>{row.setup}</td>
                          <td className={td}>{row.accuracy}</td>
                          <td className={td}>{row.lands}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2 id="best-services">The 5 Best AI Answering Services for Auto Repair Shops in 2026</h2>
                <p>
                  <strong>1. Callacy.</strong> Built around accurate, structured intake instead of basic message-taking. Configurable questions by service type mean a routine maintenance call and a breakdown call each get the right script, and every call comes with a full transcript plus a clean summary, so nothing depends on a human catching every word correctly. Pricing stays flat and published, starting at $89 a month, with a free trial capped at 90 minutes so you can test real intake calls before you commit to anything.
                </p>
                <p>
                  <strong>2. AgentZap.</strong> Your strongest pick if you already run Tekmetric, since it connects through Tekmetric's REST API directly instead of a workaround, syncing appointments and vehicle details in real time. It also lists integrations with Mitchell 1, ShopWare, AutoFluent, and R.O. Writer, and handles English and Spanish calls, which puts it ahead of most competitors on bilingual coverage.
                </p>
                <p>
                  <strong>3. Trillet.</strong> A solid fit if you want fast setup and flat, low-volume pricing, starting at $49 a month with a set number of included minutes. Good for an independent shop that wants to keep its existing number and get live quickly without an enterprise-tier contract. Calendar sync covers Google Calendar, Cal.com, and GoHighLevel out of the box, and you can wire up deeper shop-software connections through its API if you're willing to set that up yourself.
                </p>
                <p>
                  <strong>4. Dialzara.</strong> Worth a look if you want one shared brain running your phone, your SMS, and your website chat instead of three separate tools. It connects to Mitchell, ShopWare, and Tekmetric through email, SMS, or webhook delivery rather than a direct API in every case, so confirm exactly how that plays out with your system before you sign up.
                </p>
                <p>
                  <strong>5. VoiceController.</strong> The pick if you're running more than one location. It claims direct connections into Tekmetric, Mitchell1, ShopMonkey, and AutoOps, and lets you manage multiple numbers and calendars from one platform, which matters a lot more once you're juggling several stores instead of a single bay.
                </p>

                <h2 id="what-is">What Is an AI Answering Service for an Auto Repair Shop, Really?</h2>
                <p>
                  At its core, you're asking one tool to do two jobs. First, pick up a spoken phone call the moment your counter can't. Second, turn what the caller just said into something a service advisor can actually use, without anyone retyping a word of it.
                </p>
                <p>
                  Most tools handle the first job fine. They <Link href="/solutions/ai-phone-answering" className={link}>answer the phone</Link>, give the caller a real voice instead of dead air, and hand you a transcript. The second half is where things fall apart. The transcript reads accurately, but you still have to pull the vehicle year, make, model, symptom, and urgency out of it yourself and key it into the shop system, which is exactly the manual step you were trying to kill.
                </p>

                <h2 id="real-problem">The Real Problem Isn't the Missed Call</h2>
                <p>
                  Worth saying plainly, because it reframes everything else here. You don't actually want a phone answered. You want a repair order started correctly, without your counter person doing the same data entry twice.
                </p>
                <p>
                  Frame the goal as "<Link href="/blog/inbound-calls-explained" className={link}>answer more calls</Link>" and you'll build a call handler. Frame it as "get more correct repair orders into the system" and you build something completely different. It asks the right intake questions in the right order, recognizes an emergency instead of a routine service call, and writes the result somewhere your team already works, not somewhere new they now have to remember to check.
                </p>
                <p>
                  Treat call answering as the whole goal, and you end up with a stack of tools and a counter person still typing vehicle details into Tekmetric or Shopmonkey by hand every day.
                </p>

                <h2 id="harder">Why Repair Shop Calls Are Harder to Automate Than Scheduled Bookings</h2>
                <p>
                  Almost every scheduling tool on the market today was built around appointments people already planned. A calendar invite, a booking link, a form filled out ahead of time. The system knows the customer is coming before the phone even rings.
                </p>
                <p>
                  A <Link href="/industries/automotive" className={link}>repair shop call</Link> doesn't work that way. Nobody warns you in advance that a customer's car died on the freeway this morning, or that a check-engine light popped on during their commute. There's no calendar invite for a no-start call. Your system has to make sense of an unplanned, often stressful conversation in real time, decide whether it's routine or urgent, and capture details that swing wildly from one call to the next.
                </p>
                <p>
                  That gap, between a tool waiting for a booking and a phone line waiting for anything at all, is the quiet reason so many generic scheduling assistants stumble the second you point them at a repair shop's incoming calls.
                </p>

                <h2 id="more-tools">Why More Tools Don't Mean More Automation</h2>
                <p>
                  When something isn't working, the instinct is usually to add another tool. With phone calls specifically, that instinct backfires more often than it helps.
                </p>
                <ul>
                  <li>A dedicated call-answering tool picks up the phone and hands you a transcript, but someone still has to read it and build the repair order by hand.</li>
                  <li>A separate texting tool sends confirmations, but nobody told it what the caller actually needed, so the message ends up generic.</li>
                  <li>A standalone CRM gets an emailed summary, but nobody updates it consistently, so customer records go stale within a few months.</li>
                </ul>
                <p>
                  Every one of these tools works fine on its own and fails quietly the moment you need them to talk to each other.
                </p>
                <p>
                  Fewer moving parts aren't just tidier. It's the difference between trusting the system enough to stop double-checking it, and running a manual process in parallel just in case the automation missed something.
                </p>

                <h2 id="answering-vs-booking">What's the Difference Between Answering the Phone and Actually Booking the Job</h2>
                <p>
                  This distinction matters more than almost anything else in this guide. Answering the phone means a caller heard a voice, got asked some questions, and got a response back. Booking the job means a repair order exists, in the right system, with the right vehicle and symptom attached, and a slot held on the schedule.
                </p>
                <p>
                  A lot of tools stop at the first one and call it done. The call gets answered, a transcript comes out the other end, and technically nothing got missed. But if your service advisor still has to open a dashboard, read the summary, and build the repair order in Tekmetric or Shopmonkey by hand, you haven't automated anything. You've just moved the manual work from "answer the phone" to "process the transcript," which isn't obviously less work.
                </p>
                <p>
                  Set the bar higher: the system should fill in as many repair order fields as it can on its own, so a human only has to confirm and finish the record, not build it from scratch.
                </p>

                <h2 id="vehicle-matching">The Vehicle-Matching Problem Nobody Talks About</h2>
                <p>
                  Even when call handling and repair order creation both work well, there's a quieter failure mode that does real damage: attaching the call to the wrong customer, or missing that it's the same customer at all.
                </p>
                <p>
                  Repair shops see the same vehicles and the same families over and over. A spouse calls from a different number. A regular's daughter calls about the family car for the first time. A first-time caller mentions an existing repair order without knowing the account number. Treat every call as a brand-new contact, and your customer history gets messier with every call the system "successfully" handles, not cleaner.
                </p>
                <p>
                  Fixing this means the system actually searches for the vehicle or customer beyond just the phone number, using the name, the plate, or the VIN when someone offers it, instead of spinning up a new, disconnected record every time a call comes from an unfamiliar line.
                </p>

                <h2 id="small-shops">Why Small Shops Miss Out on This Entirely</h2>
                <p>
                  Plenty of independent shops would genuinely benefit from proper call automation, and plenty of them talk themselves out of it for reasonable-sounding reasons.
                </p>
                <p>
                  There's a real, fair worry that this needs a developer on staff or an API you have to learn just to get two systems talking. The tools look unfamiliar, the setup instructions mention webhooks and integrations, and it feels like something built for a bigger operation with its own IT person.
                </p>
                <p>
                  So the shop does nothing, keeps missing calls after hours, and the counter keeps retyping vehicle details out of voicemail by hand. Shops that get past this usually skip the generic call recorder or bolt-on transcription tool entirely and go straight for an AI receptionist that writes directly into the shop management system they already run, because that's where the time savings actually live.
                </p>

                <h2 id="setup">How to Actually Set This Up End to End</h2>
                <p>
                  <strong>Start with what needs to land in the repair order.</strong> Decide your must-have fields before you touch any tool: vehicle year, make, model, symptom, callback number, urgency. This is the checklist the AI needs to fill in on every call.
                </p>
                <p>
                  <strong>Pick a system that handles the phone call itself,</strong> not one that could theoretically integrate with a call tool someday. This sidesteps the stacking problem of a call tool plus a separate integration plus a separate CRM update.
                </p>
                <p>
                  <strong>Confirm the forwarding logic before you rely on it.</strong> Ask exactly how a call reaches the AI: does it ring your line first and only fall back when you're busy or closed, or does everything go straight to the AI? Make sure it actually matches what you want.
                </p>
                <p>
                  <strong>Set your escalation rules before going live.</strong> Decide what should skip the AI and go straight to a live person, a no-start, a tow-in, an upset caller, so nothing important gets buried inside an automated summary.
                </p>
                <p>
                  <strong>Test it with real calls before you trust it.</strong> Run a handful yourself, using an unusual make, model, or a fast-talking symptom, and check that the summary and the repair order fields it creates actually match what you said.
                </p>
                <p>
                  <strong>Review the first few weeks closely.</strong> This is where you catch missed fields or off-target summaries before they repeat at scale. Skip this step, and you'll end up bolting manual review back onto a system meant to remove it.
                </p>

                <div className="not-prose my-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-9 text-center text-white shadow-xl shadow-rose-500/20">
                  <p className="mx-auto max-w-xl text-[16px] leading-8 text-white/95">
                    The transcript was never the hard part. Callacy answers the call, captures what matters, and writes structured details straight into your shop system. No retyping. No webhook. No second dashboard.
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
                  A new customer calls about a grinding noise when braking. Callacy captures the vehicle's year, make, and model, logs the symptom, and opens a new repair order, ready for a service advisor to review and confirm.
                </p>
                <p>
                  An existing customer calls to reschedule. The system matches them to their existing vehicle record, updates the appointment, and logs the reason for the change, no duplicate customer profile created.
                </p>
                <p>
                  A caller asks an unclear question about warranty coverage. The system flags it for manual review instead of guessing at an answer or quietly dropping it.
                </p>
                <p>
                  A caller gives a callback number that doesn't match their account. The system asks a clarifying question instead of proceeding on an unconfirmed number, then flags the mismatch for a quick human check.
                </p>

                <h2 id="built-in">Built-in Features vs. Third-Party Tools</h2>
                <p>
                  One more thing trips up shops before they even get set up, and it's worth naming directly. Some <Link href="/blog/how-callacy-handles-hundreds-inbound-calls" className={link}>AI receptionists handle call</Link> answering and recording well but treat vehicle intake and repair order creation as a separate, bolted-on step.
                </p>
                <p>
                  Neither approach is wrong on its own, but they lead to very different setups. Split your call handling and your repair order creation across different vendors, and you're still solving the integration problem yourself, working within whatever connection that vendor offers. If that connection is thin, you're right back to retyping everything.
                </p>
                <p>
                  Pick a call tool that's simpler but forces the caller through more back and forth to get structured data, and you burn extra minutes on every call just to land where a tighter setup gets you faster.
                </p>
                <p>
                  Skip a real test call before launch, and gaps like these stay invisible until an actual customer hits one.
                </p>

                <h2 id="mistakes">Common Mistakes Teams Make With This Setup</h2>
                <p>
                  A few patterns show up again and again on call-to-repair-order launches, and you can avoid most of them before you go live.
                </p>
                <p>
                  <strong>Treating the transcript as the deliverable.</strong> The goal isn't "have a call summary." It's a structured repair order your service advisor can open and act on without re-reading the whole conversation.
                </p>
                <p>
                  <strong>Ignoring what happens with unmatched contacts.</strong> Silent failures leave records unattached to any customer, quietly overwritten, or scattered across duplicate profiles, and someone eventually has to untangle it by hand.
                </p>
                <p>
                  <strong>Skipping a real test.</strong> Run a handful of live calls through the system before launch and you'll catch missed fields and shaky logic before a real customer does.
                </p>
                <p>
                  <strong>Assuming integration works the same way everywhere.</strong> Not every repair note syncs cleanly with every shop system, and the simpler ones often need a manual workaround from day one.
                </p>
                <p>
                  <strong>Never checking what got flagged for manual review.</strong> The calls routed to a person are usually the ones nobody double-checks, even though those are exactly the ones that need attention most.
                </p>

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

                <h2 id="bottom-line">The Bottom Line</h2>
                <p>
                  An answered call and a completed repair order aren't the same thing, and the gap between them is where most of these tools quietly leave work for your counter to finish by hand. The right setup doesn't just pick up the phone. It gets the vehicle details right, tells an emergency apart from a routine call, and writes the job straight into the system your team already runs, without anyone retyping a thing.
                </p>

                <div className="not-prose mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
                  <h3 className="text-2xl font-bold mb-3">See it write a real repair order.</h3>
                  <p className="mx-auto mb-6 max-w-xl text-[15.5px] text-white/90">
                    Callacy answers the call, captures the vehicle, symptom and urgency, and writes the details straight into your shop system. Try it free for one month, capped at 90 minutes, before connecting it to your shop's line.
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
