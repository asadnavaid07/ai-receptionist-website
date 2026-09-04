import { useEffect, useRef, useState } from "react";
import { ChevronDown, Stethoscope } from "lucide-react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import { Link } from 'wouter';

import { useSEO } from "@/lib/seo";

const CANONICAL = "https://callacy.com/resources/ai-receptionist-cost-medical-practice";
const TITLE = "How Much Does an AI Receptionist Cost for a Medical Practice?";
const META_TITLE = "How Much Does an AI Receptionist Cost for a Medical Practice? (2026)";
const META_DESCRIPTION =
  "Real pricing for AI receptionists at medical practices: flat rate vs per minute plans, hidden costs, and how to test if a tool actually triages callers.";
const DECK =
  "Real pricing for AI receptionists at medical practices, from flat rate to per minute plans, plus the hidden costs and how to test if a tool actually qualifies and triages callers before it touches your schedule.";
const PUBLISHED = "2026-09-04";
const HERO_IMAGE = "/BlogPictures/ai-receptionist-cost-medical-practice.webp";
const OG_IMAGE = "https://callacy.com/BlogPictures/ai-receptionist-cost-medical-practice.webp";

const link = "text-red-600 dark:text-red-400 hover:underline";
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

const headings = [
  { id: "key-takeaways", title: "Key Takeaways" },
  { id: "comparison", title: "Billing Models Compared" },
  { id: "sticker-price", title: "The Sticker Price Is Rarely the Real Cost" },
  { id: "paying-today", title: "What Practices Are Actually Paying" },
  { id: "no-show", title: "Rising No Show and Missed Call Costs" },
  { id: "real-test", title: "The Real Test: Qualify or Just Book?" },
  { id: "call-patterns", title: "How Billing Models Punish Call Patterns" },
  { id: "callacy-cost", title: "What Callacy Costs for a Practice" },
  { id: "roi", title: "Working Out Your Own ROI" },
  { id: "hidden-costs", title: "Hidden Costs to Ask About" },
  { id: "what-to-look-for", title: "What to Look for Before You Choose" },
  { id: "faq", title: "Frequently Asked Questions" },
  { id: "bottom-line", title: "The Bottom Line" },
];

const FAQ_ITEMS = [
  {
    q: "Is a cheaper, per minute AI receptionist actually cheaper for a medical practice?",
    a: "Not always. Medical practice call volume tends to cluster during specific hours, which is exactly when per minute billing gets expensive. Run your practice's actual busy period volume against both pricing models before assuming the lower sticker price wins.",
  },
  {
    q: "Does an AI receptionist replace the need for a front desk staff member?",
    a: "Not entirely for most practices. It removes the burden of answering every call and handling routine scheduling, but staff time is still needed for anything the system escalates and for in person patient interaction.",
  },
  {
    q: "How do I know if a tool is actually triaging calls or just booking everyone?",
    a: "Run a test call describing something that should not be scheduled as routine, like a symptom that needs same day attention, and see whether the system recognizes it and escalates, or just tries to find the next open slot.",
  },
  {
    q: "Will this integrate with the EHR or practice management software I already use?",
    a: "Most established tools list their supported integrations directly on their pricing or integrations page. Confirm specifically whether the sync is real time and two way, or whether it still requires manual reconciliation.",
  },
];

