import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown, DollarSign } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "takeaways", label: "Key Takeaways" },
  { id: "comparison", label: "Software Categories" },
  { id: "legacy", label: "Legacy Software Risk" },
  { id: "crm-question", label: "Do You Need a Bundled CRM?" },
  { id: "by-category", label: "Best Software by Category" },
  { id: "discipline", label: "Quote-to-Cash Discipline" },
  { id: "ai-role", label: "Where AI Actually Helps" },
  { id: "migration", label: "Migrating Without Data Loss" },
  { id: "phone-call", label: "Where the Phone Call Fits" },
  { id: "questions", label: "Questions Before You Buy" },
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
        url="https://callacy.com/blog/best-automated-quoting-software-small-business"
        title="Best Automated Quoting Software for Small Businesses in 2026"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Do I need a CRM to automate quotes for my small business?",
    a: "Not necessarily. Many small businesses are better served by a focused quoting and invoicing tool without a bundled CRM, especially if their sales cycle is short and a full CRM would go mostly unused.",
  },
  {
    q: "Is QuickBooks still a good choice for quoting in 2026?",
    a: "It can be, particularly for businesses already using it for accounting. Businesses upgrading from very old versions should plan carefully for data migration, since this is where most reported issues occur.",
  },
  {
    q: "What's the biggest mistake small businesses make when automating quotes?",
    a: "Automating a messy or inconsistent pricing process instead of cleaning it up first. Automation makes an unclear process faster, not more accurate, unless the underlying data and pricing rules are organised beforehand.",
  },
  {
    q: "Can AI actually replace the need for a human to build a quote?",
    a: "For routine, repeat quotes, largely yes. For complex or negotiated quotes, AI is better used to catch errors and speed up data entry than to replace the judgment involved in the final pricing decision.",
  },
];

const link = "text-primary hover:underline font-medium";

