import { useEffect, useRef, useState } from "react";
import { ChevronDown, Wallet } from "lucide-react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import { Link } from 'wouter';

import { useSEO } from "@/lib/seo";
import { APP_SIGNUP } from "@/lib/api";

const CANONICAL = "https://callacy.com/blog/ai-answering-service-cost-per-month";
const TITLE = "How Much Does an AI Answering Service Cost Per Month?";
const META_DESCRIPTION =
  "A full breakdown of what a budget AI answering service actually costs per month in 2026, including hidden fees most providers do not mention.";

const link = "text-red-600 dark:text-red-400 hover:underline";
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

const headings = [
  { id: "what-counts", title: "What Actually Counts as a “Budget” Service?" },
  { id: "cost-per-month", title: "How Much Does It Cost Per Month?" },
  { id: "call-volume", title: "Call Volume Is the Number One Cost Driver" },
  { id: "pricing-model", title: "Pricing Model Is the Number Two Cost Driver" },
  { id: "hidden-costs", title: "The Hidden Costs Nobody Puts on the Pricing Page" },
  { id: "vs-hiring", title: "Is It Cheaper Than Hiring Someone?" },
  { id: "calculate", title: "How to Calculate Your Real Monthly Cost" },
  { id: "mistakes", title: "Common Mistakes Businesses Make" },
  { id: "faq", title: "FAQ" },
  { id: "conclusion", title: "Conclusion" },
];

const PROVIDERS = [
  ["Allo", "$18/month (billed yearly), unlimited calls", "Flat monthly fee", "Businesses that want one predictable bill every month"],
  ["Aira Starter", "$24.95/month for 30 calls", "Per call", "Solo operators testing an AI receptionist for the first time"],
  ["Rosie AI", "$0.25/minute", "Pay per minute", "Very low call volume, under 50 calls a month"],
  ["RingCentral AIR", "$0.39/minute ($49/month for 100 minutes)", "Pay per minute", "Teams already on a RingCentral plan"],
  ["Aira Premium", "$59.95/month for 90 calls", "Per call", "Small teams with steady but moderate call flow"],
  ["Quo (by OpenPhone) Sona", "$0.625/minute", "Pay per minute", "Businesses that want a full phone system bundled in"],
  ["Goodcall", "$0.79 per unique caller", "Monthly subscription", "Businesses with repeat callers rather than one-off calls"],
  ["Nextiva Xbert", "$0.99/call", "Monthly subscription", "Existing Nextiva customers adding AI on top"],
  ["Callacy", "$0.25/minute (pay as you go) or $89/month flat, CRM sync included", "Pay per minute or flat monthly", "Small businesses that want a human-like voice flow that naturally asks about pricing, services, and availability, plus CRM in one plan"],
  ["Smith.ai", "From roughly $97/month (about 30 minutes)", "Hybrid", "Businesses that want a human-backed AI blend"],
];