const BILLING_ROWS = [
  {
    model: "Flat rate",
    range: "$89 to $299/mo",
    best: "Practices with variable or seasonal call volume",
    risk: "Higher entry price than the cheapest per minute plans",
  },
  {
    model: "Per minute",
    range: "$0.20 to $0.50/min",
    best: "Very low, predictable call volume",
    risk: "Costs spike hard during flu season or open enrollment",
  },
  {
    model: "Per call",
    range: "$1 to $5/call",
    best: "Moderate, steady call volume",
    risk: "Adds up quickly past 40 to 50 calls a day",
  },
  {
    model: "Human receptionist",
    range: "$3,500 to $5,500/mo fully loaded",
    best: "Practices needing in person front desk coverage too",
    risk: "Only covers business hours unless you add more staff",
  },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(headings[0].id);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = headings.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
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
          Contents
        </div>
        <ol ref={listRef} className="blog-toc-scroll flex flex-col gap-0.5">
          {headings.map(({ id, title }, i) => (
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
                  {title}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <BlogTrialCTA />
      <BlogShare url={CANONICAL} title={TITLE} />
    </div>
  );
}

export default function AIReceptionistCostMedicalPractice() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({ title: META_TITLE, description: META_DESCRIPTION, canonical: CANONICAL });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":CANONICAL},"headline":TITLE,"description":META_DESCRIPTION,"image":OG_IMAGE,"author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":PUBLISHED,"dateModified":PUBLISHED}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQ_ITEMS.map((item) => ({"@type":"Question","name":item.q,"acceptedAnswer":{"@type":"Answer","text":item.a}}))}) }} />

      <meta property="og:type" content="article" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content={OG_IMAGE} />

      <div className="min-h-screen bg-white dark:bg-transparent text-black dark:text-white">
        <PublicHeader />

        <BlogHero
          category="Guide · Healthcare"
          categoryIcon={<Stethoscope className="w-3.5 h-3.5" />}
          title={TITLE}
          deck={DECK}
          datePublished={PUBLISHED}
          blogHref="/resources"
          image={{
            src: HERO_IMAGE,
            alt: "AI receptionist cost for a medical practice",
            title: "How Much Does an AI Receptionist Cost for a Medical Practice?",
            // the file is 1672x941, so the default 3:2 box would crop the sides
            aspect: "aspect-[16/9]",
          }}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex gap-12 items-start">

              <article className="flex-1 min-w-0 prose prose-lg prose-gray dark:prose-invert max-w-none">

                <p>
                  An AI receptionist for a medical practice typically costs $89 to $299 a month on a flat rate plan, or anywhere from $150 to $900 or more a month on per minute or per call plans depending on your actual call volume. The sticker price is only half the story. The real cost includes overages, manual re-entry, setup time, and whether the tool actually screens for urgent symptoms before it books anything.
                </p>

                <h2 id="key-takeaways">Key Takeaways</h2>
                <ul>
                  <li>The advertised monthly price and your actual monthly bill are often two different numbers, especially on per minute and per call plans.</li>
                  <li>Total cost of ownership includes more than the subscription fee: manual data entry, unpredictable busy month billing, and staff time spent re-checking what the AI logged.</li>
                  <li>A tool that answers every call is not the same as a tool that knows when to stop and hand off.</li>
                  <li>Missed calls cost more in a medical practice than in most industries, because a missed call is often a missed appointment slot that cannot be filled on short notice.</li>
                  <li>Flat rate pricing protects practices from unpredictable call spikes during flu season, after a local health scare, or during open enrollment.</li>
                </ul>

                <h2 id="comparison">Quick Comparison: AI Receptionist Billing Models for Medical Practices</h2>
                <div className="not-prose overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 my-8">
                  <table className="w-full border-collapse">
                    <thead className="bg-gray-50 dark:bg-white/5">
                      <tr>
                        <th className={th}>Billing Model</th>
                        <th className={th}>Typical Range</th>
                        <th className={th}>Best For</th>
                        <th className={th}>Risk</th>
                      </tr>
                    </thead>
                    <tbody>
                      {BILLING_ROWS.map((row) => (
                        <tr key={row.model}>
                          <td className={tdFirst}>{row.model}</td>
                          <td className={td}>{row.range}</td>
                          <td className={td}>{row.best}</td>
                          <td className={td}>{row.risk}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2 id="sticker-price">The Sticker Price Is Rarely the Real Cost</h2>
                <p>
                  Practice managers who price out <Link href="/solutions/ai-receptionist" className={link}>multiple AI receptionist</Link> and virtual receptionist options usually land on the same conclusion. The number on the pricing page is only part of the answer. The real question is what your total monthly bill looks like once you account for everything the sticker price does not.
                </p>
                <p>
                  That total cost has three components worth pricing out separately: the <Link href="/pricing" className={link}>subscription fee</Link>, the labor cost of manual data entry when the tool does not connect to your scheduling system, and the unpredictability of per minute or per call billing during your busiest weeks. Practices that only compare subscription prices side by side frequently end up disappointed by their first real invoice.
                </p>

                <h2 id="paying-today">What Medical Practices Are Actually Paying Today</h2>
                <p>
                  General purpose live answering services commonly run in the $235 to $700 or more per month range depending on included minutes, with overage rates that can run $2 to $5 per minute once you exceed your plan. AI only tools with per call pricing may start under $100 for a small number of included calls, but climb quickly once your real call volume exceeds the quote.
                </p>
                <p>
                  Industry specific tools <Link href="/industries/healthcare" className={link}>built for healthcare</Link> can save setup time because they already understand medical terminology, insurance verification language, and appointment types. Weigh that convenience against your actual call mix before assuming a healthcare specific tool is automatically the better fit for your practice.
                </p>

                <h2 id="no-show">Rising No Show and Missed Call Costs Are Quietly Raising the Price of Every Unanswered Line</h2>
                <p>
                  Practices report no show rates and same day cancellations climbing in recent years, and every unfilled slot has a real dollar value attached to it, not just an empty chair. A single missed new patient call can be worth several visits over that patient's lifetime with the practice, not just one appointment.
                </p>
                <p>
                  This matters directly for how you should think about phone coverage. If your average booked visit is worth more today than it was a few years ago, a phone coverage decision made on old numbers may be underestimating what an unanswered call is actually costing you now.
                </p>

                <h2 id="real-test">The Real Test: Does It Qualify and Triage, or Just Book Everyone?</h2>
                <p>
                  A tool that answers every call and <Link href="/blog/best-ai-appointment-booking-healthcare" className={link}>books an appointment</Link> for anyone who asks is not the same as a tool that knows which calls need a person immediately. That difference matters more than the price tag ever will.
                </p>
                <p>
                  Before committing, run a test call describing a symptom that should not be scheduled as a routine visit, or a request entirely outside what your practice handles. A genuine triage and escalation system recognizes the mismatch and responds appropriately, because it is measured on calls handled safely, not the volume of appointments it gets booked. A tool that just answers and schedules costs staff time and scheduling slots just as surely as missed calls cost revenue.
                </p>

                <h2 id="call-patterns">How Billing Models Punish Different Call Patterns</h2>
                <p>
                  Medical practice call volume is rarely smooth. It clusters hard during Monday mornings, flu season, the days after a school or workplace health notice goes out, and the first week of any new insurance plan year. It can sit quiet the rest of the time.
                </p>
                <p>
                  Per minute billing punishes exactly this pattern, because your bill spikes when your call volume spikes. Per call billing has a similar failure mode, it punishes longer, more detailed calls, including callers describing symptoms or asking questions that require more back and forth. Flat rate pricing sidesteps both problems by charging the same amount regardless of when calls happen or how long they run.
                </p>

                <h2 id="callacy-cost">What Callacy Costs for a Medical Practice</h2>
                <p>
                  Callacy runs on flat, predictable pricing built around this exact problem. Pay As You Go starts at $0.25 per minute for practices that want to test usage before committing. Starter runs $89 a month with 500 minutes included. Professional runs $249 a month with 1,800 minutes included. Multi location groups can get custom Enterprise pricing based on actual call volume across sites.
                </p>
                <p>
                  Every tier includes patient intake, urgent symptom detection, and appointment booking synced directly into your practice management or EHR system, so nothing needs manual re-entry after the call ends. You can see current plan details on the <Link href="/pricing" className={link}>pricing page</Link>.
                </p>

                <h2 id="roi">Working Out Your Practice's Own ROI</h2>
                <p>
                  Every practice's numbers look different, but the formula stays the same:
                </p>
                <div className="not-prose my-6 rounded-xl border-l-4 border-rose-500 bg-rose-50 px-6 py-5 text-[15.5px] font-semibold leading-relaxed text-gray-800 dark:bg-rose-950/20 dark:text-gray-200">
                  Missed calls per month &times; booking conversion rate &times; average visit value &minus; monthly receptionist cost = monthly return
                </div>
                <p>
                  As an example, a practice missing 20 calls a month, converting a quarter of those into booked visits, at a $180 average visit value, is looking at roughly $900 a month in booked work that never happened. Against a flat rate plan running under $250 a month, that clears the cost of the tool several times over, even before counting the staff hours saved by not pulling someone off the floor to answer the phone.
                </p>

                <h2 id="hidden-costs">Hidden Costs to Ask About Before You Sign</h2>

                <h3>Setup and Configuration Fees</h3>
                <p>
                  Some providers charge separately for initial setup or configuration. That should be disclosed upfront, not discovered on your first invoice.
                </p>

                <h3>Integration Costs</h3>
                <p>
                  Confirm whether syncing with your EHR, practice management system, or scheduling calendar is included in the base price or sold as an add on.
                </p>

                <h3>Overage Rates</h3>
                <p>
                  If you are considering a per minute or per call plan, get the exact overage rate in writing. Vague references to additional charges are not enough.
                </p>

                <h3>Contract Terms</h3>
                <p>
                  Ask whether you are locked into an annual commitment or can cancel month to month, and what an early exit actually costs if your needs change.
                </p>

                <h3>Configuration Time</h3>
                <p>
                  A tool that requires you to script your own call flows and intake logic from scratch costs staff time that a pre-built, practice specific system does not. Factor that into your comparison, not just the invoice amount.
                </p>

                <h2 id="what-to-look-for">What to Look for Before You Choose</h2>
                <ul>
                  <li><strong>Predictable pricing that matches your actual call pattern.</strong> If your calls cluster hard during certain hours or seasons, flat rate protects you better than per minute or per call billing.</li>
                  <li><strong>Real triage, not just answering.</strong> Test any tool with a call that should not qualify for a routine slot before assuming it filters leads the way you actually need it to.</li>
                  <li><strong>Direct integration with your practice management system.</strong> Confirm specifically which fields sync automatically rather than assuming integration means full automation. This is the same gap that undermines the ROI math on general purpose answering services.</li>
                  <li><strong>Urgent symptoms and escalation detection.</strong> A caller describing something that sounds urgent needs a fast handoff to a real person, not a routine scheduling flow.</li>
                </ul>

                <h2 id="faq">Frequently Asked Questions</h2>
                <div className="not-prose border-t border-gray-200 dark:border-white/10">
                  {FAQ_ITEMS.map((item, i) => (
                    <div key={i} className="border-b border-gray-200 dark:border-white/10">
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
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
                  The real cost of an AI receptionist for a medical practice is not just the number on the pricing page. It is that number, plus what you would still have to do manually if the integration is incomplete, plus how the billing model holds up during your busiest weeks, plus whether the tool actually triages callers or just books whoever calls in.
                </p>
                <p>
                  Flat, predictable pricing tends to win for practices with call patterns that are normal in healthcare, meaning bursts around flu season, Mondays, and open enrollment. The ROI math usually clears that cost within the first handful of recovered appointments.
                </p>

                <div className="not-prose mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
                  <h3 className="text-2xl font-bold mb-3">See What It Actually Costs at Your Practice</h3>
                  <p className="text-white/90 mb-6 text-[15.5px] max-w-xl mx-auto">
                    Callacy runs flat rate plans starting at $89 a month with full patient intake and direct booking into your EHR or practice management system. Try Callacy free and see the real numbers for your call volume.
                  </p>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
                  >
                    View Pricing &rarr;
                  </Link>
                </div>

              </article>

              <StickyTOC />

          </div>
        </main>

        <PublicFooter />
      </div>
    </>
  );
}
