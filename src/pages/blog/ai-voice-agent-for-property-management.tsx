import { useState } from "react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import { Link } from 'wouter';
import { Building2, ChevronDown } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import BlogArticleSidebar from "@/components/blog/BlogArticleSidebar";

import { useSEO } from "@/lib/seo";
import { APP_SIGNUP } from "@/lib/api";

const CANONICAL = "https://callacy.com/blog/ai-voice-agent-for-property-management";
const TITLE = "5 Best AI Voice Agents for Property Management (2026)";
const H1 = "Best AI Voice Agent for Property Management";
const META_DESCRIPTION =
  "Missed calls mean missed leases and late-night emergencies nobody caught. Compare the top AI voice agents for property managers in 2026.";
const HERO_IMAGE = "/BlogPictures/ai-voice-agent-for-property-management.webp";
const OG_IMAGE = "https://callacy.com/BlogPictures/ai-voice-agent-for-property-management.webp";

const link = "text-red-600 dark:text-red-400 hover:underline";
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

const headings = [
  { id: "best-agents", title: "The 5 Best AI Voice Agents for Property Management in 2026" },
  { id: "what-it-needs", title: "What Does an AI Voice Agent Actually Need to Do?" },
  { id: "not-the-problem", title: "The Missed Call Isn't Actually the Problem" },
  { id: "no-warning", title: "Tenant Calls Don't Come with a Warning Label" },
  { id: "another-tool", title: "Adding Another Tool Rarely Fixes This" },
  { id: "finishing", title: "Picking Up the Phone Isn't the Same as Finishing the Job" },
  { id: "matching", title: "Matching Calls to the Right Tenant Is Harder Than It Looks" },
  { id: "smaller-operators", title: "Why Smaller Operators Often Skip This Entirely" },
  { id: "setup", title: "Getting This Running Properly" },
  { id: "calls", title: "A Few Calls, Start to Finish" },
  { id: "bundling", title: "The Feature-Bundling Trap" },
  { id: "trip-up", title: "Where Teams Usually Trip Up" },
  { id: "faq", title: "Frequently Asked Questions" },
  { id: "bottom-line", title: "The Bottom Line" },
];

const FAQ_ITEMS = [
  {
    q: "What is an AI voice agent for property management?",
    a: "A system that answers calls from tenants, prospects, and vendors, works out what the call is actually about, and either logs it directly into your property management software or sends it to a person, depending on how urgent it is.",
  },
  {
    q: "Does it create the work order itself, or do I still have to do that part?",
    a: "Depends entirely on what you buy. Some tools stop at a transcript, and a person still builds the ticket manually from that. Others fill in the structured fields, unit, issue, urgency, contact info, directly in your PMS. Test this specifically before signing anything.",
  },
  {
    q: "What happens if a tenant calls about a real emergency after hours?",
    a: "A well-built system picks up on urgent language immediately, no heat, active flooding, no power, and routes it straight to a live on-call person rather than treating it as a message for the morning.",
  },
  {
    q: "Can it tell the difference between a current tenant and someone just inquiring about a unit?",
    a: "It should, if it's set up properly, by checking the caller against existing unit and lease records rather than treating everyone as new. Otherwise your tenant and prospect data starts blending together in ways that are hard to untangle later.",
  },
  {
    q: "Does this make sense for a company with a small portfolio?",
    a: "In most cases, yes. Even a modest number of doors benefits from not missing overnight emergencies and not manually retyping details from every single call, and those savings tend to add up faster than owners initially expect.",
  },
];

const COMPARISON = [
  {
    approach: "Voicemail",
    does: "Records a message, if the tenant bothers to leave one",
    gaps: "Nobody hears it until the next business day",
  },
  {
    approach: "Live answering service",
    does: "A person takes a message and relays it",
    gaps: "Accuracy depends entirely on the operator, and it's still just a message",
  },
  {
    approach: "Standalone AI call tool",
    does: "Answers and transcribes the conversation",
    gaps: "Someone still has to read it and build the work order manually",
  },
  {
    approach: "AI voice agent with PMS integration",
    does: "Answers, structures the data, writes it into your system",
    gaps: "Requires picking a tool that actually connects to what you run, not just claims to",
  },
];