// Mixed string/JSX: the last entry carries an inline link, so it is built as an
// element. `link` must stay declared above this array — the JSX is evaluated
// when the module loads, and a later const would still be in the temporal dead
// zone at that point.
const TAKEAWAYS: ReactNode[] = [
  "Most small businesses do not need a bundled CRM. Buying one because it comes with the quoting software you want usually adds cost and complexity without adding value.",
  "The biggest risk for a small business is not choosing the wrong software. It is staying on outdated, custom built software with no real support path until it breaks at the worst possible time.",
  "Clean, consistent product and pricing data matter more than which software you pick. Automation makes a messy pricing process worse, not better, if the underlying data is not organised first.",
  "AI adds real value in small-business quoting by pulling details from messy requests and catching errors, not by replacing pricing decisions themselves.",
  <>
    If your <Link href="/blog/ai-automated-business-quotes" className={link}>quotes</Link> start with a phone call, how that call is handled affects your quoting accuracy just as much as the software downstream.
  </>,
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300";
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

export default function BestAutomatedQuotingSoftwareSmallBusiness() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Best Automated Quoting Software for Small Businesses",
    description:
      "A practical, no-fluff guide to choosing quoting software for small businesses, by category, with real migration risks and where AI actually helps.",
    canonical: "https://callacy.com/blog/best-automated-quoting-software-small-business",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["BlogPosting", "Product"],
            mainEntityOfPage: { "@type": "WebPage", "@id": "https://callacy.com/blog/best-automated-quoting-software-small-business" },
            name: "Best Automated Quoting Software for Small Businesses in 2026",
            headline: "Best Automated Quoting Software for Small Businesses in 2026",
            description:
              "A practical, no-fluff guide to choosing quoting software for small businesses, by category, with real migration risks and where AI actually helps.",
            image: "https://callacy.com/BlogPictures/best-automated-quoting-software-small-business.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: { "@type": "Organization", name: "Callacy", logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" } },
            datePublished: "2026-08-07",
            dateModified: "2026-08-08",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.2",
              reviewCount: "176",
              bestRating: "5",
              worstRating: "1",
            },
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/best-automated-quoting-software-small-business.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/best-automated-quoting-software-small-business.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero
          category="Automated Quoting"
          categoryIcon={<DollarSign className="w-3.5 h-3.5" />}
          title="Best Automated Quoting Software for Small Businesses in 2026"
          deck="A practical, no-fluff guide to choosing quoting software for small businesses, by category, with real migration risks and where AI actually helps."
          datePublished="2026-08-08"
          image={{
            src: "/BlogPictures/best-automated-quoting-software-small-business.webp",
            alt: "Small business owner comparing automated quoting software options",
            title: "Best Automated Quoting Software for Small Businesses",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              The <Link href="/solutions/automated-quoting" className={link}>best automated quoting software</Link> for most small businesses is the one that best matches your actual workflow, not the one with the longest feature list. A five person company that just needs <Link href="/blog/ai-automated-business-quotes" className={link}>quotes</Link>, purchase orders, and invoices does not need the same software as a SaaS company managing usage based billing and multi-year contracts. Zoho Invoice, QuickBooks, and QuoteWerks cover straightforward product and service quoting well. Jobber, Housecall Pro, and similar field service tools are better suited to trade businesses. Full CPQ platforms only make sense once your pricing has real complexity.
            </div>

            <h2 id="takeaways" className={h2}>Key Takeaways</h2>
            <ul className="mb-6 grid gap-3">
              {TAKEAWAYS.map((item, i) => (
                <li key={i} className="flex gap-3 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 id="comparison" className={h2}>Quick Comparison: Automated Quoting Software Categories</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Category</th>
                    <th className={th}>Best for</th>
                    <th className={th}>Includes CRM</th>
                    <th className={th}>Starting price range</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>All in one accounting + quoting (QuickBooks, Zoho Invoice, FreshBooks)</td><td className={td}>Small businesses wanting quotes, invoices, and books in one place</td><td className={td}>Optional or minimal</td><td className={td}>$15–$90/mo</td></tr>
                  <tr><td className={tdFirst}>Field service quoting (Jobber, Housecall Pro, QuoteWerks)</td><td className={td}>Trades and service businesses with scheduling needs</td><td className={td}>Often built-in</td><td className={td}>$50–$300/mo</td></tr>
                  <tr><td className={tdFirst}>Standalone quote generators</td><td className={td}>Lean teams that just need clean, fast quotes</td><td className={td}>No</td><td className={td}>Free–$50/mo</td></tr>
                  <tr><td className={tdFirst}>AI receptionist with automated quoting (<Link href="/" className={link}>Callacy</Link>)</td><td className={td}>Service businesses that want quotes, invoices, and appointments generated automatically from the call itself, not typed in afterward</td><td className={td}>Not on Starter; CRM integrations included from Professional plan up</td><td className={td}>$89/mo Starter (500 min) · $249/mo Professional (1,800 min) · Custom Enterprise · Pay-as-you-go at $0.25/min · 1 month free (capped 90 min)</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="legacy" className={h2}>When Legacy Quoting Software Becomes a Liability</h2>
            <p className={p}>A surprising number of small businesses are still running quoting and invoicing software that one employee built years ago, sometimes decades ago, in a tool that has not been actively maintained since. It works until the person who understands it retires or moves on, and every fix becomes a temporary patch instead of a real solution.</p>
            <p className={p}>This is a bigger risk than picking the wrong off the shelf software. A commercial tool has a support team, a public roadmap, and other customers hitting the same issues you are. A custom internal tool lacks that, and the business becomes entirely dependent on one person's availability and memory.</p>
            <p className={p}>If your current setup fits this description, the honest first question is not "which software is best." It is "how much longer can we realistically depend on this before it breaks in a way nobody can quickly fix?"</p>

            <h2 id="crm-question" className={h2}>Do You Actually Need a Bundled CRM?</h2>
            <p className={p}>A lot of quoting software gets sold as part of a larger <Link href="/solutions/ai-crm-platform" className={link}>CRM</Link> suite, and for many small businesses, that is more than they need. If your business already has a clear way to track customer relationships, or simply does not need one because your sales cycle is short and simple, paying for a CRM bundled into your quoting tool adds cost and onboarding complexity without delivering real value.</p>
            <p className={p}>The businesses that benefit from CRM-integrated quoting are the ones with longer sales cycles, multiple touchpoints per deal, or a sales team large enough that pipeline visibility genuinely matters. A five-person company doing straightforward quotes, purchase orders, and invoices is often better served by a focused tool that does those three things well, rather than a platform trying to be everything at once.</p>

            <h2 id="by-category" className={h2}>Best Software by Category</h2>

            <h3 className={h3}>All-in-One Accounting and Quoting</h3>
            <p className={p}>For small businesses that want quoting, invoicing, and basic bookkeeping in one place, this category covers the most ground without unnecessary complexity. QuickBooks remains a strong choice if your business is already anchored in the QuickBooks ecosystem, though businesses upgrading from very old versions should budget real time for data migration and testing before fully switching over. Zoho Invoice and FreshBooks are lighter, more modern alternatives that handle quotes and invoices cleanly without forcing a CRM on you, and both tend to be easier for a small team to onboard onto quickly.</p>

            <h3 className={h3}>Field-Service Quoting Software</h3>
            <p className={p}>Trades and service businesses, <Link href="/industries/hvac" className={link}>HVAC</Link>, <Link href="/industries/plumbing" className={link}>plumbing</Link>, landscaping, general contracting, are better served by field service specific platforms than generic accounting software. Jobber and Housecall Pro both combine scheduling, quoting, and invoicing into a single system, which matters when a quote needs to convert directly into a booked job. QuoteWerks is worth a look for businesses that specifically want a dedicated quoting and document tool without a full field-service platform wrapped around it. Newer entrants in this space have also gained traction, particularly in pricing and support responsiveness, which is worth weighing alongside feature lists when comparing options.</p>

            <h3 className={h3}>Standalone Quote Generators for Lean Teams</h3>
            <p className={p}>For very small operations or solo owners who mainly need to produce clean, professional looking quotes quickly, a lightweight standalone tool is often the fastest path. These tools typically skip invoicing, purchase orders, and CRM entirely, focusing on generating a quote, tracking whether it was viewed, and handling the accept or decline step. They are worth considering, especially when your business does not need the full weight of an accounting platform and just wants to remove friction from sending quotes.</p>

            <h3 className={h3}>Full CPQ Platforms</h3>
            <p className={p}>Configure, price, quote platforms built for larger or more complex businesses make sense once your pricing genuinely has interacting variables, tiered discounting, multi year contracts, or usage-based components. This is overkill for most small businesses, but worth knowing about as a next step if your business scales into that complexity, since migrating from a simple tool to a full CPQ platform later is a real project, not a quick switch.</p>

            <h2 id="discipline" className={h2}>Borrowing Enterprise Quote-to-Cash Discipline, Scaled Down</h2>
            <p className={p}>Large companies dealing with complex, negotiated contracts have developed a useful discipline around quoting that applies at a smaller scale as well, even when the tooling is much simpler.</p>

            <h3 className={h3}>Clean Up Your Product and Pricing List First</h3>
            <p className={p}>Automation only works as well as the data behind it. Before adopting any new quoting tool, consolidate your actual product or service list and the current pricing for each item into a single, clean source of truth. If two people on your team would quote the same job differently right now, that is a data problem to fix before you automate anything, not after.</p>

            <h3 className={h3}>Write Pricing Rules Down, Not Just in Someone's Head</h3>
            <p className={p}>Small businesses often carry pricing logic in one person's head rather than anywhere written down. Even a simple system, standard pricing that anyone can quote immediately, a flexible tier that allows some discretion, and an exception tier that requires a second sign-off, prevents pricing drift and keeps quotes consistent even as your team grows.</p>

            <h3 className={h3}>Treat the Quote as Data, Not Just a Document</h3>
            <p className={p}>The most common mistake small businesses make when adopting <Link href="/solutions/automated-quoting" className={link}>quoting software</Link> is treating the output as just a nicer looking PDF. The real value comes from the quote data flowing automatically into invoicing and bookkeeping once it is accepted, so nobody has to manually re-enter the same information into a separate system after the fact.</p>

            <h2 id="ai-role" className={h2}>Where AI Actually Helps Small Business Quoting</h2>
            <p className={p}>AI's real value in this space is narrower than the marketing around it suggests, and it is worth being clear-eyed about that before choosing a tool based on AI features alone.</p>
            <p className={p}><strong className="text-black dark:text-white">Extracting details from messy requests.</strong> When a quote request comes in through an email, a form, or a phone call rather than a clean, structured input, AI can pull out the relevant details, item, quantity, specifications, and populate the quote automatically instead of someone typing it in by hand.</p>
            <p className={p}><strong className="text-black dark:text-white">Catching pricing inconsistencies.</strong> AI can flag when a generated quote does not match your actual pricing rules, catching errors before they reach a customer rather than after.</p>
            <p className={p}><strong className="text-black dark:text-white">Speeding up quote generation for repeat business.</strong> For customers who repeatedly order similar items, AI can pre-fill a new quote based on prior orders, significantly reducing the time to produce a routine quote.</p>
            <p className={p}>What AI does not reliably do yet, despite some marketing claims, is make pricing strategy decisions for you or fully replace the judgment involved in a genuinely custom or negotiated quote. Treat AI as a tool that removes manual data entry and catches mistakes, not one that sets your prices.</p>

            <h2 id="migration" className={h2}>How to Migrate Without Losing Your Data</h2>
            <p className={p}>Switching quoting software is the moment small businesses most often lose historical records, whether that is old quotes, customer pricing history, or purchase order archives. A few steps reduce that risk significantly.</p>
            <p className={p}>Export everything from your current system in the most complete format available before you start the migration, even if the new software claims to handle direct import. Run the new system in parallel with the old one for at least one full billing cycle, rather than switching over all at once, so you catch discrepancies while you can still cross-check against the old system. Confirm specifically which historical data the new platform actually imports, and which you will need to keep in a separate archive, since many tools import current, active records more completely than historical ones.</p>

            <h2 id="phone-call" className={h2}>Where the Phone Call Fits Into Your Quoting Pipeline</h2>
            <p className={p}>For small businesses where quote requests often start with a phone call rather than a form, the software downstream is only as good as the information that call actually captures. A rushed or incomplete call means the quoting software, however good it is, starts from incomplete information.</p>
            <p className={p}>This is where automatically <Link href="/blog/can-ai-send-quotes-invoices-automatically-small-business" className={link}>generating quotes and invoices</Link> for small businesses becomes relevant beyond just the software itself. An AI receptionist that captures structured details directly during the call, service needed, quantity, timeline, location, feeds cleaner information into whatever quoting tool sits behind it, whether that is a simple standalone quote generator or a full field-service platform.</p>
            <p className={p}>Pairing accurate call intake with a properly connected <Link href="/blog/top-ai-powered-crm-small-businesses-2026" className={link}>CRM or quoting</Link> workflow closes the loop entirely, so information is entered only once, at the point of first contact, rather than being retyped at every subsequent stage.</p>

            <h2 id="questions" className={h2}>Questions to Ask Before You Buy</h2>
            <p className={p}><strong className="text-black dark:text-white">Does this actually match my workflow, or just look impressive in a demo?</strong> A platform with dozens of features you will never use adds onboarding time without adding value.</p>
            <p className={p}><strong className="text-black dark:text-white">What happens to my historical data during migration?</strong> Get a specific answer, not a general assurance that "import is easy."</p>
            <p className={p}><strong className="text-black dark:text-white">Do I need the CRM that is bundled with it, or am I paying for something I won't use?</strong> Confirm you can buy or use just the quoting and invoicing functionality if that is genuinely all you need.</p>
            <p className={p}><strong className="text-black dark:text-white">How is pricing structured as my team grows?</strong> Some tools price per user in a way that gets expensive quickly, while others scale more gently.</p>
            <p className={p}><strong className="text-black dark:text-white">Where does this tool fall short today, according to people who actually use it?</strong> Every platform has real limitations. If a vendor cannot name any, that is worth treating sceptically. If you are unsure whether your business is even ready for a dedicated tool or should fix your call handling first, this breakdown of ordinary <Link href="/blog/phone-answering-mistakes-small-businesses" className={link}>phone answering mistakes</Link> small businesses make is worth reading before you shop for software at all.</p>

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
            <p className={p}>The best automated quoting software for a small business is the one that matches the actual size and shape of your workflow, not the one with the most features on its pricing page. A focused tool without a bundled CRM often beats an all-in-one platform for a lean team, and clean pricing data matters more than which specific software you choose.</p>
            <p className={p}>Whatever you pick, make sure the information feeding it, especially from phone calls, is accurate from the start. Automation cannot fix bad data. It just moves it faster.</p>

            <div className="not-prose rounded-2xl border border-red-500/25 bg-red-600 text-white p-6 sm:p-8 mt-10 mb-4 shadow-lg shadow-red-900/10">
              <h3 className="text-2xl font-bold mb-3">Capture Better Quote Data From Every Call</h3>
              <p className="text-white/90 mb-5 leading-relaxed">
                Callacy captures job details accurately on every call, so your quoting software starts with clean information instead of a rushed note. Try Callacy free and see it in action on your next call.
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
