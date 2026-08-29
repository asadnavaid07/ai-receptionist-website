import { useEffect, useRef, useState } from "react";
import { ChevronDown, DollarSign } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "takeaways", label: "Key Takeaways" },
  { id: "comparison", label: "Ways to Automate Quotes" },
  { id: "two-problems", label: "Two Different Problems" },
  { id: "price-book", label: "Simple Service Businesses" },
  { id: "leads", label: "Finding Bigger Projects" },
  { id: "building-blocks", label: "Complex Products" },
  { id: "ai-role", label: "How AI Actually Fits In" },
  { id: "which-tool", label: "Which Tool Do You Need?" },
  { id: "phone-call", label: "Where the Phone Call Fits" },
  { id: "mistakes", label: "Common Mistakes" },
  { id: "roadmap", label: "A Practical Roadmap" },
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
        url="https://callacy.com/blog/ai-automated-business-quotes"
        title="How to Use AI Software to Set Up Business Automated Quotes"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Do I need CPQ software, or is a simple spreadsheet enough?",
    a: "It depends on how many variables affect your pricing. A handful of predictable variables can be handled with a well-built spreadsheet or template. Dozens of interacting variables usually justify using dedicated CPQ software.",
  },
  {
    q: "Can AI actually understand a messy, unstructured quote request?",
    a: "Yes, to a meaningful degree. AI can extract structured details like product type, quantity, and specifications from an email, form, or phone call and feed them directly into a quoting system, eliminating the need for manual data entry.",
  },
  {
    q: "What's the biggest reason automated quoting projects fail?",
    a: "Automating an already inconsistent process. If pricing logic and templates are not clearly defined first, automation just makes the same mistakes faster.",
  },
  {
    q: "How does phone-based quote capture fit into this?",
    a: "For businesses where quote requests start with a call, an AI receptionist that captures the right details during that call feeds cleaner data into the quoting system than a manually taken message would.",
  },
];