const FAQ_ITEMS = [
  {
    q: "How much does a budget AI answering service cost per month?",
    a: "Most budget options fall between $18 and $60 a month for low to moderate call volumes. Pay per minute and pay per call plans can climb to $150 or more once your business gets busier, so the real cost depends heavily on how many calls you receive.",
  },
  {
    q: "What is the cheapest AI answering service?",
    a: "Flat rate unlimited plans, like Allo's $18/month annual plan, are usually the cheapest option for businesses with steady or high call volume. For very low call volume, pay per minute options like Rosie AI's $0.25/minute can work out cheaper since you only pay for what you use.",
  },
  {
    q: "Is an AI answering service cheaper than a human receptionist?",
    a: "Yes, by a wide margin. Traditional live answering services typically start around $200 a month and can exceed $2,000, while most AI answering services stay under $160 a month for typical small business call volumes.",
  },
  {
    q: "Do budget AI answering service plans include CRM integration?",
    a: "Not always. Many entry level tiers exclude CRM syncing or charge extra for it, so check this specifically before assuming it is bundled into the base price. Callacy is one of the exceptions, with CRM syncing included in its $89/month flat plan and its $0.25/minute pay as you go option.",
  },
  {
    q: "How much extra does CRM syncing usually cost on top of an AI answering service?",
    a: "It varies by provider, but when CRM sync is not included in the base plan, it is typically sold as a higher tier upgrade or a separate integration fee rather than a flat add on price. That is why it is worth confirming CRM support before comparing two plans by price alone, since a slightly higher base price with CRM included can end up cheaper than a lower price with CRM billed separately.",
  },
  {
    q: "What should I actually compare when choosing a budget AI answering service?",
    a: "Compare the total monthly cost at your real call volume, not the advertised starting price, and check whether CRM syncing, voicemail transcription, and multi user access are included or billed separately. Two plans with the same sticker price can land at very different real costs once those extras are added in.",
  },
  {
    q: "Do cheaper AI answering services sound robotic on calls?",
    a: "It depends on the provider more than the price. Some budget tiers do sound scripted, but that is not universal. Callacy, for example, is priced as a budget option but its voice agent asks callers naturally about pricing, services, and availability during the call rather than reading a fixed script, so cost and conversation quality are not automatically linked.",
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

      <BlogTrialCTA />
      <BlogShare url={CANONICAL} title={TITLE} />
    </div>
  );
}

