import { useEffect, useState, useRef } from "react";
import { AlertTriangle, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import BlogHero from "@/components/blog/BlogHero";
import { useTocAutoScroll } from "@/components/blog/useTocAutoScroll";

const TOC_ITEMS = [
  { id: "key-takeaways", label: "Key Takeaways" },
  { id: "comparison", label: "Mistake vs Smart Move" },
  { id: "price", label: "Choosing on Price Alone" },
  { id: "pilot", label: "Skipping a Pilot" },
  { id: "compliance", label: "Ignoring Compliance" },
  { id: "coverage", label: "Leaving Coverage Unplanned" },
  { id: "contract", label: "Signing a Rigid Contract" },
  { id: "final", label: "Final Thoughts" },
  { id: "faq", label: "FAQs" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);
  const listRef = useTocAutoScroll(activeId);

  useEffect(() => {
    const elements = TOC_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 },
    );
    elements.forEach((element) => observer.observe(element));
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
    const element = document.getElementById(id);
    if (element) window.scrollTo({ top: element.getBoundingClientRect().top + window.scrollY - 100, behavior: "smooth" });
  };

  return (
    <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-24 self-start">
    <nav className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">Contents</div>
      <ol ref={listRef} className="max-h-[260px] overflow-y-auto overscroll-contain scroll-smooth flex flex-col gap-0.5 pr-1">
        {TOC_ITEMS.map(({ id, label }, index) => (
          <li key={id} data-toc-id={id}>
            <button onClick={() => scrollTo(id)} className={`flex items-start gap-2 w-full text-left px-2 py-1.5 rounded-md transition-colors hover:bg-red-500/5 ${activeId === id ? "bg-red-500/10" : ""}`}>
              <span className={`text-[10px] mt-0.5 tabular-nums ${activeId === id ? "text-red-600 dark:text-red-400" : "text-gray-400 dark:text-gray-600"}`}>{String(index + 1).padStart(2, "0")}</span>
              <span className={`text-[12.5px] leading-snug ${activeId === id ? "font-semibold text-black dark:text-white" : "text-gray-600 dark:text-gray-400"}`}>{label}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
    <BlogTrialCTA />
    <BlogShare url="https://callacy.com/blog/mistakes-to-avoid-customer-service-outsourcing" title="5 Big Mistakes to Avoid Before Outsourcing Customer Service" />
    </aside>
  );
}

const FAQ_ITEMS = [
  { q: "What's the single biggest mistake companies make when outsourcing customer service?", a: "Picking a vendor based on the lowest price without understanding what that price leaves out. It's the mistake that quietly causes most of the others." },
  { q: "How long should a customer service outsourcing pilot run?", a: "Most businesses see a clear picture within 30 to 60 days, assuming the pilot covers a real slice of call volume rather than a handful of test calls." },
  { q: "Which compliance certifications should I check before signing a contract?", a: "At minimum, ask for SOC 2 Type II. Add PCI DSS if payments are involved, HIPAA for healthcare data, and GDPR alignment if you serve customers in the EU." },
  { q: "Do I need 24/7 coverage if I'm a small business?", a: "Not necessarily. What matters is matching coverage to your actual call pattern. Pull your call logs before deciding; the data usually settles the question." },
  { q: "How do I avoid getting stuck in a bad outsourcing contract?", a: "Negotiate a shorter initial term, ask for volume flexibility, and get exit terms in writing before you sign, not after something goes wrong." },
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const p = "mb-4 text-[18px] leading-relaxed text-gray-700 dark:text-gray-300";
const link = "text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300";
const callout = "rounded-lg border-l-4 px-5 py-3 mb-4 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200";

export default function WhatToAvoidCustomerServiceOutsourcingCompany() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "5 Big Mistakes to Avoid Before Outsourcing Customer Service",
    description: "Outsourcing customer service can backfire fast. Here are 5 costly mistakes businesses make before signing a contract, and how to avoid every one of them.",
    canonical: "https://callacy.com/blog/mistakes-to-avoid-customer-service-outsourcing",
  });

  const schema = {
    "@context": "https://schema.org",
    "@type": ["BlogPosting", "Product"],
    mainEntityOfPage: { "@type": "WebPage", "@id": "https://callacy.com/blog/mistakes-to-avoid-customer-service-outsourcing" },
    name: "5 Big Mistakes to Avoid Before Outsourcing Customer Service",
    headline: "5 Big Mistakes to Avoid Before Outsourcing Customer Service",
    description: "Outsourcing customer service can backfire fast. Here are 5 costly mistakes businesses make before signing a contract, and how to avoid every one of them.",
    image: "https://callacy.com/BlogPictures/what-to-avoid-customer-service-outsourcing-company.webp",
    author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
    publisher: { "@type": "Organization", name: "Callacy", logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" } },
    datePublished: "2026-06-30",
    dateModified: "2026-07-11",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.4",
      reviewCount: "191",
      bestRating: "5",
      worstRating: "1",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/what-to-avoid-customer-service-outsourcing-company.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/what-to-avoid-customer-service-outsourcing-company.webp" />
      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero category="Outsourcing Mistakes" categoryIcon={<AlertTriangle className="w-3.5 h-3.5" />} title="5 Big Mistakes to Avoid Before Outsourcing Customer Service" deck="The costly vendor, compliance, coverage, and contract mistakes businesses should catch before outsourcing customer service." datePublished="2026-06-30" image={{ src: "/BlogPictures/what-to-avoid-customer-service-outsourcing-company.webp", alt: "Five mistakes to avoid before outsourcing customer service" }} />
        <nav className="hidden" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/" className="hover:text-red-600 transition-colors">Home</a></li><li>›</li>
            <li><a href="/blog" className="hover:text-red-600 transition-colors">Blog</a></li><li>›</li>
            <li className="text-black dark:text-white">Mistakes to Avoid Before Outsourcing</li>
          </ol>
        </nav>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0 max-w-4xl">
            <a href="/blog" className="flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">← Back to Blog</a>
            <div className="hidden"><AlertTriangle className="w-3.5 h-3.5" />Outsourcing Mistakes</div>
            <h1 className="hidden">5 Big Mistakes to Avoid Before Outsourcing Customer Service</h1>
            <img src="/BlogPictures/what-to-avoid-customer-service-outsourcing-company.webp" alt="Five mistakes to avoid before outsourcing customer service" className="hidden" />
            <div className="hidden">
              <span className="flex items-center gap-2"><span className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-[11px] font-semibold">C</span>By Callacy Team</span><span>•</span><span>Published on June 30, 2026</span><span>•</span><span>9 min read</span>
            </div>

            <p className={p}>A rushed outsourcing decision costs more than a bad hire ever could. One wrong vendor choice can mean missed calls, leaked customer data, or a contract you cannot exit for two years. Most of these problems trace back to a handful of avoidable mistakes made before the contract is even signed.</p>
            <div className={`${callout} border-rose-500 bg-rose-50 dark:bg-rose-950/20`}><strong>TL;DR:</strong> Businesses that outsource customer service without a plan usually make the same five mistakes: chasing the lowest price, skipping a trial run, ignoring compliance certifications, forgetting after-hours coverage, and signing rigid contracts. Each one is preventable if you know what to check before you sign.</div>
            <div className={`${callout} border-blue-500 bg-blue-50 dark:bg-blue-950/20`}><strong>Quick Answer:</strong> The five biggest mistakes to avoid before outsourcing customer service are picking a vendor on price alone, skipping a pilot phase, ignoring data security certifications, leaving after-hours coverage unplanned, and locking into a rigid long-term contract. Catching these early protects your budget, your data, and your customer experience.</div>

            <h2 id="key-takeaways" className={h2}>Key Takeaways</h2>
            <ul className="mb-6 list-disc pl-6 space-y-2 text-[17px] leading-relaxed text-gray-700 dark:text-gray-300">
              <li>The cheapest quote almost always hides costs that surface after month three.</li>
              <li>A 30 to 60 day pilot reveals more about a vendor than any sales pitch.</li>
              <li>Compliance certifications like SOC 2 or HIPAA are non-negotiable if you handle sensitive data.</li>
              <li>Call volume does not stop at 6 PM, and your coverage plan should not either.</li>
              <li>Flexible contract terms protect you far more than a low headline rate.</li>
            </ul>

            <h2 id="comparison" className={h2}>Quick Comparison: Mistake vs Smart Move</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-8">
              <table className="w-full border-collapse text-left"><thead className="bg-gray-50 dark:bg-white/5"><tr><th className="p-4 border-b dark:border-white/10">Common Mistake</th><th className="p-4 border-b dark:border-white/10">What to Do Instead</th></tr></thead>
                <tbody className="text-gray-700 dark:text-gray-300">
                  {[["Choosing the lowest quote without a cost breakdown", "Compare total cost of ownership, not just the rate card"], ["Signing a full contract with no trial period", "Run a 30 to 60 day pilot on real call volume first"], ["Skipping compliance checks", "Request SOC 2, PCI DSS, or HIPAA documentation upfront"], ["Covering business hours only", "Map coverage to your actual call pattern, including nights and weekends"], ["Agreeing to a rigid multi-year contract", "Negotiate scalable terms with a fair exit clause"]].map(([mistake, move]) => <tr key={mistake}><td className="p-4 border-b border-gray-100 dark:border-white/5 font-semibold">{mistake}</td><td className="p-4 border-b border-gray-100 dark:border-white/5">{move}</td></tr>)}
                </tbody>
              </table>
            </div>

            <p className={p}>Outsourcing customer service is meant to save money and free up your team. It only works out that way when the groundwork is done properly. Businesses that skip this step usually end up paying for the mistake twice: once in the outsourcing fee, and again when they fix the fallout. Below are the five mistakes that cause the most damage, and what smart companies do differently.</p>

            <h2 id="price" className={h2}>Mistake 1: Choosing a Vendor Based on Price Alone</h2>
            <p className={p}>A low per-minute rate looks great on a spreadsheet. It rarely stays that way once the contract starts.</p>
            <div className={`${callout} border-rose-500 bg-rose-50 dark:bg-rose-950/20`}><strong>What to avoid:</strong> Signing with whoever quotes the lowest number without asking how that price is achievable. Providers competing purely on cost often cut corners on training, pay agents less, and see attrition rates climb past 40% a year. New agents mean more mistakes, slower resolution times, and a customer experience that quietly gets worse every quarter.</div>
            <p className={p}>Cheap providers also tend to bundle in extra fees later: overage charges, <Link href="/blog/how-much-does-it-cost-to-outsource-customer-service" className={link}>setup costs</Link>, or premium rates for “urgent” support that should have been standard.</p>
            <div className={`${callout} border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20`}><strong>What good looks like:</strong> A transparent cost breakdown that shows exactly what is included: agent training hours, QA processes, technology fees, and any variable costs. Ask for the provider's average agent tenure and first-attempt resolution rate before comparing prices. A vendor 10–15% more expensive with lower turnover almost always costs less over a full year.</div>

            <h2 id="pilot" className={h2}>Mistake 2: Skipping a Trial or Pilot Phase</h2>
            <p className={p}>Sales calls and case studies tell you what a vendor wants you to hear. A pilot tells you what actually happens on your account.</p>
            <div className={`${callout} border-rose-500 bg-rose-50 dark:bg-rose-950/20`}><strong>What to avoid:</strong> Jumping straight into a 12 or 24-month contract based on a demo and a few reference calls. Some of the biggest issues, like scripts that don't match your brand voice, or agents unfamiliar with your product, only show up once real customers start calling.</div>
            <div className={`${callout} border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20`}><strong>What good looks like:</strong> A structured 30 to 60 day pilot covering a slice of your actual call volume before you commit long-term. Set clear success metrics upfront: response time, resolution rate, and customer satisfaction score. Review the results together with the provider and use them as the basis for the full agreement, not the sales deck.</div>

            <h2 id="compliance" className={h2}>Mistake 3: Ignoring Data Security and Compliance Certifications</h2>
            <p className={p}>Your customer service vendor will handle names, addresses, payment details, and <Link href="/industries/healthcare" className={link}>sometimes health</Link> or financial records. If their data practices are weak, that risk becomes yours.</p>
            <div className={`${callout} border-rose-500 bg-rose-50 dark:bg-rose-950/20`}><strong>What to avoid:</strong> Assuming every outsourcing company follows the same security standards. Many vendors talk about “enterprise-grade security” without any certification to back it up. A data breach traced back to your outsourced team still lands on your business, your customers, and your legal team.</div>
            <div className={`${callout} border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20`}><strong>What good looks like:</strong> Ask for documented proof of SOC 2 Type II, PCI DSS (if payments are involved), HIPAA compliance (for healthcare), or GDPR alignment (for EU customers) before signing anything. Find out how often they run third-party security audits and what their breach notification process looks like. If a provider cannot produce documentation quickly, treat that as a red flag, not a formality.</div>

            <h2 id="coverage" className={h2}>Mistake 4: Leaving After-Hours and Peak-Volume Coverage Unplanned</h2>
            <p className={p}>Customers do not stop needing support when your office closes. Businesses that outsource only their daytime hours often assume the rest is automatically handled. It usually isn't.</p>
            <div className={`${callout} border-rose-500 bg-rose-50 dark:bg-rose-950/20`}><strong>What to avoid:</strong> Signing a contract that covers “business hours” without checking what happens to calls, chats, and emails outside that window. The same gap shows up during peak seasons, product launches, or promotional campaigns, when volume spikes and undertrained overflow staff get pulled in without warning.</div>
            <div className={`${callout} border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20`}><strong>What good looks like:</strong> A coverage plan built around your real call data, not a generic template. If a meaningful share of your customers contact you after 6 PM or on weekends, that needs its own staffing plan, whether that's live agents, a hybrid model, or AI-assisted support that hands off complex issues to a human. Ask the vendor how they scale up during seasonal spikes and what advance notice they need.</div>

            <h2 id="contract" className={h2}>Mistake 5: Signing a Rigid, Long-Term Contract</h2>
            <p className={p}>The contract you sign on day one should not trap you two years later if your business changes.</p>
            <div className={`${callout} border-rose-500 bg-rose-50 dark:bg-rose-950/20`}><strong>What to avoid:</strong> Agreeing to a multi-year term with high minimum seat requirements, steep penalties for reducing volume, and no clear path to exit if performance drops. A startup that needs 3 agents in January can easily need 15 by June, or the opposite. A contract with no flexibility either overpays for unused capacity or underdelivers during growth.</div>
            <div className={`${callout} border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20`}><strong>What good looks like:</strong> Contracts with volume flexibility, a shorter initial term (6 to 12 months), and clearly defined performance benchmarks tied to renewal. Ask what happens if your call volume drops 40% or doubles overnight. A provider confident in their service should be comfortable putting reasonable exit terms in writing.</div>

            <h2 id="final" className={h2}>Final Thoughts</h2>
            <p className={p}>None of these five mistakes happen because a business is careless. They happen because outsourcing decisions get made under time pressure, usually while trying to solve a staffing problem that already hurts. The fix is not to slow everything down. It's to ask the right questions before the contract, not after the first bad quarter.</p>
            <p className={p}>A vendor that welcomes scrutiny on pricing, security, and contract terms is usually the one worth working with. A vendor that rushes you past those questions is telling you something too.</p>

            <h2 id="faq" className={h2}>FAQs</h2>
            <div className="border-t border-gray-200 dark:border-white/10">{FAQ_ITEMS.map((item, index) => <div key={item.q} className="border-b border-gray-200 dark:border-white/10"><button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="w-full flex items-center justify-between gap-4 py-5 text-left text-[16.5px] font-semibold text-black dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors">{item.q}<ChevronDown className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform ${openFaq === index ? "rotate-180" : ""}`} /></button>{openFaq === index && <p className="pb-5 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">{item.a}</p>}</div>)}</div>

            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20"><h3 className="text-2xl font-bold mb-3">Outsource smarter. Answer every call 24/7.</h3><a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105">Book a free demo →</a></div>
          </article>
          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
