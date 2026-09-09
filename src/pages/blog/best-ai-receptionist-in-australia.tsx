import { useEffect, useRef, useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import { Link } from 'wouter';

import { useSEO } from "@/lib/seo";
const headings = [
  { id: "introduction", title: "Introduction" },
  { id: "what-is", title: "What is AI Receptionist Australia?" },
  { id: "pricing", title: "Pricing" },
  { id: "roi", title: "Calculating Your ROI" },
  { id: "industries", title: "How AI Receptionists Work in Different Industries" },
  { id: "what-to-look-for", title: "What to Look For in a Provider" },
  { id: "conclusion", title: "Final Thoughts" },
  { id: "faq", title: "Frequently Asked Questions" },
];

const FAQ_ITEMS = [
  {
    q: "Can I hear a live demo with real Australian callers, not a pre-recorded sample?",
    a: "Yes. Reputable providers let you test the AI receptionist with a live, unscripted call before you commit, rather than only showing a polished demo recording. Always ask for this. It's the clearest way to judge how the system handles real Australian accents and unexpected questions.",
  },
  {
    q: "What happens when the AI cannot answer a question or the caller gets frustrated?",
    a: "A well built system recognises when it's out of its depth or when a caller is getting frustrated, and transfers the call to a real staff member with the relevant context already captured. No automation should leave a customer stuck without an escape route to a human.",
  },
  {
    q: "How do you handle data privacy and where is call data stored?",
    a: "Providers should be able to tell you exactly where call recordings and transcripts are stored, how long they're retained, and what security measures protect that data. Ask specifically about compliance with Australian privacy standards, especially if you work in health, legal, or financial services.",
  },
  {
    q: "What is the average setup time, and what is included in onboarding?",
    a: "Most providers can get a basic setup running within a few days to two weeks, depending on how much customisation and integration your business needs. Onboarding typically includes training the AI on your services and FAQs, connecting your calendar or CRM, and testing real call scenarios before going live.",
  },
  {
    q: "Can it integrate with my existing booking system, CRM, or practice management software?",
    a: "Most established platforms integrate with popular booking, CRM, and practice management tools, but compatibility varies by provider. Always confirm your specific software is supported before signing up, rather than assuming it will connect.",
  },
  {
    q: "What does your pricing include? Are there per minute or per call charges on top?",
    a: "Pricing structures differ between providers, so ask directly what's included in your monthly plan and whether you'll be charged extra once you exceed your call or minute allowance. Getting this in writing upfront avoids surprise bills later.",
  },
  {
    q: "How do I update the AI's knowledge when my business information changes?",
    a: "Most platforms let you update the AI's knowledge base yourself through a simple dashboard, without needing to contact support or wait for a developer. Ask how quickly changes take effect, since some updates apply instantly while others need a short review period.",
  },
  {
    q: "What is the contract length, and what are the cancellation terms?",
    a: "Contract terms vary. Some providers offer month to month plans, while others require a minimum commitment. Always confirm the cancellation notice period and whether there are any early termination fees before you sign up.",
  },
];

const PAGE_URL = "https://callacy.com/au/blog/best-ai-receptionist-in-australia";
const PAGE_TITLE = "Best AI Receptionist in Australia: 2026 Pricing Guide";
const PAGE_DESCRIPTION = "Compare the best AI receptionist plans in Australia, from A$129/month. See real pricing, ROI, industry use cases, and what to check before you sign up.";
const PAGE_IMAGE = "https://callacy.com/BlogPictures/best-ai-receptionist-in-australia.webp";
const PUBLISHED = "2026-09-09";
const MODIFIED = "2026-09-09";

const PUBLISHER = {
  "@type": "Organization",
  name: "Callacy",
  url: "https://callacy.com",
  logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" },
};

const ARTICLE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${PAGE_URL}#article`,
  mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
  url: PAGE_URL,
  headline: PAGE_TITLE,
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  image: {
    "@type": "ImageObject",
    url: PAGE_IMAGE,
    caption: "Best AI Receptionist in Australia",
  },
  author: PUBLISHER,
  publisher: PUBLISHER,
  datePublished: PUBLISHED,
  dateModified: MODIFIED,
  inLanguage: "en-AU",
  isAccessibleForFree: true,
  articleSection: "Guide",
  wordCount: 2100,
  timeRequired: "PT9M",
  keywords: [
    "AI receptionist Australia",
    "best AI receptionist",
    "AI receptionist pricing",
    "virtual receptionist cost",
    "AI phone answering",
  ],
  about: [
    { "@type": "Thing", name: "AI receptionist" },
    { "@type": "Thing", name: "Virtual receptionist pricing" },
  ],
  audience: { "@type": "BusinessAudience", audienceType: "Australian small and medium businesses" },
  spatialCoverage: { "@type": "Country", name: "Australia" },
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${PAGE_URL}#faq`,
  inLanguage: "en-AU",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://callacy.com/au" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://callacy.com/au/blog" },
    { "@type": "ListItem", position: 3, name: "Best AI Receptionist in Australia", item: PAGE_URL },
  ],
};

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
        Table of Contents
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

      <BlogTrialCTA href="/au" />
      <BlogShare
        url={PAGE_URL}
        title={PAGE_TITLE}
      />
    </div>
  );
}