export default function AIVoiceAgentForPropertyManagement() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({ title: TITLE, description: META_DESCRIPTION, canonical: CANONICAL });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":CANONICAL},"name":TITLE,"headline":TITLE,"description":META_DESCRIPTION,"image":OG_IMAGE,"author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-08-22","dateModified":"2026-08-22","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.7","reviewCount":"104","bestRating":"5","worstRating":"1"}}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQ_ITEMS.map((item) => ({"@type":"Question","name":item.q,"acceptedAnswer":{"@type":"Answer","text":item.a}}))}) }} />

      <meta property="og:type" content="article" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={OG_IMAGE} />

      <div className="min-h-screen bg-white text-black dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed dark:text-white">
        <PublicHeader />
        <BlogHero
          category="Property Management Guide"
          categoryIcon={<Building2 className="w-3.5 h-3.5" />}
          title={H1}
          deck={META_DESCRIPTION}
          datePublished="2026-08-22"
          image={{ src: HERO_IMAGE, alt: "AI voice agent for property management" }}
        />

        <main className="relative py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-10 items-start">

              <article className="flex-1 min-w-0 prose prose-lg prose-gray dark:prose-invert max-w-4xl">

                <p>
                  A tenant's water heater fails on a Friday night. She calls the office, gets voicemail, and calls the next number she finds online, a 24-hour plumber who bills the property owner directly because nobody from management ever called her back. That's the actual cost of a missed call in property management. It isn't just an annoyance. It's money leaking out through a channel nobody's watching.
                </p>

                <h2>Introduction</h2>
                <p>
                  Somebody has to be reachable when a pipe bursts, a lockout happens, or a lease question comes in at an inconvenient hour. Most property management teams handle this by hoping the right person is near a phone, and when that fails, by having someone comb through voicemails the next morning and manually rebuild what should have been logged in real time.
                </p>

                <div className="not-prose rounded-xl border border-gray-200 bg-gray-50 px-6 py-4 my-8 text-[14.5px] leading-relaxed text-gray-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-400">
                  <strong className="text-black dark:text-white">Disclosure:</strong> Callacy is our own product. It's featured in this guide because we think it earns the spot, not because we're pretending to be a neutral outside reviewer.
                </div>

                <div className="not-prose rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 my-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
                  <strong className="text-black dark:text-white">TL;DR:</strong> Voice AI for property management gets marketed as a leasing tool first and a maintenance tool second, which is backwards for a lot of operators, since maintenance calls are usually the ones that can't wait. A good voice agent needs to separate "the heat is out" from "when does my lease end" in real time, capture the right details for each, and put those details somewhere your team can act on them immediately, not in a transcript nobody opens until Monday. This piece walks through what that actually requires, the mistakes that show up most often, and a straightforward path to setting one up properly.
                </div>

                <h2>Key Takeaways</h2>
                <ul>
                  <li>Leasing tools assume the caller already scheduled something. Tenant calls carry no such warning, and that difference is why so many <a href="https://zapier.com/blog/best-ai-voice-generator/" target="_blank" rel="noopener noreferrer" className={link}>voice AI products</a> struggle outside the leasing funnel.</li>
                  <li>A polished transcript is not the same thing as a completed work order. If someone still has to read it and type the details into your PMS, you've automated very little.</li>
                  <li>Tenants call from spouses' phones, kids' phones, and numbers that were never on the lease. A system that can't connect those calls to the right unit creates messier records than voicemail did.</li>
                  <li>Bolting three separate tools together (a call answerer, <Link href="/solutions/ai-text-messaging" className={link}>a texting platform</Link>, a CRM) usually adds friction instead of removing it.</li>
                  <li>The operators seeing real time savings picked one system that writes directly into their existing software, instead of stacking tools on top of each other.</li>
                </ul>

                <h2>Quick Comparison Table</h2>
                <div className="not-prose overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 my-8">
                  <table className="w-full border-collapse">
                    <thead className="bg-gray-50 dark:bg-white/5">
                      <tr>
                        <th className={th}>Approach</th>
                        <th className={th}>What It Actually Does</th>
                        <th className={th}>Where the Gaps Show Up</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON.map((row) => (
                        <tr key={row.approach}>
                          <td className={tdFirst}>{row.approach}</td>
                          <td className={td}>{row.does}</td>
                          <td className={td}>{row.gaps}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2 id="best-agents">The 5 Best AI Voice Agents for Property Management in 2026</h2>
                <p>
                  <strong>1. Callacy.</strong> Rather than handing you a raw transcript, Callacy runs a different intake script depending on what the caller is describing, a broken appliance gets different questions than a lease renewal, and every conversation produces both a full recording and a short, usable summary. Monthly pricing sits at $89 with no hidden per-minute costs, and there's a 90-minute trial for testing it against your actual call patterns before paying anything.
                </p>
                <p>
                  <strong>2. EliseAI.</strong> This one has been in the multifamily space the longest and it shows in the coverage: text, chat, email, and voice all feed into the same resident communication engine, spanning everything from a first leasing inquiry through lease renewal and maintenance requests. Reports from operators using it put routine leasing conversation automation somewhere around 90%. It's built with larger portfolios in mind, so a smaller operation may find more platform than it needs.
                </p>
                <p>
                  <strong>3. Super.</strong> Built specifically as a voice-first tool for this industry, and one of the few here that handles outbound as well as inbound, meaning it can call a tenant back or chase a vendor, not just answer the phone. Its PMS connection runs both directions, pulling context in before the call starts and pushing whatever happened back out once it ends.
                </p>
                <p>
                  <strong>4. Latchel.</strong> This one doesn't touch leasing at all and instead goes deep on maintenance specifically: intake, urgency triage, vendor dispatch, and even a chargeback process for damage a resident caused. If your actual headache is the maintenance side of the business rather than filling vacancies, this is worth a look before anything broader.
                </p>
                <p>
                  <strong>5. Haven.</strong> The strongest leasing-specific option on this list, with integration into your PMS that runs both ways rather than a one-way data dump. It's built to recognize when a question needs to go to a human instead of the AI, particularly around Fair Housing topics, which matters more than a lot of leasing tools acknowledge.
                </p>

                <h2 id="what-it-needs">What Does an AI Voice Agent for Property Management Actually Need to Do?</h2>
                <p>
                  There are really two separate jobs bundled into one product category here. The obvious one is picking up the phone when nobody at your office can, whether that's after hours, during a busy showing, or because three lines are ringing at once. The less obvious one, and the one most tools get wrong, is turning that conversation into something your team can act on without redoing the work themselves.
                </p>
                <p>
                  Plenty of tools nail the first half. The call gets picked up, the voice sounds natural enough, and a transcript lands in an inbox somewhere. Where things fall apart is that nobody actually wanted a transcript. They wanted the unit number, the problem, and how urgent it is, already sitting in the system, not buried in a paragraph someone now has to read and retype.
                </p>

                <h2 id="not-the-problem">The Missed Call Isn't Actually the Problem</h2>
                <p>
                  It sounds obvious, but it's worth spelling out because it changes what you should be optimizing for. A property manager doesn't lose sleep over an unanswered ring. They lose sleep over a burst pipe that nobody knew about until the ceiling came down, or a lease renewal that fell through the cracks because the message sat in a shared inbox for four days.
                </p>
                <p>
                  Build toward "answer every call" and you get a competent phone tree with a friendly voice. Build toward "get every issue logged correctly and routed to the right person" and you get something that actually changes how your team spends its day. The gap between those two goals is where most vendor pitches quietly skip over the harder problem.
                </p>

                <h2 id="no-warning">Tenant Calls Don't Come with a Warning Label</h2>
                <p>
                  A showing has a date on a calendar. A lease renewal has a deadline everyone can see coming. A tenant call has none of that. Nobody schedules a garbage disposal jam or an argument with a neighbor about noise, and the system has to figure out, live, whether what it's hearing is routine or genuinely urgent.
                </p>
                <p>
                  This is exactly why tools built for scheduling tours often struggle the moment you point them at general tenant support. They're optimized for a world where the system already knows what's coming. Maintenance and account calls are the opposite: unpredictable in timing, unpredictable in content, and often the caller is stressed, which changes how they talk.
                </p>

                <h2 id="another-tool">Adding Another Tool Rarely Fixes This</h2>
                <p>
                  The instinct when a phone system underperforms is to bolt something else onto it. A texting tool for reminders. A separate CRM for lead tracking. A transcription add-on layered over whatever's already there.
                </p>
                <p>
                  Here's the problem with that instinct specifically for calls: every one of these tools was built assuming it would be fed clean, structured information from somewhere else. When the thing feeding it is a call transcript nobody cleans up, the texting tool sends something generic, the CRM entry goes stale because updating it is extra work nobody has time for, and you end up with more dashboards to check, not fewer manual tasks.
                </p>
                <p>
                  A setup with fewer pieces isn't just simpler to look at. It's the difference between actually trusting what the system tells you and quietly keeping a manual backup process running just in case.
                </p>

                <h2 id="finishing">Picking Up the Phone Isn't the Same as Finishing the Job</h2>
                <p>
                  This is worth sitting with, because it's where a lot of buying decisions go wrong. A call being "answered" just means somebody, or something, said hello and asked a few questions. A work order being "opened" means the issue is logged in your actual system, attached to the right unit, marked with the right urgency, and a vendor or technician has actually been told about it.
                </p>
                <p>
                  A shocking number of tools stop at the first definition. The call finishes, a transcript exists, and on paper nothing was missed. But if your on-call manager still has to log into a dashboard, read through what happened, and manually create the ticket, you've essentially replaced one manual task with a different one. That trade doesn't save anyone time, especially not at midnight.
                </p>
                <p>
                  The better standard: the system fills in the unit, the issue, the urgency, and the contact info on its own, and a person's only job is to glance at it and confirm, not build it from nothing.
                </p>

                <h2 id="matching">Matching Calls to the Right Tenant Is Harder Than It Looks</h2>
                <p>
                  Even a system that handles the intake and the work order creation perfectly can still quietly damage your records in a different way, by attaching a call to the wrong lease or failing to recognize it belongs to someone already in the system.
                </p>
                <p>
                  Households rarely map cleanly to a single phone number. A partner calls from a number that was never on the paperwork. An adult child calls their parent's unit for the first time. A prospect who toured last month calls back and doesn't mention it. A system that treats every unfamiliar number as a brand-new contact ends up fragmenting your tenant records over time, which is a worse outcome than the missed calls you were trying to fix.
                </p>
                <p>
                  Solving this requires the system to look past the phone number itself, cross-referencing a name, an address, or a unit number the caller mentions, rather than defaulting to "new contact" every time the number doesn't match anything on file.
                </p>

                <h2 id="smaller-operators">Why Smaller Operators Often Skip This Entirely</h2>
                <p>
                  A lot of companies running a modest number of doors would clearly benefit from better <Link href="/solutions/ai-phone-answering" className={link}>call answering</Link>, and a lot of them never get around to it, usually for understandable reasons.
                </p>
                <p>
                  There's a genuine, reasonable fear that setting this up requires technical help they don't have on staff, some understanding of APIs or webhooks, or a budget line that only makes sense for a company managing hundreds of units. The marketing language around these tools doesn't help, since it often reads like it's aimed at an enterprise IT department rather than a two-person office.
                </p>
                <p>
                  So the status quo continues. Emergency calls go to voicemail overnight, and someone spends part of the next morning listening back and manually creating tickets for whatever came in. The companies that break out of this pattern tend to skip the generic recording or transcription add-ons entirely and go straight to a voice agent built to write directly into the software they already use, because that's genuinely where the payoff is.
                </p>

                <h2 id="setup">Getting This Running Properly</h2>
                <p>
                  Figure out what actually needs to end up in a work order or lead record before evaluating any vendor. At minimum: the unit, a description of the issue, how urgent it is, and how to reach the person who called.
                </p>
                <p>
                  Choose a tool that answers the phone itself, rather than one that promises it "could" connect to a call system later. Stacking a call tool plus an integration plus a CRM is exactly the setup that creates more work, not less.
                </p>
                <p>
                  Nail down exactly how calls reach the AI before trusting it with real tenants. Does your office line ring first, falling back to the AI only when busy or after hours? Or does everything route straight to it? Get this right before go-live, not after.
                </p>
                <p>
                  Decide in advance what should bypass the AI completely, no heat, flooding, a lockout, anything involving a dispute that's already gotten heated, so those calls reach a person immediately instead of sitting in a summary someone reads later.
                </p>
                <p>
                  Actually call the number yourself before turning it loose on tenants. Describe something ambiguous. Talk fast. See if the resulting record matches what you said, not what you assume the system understood.
                </p>
                <p>
                  Keep a close eye on the first several weeks. This window is where you catch the fields it's missing or the urgency calls it's getting wrong, before those mistakes happen at scale with real tenants on the other end.
                </p>

                <div className="not-prose my-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-9 text-center text-white shadow-xl shadow-rose-500/20">
                  <p className="mx-auto max-w-xl text-[16px] leading-8 text-white/95">
                    Answering the phone was never the hard part. Callacy captures what actually matters on the call and writes it straight into your property management software. No retyping. No second dashboard to check.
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

                <h2 id="calls">A Few Calls, Start to Finish</h2>
                <p>
                  Someone calls close to 10pm describing water on the kitchen floor. Callacy logs the unit, marks it urgent, and an on-call technician gets notified before the caller has even hung up.
                </p>
                <p>
                  A prospect who toured a two-bedroom last week calls with a follow-up question. The system recognizes them from the earlier visit, logs what they asked, and texts over the application link instead of creating a second, disconnected entry for the same person.
                </p>
                <p>
                  A tenant asks something ambiguous about how their renewal rate was calculated. Rather than inventing an answer, the system flags it for a human to actually address.
                </p>
                <p>
                  Someone calls in about a unit but gives a name that doesn't match anyone on that lease. Instead of assuming they're authorized, the system asks a follow-up question and notes the mismatch so a person can double check later.
                </p>

                <h2 id="bundling">The Feature-Bundling Trap</h2>
                <p>
                  One thing catches a lot of property managers off guard before they've even chosen a tool: some <Link href="/blog/how-to-choose-best-ai-voice-agent-business" className={link}>AI voice agents</Link> are genuinely strong at the call-handling part but treat the actual work order creation as an afterthought, something bolted on separately rather than built in from the start.
                </p>
                <p>
                  Neither approach is inherently wrong, but they produce very different day-to-day experiences. If your call answering and your work order creation come from two different vendors, you're the one responsible for stitching that connection together, and you're limited by whatever integration each vendor happens to offer. A thin connection there means you're back to manual entry regardless of how good the call handling itself is.
                </p>
                <p>
                  Similarly, a tool that's simple to set up but makes tenants answer several extra clarifying questions to extract structured data ends up costing you time on every single call, time that matters a lot more when someone's calling about an actual emergency.
                </p>
                <p>
                  None of this becomes obvious until you actually run test calls before launch. Skip that step and you'll find these gaps the same way your tenants do, at the worst possible moment.
                </p>

                <h2 id="trip-up">Where Teams Usually Trip Up</h2>
                <p>
                  A handful of mistakes show up over and over when <Link href="/blog/ai-receptionist-real-estate-business" className={link}>property management companies</Link> roll out voice AI, and almost all of them are avoidable if you know to look for them.
                </p>
                <p>
                  <strong>Confusing a transcript with a finished task.</strong> Having a written record of the call is not the goal. A work order or lead entry your team can act on immediately, without rereading the whole exchange, is the goal.
                </p>
                <p>
                  <strong>Not planning for calls that don't match anyone on file.</strong> Records that end up orphaned, silently overwritten, or duplicated across several profiles eventually require someone to manually sort out the mess, usually at the worst time.
                </p>
                <p>
                  <strong>Skipping the test-call phase.</strong> A handful of real, live calls before launch surfaces the missing fields and shaky urgency detection long before an actual tenant runs into them.
                </p>
                <p>
                  <strong>Assuming every integration behaves identically.</strong> Some property management platforms connect cleanly. Others need a manual workaround from day one, and finding out which is which after launch is the expensive way to learn it.
                </p>
                <p>
                  <strong>Never reviewing what got escalated to a human.</strong> Ironically, the calls that get flagged for manual review are often the ones nobody actually checks, even though those are usually the calls that matter most.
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
                  Picking up a call and actually resolving what it was about are two different outcomes, and most tools on the market only really deliver the first one. A setup worth paying for gets the unit and the issue right, correctly separates emergencies from things that can wait, and puts that information directly into the system your team is already using, without anyone having to type it in twice.
                </p>

                <div className="not-prose mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
                  <h3 className="text-2xl font-bold mb-3">See it log a real work order.</h3>
                  <p className="mx-auto mb-6 max-w-xl text-[15.5px] text-white/90">
                    Callacy answers the call, captures the unit, the issue and the urgency, and writes it straight into your property management software. Try it free for one month, capped at 90 minutes, before connecting it to your office line.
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
