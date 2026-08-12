import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown, TrendingUp } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "introduction", label: "Introduction" },
  { id: "comparison", label: "The 7 Leaks at a Glance" },
  { id: "what-is-cro", label: "What CRO Is" },
  { id: "traffic-vs-conversion", label: "Traffic vs Conversion" },
  { id: "invisible", label: "Why They Stay Invisible" },
  { id: "mistakes", label: "The 7 Mistakes" },
  { id: "prioritize", label: "What to Fix First" },
  { id: "testing", label: "How to Test a Fix" },
  { id: "tools", label: "Tools You Need" },
  { id: "industries", label: "By Industry & Region" },
  { id: "common-mistakes", label: "Mistakes When Fixing" },
  { id: "example", label: "Real Example" },
  { id: "numbers", label: "The Math" },
  { id: "audit", label: "Audit Your Funnel" },
  { id: "faq", label: "FAQs" },
  { id: "bottom-line", label: "The Bottom Line" },
];

const leakRows = [
  ["Unclear value proposition", "Homepage, first 3 seconds", "Rewrite the headline around the outcome, not the feature"],
  ["Slow load speed", "Mobile especially", "Compress images, remove unused apps or scripts"],
  ["Weak product or service pages", "Where the buying decision actually happens", "Add real photos, answer the top 3 buyer questions"],
  ["Checkout or form friction", "Right before the sale, the most expensive place to lose someone", "Cut fields to the essentials, enable guest checkout"],
  ["No follow-up", "After the first visit, most people don't buy immediately", "Turn on one abandoned-cart or abandoned-form email"],
  ["Mobile as an afterthought", "Majority of total traffic", "Test your own checkout on your own phone today"],
  ["The phone channel ignored", "Every missed call, no dashboard tracks it", "Route after-hours and busy-line calls to an AI receptionist"],
];

const link = "text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300";

const faqItems = [
  {
    q: "Why is my store or business getting traffic but not enough sales?",
    a: "It's almost always a conversion problem, not a traffic problem. The usual leaks are unclear positioning, slow load speed, weak product or service pages, checkout or form friction, no follow-up, a poor mobile experience, and missed calls that never get tracked. Fixing those converts the traffic you already have.",
  },
  {
    q: "What's the most overlooked conversion channel?",
    a: "The phone. A missed call is the same lost conversion as an abandoned cart, but almost no CRO guide tracks it or discusses it, since most CRO content is written by companies selling website-only tools.",
  },
  {
    q: "How fast should my site load?",
    a: "Aim for under about three seconds, especially on mobile. Shoppers and callers both lose patience past that point, and even small speed improvements have measurably lifted conversion in independent research.",
  },
  {
    q: "Do I need a full CRO agency to fix these seven mistakes?",
    a: "No. Most of these are fixable in-house with focused effort, especially the checkout, mobile, and phone-answering leaks. An agency becomes more useful once you're running ongoing tests across many pages and channels at once.",
  },
  {
    q: "Why do shoppers abandon carts or leave forms unfinished?",
    a: "Unexpected costs revealed late in the process are consistently cited as the single biggest reason, alongside forced account creation and checkout flows that ask for more information than necessary.",
  },
  {
    q: "How do I know if missed calls are actually costing me sales?",
    a: "Check whether calls ever go to voicemail during busy hours, evenings, or weekends. If the answer is yes, that's a measurable leak worth fixing the same way you'd fix a broken checkout button.",
  },
  {
    q: "Should I fix all seven mistakes at once?",
    a: "No. Prioritize the leak closest to the actual sale first, usually checkout or phone answering. Fix it, measure the impact, then move to the next one. Changing everything simultaneously makes it impossible to know what actually worked.",
  },
  {
    q: "Does this apply to service businesses, or only online stores?",
    a: "Both. Ecommerce stores lose sales at checkout. Service businesses, dental offices, law firms, HVAC companies, real estate teams, lose the same conversions at the phone or the booking form. The underlying leaks are nearly identical, just wearing different names.",
  },
  {
    q: "What's the single fastest fix on this list?",
    a: (
      <>
        Answering your phone. Turning on 24/7{" "}
        <Link href="/solutions/ai-phone-answering" className={link}>
          call answering
        </Link>{" "}
        closes a leak that's often costing more than any single website fix, and it can be live within days instead of weeks.
      </>
    ),
  },
  {
    q: "How do I know if positioning is the real problem instead of a page-level issue?",
    a: "If you've already fixed speed, checkout, and mobile, and conversion still hasn't moved much, the issue is usually one level up. Ask a handful of real customers why they chose you over an alternative, and see whether your homepage actually says that back to a new visitor.",
  },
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
        url="https://callacy.com/blog/7-common-cro-mistakes-silently-killing-your-sales"
        title="7 Common CRO Mistakes That Are Silently Killing Your Sales"
      />
    </div>
  );
}