export default function AIAnsweringServiceCostPerMonth() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({ title: TITLE, description: META_DESCRIPTION, canonical: CANONICAL });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":CANONICAL},"headline":TITLE,"description":META_DESCRIPTION,"image":"https://callacy.com/BlogPictures/ai-answering-service-cost-per-month.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-08-20","dateModified":"2026-08-20"}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQ_ITEMS.map((item) => ({"@type":"Question","name":item.q,"acceptedAnswer":{"@type":"Answer","text":item.a}}))}) }} />

      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/ai-answering-service-cost-per-month.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/ai-answering-service-cost-per-month.webp" />

      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <PublicHeader />

        <BlogHero
          category="Pricing Guide"
          categoryIcon={<Wallet className="w-3.5 h-3.5" />}
          title={TITLE}
          deck="If you are trying to figure out where the real price ceiling is for a budget AI answering service, the honest answer is that the sticker price on a pricing page rarely matches what shows up on your card at the end of the month."
          datePublished="2026-08-20"
          image={{
            src: "/BlogPictures/ai-answering-service-cost-per-month.webp",
            alt: "How much an AI answering service costs per month",
            title: "How Much Does an AI Answering Service Cost Per Month?",
          }}
        />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex gap-12 items-start">

              <article className="flex-1 min-w-0 prose prose-lg prose-gray dark:prose-invert max-w-none">

                <div className="not-prose rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
                  <strong className="text-black dark:text-white">TL;DR:</strong> A budget AI answering service typically runs between $18 and $60 per month for low call volumes, with per minute or per call plans pushing that number toward $150 to $400 once your business gets busy. The number on the homepage is almost never the number you pay. Overage minutes, per seat charges, and CRM add ons are where most small businesses blow past the "budget" they thought they signed up for. Callacy is one of the few options that keeps this simple, with a $89/month flat plan that includes CRM syncing by default, plus a $0.25/minute option for businesses that would rather pay only for the calls they actually get.
                </div>

                <h2>Key Takeaways</h2>
                <ul>
                  <li><strong>Flat monthly plans are the cheapest option for predictable budgets.</strong> Providers like Allo charge one flat fee for unlimited calls, which removes the guesswork that comes with per minute billing.</li>
                  <li><strong>Per minute and per call pricing looks cheap until your call volume climbs.</strong> A $0.25 per minute rate sounds low, but a single 12 minute call already costs $3, and that adds up fast during busy weeks.</li>
                  <li><strong>The cheapest plan and the cheapest total bill are two different things.</strong> A $24.95 starter plan with a tight call cap can end up costing more than a $59 plan once overage kicks in.</li>
                  <li><strong>CRM syncing is rarely included in the base price.</strong> Most budget tiers either exclude CRM integration entirely or charge extra for it, which matters if you plan to log every call automatically. Callacy is one of the few providers that bundles CRM sync into its base $89/month plan instead of gating it behind a higher tier.</li>
                  <li><strong>Traditional live answering services cost 5 to 10 times more.</strong> Human receptionist services typically start around $200 a month and climb past $2,000, so even the pricier AI options are still a budget upgrade by comparison.</li>
                </ul>

                <h2>Quick Comparison Table</h2>
                <p>Here is where the leading AI answering services actually land once you sort them from cheapest to most expensive.</p>
                <div className="not-prose overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 my-8">
                  <table className="w-full border-collapse">
                    <thead className="bg-gray-50 dark:bg-white/5">
                      <tr>
                        <th className={th}>Provider</th>
                        <th className={th}>Starting Price</th>
                        <th className={th}>Pricing Model</th>
                        <th className={th}>Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PROVIDERS.map(([name, price, model, best]) => (
                        <tr key={name}>
                          <td className={tdFirst}>{name}</td>
                          <td className={td}>{price}</td>
                          <td className={td}>{model}</td>
                          <td className={td}>{best}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2 id="what-counts">What Actually Counts as a "Budget" AI Answering Service?</h2>
                <p>
                  A budget <Link href="/solutions/ai-receptionist" className={link}>AI answering service</Link> is not just the plan with the lowest number on the pricing page. It is the plan whose total monthly bill, once you add your real call volume and any add ons you need, stays inside what you actually budgeted.
                </p>
                <p>
                  This is the part most comparison articles skip. They rank providers by starting price and stop there. But a $24.95 starter plan capped at 30 calls is not budget friendly for a business that gets 80 calls a month, because every call past the cap gets billed separately, and those overage charges are usually priced higher than the calls inside your plan.
                </p>
                <p>
                  A genuinely budget friendly AI answering service checks three boxes at once: a low starting price, a pricing model that matches how many calls you actually receive, and CRM syncing included rather than sold as a separate add on. Skip any of the three and the "budget" label stops meaning much once the real bill shows up.
                </p>

                <h2 id="cost-per-month">How Much Does an AI Answering Service Cost Per Month?</h2>
                <p>
                  There is no single number here, because cost depends almost entirely on three things: how many calls you get, which pricing model your provider uses, and whether CRM syncing comes standard or gets billed as an extra.
                </p>

                <h3 id="call-volume">Call Volume Is the Number One Cost Driver</h3>
                <p>
                  The more calls your business receives, the more your bill grows under almost every pricing model except flat rate plans. A business with 20 calls a month and a business with 300 calls a month should never be shopping the same plan, even if both are looking for something "budget friendly."
                </p>
                <ul>
                  <li><strong>Low volume (under 50 calls/month):</strong> pay per minute plans like Rosie AI or Callacy's $0.25/minute option often work out cheapest, since you are only paying for what you use.</li>
                  <li><strong>Moderate volume (50 to 150 calls/month):</strong> per call plans like Aira Premium or flat plans like Allo and Callacy's $89/month tier tend to win, because the per unit cost stays fixed no matter how busy a week gets.</li>
                  <li><strong>High volume (150+ calls/month):</strong> unlimited or flat fee plans almost always beat pay per minute or pay per call pricing, since overage charges compound quickly at scale.</li>
                </ul>

                <h3 id="pricing-model">Pricing Model Is the Number Two Cost Driver</h3>
                <p>
                  AI answering services generally price themselves one of four ways, and this <Link href="/comparison" className={link}>pricing comparison</Link> keeps coming back to the same theme: the model matters as much as the number attached to it.
                </p>
                <ul>
                  <li><strong>Flat monthly fee.</strong> One price, unlimited or near unlimited usage. Easiest to budget around, and the model Allo built its entire pricing page on.</li>
                  <li><strong>Pay per minute.</strong> You are billed for the actual length of every call. Cheap for short calls, expensive for long ones. A five minute call and a twenty five minute call are not remotely the same price under this model, which is exactly why per minute plans are the hardest to budget for.</li>
                  <li><strong>Pay per call.</strong> A flat rate regardless of how long the call runs. This protects you from long call overruns but usually costs more per short call than a per minute plan would.</li>
                  <li><strong>Hybrid.</strong> A base monthly fee that includes a set number of minutes or calls, with overage billed separately once you go past the cap. Most "budget" starter tiers actually work this way, which is why reading the fine print on overage rates matters more than the headline price.</li>
                </ul>

                <h2 id="hidden-costs">The Hidden Costs Nobody Puts on the Pricing Page</h2>
                <p>This is the part that turns a budget plan into a not so budget plan by month two.</p>
                <ul>
                  <li><strong>Overage charges.</strong> Almost every per call and per minute plan bills overage at a higher rate than your included usage. RingCentral, for example, advertises $49/month for 100 minutes, but extra minutes are billed separately on top of that base fee. If your call volume varies month to month, budget for the overage rate, not the advertised starting price.</li>
                  <li><strong>CRM and integration fees.</strong> A <Link href="/blog/low-cost-virtual-receptionist" className={link}>budget AI answering service</Link> that cannot sync a caller's name, number, and call summary directly into your CRM ends up costing you in a different way, through manual data entry time. Some providers gate CRM syncing behind a higher tier, so check whether it is included before you commit to the cheapest plan. Callacy is a rare exception here, with CRM syncing built into its $89/month flat plan rather than sold separately.</li>
                  <li><strong>Per seat or per user charges.</strong> If more than one person on your team needs access to call logs, transcripts, or routing settings, some providers charge per seat on top of the base plan. A "$25/month" plan can quietly become $75/month once three people need logins.</li>
                  <li><strong>Setup and onboarding fees.</strong> Most AI answering services do not charge for setup, but a few do, particularly for custom call scripts or multi location routing. This is usually a one time cost, but it is worth asking about before you sign up rather than after.</li>
                  <li><strong>Contract length.</strong> Annual billing is almost always cheaper per month than paying monthly, which is exactly why Allo's advertised $18/month price only applies if you commit for a year. Ask what the monthly, no contract price actually is before comparing it to a competitor's annual rate.</li>
                </ul>
                <p>
                  <Link href="/" className={link}>Callacy</Link> tracks call transcripts, contact matching, and CRM syncing in one place, starting at $89/month flat or $0.25/minute if you would rather pay only for the calls you get. Its voice agent also asks callers naturally about pricing, services, and availability instead of running through a rigid script, so the call feels closer to talking to a real front desk than to a phone tree. Most budget providers make you choose between a low price and CRM syncing. Callacy is one of the few that does not force that trade off, so a budget plan does not turn into a patchwork of separate tools and separate bills.
                </p>

                <h2 id="vs-hiring">Is a Budget AI Answering Service Actually Cheaper Than Hiring Someone?</h2>
                <p>Almost always, yes, and the gap is bigger than most people expect.</p>
                <p>
                  A <Link href="/blog/callacy-vs-traditional-receptionist-front-office-comparison" className={link}>traditional live answering service</Link> with a human receptionist typically starts around $200 a month for a limited number of calls and can climb past $2,000 a month for full coverage. Hiring an actual in house receptionist costs even more once you factor in salary, benefits, and training, often landing between $2,500 and $4,000 a month for a single full time employee.
                </p>
                <p>
                  Here is a simple way to check whether an <Link href="/solutions/ai-receptionist" className={link}>AI answering service</Link> saves you money at your specific call volume. Take your average call count for the month, multiply it by the per call or per minute rate of the plan you are considering, and add any base fee. Compare that total to what you currently pay a receptionist, a call center, or what missed calls are costing you in lost business.
                </p>
                <p>
                  For <Link href="/blog/best-ai-receptionist-small-business-in-2026" className={link}>most small businesses</Link> answering under 300 calls a month, a budget AI answering service lands somewhere between $20 and $160 a month total, compared to $200 to $2,000+ for a human equivalent. Even the pricier AI plans, like Smith.ai's roughly $97 a month starting tier, still sit well under half the cost of the cheapest traditional answering service.
                </p>

                <h2 id="calculate">How to Calculate Your Real Monthly Cost Before You Buy</h2>
                <p>Skip the marketing page and run these five steps instead.</p>
                <ul>
                  <li><strong>Pull your actual call count from the last three months.</strong> Check your phone provider's dashboard or your current bill. Use the average, not your busiest month, unless your busiest month is what you are trying to budget for.</li>
                  <li><strong>Note your average call length.</strong> This matters most if you are comparing per minute plans. A business with mostly quick calls will pay less under per minute pricing than a business with long, detailed calls.</li>
                  <li><strong>List which features you actually need.</strong> CRM sync, voicemail transcription, SMS follow up, and call routing are not standard across every plan. If every call needs to land in your CRM automatically, cross out any provider that charges extra for that or leaves it out entirely.</li>
                  <li><strong>Price out three tiers:</strong> your current volume, 25% more, and 50% more. Businesses grow, and a plan that is cheap today can get expensive fast if your call volume climbs and you did not check how overage is priced.</li>
                  <li><strong>Add up the real total, not the homepage number.</strong> Base fee, plus expected overage, plus any per seat or integration fees, equals your actual monthly cost. Compare that number across providers, not the advertised starting price.</li>
                </ul>

                <h2 id="mistakes">Common Mistakes Businesses Make When Choosing a Budget AI Answering Service</h2>
                <ul>
                  <li><strong>Picking the lowest sticker price without checking the call cap.</strong> A $24.95 plan with a 30 call limit is not automatically cheaper than a $45 unlimited plan if your business regularly gets 60 calls a month.</li>
                  <li><strong>Ignoring how overage is billed.</strong> Some providers charge overage per minute even if your base plan is per call, which quietly changes your real cost per call once you go past the included amount.</li>
                  <li><strong>Assuming CRM sync is included.</strong> Many budget tiers exclude it, which means either a manual data entry habit forms or you end up paying for a second tool just to get calls into your CRM.</li>
                  <li><strong>Never testing with a <a href={APP_SIGNUP} target="_blank" rel="noopener noreferrer" className={link}>free trial</a> before committing to annual billing.</strong> Annual plans are cheaper per month, but locking in for a year before confirming call quality and accuracy in your actual industry is a common regret.</li>
                  <li><strong>Comparing per minute and per call plans like they are the same thing.</strong> They are not. A business with short, frequent calls should run the actual math on both before assuming per minute pricing is cheaper.</li>
                  <li><strong>Forgetting to budget for growth.</strong> The cheapest plan for your call volume today might not be the cheapest plan for your call volume in six months. Check what the next tier up costs before you need it.</li>
                </ul>
                <p>
                  If your team is already juggling a separate answering tool and a separate CRM, that is usually where budgets quietly slip. Callacy keeps call answering, transcription, and CRM syncing under one predictable bill, starting at $89/month flat or $0.25/minute, instead of three separate subscriptions.
                </p>

                <h2 id="faq">FAQ</h2>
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

                <h2 id="conclusion">Conclusion</h2>
                <p>
                  The cheapest budget AI answering service on paper is not always the cheapest one in practice. Call volume, overage rates, and whether CRM syncing comes standard or costs extra all decide what actually lands on your monthly bill. Run your real numbers through the calculation above before you commit, and you will land on a plan that stays budget friendly well past the first invoice.
                </p>

                <div className="not-prose mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
                  <h3 className="text-2xl font-bold mb-3">One bill, CRM included.</h3>
                  <p className="text-white/90 mb-6 text-[15.5px] max-w-xl mx-auto">
                    Callacy answers every call, books the appointment, and syncs it to your CRM — at $89/month flat or $0.25/minute, with no add-on fee for the features you actually need.
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
                  >
                    Start Free Trial →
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
