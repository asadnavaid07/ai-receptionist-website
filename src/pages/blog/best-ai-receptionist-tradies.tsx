import { useEffect, useRef, useState } from "react";
import { ChevronDown, Wrench } from "lucide-react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import { Link } from 'wouter';

import { useSEO } from "@/lib/seo";

const PAGE_URL = "https://callacy.com/au/blog/best-ai-receptionist-tradies";
const PAGE_TITLE = "5 Best AI Receptionists for Tradies (2026 Compared)";
const PAGE_DESCRIPTION = "5 AI receptionists for Aussie tradies tested on pricing, ServiceM8 integration and call quality. See which one actually books the job for you.";
const PAGE_IMAGE = "https://callacy.com/BlogPictures/best-ai-receptionist-tradies.webp";
const PUBLISHED = "2026-09-11";
const MODIFIED = "2026-09-11";

const headings = [
  { id: "quick-comparison", title: "Quick Comparison Table" },
  { id: "top-5", title: "5 Best AI Receptionists for Tradies" },
  { id: "sophiie-ai", title: "1. Sophiie AI" },
  { id: "johnni-ai", title: "2. Johnni AI" },
  { id: "lana-software", title: "3. LANA Software" },
  { id: "hooroo-ai", title: "4. Hooroo AI" },
  { id: "callacy", title: "5. Callacy" },
  { id: "how-to-use", title: "How Do I Use It" },
  { id: "why-callacy", title: "Why We Trust Callacy" },
  { id: "bottom-line", title: "The Bottom Line" },
  { id: "faq", title: "FAQs" },
];

const FAQ_ITEMS = [
  {
    q: "Is a cheaper, per-minute AI receptionist always the better deal for tradies?",
    a: "Not necessarily. Trade call volume tends to spike during storms, model-specific busy periods, and after-hours emergencies, which is exactly when per-minute billing gets expensive. Compare your actual call pattern against both pricing models before assuming the lower sticker price wins.",
  },
  {
    q: "Does an AI receptionist replace the need for an office manager or service advisor?",
    a: "No. It handles call answering, qualification, and booking, but complex disputes, detailed quoting on unusual jobs, and account management still benefit from a human. Most tradies use it to cover the calls they would otherwise miss, not to remove staff entirely.",
  },
  {
    q: "How do I know if a tool is actually qualifying leads or just answering the phone?",
    a: "Run a test call with a job outside the tool's normal scope, a wrong trade, or an unreasonable request, and see whether it correctly declines or redirects rather than booking anything that comes through.",
  },
  {
    q: "Will this integrate with the job management software I already use?",
    a: "It depends on the provider. ServiceM8 and Simpro have the widest support across this list, but always confirm whether the integration creates a job directly or simply sends a link, since that changes how much manual work is left for your team.",
  },
];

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
    caption: "Best AI Receptionist for Tradies in Australia",
  },
  author: {
    "@type": "Person",
    name: "Danial Malik",
    url: "https://www.linkedin.com/in/danialmalik1/",
    description: "Danial writes about AI voice agents and phone automation for small businesses at Callacy.",
    worksFor: PUBLISHER,
  },
  publisher: PUBLISHER,
  datePublished: PUBLISHED,
  dateModified: MODIFIED,
  inLanguage: "en-AU",
  isAccessibleForFree: true,
  articleSection: "Comparison",
  wordCount: 1800,
  timeRequired: "PT8M",
  keywords: [
    "best AI receptionist for tradies",
    "AI receptionist tradies Australia",
    "ServiceM8 AI receptionist",
    "Sophiie AI alternative",
    "Johnni AI alternative",
  ],
  about: [
    { "@type": "Thing", name: "AI receptionist" },
    { "@type": "Thing", name: "Trade business phone answering" },
  ],
  audience: { "@type": "BusinessAudience", audienceType: "Australian tradies and trade businesses" },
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
    { "@type": "ListItem", position: 3, name: "Best AI Receptionist for Tradies", item: PAGE_URL },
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
      <BlogShare url={PAGE_URL} title={PAGE_TITLE} />
    </div>
  );
}