function CTABox({ children, buttonText }: { children: ReactNode; buttonText: string }) {
  return (
    <div className="not-prose my-8 rounded-2xl border border-red-500/25 bg-red-600 px-6 py-6 text-center text-white shadow-lg shadow-red-900/10">
      <p className="text-lg font-semibold leading-relaxed mb-4">{children}</p>
      <Link href="/" className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2.5 text-sm font-bold text-red-700 hover:bg-red-50 transition-colors">
        {buttonText}
      </Link>
    </div>
  );
}

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[18px] leading-relaxed text-gray-700 dark:text-gray-300";
const ul = "mb-6 space-y-2";
const li = "flex gap-3 text-[16.5px] leading-relaxed text-gray-700 dark:text-gray-300";
const bullet = <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />;
const th = "text-left p-4 text-[14px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

export default function SevenCommonCROMistakesSilentlyKillingYourSales() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "7 CRO Mistakes Hurting Your Conversions & How to Fix Them",
    description:
      "Fix the silent CRO mistakes hurting your site's bottom line. Learn practical, high-impact fixes to stop losing customers and grow sales.",
    canonical: "https://callacy.com/blog/7-common-cro-mistakes-silently-killing-your-sales",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["BlogPosting", "Product"],
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": "https://callacy.com/blog/7-common-cro-mistakes-silently-killing-your-sales",
            },
            name: "7 Common CRO Mistakes That Are Silently Killing Your Sales (And How to Fix Them)",
            headline: "7 Common CRO Mistakes That Are Silently Killing Your Sales (And How to Fix Them)",
            description:
              "Fix the silent CRO mistakes hurting your site's bottom line. Learn practical, high-impact fixes to stop losing customers and grow sales.",
            image: "https://callacy.com/BlogPictures/7-common-cro-mistakes-silently-killing-your-sales.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: {
              "@type": "Organization",
              name: "Callacy",
              logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" },
            },
            datePublished: "2026-08-04",
            dateModified: "2026-08-04",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.6",
              reviewCount: "266",
              bestRating: "5",
              worstRating: "1",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              ["Why is my store or business getting traffic but not enough sales?", "It's almost always a conversion problem, not a traffic problem. The usual leaks are unclear positioning, slow load speed, weak product pages, checkout friction, no follow-up, a poor mobile experience, and missed calls that never get tracked."],
              ["What's the most overlooked conversion channel?", "The phone. A missed call is the same lost conversion as an abandoned cart, but almost no CRO guide tracks it, since most CRO content is written by companies selling website-only tools."],
              ["How fast should my site load?", "Aim for under about three seconds, especially on mobile. Shoppers and callers both lose patience past that point."],
              ["Do I need a full CRO agency to fix these seven mistakes?", "No. Most of these are fixable in-house with focused effort, especially the checkout, mobile, and phone-answering leaks."],
              ["Why do shoppers abandon carts or leave forms unfinished?", "Unexpected costs revealed late in the process are consistently cited as the single biggest reason, alongside forced account creation and overly long checkout flows."],
              ["How do I know if missed calls are actually costing me sales?", "Check whether calls ever go to voicemail during busy hours, evenings, or weekends. If the answer is yes, that's a measurable leak."],
              ["Should I fix all seven mistakes at once?", "No. Prioritize the leak closest to the actual sale first, usually checkout or phone answering. Fix it, measure the impact, then move to the next one."],
              ["Does this apply to service businesses, or only online stores?", "Both. Ecommerce stores lose sales at checkout. Service businesses lose the same conversions at the phone or the booking form."],
              ["What's the single fastest fix on this list?", "Answering your phone. Turning on 24/7 call answering closes a leak that's often costing more than any single website fix."],
              ["How do I know if positioning is the real problem instead of a page-level issue?", "If you've already fixed speed, checkout, and mobile and conversion still hasn't moved, the issue is usually one level up, in positioning."],
            ].map(([q, a]) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/7-common-cro-mistakes-silently-killing-your-sales.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/7-common-cro-mistakes-silently-killing-your-sales.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero
          category="Conversion Optimization"
          categoryIcon={<TrendingUp className="w-3.5 h-3.5" />}
          title="7 Common CRO Mistakes That Are Silently Killing Your Sales (And How to Fix Them)"
          deck="Fix the silent CRO mistakes hurting your site's bottom line. Learn practical, high-impact fixes to stop losing customers and grow sales."
          datePublished="2026-08-04"
          image={{
            src: "/BlogPictures/7-common-cro-mistakes-silently-killing-your-sales.webp",
            alt: "Common CRO mistakes silently reducing a business's conversions and sales",
            title: "7 Common CRO Mistakes Killing Your Sales",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">

            <section className="max-w-none">
              <h2 id="introduction" className={h2}>Introduction</h2>
              <p className={p}>Getting traffic but not enough sales usually isn't a marketing problem. It's a handful of fixable conversion leaks quietly draining revenue before anyone checks out. They show up the same way for a Shopify store in Austin as they do for a dental office in Miami. Here are the 7 that show up most often, and exactly how to close each one.</p>

              <div className="not-prose my-8 rounded-2xl border border-red-500/20 bg-red-50 dark:bg-red-950/20 p-6">
                <p className="text-[17px] leading-relaxed text-gray-800 dark:text-gray-200">
                  <strong>TL;DR:</strong> Most small businesses losing sales don't have a traffic problem. They have a handful of quiet conversion leaks. An unclear value proposition, a slow mobile experience, checkout friction, no follow-up. And one channel almost every CRO guide skips entirely: the phone. This guide covers all 7, with the fix for each one and the reason they stay invisible for months before anyone notices the revenue slipping through.
                </p>
              </div>

              <h2 className={h2}>Key Takeaways</h2>
              <ul className={ul}>
                <li className={li}>{bullet}<span>Most stores and service businesses convert somewhere between 1.7% and 5% of visitors. The gap between average and strong performance usually comes from a few specific, fixable leaks, not a total redesign.</span></li>
                <li className={li}>{bullet}<span>Positioning problems cost more than page-level problems, and almost no guide covers this because it's harder to demo than a button color test.</span></li>
                <li className={li}>{bullet}<span>Checkout and lead-form friction is one of the most expensive leaks. It happens closest to the sale, after you've already paid to get the visitor there.</span></li>
                <li className={li}>{bullet}<span>Most CRO advice stops at the website and completely ignores the phone, even though a missed call is the same lost conversion as an abandoned cart.</span></li>
                <li className={li}>{bullet}<span>Fixing everything at once is a common mistake in itself. Change one thing, measure it, then move to the next.</span></li>
              </ul>

              <h2 id="comparison" className={h2}>Quick Comparison: The 7 Leaks at a Glance</h2>
              <div className="not-prose overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] mb-6">
                <table className="w-full min-w-[860px] border-collapse">
                  <thead>
                    <tr>
                      <th className={th}>Mistake</th>
                      <th className={th}>Where It Shows Up</th>
                      <th className={th}>Fastest Fix</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leakRows.map((row) => (
                      <tr key={row[0]}>
                        <td className={tdFirst}>{row[0]}</td>
                        <td className={td}>{row[1]}</td>
                        <td className={td}>{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h2 id="what-is-cro" className={h2}>What Is Conversion Rate Optimization?</h2>
              <p className={p}>Conversion rate optimization is the process of turning more of the visitors and callers you already have into paying customers, without spending more on ads. The formula is simple: conversions divided by total visitors, multiplied by 100. Our guide on the <Link href="/blog/what-is-the-best-ai-answering-service" className={link}>best AI answering service</Link> covers where phone conversions fit into that same math for U.S. service businesses specifically.</p>
              <p className={p}>What trips people up is assuming CRO means changing a button color or running one A/B test. It's bigger than that. Real CRO spans the full journey, from the first impression on your homepage to the follow-up email after someone leaves without buying. It's also not about squeezing a conversion out of a visitor at any cost. Tricking someone into a sign-up might spike a number for a week, but it burns trust and hurts retention. That costs more than it earns. Our full breakdown of <Link href="/blog/conversion-rate-optimization" className={link}>conversion rate optimization</Link> covers the formulas, benchmarks, and testing process in more depth if you want to go further than this guide.</p>

              <h2 id="traffic-vs-conversion" className={h2}>What's the Difference Between a Traffic Problem and a Conversion Problem?</h2>
              <p className={p}>A traffic problem means not enough people are finding your site or calling your business in the first place. A conversion problem means people are already arriving, and something along the way is stopping them from buying. Most businesses assume they have a traffic problem when they actually have a conversion problem. The dashboard for traffic is easy to check, but the dashboard for conversion leaks usually doesn't exist. Sessions climbing while sales stay flat is the clearest sign the real issue is what happens after the click, not before it.</p>
              <p className={p}>A simple way to tell the difference: if your traffic has grown over the last few months but your sales or booked appointments haven't grown with it, you don't need more visitors. You need to find out where the ones you already have are getting stuck.</p>

              <h2 id="invisible" className={h2}>Why These Mistakes Stay Invisible for So Long</h2>
              <p className={p}>Revenue leaks are rarely dramatic. A broken payment page gets noticed immediately. A slightly confusing product description or a missed call after hours does not. That's exactly why it survives for months, sometimes years, without anyone catching it. The dashboard often still looks healthy while this happens. Traffic is growing. Ad clicks are up. Impressions look strong. Underneath that, a percentage of visitors are quietly leaving at the same friction point every single day, and nobody sees the pattern because nobody is looking at the full journey, only the top of it.</p>
              <p className={p}>This is also why so many businesses respond to flat sales by increasing ad spend instead of fixing the leak. More traffic into a broken funnel just means paying more to lose more at the same point. Our guide on <Link href="/blog/inbound-call-handling-strategies-better-customer-service" className={link}>inbound call handling strategies</Link> covers how this exact pattern plays out for U.S. businesses that rely on phone bookings.</p>

              <h2 id="mistakes" className={h2}>The 7 Mistakes Quietly Killing Your Sales</h2>
              <p className={p}>Here's what actually causes this, why it's easy to miss, and exactly how to fix each one.</p>

              <h3 className={h3}>1. An Unclear Value Proposition Above the Fold</h3>
              <p className={p}><strong className="text-black dark:text-white">What it looks like:</strong> A visitor lands on your homepage and has to guess what you actually do, who it's for, or why it matters within the first few seconds.</p>
              <p className={p}><strong className="text-black dark:text-white">Why it costs you:</strong> Most businesses assume visitors already understand their value. They don't. When the first screen fails to explain what you offer and why it's different, people leave before they ever scroll far enough to find out.</p>
              <p className={p}><strong className="text-black dark:text-white">The part most guides skip:</strong> A site can have flawless design and still convert poorly if the messaging talks about features instead of outcomes. Positioning problems don't show up as an obvious bug. They show up as a slow, steady decline that a five-minute headline tweak rarely fixes on its own.</p>
              <p className={p}><strong className="text-black dark:text-white">The fix:</strong> Rewrite your homepage headline around the specific outcome your customer wants, not a generic description of your product or service. Put your clearest call to action above the fold, where nobody has to scroll to find it.</p>
              <p className={p}><strong className="text-black dark:text-white">Do this in the next 15 minutes:</strong> Read your homepage headline out loud. If it doesn't answer "what do you do and why should I care" in one sentence, rewrite it before you touch anything else on the page.</p>

              <h3 className={h3}>2. Slow Load Speed, Especially on Mobile</h3>
              <p className={p}><strong className="text-black dark:text-white">What it looks like:</strong> Your homepage or product page takes more than a few seconds to load, especially on a phone over mobile data.</p>
              <p className={p}><strong className="text-black dark:text-white">Why it costs you:</strong> Shoppers and callers alike bail on pages that feel slow. Even small speed improvements have been shown to lift conversion measurably. Every additional second is a chance for someone to give up and go elsewhere.</p>
              <p className={p}><strong className="text-black dark:text-white">The part most guides skip:</strong> Speed problems compound with everything else on this list. A slow page makes an already unclear value proposition feel even less trustworthy, because a business that can't get the basics right doesn't inspire confidence in anything else on the page.</p>
              <p className={p}><strong className="text-black dark:text-white">The fix:</strong> Compress your largest images, remove apps or scripts you're no longer using, and pick a lightweight theme instead of a heavy, feature-stacked one.</p>
              <p className={p}><strong className="text-black dark:text-white">Do this in the next 15 minutes:</strong> Run your homepage and your top product or service page through a free page speed tool. Then compress the three largest images it flags.</p>

              <h3 className={h3}>3. Weak Product or Service Pages With No Trust Signals</h3>
              <p className={p}><strong className="text-black dark:text-white">What it looks like:</strong> Thin descriptions, one or two photos, and no answers to the questions a buyer actually has before they commit.</p>
              <p className={p}><strong className="text-black dark:text-white">Why it costs you:</strong> The product or service page is where the buying decision is actually made. Vague claims like "premium quality" or "trusted service" say nothing. A visitor who has to guess usually leaves instead of guessing wrong.</p>
              <p className={p}><strong className="text-black dark:text-white">The part most guides skip:</strong> A first-time visitor doesn't know you yet. Without reviews, a clear guarantee, or visible contact information, the safer choice for them is simply not to buy, even if your product or service is genuinely excellent.</p>
              <p className={p}><strong className="text-black dark:text-white">The fix:</strong> Add real photos, not stock images. Answer the three questions customers ask you most often, directly on the page. Put a review or testimonial near the buy button or booking form, not buried on a separate page.</p>
              <p className={p}><strong className="text-black dark:text-white">Do this today:</strong> Pick your best-selling product or most-requested service. Add the three questions customers email or call you about most, answered directly on that page.</p>

              <h3 className={h3}>4. Checkout or Lead-Form Friction</h3>
              <p className={p}><strong className="text-black dark:text-white">What it looks like:</strong> Long forms, forced account creation, unclear pricing that only appears at the last step, or too many fields for what should be a simple action.</p>
              <p className={p}><strong className="text-black dark:text-white">Why it costs you:</strong> This is the most expensive leak on the list, because it happens closest to the sale, right after you've already paid to get that visitor there. Documented cart abandonment averages around 70%. Unexpected costs revealed late are consistently the single biggest reason people abandon.</p>
              <p className={p}><strong className="text-black dark:text-white">The part most guides skip:</strong> Losing someone at checkout costs more than losing them earlier in the journey. Most businesses treat every drop-off point equally instead of prioritizing the ones closest to the sale.</p>
              <p className={p}><strong className="text-black dark:text-white">The fix:</strong> Show shipping or pricing early, not at the final step. Cut form fields down to what you genuinely need. Enable guest checkout and accelerated payment options instead of forcing an account first.</p>

              <CTABox buttonText="Start Your Free Trial">
                Every checkout you streamline keeps a sale you already paid to earn. Callacy closes the same kind of leak on the phone, answering every call, qualifying the lead, and booking the appointment before the caller has a reason to hang up.
              </CTABox>

              <h3 className={h3}>5. No Follow-Up After the First Visit</h3>
              <p className={p}><strong className="text-black dark:text-white">What it looks like:</strong> No email or SMS capture, no welcome sequence, and no abandoned-cart or abandoned-form reminder. Traffic comes in and simply disappears.</p>
              <p className={p}><strong className="text-black dark:text-white">Why it costs you:</strong> Most first-time visitors will not buy on visit one. Without a way to bring them back, you pay to reach them once and then lose them permanently. That quietly raises your real cost per customer.</p>
              <p className={p}><strong className="text-black dark:text-white">The part most guides skip:</strong> Businesses often blame the ad platform or the audience targeting for weak results. The actual issue is usually that nobody ever followed up with the people who almost converted the first time.</p>
              <p className={p}><strong className="text-black dark:text-white">The fix:</strong> Offer something worth an email address, then turn on a simple welcome sequence and a single abandoned-cart or abandoned-form email. One well-timed reminder is often the highest-return automation you can turn on in an afternoon. Our guide on <Link href="/blog/can-ai-send-quotes-invoices-automatically-small-business" className={link}>automated email</Link> covers how this same follow-up logic extends to quotes and invoices for service businesses.</p>
              <p className={p}><strong className="text-black dark:text-white">Do this today:</strong> Turn on one single abandoned-cart or abandoned-form email. It's usually a one-hour setup, and it's consistently one of the highest-return fixes on this entire list.</p>

              <h3 className={h3}>6. Mobile Treated as an Afterthought</h3>
              <p className={p}><strong className="text-black dark:text-white">What it looks like:</strong> Tiny buttons, text that needs pinching to read, and a checkout or contact form that was clearly designed on a desktop screen first.</p>
              <p className={p}><strong className="text-black dark:text-white">Why it costs you:</strong> The majority of traffic for most businesses now comes from phones. A site or booking flow that was built for desktop and only loosely adapted for mobile is leaking your largest audience by default.</p>
              <p className={p}><strong className="text-black dark:text-white">The part most guides skip:</strong> Mobile isn't a smaller version of desktop. It's a genuinely different experience, with different thumb zones, different scroll behavior, and far less patience for friction. Treating it as a shrunk-down copy of the desktop site is where most of the damage happens.</p>
              <p className={p}><strong className="text-black dark:text-white">The fix:</strong> Buy something from your own store, or book an appointment through your own site, on your own phone, right now. Whatever annoys you in that process is exactly what to fix first. Our guide on <Link href="/blog/best-ai-scheduling-assistants" className={link}>AI scheduling assistants</Link> covers what a genuinely mobile-friendly booking flow should look like end to end.</p>
              <p className={p}><strong className="text-black dark:text-white">Do this today:</strong> Time how long it takes to complete a purchase or booking on your own site, using only your phone, one thumb, on a normal data connection, not office WiFi. Whatever step made you hesitate is where a real customer hesitates too.</p>

              <h3 className={h3}>7. The Phone Channel Nobody Tracks</h3>
              <p className={p}><strong className="text-black dark:text-white">What it looks like:</strong> A missed call during a busy shift, after hours, or over a weekend that never shows up on any conversion dashboard, because nothing is tracking it in the first place.</p>
              <p className={p}><strong className="text-black dark:text-white">Why it costs you:</strong> A missed call is the same lost conversion as an abandoned cart. The difference is that an abandoned cart at least shows up in an analytics report. A missed call usually vanishes without a trace, which is exactly why almost no CRO guide mentions it.</p>
              <p className={p}><strong className="text-black dark:text-white">The part most guides skip:</strong> This is the gap in nearly every CRO article written today. Most CRO content gets produced by companies selling website tools, which explains why it repeats the same page-level tactics and skips the harder, less demo-friendly problem of phone conversions entirely. For dental offices, HVAC companies, law firms, real estate teams, and any business where calls are how customers actually convert, a CRO strategy that stops at the website is incomplete by definition.</p>
              <p className={p}><strong className="text-black dark:text-white">The fix:</strong> Check whether calls ever go to voicemail during busy hours, evenings, or weekends. If they do, that's a measurable, fixable leak, the same way a broken checkout button would be. An <Link href="/solutions/ai-receptionist" className={link}>AI receptionist</Link> that answers every call, qualifies the lead, and books the appointment live closes this gap without adding headcount. Our guide on <Link href="/blog/phone-answering-mistakes-small-businesses" className={link}>common phone-answering mistakes</Link> small businesses make covers the most common ways this channel quietly breaks down.</p>
              <p className={p}><strong className="text-black dark:text-white">Do this right now:</strong> Call your own business number during a normal busy hour, from your own cell phone. If it rings out or drops to voicemail, you just experienced exactly what a paying customer experienced sometime this week.</p>
              <p className={p}>Here's why this leak costs more than it looks like it does. A caller who reaches voicemail rarely calls back. Unlike a shopper who abandons a cart and might still see a retargeting ad later, a missed call usually just becomes a booking with whichever competitor picked up next. There is no retargeting for a phone call nobody answered.</p>

              <h2 id="prioritize" className={h2}>How to Decide Which Mistake to Fix First</h2>
              <p className={p}>With limited time, fix the leak closest to the sale first, then work backward. Checkout and lead-form friction usually deserve the top spot, since every visitor lost there was already fully convinced enough to start the process.</p>
              <p className={p}>Mobile experience and <Link href="/solutions/ai-phone-answering" className={link}>phone answering</Link> come next, since both affect the majority of your traffic and calls by default. Positioning, product pages, speed, and follow-up round out the list. All still worth fixing, just slightly further from the moment of decision.</p>
              <p className={p}>Our deeper guide on <Link href="/blog/conversion-rate-optimization" className={link}>conversion rate optimization</Link> covers a simple scoring framework, potential, importance, and ease, that helps prioritize beyond just this list if you're working through a longer backlog of fixes.</p>

              <h2 id="testing" className={h2}>The Three Ways to Test a Fix, in Plain English</h2>
              <p className={p}>Not every change needs the same testing method, and picking the wrong one wastes time and traffic.</p>
              <ul className={ul}>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">A/B testing</strong> compares one variable at a time, like two different headlines shown to different visitors. It's the easiest to run and the easiest to understand, which makes it the right starting point for most small and mid-size businesses.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Split testing</strong> compares two entirely different page designs against each other, usually on separate URLs. It's useful when you want to test a full redesign rather than a single element.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Multivariate testing</strong> tests several elements at once, like headline, image, and call-to-action combinations together. It produces richer insight but needs significantly more traffic to reach a reliable result. Smaller sites usually get more value sticking to simple A/B tests instead.</span></li>
              </ul>
              <p className={p}>Whichever method you use, the same rule applies. Run it long enough to reach a real result. A "winner" declared after two or three days on a low-traffic page is usually just noise, not an actual finding.</p>

              <h2 id="tools" className={h2}>Tools You Actually Need (and the Ones You Probably Don't)</h2>
              <p className={p}>CRO tools fall into a few categories, and most businesses only need one or two of them, not the whole stack.</p>
              <ul className={ul}>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Behavior analytics</strong> like heatmaps and session recordings show how visitors actually move through your pages. That's often very different from how you assume they do.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">A testing platform</strong> lets you run A/B or split tests and tells you when a result is statistically meaningful, instead of just eyeballing a spreadsheet.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Basic funnel analytics</strong> shows where visitors enter, where they drop, and where they convert. This is the minimum you need to even find these seven leaks in the first place.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Call tracking</strong> is the tool almost nobody has installed, despite it covering an entire conversion channel on its own. Without it, the phone-answering leak stays invisible indefinitely, the same way it did before anyone started tracking cart abandonment either. Our guide on <Link href="/blog/inbound-calls-explained" className={link}>call transcripts</Link> explains how transcripts and call logs give you exactly this visibility without adding a separate analytics tool.</span></li>
              </ul>
              <p className={p}>A small business with modest traffic usually gets more value from one solid analytics tool, one call-tracking setup, and a handful of direct customer conversations than from five overlapping platforms nobody has time to actually review.</p>

              <h2 id="industries" className={h2}>Where This Hits Hardest, by Industry and Region</h2>
              <p className={p}><Link href="/industries/tradies" className={link}>Home services businesses</Link>, <Link href="/industries/hvac" className={link}>HVAC companies</Link>, <Link href="/industries/plumbing" className={link}>plumbers</Link>, and <Link href="/industries/electrician" className={link}>electricians</Link> lose an outsized share of revenue to the phone-channel mistake specifically. Most of their highest-intent calls come in during job hours, when nobody is free to answer. Our guides on <Link href="/blog/hvac-companies-ai-receptionist-never-miss-call" className={link}>HVAC companies never missing a call</Link> and <Link href="/blog/automate-plumbing-answering-service-emergency-calls" className={link}>automating a plumbing answering service</Link> cover this specific version of the problem.</p>
              <p className={p}><Link href="/industries/medical-clinic" className={link}>Healthcare practices</Link>, <Link href="/industries/dental" className={link}>dental offices</Link> especially, see the same pattern with patient calls. A missed call during a packed morning schedule often means that the patient books with the next practice on the list instead of calling back. Our guide on <Link href="/blog/best-ai-receptionist-dental-clinics" className={link}>AI receptionists for dental clinics</Link> covers this directly.</p>
              <p className={p}><Link href="/industries/law-firm" className={link}>Law firms</Link> and <Link href="/industries/real-estate" className={link}>real estate</Link> teams feel checkout-equivalent friction differently, since their "checkout" is often a phone call or a contact form rather than a cart. Our guides on <Link href="/blog/best-ai-receptionist-for-law-firms" className={link}>AI receptionists for law firms</Link> and <Link href="/blog/ai-receptionist-real-estate-business" className={link}>AI receptionists for real estate</Link> cover how this plays out for appointment-driven businesses specifically.</p>
              <p className={p}>Whether a business operates in Texas, California, Florida, New York, or anywhere else across the country, these seven mistakes show up the same way regardless of region. What changes is how expensive each one is, based on average deal size and how urgent a typical inquiry tends to be.</p>
              <p className={p}>Retail and hospitality businesses, salons, restaurants, and auto shops see the phone-channel leak just as often as home services. This is especially true during peak hours, when the front desk or the kitchen makes answering the phone genuinely impossible without help. Our guide on <Link href="/blog/how-to-set-up-ai-call-center" className={link}>setting up multilingual call handling</Link> covers a related leak for U.S. businesses serving Spanish-speaking customers specifically.</p>
              <p className={p}><Link href="/industries/insurance" className={link}>Insurance agencies</Link> and other appointment-driven professional services face a version of checkout friction that looks different but costs the same. A caller with a real, urgent need reaches a queue, a voicemail, or a confusing phone tree instead of a clear next step. Our guide on the <Link href="/blog/best-ai-receptionist-small-business-in-2026" className={link}>best AI receptionist for small business</Link> compares the platforms built to close this specific gap.</p>

              <h2 id="common-mistakes" className={h2}>Common Mistakes When Trying to Fix These</h2>
              <ul className={ul}>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Chasing more traffic instead of fixing the leak.</strong> Sending more visitors into a checkout that already loses 70% of them just means paying more to lose more.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Changing everything at once.</strong> If you fix five things in the same week, you'll never know which change actually mattered. Change one, measure it, then move to the next.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Copying a competitor's site without their data behind it.</strong> A layout that works for a brand with years of trust and budget behind it won't automatically work for a newer business without that same foundation.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Ignoring analytics on the moments that matter.</strong> Without tracking on add-to-cart, checkout steps, and call outcomes, you're guessing where the leak actually is instead of knowing.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Treating CRO as a one-time project.</strong> A single redesign or one A/B test is not CRO. It's an ongoing process of measuring, testing, and improving, the same way maintenance never really finishes on any part of a business.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Fixing the website while ignoring the phone entirely.</strong> A business can spend months improving page speed and checkout flow and still leave the same percentage of revenue leaking out through unanswered calls, because nobody considered the phone part of the funnel at all.</span></li>
                <li className={li}>{bullet}<span><strong className="text-black dark:text-white">Assuming a low conversion rate is purely a website problem.</strong> Sometimes the real issue is pricing clarity, weak positioning, or a crowded market. No amount of page-level testing fixes a business-level problem on its own.</span></li>
              </ul>

              <CTABox buttonText="See Callacy in Action">
                If your phone is part of that leak, it doesn't have to stay that way. Callacy answers 24/7, qualifies every caller, and books the appointment before they ever have a reason to call a competitor instead.
              </CTABox>

              <h2 id="example" className={h2}>A Realistic Example of All Seven Leaks Together</h2>
              <p className={p}>A <Link href="/blog/how-to-choose-the-best-ai-receptionist-for-home-services" className={link}>home services business</Link> runs steady ad spend and gets a healthy stream of visitors and calls every month. Sales, though, have stayed flat for two quarters, despite the marketing team pointing to rising click-through rates as proof the campaigns are working.</p>
              <p className={p}>A closer look tells a different story. The homepage headline talks about "quality craftsmanship" instead of the actual problem customers are searching to solve. The mobile site takes nearly five seconds to load on a normal connection. The contact form asks for eleven fields before someone can even request a quote. There's no follow-up email for the visitors who leave without filling it out. And the office phone, checked only twice, shows fourteen missed calls in the last two weeks alone, all during business hours.</p>
              <p className={p}>None of these individually look catastrophic. Together, they explain the flat sales far better than the ad campaign ever could. Fixing the headline and the form took an afternoon. Turning on call answering took a few days to set up properly. Two months later, the same ad spend and the same traffic were converting noticeably more, because the leaks, not the marketing, were the actual problem the whole time.</p>

              <h2 id="numbers" className={h2}>What Fixing These Actually Looks Like, in Numbers</h2>
              <p className={p}>Here's an illustrative example to show the math, not a guaranteed result for any specific business. A business gets 8,000 visits a month and converts at 1.2%, about 96 sales or bookings.</p>
              <p className={p}>Plug the checkout friction and phone-answering leaks, and lift that to 1.9%, and the same traffic becomes roughly 152 sales. That's close to 60% more revenue with zero additional ad spend, purely from converting the traffic and calls that were already arriving.</p>
              <p className={p}>The reason this math works so well is that every fix compounds. A better headline keeps more people on the page long enough to reach the product section. A faster page keeps more of those people from bouncing before they see it. A cleaner checkout converts more of what's left. And an answered call closes a sale that would have gone to voicemail and then straight to a competitor.</p>

              <h2 id="audit" className={h2}>How to Audit Your Own Funnel This Week</h2>
              <h3 className={h3}>Step 1: Walk your own funnel like a stranger would</h3>
              <p className={p}>Visit your homepage, browse a product or service page, and try to book or buy, all on your phone, without any special knowledge of your own business.</p>
              <h3 className={h3}>Step 2: Time your own load speed</h3>
              <p className={p}>If your homepage or top page takes more than a few seconds to load on mobile data, that's your first fix, before anything else.</p>
              <h3 className={h3}>Step 3: Count your form fields</h3>
              <p className={p}>Open your checkout or your lead form and count every single field. Ask honestly which ones you could remove without losing anything you actually need.</p>
              <h3 className={h3}>Step 4: Check your calls, not just your clicks</h3>
              <p className={p}>Pull your call log for the last two weeks and count how many rang out or went to voicemail during business hours, evenings, or weekends. Most businesses have never looked at this number before.</p>
              <h3 className={h3}>Step 5: Pick one fix and ship it this week</h3>
              <p className={p}>Don't try to fix all seven mistakes at once. Pick the one closest to the sale, checkout, mobile, or the phone. Fix it, then measure the difference before moving to the next.</p>

              <h2 id="faq" className={h2}>Frequently Asked Questions</h2>
              <div className="not-prose space-y-3">
                {faqItems.map((item, index) => (
                  <div key={item.q} className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03]">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <span className="font-semibold text-black dark:text-white">{item.q}</span>
                      <ChevronDown className={`h-5 w-5 flex-shrink-0 text-gray-500 transition-transform ${openFaq === index ? "rotate-180" : ""}`} />
                    </button>
                    {openFaq === index && (
                      <div className="px-5 pb-5 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300">
                        {item.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <h2 id="bottom-line" className={h2}>The Bottom Line</h2>
              <p className={p}>Most conversion advice stops at the page: change the button, shorten the form, add a popup. Those things help, but they rarely explain the biggest gap between an average-performing business and a strong one. Fix your positioning, your speed, your product pages, your checkout, your follow-up, and your mobile experience. Then look at the channel almost nobody tracks. For a lot of businesses, the biggest leak isn't on the website at all. It's the phone ringing with nobody there to answer it. Pick one leak from this list, fix it this week, and measure what changes before moving to the next.</p>

              <CTABox buttonText="Start Your Free Trial">
                Every missed call is a conversion you already paid for. Callacy answers 24/7, qualifies the lead, and books the appointment live, so small businesses stop losing sales to a phone nobody picked up.
              </CTABox>
            </section>
          </article>
          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