export default function BestAIReceptionistInAustralia() {
  useSEO({ title: PAGE_TITLE, description: PAGE_DESCRIPTION, canonical: PAGE_URL });

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />

      <meta property="og:type" content="article" />
      <meta property="og:title" content={PAGE_TITLE} />
      <meta property="og:description" content={PAGE_DESCRIPTION} />
      <meta property="og:url" content={PAGE_URL} />
      <meta property="og:site_name" content="Callacy" />
      <meta property="og:locale" content="en_AU" />
      <meta property="og:image" content={PAGE_IMAGE} />
      <meta property="article:published_time" content={PUBLISHED} />
      <meta property="article:modified_time" content={MODIFIED} />
      <meta property="article:section" content="Guide" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={PAGE_TITLE} />
      <meta name="twitter:description" content={PAGE_DESCRIPTION} />
      <meta name="twitter:image" content={PAGE_IMAGE} />

      <div className="min-h-screen bg-white dark:bg-transparent text-black dark:text-white">
        <PublicHeader />

        <BlogHero
          category="Guide"
          categoryIcon={<Phone className="w-3.5 h-3.5" />}
          title="Best AI Receptionist in Australia: Complete 2026 Guide"
          deck="Compare the best AI receptionist plans in Australia, from A$129/month. See real pricing, ROI, industry use cases, and what to check before you sign up."
          datePublished={PUBLISHED}
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/best-ai-receptionist-in-australia.webp",
            alt: "Best AI Receptionist in Australia",
            title: "Best AI Receptionist in Australia",
          }}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex gap-12 items-start">

              {/* Article */}
              <article className="flex-1 min-w-0 prose prose-lg prose-gray dark:prose-invert max-w-none">

                <p>
                  Every unanswered phone call costs Australian businesses money, because callers rarely wait around before dialling the next name on their list. This guide covers what an AI receptionist is, what it costs, how to work out your ROI, how it fits different industries, and what to check before you sign up.
                </p>

                {/* Section 1 */}
                <h2 id="introduction">Introduction</h2>
                <p>
                  Australian business owners are under pressure from every direction: rising wages, tighter margins, and customers who expect an instant response no matter the time of day. A missed call used to mean a missed message. Today, it usually means a lost customer, because callers rarely wait around. They simply dial the next business on the list.
                </p>
                <p>
                  That's why AI receptionists have moved from a niche experiment to a mainstream tool for tradies, clinics, law firms, agencies, and service businesses of every size. Instead of routing calls to voicemail after hours or letting the phone ring out during a busy shift, an AI receptionist answers every call, books appointments, qualifies leads, and hands off complex conversations to a real staff member, all in a natural voice that doesn't sound like the robotic systems of the past.
                </p>
                <p>
                  This guide walks through everything you need to make an informed decision: what an AI receptionist does, what you should expect to pay, how to work out whether it pays for itself, how different industries put it to use, and the features worth insisting on before you commit.
                </p>

                {/* Section 2 */}
                <h2 id="what-is">What is AI Receptionist Australia?</h2>
                <p>
                  <Link href="/au/solutions/ai-receptionist" className="text-blue-600 dark:text-blue-400 hover:underline">An AI receptionist</Link> is a voice based software system that answers your business phone line the way a trained staff member would, except it never takes a lunch break, never calls in sick, and never lets a call ring out. It uses conversational AI to understand what a caller needs, respond naturally, and take the right action, whether that's booking an appointment, answering a common question, capturing contact details, or transferring the call to a person.
                </p>
                <p>
                  For Australian businesses specifically, AI receptionist tools need to get a few things right that generic international platforms sometimes miss:
                </p>
                <ul>
                  <li><strong>Understand local accents and phrasing.</strong> Australian callers speak differently to American or British callers, and a system trained mainly on other markets can misfire on everyday words, suburb names, or slang.</li>
                  <li><strong>Work around local business hours and public holidays.</strong> State based holidays and time zones across Australia need to be built into scheduling logic, not bolted on afterwards.</li>
                  <li><strong>Sync with the tools Australian businesses already use.</strong> Local trade, clinic, and legal software often differs from what's popular overseas, so integration support matters.</li>
                  <li><strong>Meet Australian privacy expectations.</strong> Businesses handling customer data need a provider that stores and processes information responsibly.</li>
                </ul>
                <p>
                  In practice, most platforms combine a few core capabilities: natural conversation handling, live calendar booking, call transfer to a human when needed, CRM and booking system integration, and after hours coverage. The strength of each varies by provider, which is why testing the actual voice and flow before committing matters more than reading a features list.
                </p>

                {/* Section 3 */}
                <h2 id="pricing">Pricing</h2>
                <p>
                  AI receptionist pricing in Australia typically starts around <Link href="/au/pricing" className="text-blue-600 dark:text-blue-400 hover:underline">A$129 per month</Link> for an entry level plan, and climbs from there based on call volume, features, and how deeply the system integrates with your existing tools.
                </p>
                <p>
                  Here's roughly how the tiers break down:
                </p>

                <h3>Starter (A$129/month)</h3>
                <p>
                  Suited to sole traders and small operators who mainly need calls answered, messages taken, and basic FAQs handled. This plan usually includes a set allowance of minutes or calls each month.
                </p>

                <h3>Professional (A$329/month)</h3>
                <p>
                  Adds <Link href="/au/solutions/ai-appointment-booking" className="text-blue-600 dark:text-blue-400 hover:underline">live appointment booking</Link>, calendar sync, <Link href="/au/solutions/customer-crm" className="text-blue-600 dark:text-blue-400 hover:underline">CRM integration</Link>, and higher call limits. This tier fits established businesses that want the AI receptionist properly woven into daily operations rather than just picking up the phone.
                </p>

                <h3>Enterprise (Custom pricing)</h3>
                <p>
                  For multi location businesses or high call volumes, pricing is quoted individually based on the number of sites, integrations, and level of customisation required.
                </p>

                <p>
                  A few costs to watch for beyond the headline monthly fee:
                </p>
                <ul>
                  <li>Per minute or per call charges once you exceed your plan's allowance</li>
                  <li>Setup or onboarding fees for custom scripts and integrations</li>
                  <li>Add on costs for SMS follow ups or extra phone numbers</li>
                </ul>
                <p>
                  Compared to a full time receptionist's salary, superannuation, leave entitlements, and training time, even a mid tier AI plan tends to work out significantly cheaper, while covering hours a human employee simply can't.
                </p>

                {/* Section 4 */}
                <h2 id="roi">Calculating Your ROI</h2>
                <p>
                  The real question isn't "what does it cost?" It's "what does it save or earn?" Working out your return on investment is simpler than it sounds if you break it into three numbers.
                </p>

                <h3>Step 1: Work out the value of one new customer</h3>
                <p>
                  <Link href="/au/industries/plumbing" className="text-blue-600 dark:text-blue-400 hover:underline">For a plumber</Link>, that might be a callout worth a few hundred dollars. For a law firm or clinic, a single new client could be worth thousands over their lifetime. Be honest about your average job or client value.
                </p>

                <h3>Step 2: Estimate how many calls you currently miss</h3>
                <p>
                  Check your phone records or ask your team how many calls go unanswered during busy periods, after hours, or on weekends. Even a conservative estimate, say five missed calls a week, adds up fast over a month.
                </p>

                <h3>Step 3: Compare the numbers</h3>
                <p>
                  Multiply your missed calls by your average customer value, then compare that figure against the monthly <Link href="/au/blog/virtual-receptionist-cost" className="text-blue-600 dark:text-blue-400 hover:underline">cost of an AI receptionist plan</Link>. In most cases, capturing just one or two extra jobs or clients a month covers the subscription many times over.
                </p>
                <p>
                  A simple example: if your average job is worth A$400 and you're missing four calls a week that would have converted, that's roughly A$6,400 a month in lost revenue, against a plan that might cost A$129 to A$400 a month. The math tends to favour the AI receptionist quickly for any business with a steady flow of inbound calls.
                </p>

                <div className="not-prose my-10 rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] px-6 py-6 sm:px-8 sm:py-7">
                  <p className="text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300 mb-5">
                    Want to run these numbers against a real plan? Compare what's included at each tier on the <Link href="/au/pricing" className="font-semibold text-red-600 dark:text-red-400 hover:underline">Callacy pricing page</Link>, or see how the <Link href="/au/solutions/ai-receptionist" className="font-semibold text-red-600 dark:text-red-400 hover:underline">AI receptionist</Link> handles calls end to end.
                  </p>
                  <a
                    href="https://app.callacy.com/signup"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-7 py-3 text-[14.5px] font-bold text-white transition-transform hover:scale-105"
                  >
                    Book a free demo →
                  </a>
                </div>

                {/* Section 5 */}
                <h2 id="industries">How AI Receptionists Work in Different Industries</h2>
                <p>
                  The core technology stays the same, but how it's used shifts depending on the business.
                </p>

                <h3>Trades and home services</h3>
                <p>
                  For plumbers, electricians, and HVAC businesses, the AI receptionist answers calls while staff are on site or between jobs, books the next appointment automatically, and captures emergency after hours calls that would otherwise go to voicemail.
                </p>

                <h3>Medical and dental clinics</h3>
                <p>
                  <Link href="/au/industries/medical-clinic" className="text-blue-600 dark:text-blue-400 hover:underline">Clinics use AI receptionists</Link> to manage high call volumes, confirm and reschedule appointments, and reduce no-shows through automatic SMS reminders, while keeping sensitive conversations flagged for staff to handle directly.
                </p>

                <h3>Law firms</h3>
                <p>
                  For <Link href="/au/industries/legal" className="text-blue-600 dark:text-blue-400 hover:underline">law firms</Link>, the priority is capturing new enquiries quickly and qualifying them before a lawyer's time is involved, while making sure anything sensitive or urgent is transferred to a person without delay.
                </p>

                <h3>Real estate and property management</h3>
                <p>
                  <Link href="/au/industries/real-estate" className="text-blue-600 dark:text-blue-400 hover:underline">Agencies use AI receptionists</Link> to handle weekend and evening enquiries from buyers and renters browsing listings outside business hours, booking inspections directly into the calendar.
                </p>

                <h3>Hospitality</h3>
                <p>
                  Restaurants and <Link href="/au/blog/how-ai-receptionists-help-hospitals-urgent-care-centers" className="text-blue-600 dark:text-blue-400 hover:underline">hospitality venues rely on AI receptionists</Link> to manage booking spikes during lunch and dinner rushes, when a single staff member can't answer the phone and serve customers at the same time.
                </p>

                <h3>Professional services and agencies</h3>
                <p>
                  Consultancies and agencies use the technology mainly for lead capture and qualification, filtering genuine prospects from time wasters before a team member gets involved.
                </p>

                <p>
                  Across every industry, the pattern stays the same: routine, repetitive, and after hours calls get automated, while anything complex or sensitive still reaches a real person.
                </p>

                {/* Section 6 */}
                <h2 id="what-to-look-for">What to Look For in a Provider</h2>
                <p>
                  Not every AI receptionist platform is built to the same standard. Before you commit, check a provider against this list.
                </p>

                <h3>Natural, human sounding conversation</h3>
                <p>
                  The AI should handle interruptions, follow up questions, and casual phrasing without sounding scripted. Always listen to a live call before signing up. A demo video isn't the same as a real conversation.
                </p>

                <h3>Live calendar and booking integration</h3>
                <p>
                  The system should check real time availability and write confirmed bookings straight into your calendar, not just take a message for someone to follow up on later.
                </p>

                <h3>A clear path to a human</h3>
                <p>
                  Automation should never be a dead end. Look for smooth call transfer to your team for sensitive or complex enquiries, ideally with context passed along so the caller doesn't have to repeat themselves.
                </p>

                <h3>CRM and business tool integration</h3>
                <p>
                  Confirm the platform connects with the software you already use, whether that's your CRM, booking system, or practice management tool, so captured leads flow automatically instead of creating manual data entry.
                </p>

                <h3>Call recording and transcripts</h3>
                <p>
                  Written records of every call are useful for training, quality checks, and resolving any disputes about what was said.
                </p>

                <h3>Data security and privacy compliance</h3>
                <p>
                  Ask directly where call data is stored and how it's protected, particularly if you operate in health, legal, or finance, where privacy obligations are stricter.
                </p>

                <h3>Multi location and multilingual support</h3>
                <p>
                  If you operate across more than one site, or serve a multicultural customer base, check that the platform can route calls correctly and handle more than one language.
                </p>

                <h3>Transparent pricing</h3>
                <p>
                  Confirm exactly what's included in the monthly fee, and ask directly about per minute or per call charges once you go over your plan's allowance.
                </p>

                {/* Conclusion */}
                <h2 id="conclusion">Final Thoughts</h2>
                <p>
                  An AI receptionist isn't about replacing the human side of your business. It's about making sure no call goes unanswered while your team focuses on the work only they can do. With plans starting around A$129 a month, the cost is easy to weigh against even a handful of calls you're currently missing. The businesses seeing the fastest returns tend to be the ones with steady call volume and clear, bookable services, but almost any business that answers a phone stands to gain from picking up faster, every single time.
                </p>

                <div className="not-prose mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
                  <h3 className="text-2xl font-bold mb-3">Stop Losing Calls to Voicemail</h3>
                  <p className="text-[15.5px] text-white/90 max-w-xl mx-auto mb-6">
                    Callacy answers every call in a natural Australian voice, books the appointment straight into your calendar, and hands off to your team with full context whenever it matters. Plans start from A$129 a month.
                  </p>
                  <a
                    href="https://app.callacy.com/signup"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
                  >
                    Try Callacy free →
                  </a>
                </div>

                {/* FAQ */}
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

              </article>

              <StickyTOC />

          </div>
        </main>

        <PublicFooter />
      </div>
    </>
  );
}