// Shared cell styling for the comparison table below.
const TH = "text-left px-6 py-4 font-semibold text-gray-900 dark:text-white";
const TD = "px-6 py-4 align-top text-gray-700 dark:text-gray-300";
const LINK = "text-red-600 dark:text-red-400 hover:underline";

export default function BestAIReceptionistTradies() {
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
      <meta property="article:section" content="Comparison" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={PAGE_TITLE} />
      <meta name="twitter:description" content={PAGE_DESCRIPTION} />
      <meta name="twitter:image" content={PAGE_IMAGE} />

      <div className="min-h-screen bg-white dark:bg-transparent text-black dark:text-white">
        <PublicHeader />

        <BlogHero
          category="Comparison"
          categoryIcon={<Wrench className="w-3.5 h-3.5" />}
          title="Best AI Receptionist for Tradies in 2026"
          deck="Sophiie AI, Johnni AI, LANA Software, Hooroo AI and Callacy compared on AUD pricing, trade integrations, and who each one actually suits, so you can pick the tool that books the job instead of losing it to the next tradie on Google."
          datePublished={PUBLISHED}
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/best-ai-receptionist-tradies.webp",
            alt: "AI receptionist answering calls for an Australian tradie",
            title: "Best AI Receptionist for Tradies",
            aspect: "aspect-[16/9]",
          }}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex gap-12 items-start">

              {/* Article */}
              <article className="flex-1 min-w-0 prose prose-lg prose-gray dark:prose-invert max-w-none">

                {/* Intro */}
                <p>
                  If you run a trade business, you already know the real cost of a missed call. It is not just an awkward voicemail. It is a customer who hangs up, scrolls back to Google, and rings the next plumber, sparky, or builder on the list. Most tradies lose more work to unanswered phones than to bad reviews or slow quotes, and that is exactly the gap AI receptionists are built to close.
                </p>
                <p>
                  The category has grown fast, and every provider claims to be the best fit for Aussie trades. In this guide, we compare five of the most talked about names in the Australian trades market: Sophiie AI, Johnni AI, LANA Software, Hooroo AI, and Callacy. We will break down pricing, integrations, who each tool actually suits, and how to get one running in your business. All prices below are in Australian dollars (AUD) and are shown exclusive of GST unless the provider states otherwise, so confirm the final figure before you sign anything.
                </p>

                {/* Section 1 */}
                <h2 id="quick-comparison">Quick Comparison Table</h2>

                <div className="not-prose overflow-x-auto my-8 rounded-2xl border border-gray-200 dark:border-gray-700">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-black border-b border-gray-200 dark:border-gray-700">
                        <th className={TH}>Tool</th>
                        <th className={TH}>Starting Price (AUD)</th>
                        <th className={TH}>Setup Fee</th>
                        <th className={TH}>Trade Integrations</th>
                        <th className={TH}>Best For</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                      {[
                        ["Sophiie AI", "Around A$300/month", "Around A$800 (discounts available through partners)", "ServiceM8, Simpro", "Trades wanting an Australian-built, trades-first brand"],
                        ["Johnni AI", "Around A$300 to A$500/month", "Varies by workflow complexity", "ServiceM8, Simpro, ServiceTitan", "High call volume tradies who want flat, predictable billing"],
                        ["LANA Software", "AI Receptionist add-on from A$300/month, base CRM plan from A$0/month", "A$1,000 to A$3,500 for full onboarding and training", "ServiceM8, Simpro, Aroflo, Ascora, Open Solar", "Tradies who want a full CRM, marketing, and receptionist platform in one"],
                        ["Hooroo AI", "Not publicly published, demo required", "Not publicly disclosed", "ServiceM8 (via custom booking links)", "General small businesses wanting a simple, no-frills AI voice agent"],
                        ["Callacy", "Pay As You Go from A$0.35/minute, or flat plans from A$129/month (500 minutes included)", "No setup fee disclosed", "Job and shop management platforms, including ServiceTitan", "Trade and service businesses that want clear pricing tied to real call volume, with booking built in"],
                      ].map(([tool, price, setup, integrations, bestFor], i) => (
                        <tr key={tool} className={i % 2 === 0 ? "bg-white dark:bg-black" : "bg-gray-50/50 dark:bg-black/50"}>
                          <td className={`${TD} font-medium text-gray-900 dark:text-white`}>{tool}</td>
                          <td className={TD}>{price}</td>
                          <td className={TD}>{setup}</td>
                          <td className={TD}>{integrations}</td>
                          <td className={TD}>{bestFor}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>
                  Pricing above reflects publicly available information as of 2026 and can change, so always confirm current numbers directly with each provider before signing up. All figures are in AUD and most providers quote plans exclusive of GST.
                </p>

                {/* Section 2 */}
                <h2 id="top-5">5 Best AI Receptionist for Tradies in 2026</h2>

                <h3 id="sophiie-ai">1. Sophiie AI</h3>
                <p>
                  Sophiie is one of the more recognised names in the Australian AI receptionist space, built specifically with trades businesses in mind. It answers calls in an Australian accent, captures job details, and can sync with ServiceM8 and Simpro so it leads to where your team already works.
                </p>
                <p>
                  <strong>Best For:</strong> Tradies who want a locally built brand with genuine trades positioning and are comfortable paying a flat monthly fee plus a one-off setup cost.
                </p>
                <p>
                  <strong>Weak For:</strong> Solo operators on a tight budget. Pricing is not published on Sophiie's own site, so you need to book a demo just to learn the cost, and the setup fee is one of the steeper ones in this list.
                </p>

                <h3 id="johnni-ai">2. Johnni AI</h3>
                <p>
                  Johnni AI leans hard into the tradie market, with messaging built around plumbers, electricians, HVAC techs, and landscapers. It offers deeper CRM integration than most competitors, including live booking into ServiceM8 and ServiceTitan calendars, and it markets itself as a premium option rather than the cheapest on the shelf.
                </p>
                <p>
                  <strong>Best For:</strong> Established trade businesses with high call volume that want everything, from quoting to job booking, handled through one flat-rate plan.
                </p>
                <p>
                  <strong>Weak For:</strong> Smaller or seasonal operators. At $300 to $500 a month with no pay-per-call option, low call volume businesses may end up paying for capacity they do not use.
                </p>

                <h3 id="lana-software">3. LANA Software</h3>
                <p>
                  LANA is less of a pure receptionist and more of a full customer engagement platform. Alongside the AI voice agent, you get a CRM, social media messaging, review management, and marketing tools, with the option to connect your job management software so nothing needs manual re-entry.
                </p>
                <p>
                  <strong>Best For:</strong> Growing trade businesses that want one system to run calls, leads, quoting, and follow-up, rather than stitching together separate tools.
                </p>
                <p>
                  <strong>Weak For:</strong> A tradie who just wants the phone answered. The setup investment and onboarding process are heavier than a simple call-answering tool, which can feel like overkill if all you need is missed-call coverage.
                </p>

                <h3 id="hooroo-ai">4. Hooroo AI</h3>
                <p>
                  Hooroo is a newer entrant, launched in 2025, built around natural conversational AI rather than a rigid script. It can send customers a booking link mid-call, which works with ServiceM8's booking form, and gives business owners flexible notification settings for call summaries.
                </p>
                <p>
                  <strong>Best For:</strong> General small businesses, including tradies, who want a straightforward AI voice agent without committing to a full trades-specific platform.
                </p>
                <p>
                  <strong>Weak For:</strong> Tradies who need the AI to create and update jobs directly inside their job management software. Hooroo currently sends a link for the customer to complete the booking rather than writing the job into your system automatically.
                </p>

                <h3 id="callacy">5. Callacy</h3>
                <p>
                  Callacy answers every call, qualifies the job, flags urgent or emergency requests, and books appointments straight into the platforms trade and service businesses already run on. Pricing is published upfront: Pay As You Go starts at A$0.35 per minute for businesses that want to test real usage first, and flat monthly plans start at A$129 with included minutes that scale up as call volume grows.
                </p>
                <p>
                  <strong>Best For:</strong> Trade and service businesses that want transparent, predictable pricing without a demo-gated quote, paired with real booking into their existing job management system and built-in urgency detection for emergency calls.
                </p>
                <p>
                  <strong>Weak For:</strong> Businesses looking for a full marketing and CRM suite beyond phone answering and booking. If social media messaging and review automation are the priority, a broader platform like LANA may cover more ground.
                </p>

                {/* Section 3 */}
                <h2 id="how-to-use">How Do I Use It</h2>
                <p>
                  Getting an <Link href="/au/solutions/ai-receptionist" className={LINK}>AI receptionist running</Link> in your trade business generally follows the same five steps, no matter which tool you choose.
                </p>
                <ol>
                  <li><strong>Sign up and set your business details.</strong> Provide your hours, services, pricing structure, and service area so the AI knows how to answer common questions correctly.</li>
                  <li><strong>Forward or divert your calls.</strong> Most tools work alongside your existing number. You can divert only missed calls, or route everything through the AI, depending on how hands-off you want to be.</li>
                  <li><strong>Connect your job management software.</strong> Link ServiceM8, Simpro, ServiceTitan, or whatever platform you already use, so bookings and lead details land in the right place without manual entry.</li>
                  <li><strong>Train it on urgent versus routine calls.</strong> Set up rules so a burst pipe or no-power emergency gets flagged straight to your phone, while a routine quote request gets booked and summarised for later.</li>
                  <li><strong>Go live and review the calls.</strong> Most platforms send a call summary or recording after every conversation, so you can check quality in the first week and adjust the script or FAQs as needed.</li>
                </ol>
                <p>
                  Most providers can have you live within a day or two, and the first fortnight of call summaries usually tells you quickly whether the setup needs tweaking.
                </p>

                {/* Section 4 */}
                <h2 id="why-callacy">Why We Trust Callacy</h2>
                <p>
                  Out of the five tools in this comparison, Callacy stands out for how little guesswork is involved before you commit. Pricing is published on the website rather than locked behind a demo request, so you can work out your likely monthly cost before you ever talk to sales. The Pay As You Go option at <Link href="/au/pricing" className={LINK}>A$0.35 per minute</Link> also means a smaller trade business can trial real usage without signing up for a flat fee for a much bigger operation.
                </p>
                <p>
                  Beyond pricing, Callacy is built to do more than take a message. It captures full job intake, detects emergencies so urgent calls are not treated like a routine booking request, and pushes appointments directly into the <Link href="/au/blog/ai-job-management-for-aussie-tradies" className={LINK}>job management systems trade</Link> and service businesses already rely on, rather than leaving that step for a human to finish later. That combination of clear pricing, real qualification, and direct booking is the difference between a tool that answers the phone and one that actually protects your calendar.
                </p>

                {/* Section 5 */}
                <h2 id="bottom-line">The Bottom Line</h2>
                <p>
                  There is no single best AI receptionist for every Aussie tradie. Sophiie and Johnni lean into deep trades-specific integration at a premium price. LANA suits a business ready to run its whole customer pipeline through one platform. Hooroo is a lighter option for general small businesses. Callacy sits in the middle: trade-aware, transparently priced, and built to qualify and book jobs rather than just take a message.
                </p>
                <p>
                  Before you choose, run your own numbers in AUD. Work out roughly how many calls you miss in an average month, what an average job is worth in your state or territory, and compare that against each plan's real monthly cost, including any setup fee. For most trade businesses across Australia, recovering just one or two extra jobs a month is enough to make the switch pay for itself.
                </p>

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

                <div className="not-prose mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
                  <h3 className="text-2xl font-bold mb-3">Stop losing jobs to the next tradie on Google.</h3>
                  <p className="text-[15.5px] text-white/90 max-w-xl mx-auto mb-6">
                    Callacy answers every call, flags the emergencies, and books the job into your calendar while you're still on the tools.
                  </p>
                  <a
                    href="https://app.callacy.com/signup"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
                  >
                    Start Free Trial →
                  </a>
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