const TAKEAWAYS = [
  "Not every business has the same quoting problem. A contractor pricing a light fixture repair needs a simple, consistent formula, while an industrial equipment seller generating 12-page technical quotes needs a completely different system.",
  "Businesses that are stuck manually copying and editing old quotes usually have a template problem, not a technology problem. Fix the templates before you automate them.",
  "Full CPQ software makes sense for complex, configurable products. A no-code workflow builder or a simple pricing formula is often enough for straightforward service quotes.",
  "AI adds the most value at the edges of the process: pulling details from a customer's request, keeping specs updated automatically, and flagging inconsistencies before a quote goes out with an error.",
  "If most of your quote requests start with a phone call, the call itself is often the weakest link in the chain, not the quoting software.",
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300";
const link = "text-primary hover:underline font-medium";
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

export default function AIAutomatedBusinessQuotes() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "How to Set Up Automated Quotes With AI Software (2026)",
    description:
      "A practical guide to automating business quotes with AI, from simple flat-rate pricing to full CPQ systems, plus how phone-based intake fits into the process.",
    canonical: "https://callacy.com/blog/ai-automated-business-quotes",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["BlogPosting", "Product"],
            mainEntityOfPage: { "@type": "WebPage", "@id": "https://callacy.com/blog/ai-automated-business-quotes" },
            name: "How to Use AI Software to Set Up Business Automated Quotes",
            headline: "How to Use AI Software to Set Up Business Automated Quotes",
            description:
              "A practical guide to automating business quotes with AI, from simple flat-rate pricing to full CPQ systems, plus how phone-based intake fits into the process.",
            image: "https://callacy.com/BlogPictures/ai-automated-business-quotes.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: { "@type": "Organization", name: "Callacy", logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" } },
            datePublished: "2026-07-05",
            dateModified: "2026-07-05",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              reviewCount: "76",
              bestRating: "5",
              worstRating: "1",
            },
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/ai-automated-business-quotes.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/ai-automated-business-quotes.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero
          category="Automated Quoting"
          categoryIcon={<DollarSign className="w-3.5 h-3.5" />}
          title="How to Use AI Software to Set Up Business Automated Quotes"
          deck="A practical guide to automating business quotes with AI, from simple flat-rate pricing to full CPQ systems, plus how phone-based intake fits into the process."
          datePublished="2026-07-05"
          image={{
            src: "/BlogPictures/ai-automated-business-quotes.webp",
            alt: "AI software generating an automated business quote from structured pricing rules",
            title: "AI Software for Business Automated Quotes",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">

            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              Setting up <Link href="/solutions/automated-quoting" className={link}>automated quotes</Link> with AI comes down to three things: turning your pricing logic into strict, unambiguous rules, connecting those rules to a system that can generate a formatted quote instantly, and making sure the data feeding that system, whether it comes from a form, a spreadsheet, or a phone call, is structured enough for the automation to use. Get those three right, and a quote that used to take hours or days can go out in minutes. Skip any one of them, and automation just makes your existing quoting mess faster instead of fixing it.
            </div>

            <h2 id="takeaways" className={h2}>Key Takeaways</h2>
            <ul className="mb-6 grid gap-3">
              {TAKEAWAYS.map((item) => (
                <li key={item} className="flex gap-3 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h2 id="comparison" className={h2}>Quick Comparison: Ways to Automate Business Quotes</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Approach</th>
                    <th className={th}>Best for</th>
                    <th className={th}>Setup effort</th>
                    <th className={th}>Handles complex configuration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Flat-rate price book</td><td className={td}>Simple, repeatable service jobs</td><td className={td}>Low</td><td className={td}>No</td></tr>
                  <tr><td className={tdFirst}>No-code workflow builder</td><td className={td}>Mid-complexity quotes with some variables</td><td className={td}>Medium</td><td className={td}>Limited</td></tr>
                  <tr><td className={tdFirst}>Full CPQ software</td><td className={td}>Configurable products with many variables</td><td className={td}>High</td><td className={td}>Yes</td></tr>
                  <tr><td className={tdFirst}>Phone-to-quote AI capture</td><td className={td}>Businesses where quotes start with a call</td><td className={td}>Low to Medium</td><td className={td}>Depends on backend system</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="two-problems" className={h2}>There Are Two Very Different Quoting Problems Here</h2>
            <p className={p}>"Automated quotes" means something completely different depending on what you sell, and much of the frustration in this space comes from applying the wrong solution to the wrong problem.</p>
            <p className={p}>One version of this problem looks like a small service business, a handyman, an <Link href="/industries/electrician" className={link}>electrician</Link>, a landscaper, trying to figure out a consistent way to price jobs ranging from a five-minute switch swap to a multi-day commercial installation. The challenge here is less about software and more about having a clear, repeatable pricing formula in the first place.</p>
            <p className={p}>The other version looks like a company selling configurable industrial or technical products, where every quote might run ten or more pages, mixing specs, images, and pricing that changes based on dozens of variables. The challenge here is genuinely a systems problem: too many templates, manually updated specs, and no easy way to track what was actually sent to a customer.</p>
            <p className={p}>These two situations need different solutions, and most of the automation advice online is written for one and applied badly to the other.</p>

            <h2 id="price-book" className={h2}>For Simple Service Businesses: Build a Price Book Before You Automate Anything</h2>
            <p className={p}>If your quoting problem looks like the first scenario, the fix is rarely a piece of software. It is having consistent pricing logic that does not depend on your mood that day or how much you like the customer.</p>

            <h3 className={h3}>Start With a Flat-Rate Menu for Small Jobs</h3>
            <p className={p}>For quick, common jobs, a flat-rate price list removes almost all of the friction. If a switch swap always costs the same regardless of which customer is asking, you never have to think through pricing from scratch, and customers have no grounds to compare notes and feel like they got a worse deal than a neighbor.</p>

            <h3 className={h3}>Use a Simple Formula for Everything Else</h3>
            <p className={p}>For jobs that vary too much to rely on a flat rate, a straightforward formula works better than judgment calls. A common approach is to estimate labor time plus a buffer, add material costs plus a buffer for waste, and then apply a consistent margin to that total. The exact numbers should reflect your market and your costs, but the structure, cost plus margin, applied consistently, is what actually makes quoting fast and defensible.</p>

            <h3 className={h3}>Write It Down Once</h3>
            <p className={p}>The real unlock here is not a tool. It is about writing your pricing logic down clearly enough that anyone on your team or an automated system down the line can apply it consistently without you personally reviewing every quote. This is also the same groundwork covered in this guide to common <Link href="/blog/phone-answering-mistakes-small-businesses" className={link}>phone-answering mistakes</Link> small businesses make, since inconsistent pricing given out over the phone is one of the most common ways trust breaks down with a new customer.</p>

            <h2 id="leads" className={h2}>Where Do You Actually Find Leads for Bigger Projects?</h2>
            <p className={p}>Pricing consistency solves half the problem for a growing service business. The other half is finding the larger jobs worth quoting in the first place, since the leads for a five-figure commercial installation do not usually come from the same channels as routine residential work.</p>
            <p className={p}>Paid lead marketplaces can generate volume quickly, but they require careful budget management, since costs can escalate fast if left unchecked. Bid aggregator platforms, common in commercial and industrial trades, are another channel worth testing, particularly for larger, competitively bid projects. Direct outreach to real estate agents, general contractors, and property managers tends to produce steadier, higher-quality leads over time, even though it takes longer to build.</p>
            <p className={p}>The channel that consistently pays off in the long term, regardless of which of the above you use, is reputation: asking satisfied customers for reviews, leaving business cards or small branded items behind after a job, and making sure every completed project becomes visible social proof for the next one.</p>

            <h2 id="building-blocks" className={h2}>For Complex, Configurable Products: The Four Building Blocks</h2>
            <p className={p}>Once a business sells something genuinely configurable, custom furniture, industrial machinery, fabricated equipment, a price book is not enough. Every version of the product has a slightly different cost, and getting that math right consistently requires a more structured system.</p>

            <h3 className={h3}>Define the Parameter Logic</h3>
            <p className={p}>The first step is mapping every variable a buyer can actually change, whether that is dimensions, material, finish, or configuration options, and turning those choices into strict rules rather than case-by-case judgment. If a specific dimension threshold requires an added structural component, that rule needs to be written into the logic itself, not left to whoever happens to be building the quote that day.</p>

            <h3 className={h3}>Connect Pricing to Live Data, Not Fixed Numbers</h3>
            <p className={p}>Hardcoded prices go stale the moment material or labor costs shift. A properly automated system pulls from a live cost database instead, so a quote reflects current market rates for materials and labor rather than a number that was accurate six months ago.</p>

            <h3 className={h3}>Use Dedicated Quoting Software Instead of Spreadsheets</h3>
            <p className={p}>Once the parameter logic and pricing rules are in place, most businesses move away from building this by hand in spreadsheets and toward dedicated configure-price-quote software that connects to their CRM or storefront. These systems take a buyer's selections, automatically apply pricing rules and required margins, and generate a finished quote document without anyone having to assemble it manually.</p>

            <h3 className={h3}>Consider a Visual Configurator for Physical Products</h3>
            <p className={p}>For products where the buyer needs to see what they are choosing, a text-based form creates friction. A visual configurator lets a buyer directly manipulate a digital model of the product, adjusting dimensions or materials and watching the price update in real time, reducing back-and-forth and speeding up the decision-making process.</p>

            <h2 id="ai-role" className={h2}>How AI Actually Fits Into This</h2>
            <p className={p}>AI does not replace the logic above. It removes the manual work at the edges, which is often where the real time gets lost.</p>
            <p className={p}><strong className="text-black dark:text-white">Pulling structured data out of unstructured requests.</strong> A lot of quote requests arrive as a messy email or a phone call, not a clean form submission. AI can extract the relevant details, product type, quantity, and specifications from that unstructured input and drop them directly into the quoting system, instead of someone reading through the request and typing it in manually.</p>
            <p className={p}><strong className="text-black dark:text-white">Keeping specs synced automatically.</strong> When product specifications update, whether quarterly or on a rolling basis, AI-connected automation can push those changes into the quoting system without requiring someone to manually rebuild templates each time. Adding data validation checks at this step catches mismatches before they reach a customer, not after.</p>
            <p className={p}><strong className="text-black dark:text-white">Flagging inconsistencies before a quote goes out.</strong> AI can cross-check a generated quote against a business's actual rules and catch a mismatch between the model requested and the specs included, the kind of error that is easy to miss when someone is editing quote number thirty of the week by hand.</p>
            <p className={p}><strong className="text-black dark:text-white">Feeding a CRM automatically instead of manually.</strong> A quote that lives only in a document someone emails is much harder to track than one that syncs into a CRM the moment it is generated, which is where trackability and follow-up actually happen.</p>

            <h2 id="which-tool" className={h2}>No-Code Builder, Full CPQ Software, or a Simple Template: Which One Do You Need?</h2>
            <p className={p}>This decision comes down to two things: how many variables actually affect your pricing, and how much ongoing engineering support you realistically have.</p>
            <p className={p}>A simple template or spreadsheet formula is enough if your product or service has a handful of predictable variables and your quote volume is moderate. Trying to force this into complex software adds overhead without adding accuracy.</p>
            <p className={p}>A no-code workflow builder fits a business with more variables than a spreadsheet can cleanly handle, but not so many that you need a dedicated CPQ platform. This tends to suit growing service and light manufacturing businesses that need more structure without a long implementation project.</p>
            <p className={p}>Full CPQ software is worth the investment once your product genuinely has dozens of interacting variables, your sales team is large enough that consistency across reps matters, or pricing errors have real financial consequences. This is also where visual configurators and deep CRM integrations tend to live.</p>

            <h2 id="phone-call" className={h2}>Where the Phone Call Fits Into Your Quoting Pipeline</h2>
            <p className={p}>For many service businesses, the quoting process does not start with a form. It starts with a phone call, and that call is often the weakest link in the entire chain, not the software that comes after it.</p>
            <p className={p}>If a call is answered inconsistently or the person answering forgets to ask a key detail, the back-end quoting system does not matter much, as it is working with incomplete information from the start. A missed call is worse still, since there is no quote request to automate.</p>
            <p className={p}>An <Link href="/solutions/ai-receptionist" className={link}>AI receptionist</Link> that captures structured details directly during the call, service type, dimensions, urgency, location, feeds cleaner information into whatever quoting system sits behind it, whether that is a simple price book or a full CPQ platform. This is the same logic behind automatically generating <Link href="/blog/can-ai-send-quotes-invoices-automatically-small-business" className={link}>quotes and invoices for small businesses</Link>, where the call itself becomes the first step in the automation process rather than a separate manual task beforehand.</p>
            <p className={p}>Pairing this with a properly connected <Link href="/blog/top-ai-powered-crm-small-businesses-2026" className={link}>CRM built for automated workflows</Link> closes the loop entirely: when a call comes in, the details are captured, and a quote can be generated without anyone having to retype information at any stage.</p>

            <h2 id="mistakes" className={h2}>Common Mistakes When Automating Quotes</h2>
            <p className={p}><strong className="text-black dark:text-white">Automating a messy process instead of fixing it first.</strong> If your current templates are inconsistent or your pricing logic has exceptions nobody wrote down, automating that process just produces bad quotes faster.</p>
            <p className={p}><strong className="text-black dark:text-white">Skipping data validation.</strong> Automated systems pulling from live pricing or spec data need checks in place to catch mismatches, since an automated error reaches a customer just as fast as a correct quote does.</p>
            <p className={p}><strong className="text-black dark:text-white">Hardcoding prices that should be dynamic.</strong> A fixed price on a variable-cost product guarantees the quote will eventually be wrong in one direction or the other.</p>
            <p className={p}><strong className="text-black dark:text-white">Ignoring the intake step.</strong> A business can have excellent quoting software and still lose the benefit entirely if the information feeding it, from a form, an email, or a phone call, is incomplete or inconsistent. If you are not sure whether your current setup can even catch this, this checklist of <Link href="/blog/signs-your-business-needs-ai-receptionist" className={link}>signs that your business needs an AI receptionist</Link> is a useful place to start.</p>

            <h2 id="roadmap" className={h2}>A Practical Roadmap for Setting This Up</h2>
            <p className={p}>Start by writing down your actual pricing logic in plain language, including every exception, before touching any software. If you cannot explain your pricing rules clearly to a new hire, you cannot expect an automated system to apply them correctly either.</p>
            <p className={p}>Next, decide which category your business falls into: simple and repeatable, or genuinely configurable with many variables. This determines whether you need a price book, a no-code workflow tool, or full CPQ software, based on the comparison earlier in this piece.</p>
            <p className={p}>Fix your intake step before or alongside the quoting system itself. If quotes start with a phone call, make sure that call reliably captures the details the quoting process actually needs.</p>
            <p className={p}>Roll out the automation to a subset of quotes first, and manually check the output against what a human would have produced before fully trusting it. This catches configuration errors while the stakes are still low.</p>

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
            <p className={p}>Automating quotes only works once your pricing logic is clear and your intake process is reliable. Software, whether a simple template, a no-code builder, or a full CPQ platform, speeds up a process that already works. It does not fix one that does not.</p>
            <p className={p}>Get the rules right first, then let AI handle the repetitive parts around the edges: pulling details from messy requests, keeping specs current, and catching errors before they reach a customer.</p>

            <div className="not-prose rounded-2xl border border-red-500/25 bg-red-600 text-white p-6 sm:p-8 mt-10 mb-4 shadow-lg shadow-red-900/10">
              <h3 className="text-2xl font-bold mb-3">Start With a Cleaner Intake Call</h3>
              <p className="text-white/90 mb-5 leading-relaxed">
                If your quotes start with a phone call, Callacy captures the details accurately from the first ring, so nothing gets lost before the quote is even built. Try Callacy free and see it in action on your next call.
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
