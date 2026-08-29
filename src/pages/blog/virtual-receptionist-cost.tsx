import { useEffect, useRef, useState } from "react";
import { ChevronDown, DollarSign } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "pricing", label: "Real Pricing" },
  { id: "real-question", label: "Real Question" },
  { id: "models", label: "Pricing Models" },
  { id: "bill", label: "Bill Drivers" },
  { id: "hidden-cost", label: "Hidden Cost" },
  { id: "calculate", label: "Real Cost" },
  { id: "choose", label: "How to Choose" },
  { id: "faq", label: "FAQs" },
  { id: "bottom-line", label: "Bottom Line" },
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

      <BlogTrialCTA href="/au" />
      <BlogShare
        url="https://callacy.com/au/blog/virtual-receptionist-cost"
        title="How Much Does a Virtual Receptionist Cost? Pricing Guide"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "How much does a virtual receptionist cost per month in Australia?",
    a: "Most Australian businesses pay between A$129 and A$700 a month, depending on the pricing model and features included. Flat-rate tiered plans (like Callacy's A$129-A$329/month range) tend to be the most predictable for growing small businesses.",
  },
  {
    q: "Is a flat-rate or per-minute plan cheaper?",
    a: "It depends entirely on your call volume and pattern. Per-minute plans can be cheaper at very low volume, but they become more expensive and less predictable as volume grows or spikes seasonally. Flat-rate plans cost more upfront relative to light usage but protect you from bill shock during busy periods.",
  },
  {
    q: "What's usually not included in the advertised price?",
    a: "Setup fees, overage rates past included minutes, after-hours or public holiday surcharges, and add-ons like CRM integration, multilingual support, or advanced analytics are commonly billed separately by some providers. Always ask for a full feature list against the advertised price before comparing.",
  },
  {
    q: "Does a cheaper virtual receptionist actually cost less overall?",
    a: "Not always. A lower monthly fee that doesn't integrate with your calendar or CRM can end up costing more in staff time spent on manual data entry and lead cleanup than a slightly pricier plan that automates that work.",
  },
  {
    q: "How is Callacy's pricing different from competitors?",
    a: "Callacy publishes its pricing openly across four tiers, from A$0.35/min pay-as-you-go up to custom Enterprise plans, with no setup fees on any tier. CRM integrations and custom agent training are available from the Professional tier, rather than being reserved exclusively for custom enterprise quotes as they are with some other providers.",
  },
  {
    q: "Can I switch plans as my call volume grows?",
    a: "Yes. Most virtual receptionist providers, including Callacy, allow you to move between tiers as your volume changes, so you're not locked into a plan sized for your business six months ago.",
  },
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[18px] leading-relaxed text-gray-700 dark:text-gray-300";
const ul = "mb-6 space-y-2";
const li = "flex gap-3 text-[16.5px] leading-relaxed text-gray-700 dark:text-gray-300";
const bullet = <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />;
const th = "text-left p-4 text-[14px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";
const link = "text-red-600 dark:text-red-400 underline underline-offset-2 hover:text-red-700 dark:hover:text-red-300";

export default function VirtualReceptionistCost() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Virtual Receptionist Cost (2026 Pricing Guide)",
    description:
      "Compare virtual receptionist pricing models, real 2026 AU costs, and the hidden expenses (manual cleanup, unpredictable billing) most guides skip.",
    canonical: "https://callacy.com/au/blog/virtual-receptionist-cost",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": "https://callacy.com/au/blog/virtual-receptionist-cost",
            },
            headline: "Virtual Receptionist Cost (2026 Pricing Guide)",
            description:
              "Compare virtual receptionist pricing models, real 2026 AU costs, and the hidden expenses (manual cleanup, unpredictable billing) most guides skip.",
            image: "https://callacy.com/BlogPictures/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared.webp",
            author: { "@type": "Organization", name: "Callacy", url: "https://callacy.com" },
            publisher: {
              "@type": "Organization",
              name: "Callacy",
              logo: { "@type": "ImageObject", url: "https://callacy.com/logo.png" },
            },
            datePublished: "2026-07-07",
            dateModified: "2026-07-07",
          }),
        }}
      />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        <BlogHero
          category="Pricing Guide"
          categoryIcon={<DollarSign className="w-3.5 h-3.5" />}
          title="How Much Does a Virtual Receptionist Cost? Pricing Guide"
          deck="Compare virtual receptionist pricing models, real 2026 AU costs, and the hidden expenses (manual cleanup, unpredictable billing) most guides skip."
          datePublished="2026-07-07"
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/virtual-receptionist-cost.webp",
            alt: "Virtual receptionist pricing guide for Australian businesses",
            title: "Virtual Receptionist Cost 2026 Pricing Guide",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">
            <p className={p}>A virtual receptionist in Australia typically costs A$129 to A$700+ per month depending on the pricing model, with per-minute plans starting from around A$0.35/min and flat-rate tiers running A$129-A$329/month for most small businesses. But the sticker price is only half the story. The real cost includes what happens after the call: manual data entry if the service doesn't sync with your calendar or CRM, unpredictable bills during your busiest months, and the hours you spend teaching a generic tool your industry's terminology. Below, we break down every pricing model, show real 2026 numbers, and cover the hidden costs most pricing guides leave out.</p>

            <h2 className={h2}>Key Takeaways</h2>
            <ul className={ul}>
              <li className={li}>{bullet}<span>Virtual receptionist pricing comes in five models: per-minute, per-call, tiered, flat-rate, and hybrid. Each one rewards a different call pattern and punishes a different one.</span></li>
              <li className={li}>{bullet}<span><Link href="/au" className={link}>Callacy</Link>'s Starter plan is A$129/month for 500 minutes, with every new account getting one month free (capped at 90 minutes). The Professional plan (A$329/month, 1,800 minutes) includes <Link href="/au/solutions/ai-crm-platform" className={link}>CRM</Link> integrations that most competitors reserve for custom enterprise quotes.</span></li>
              <li className={li}>{bullet}<span>The sticker price is not the real price. If a service doesn't push call data straight into your calendar or CRM, someone on your team is manually re-entering leads after every call, and that time has a cost even though it never shows up on the invoice.</span></li>
              <li className={li}>{bullet}<span>Per-minute and per-call pricing punish your best months. The busier you get, the more you pay, right when you can least afford to be doing manual admin work too.</span></li>
              <li className={li}>{bullet}<span>Generic tools that aren't trained on your industry's terminology take longer to configure and produce more "half-finished" leads that need manual follow-up before they're usable.</span></li>
              <li className={li}>{bullet}<span>Setup fees, overage rates, and after-hours surcharges are where most providers make up for a low headline price. Always ask for the total monthly cost at your actual call volume, not the plan's starting price.</span></li>
            </ul>

            <h2 id="pricing" className={h2}>Real 2026 Pricing: What Australian Businesses Actually Pay</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Provider</th>
                    <th className={th}>Pricing Model</th>
                    <th className={th}>Starting Price</th>
                    <th className={th}>What You Get</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Callacy (Pay As You Go)</td><td className={td}>Per-minute</td><td className={td}>A$0.35/min</td><td className={td}>3 AI agents, 2 concurrent calls, 1 free number, basic analytics</td></tr>
                  <tr><td className={tdFirst}>Callacy (Starter)</td><td className={td}>Flat-rate tiered</td><td className={td}>A$129/mo (500 min)</td><td className={td}>3 AI agents, 2 NL workflow automations/mo, 1 month free trial</td></tr>
                  <tr><td className={tdFirst}>Callacy (Professional)</td><td className={td}>Flat-rate tiered</td><td className={td}>A$329/mo (1,800 min)</td><td className={td}>10 AI agents, CRM integrations, custom agent personas, advanced analytics</td></tr>
                  <tr><td className={tdFirst}>Nexwin</td><td className={td}>Flat-rate</td><td className={td}>A$249/mo</td><td className={td}>7-day trial (100 min), Australian voice, basic setup</td></tr>
                  <tr><td className={tdFirst}>Sophiie</td><td className={td}>Custom (quote required)</td><td className={td}>Not published</td><td className={td}>Built-in CRM, large AU trades customer base</td></tr>
                  <tr><td className={tdFirst}>Vozi</td><td className={td}>Custom (quote required)</td><td className={td}>Not published</td><td className={td}>Strong Australian accent/slang handling</td></tr>
                  <tr><td className={tdFirst}>Australian market range (general)</td><td className={td}>Mixed</td><td className={td}>A$99-A$1,299/mo</td><td className={td}>Most SMEs land between A$199-A$699/mo once real usage and add-ons are included</td></tr>
                </tbody>
              </table>
            </div>
            <p className={p}>A few things worth noting from this table. Callacy and Nexwin are the two providers in this comparison that publish real numbers upfront, which means you can actually budget before talking to a salesperson. Sophiie and Vozi require a quote call, which isn't necessarily a red flag, but it does mean you can't compare their true cost against a published price without picking up the phone first.</p>
            <p className={p}>For a deeper look at how AI-based flat-rate pricing stacks up against traditional per-minute answering services more broadly, see our comparison of <Link href="/au/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared" className={link}>answering service cost vs AI phone agents</Link>.</p>
            <p className="rounded-xl border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20 px-6 py-5 mb-8 text-[16px] leading-relaxed text-gray-700 dark:text-gray-200">No quote calls, no waiting on sales. Compare Callacy's tiers side by side and pick the one that matches your actual call volume today. <Link href="/au" className={link}>Compare Plans &rarr;</Link></p>

            <h2 id="real-question" className={h2}>The Real Question Isn't the Sticker Price</h2>
            <p className={p}>Most people shopping for a virtual receptionist start with a simple question: what does it cost per month? That's a fair question, but it's the wrong one to stop at.</p>
            <p className={p}>Here's what actually determines your total cost:</p>
            <p className={p}><strong className="text-black dark:text-white">What happens to the call after it ends.</strong> If the service takes a message and emails it to you, someone still has to read that email, open your calendar, check availability, and manually create the booking. That's real time, every single call, and it adds up fast once you're past a handful of calls a day.</p>
            <p className={p}><strong className="text-black dark:text-white">Whether your bill is predictable.</strong> Per-minute and per-call plans look cheap on the pricing page. Then your busiest month arrives, call volume spikes, and the bill spikes right along with it. The month you most need a receptionist to be reliable is the month it costs the most.</p>
            <p className={p}><strong className="text-black dark:text-white">How much setup and correction it takes.</strong> A generic tool that doesn't know your industry's terminology will misunderstand callers more often in the first few weeks. Every misunderstood call either becomes a half-complete lead someone has to chase up and fix, or a caller who gives up and calls your competitor instead.</p>
            <p className={p}>None of this shows up on a pricing page. All of it shows up on your invoice and your team's workload by month two. This guide covers both halves: what you'll actually be billed, and what it actually costs you to run.</p>
            <p className="rounded-xl border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20 px-6 py-5 mb-8 text-[16px] leading-relaxed text-gray-700 dark:text-gray-200">See a real number, not a "starting from" price. Callacy's <Link href="/au/pricing" className={link}>pricing</Link> is published upfront across every tier, and every new account gets one month free to test the real cost before you commit. <Link href="/au/pricing" className={link}>See Callacy Pricing &rarr;</Link></p>

            <h2 id="models" className={h2}>Virtual Receptionist Pricing Models, Explained</h2>
            <h3 className={h3}>Per-Minute Pricing</h3>
            <p className={p}>You pay for the time spent on your calls, from greeting to message delivery. Plans usually include a block of minutes with an overage rate once you exceed it.</p>
            <p className={p}>Good for: Businesses with short, predictable calls and steady (not spiky) volume.</p>
            <p className={p}>Watch for: Most providers round every call up to the next full minute, so a 20-second "are you open Saturday" call bills as a full minute. Longer or more frequent calls than expected can blow past your included minutes fast.</p>
            <h3 className={h3}>Per-Call Pricing</h3>
            <p className={p}>You pay a flat amount per answered call, regardless of length.</p>
            <p className={p}>Good for: Businesses whose calls are consistently short, since a 30-second call and a 5-minute call cost the same.</p>
            <p className={p}>Watch for: Wrong numbers, spam, and hang-ups often still count as billable calls unless the provider explicitly filters them out.</p>
            <h3 className={h3}>Tiered Pricing</h3>
            <p className={p}>You choose a bundle of minutes or calls plus a feature set, and step up to the next tier as you grow.</p>
            <p className={p}>Good for: Businesses that want a clear upgrade path and know roughly what volume they'll hit.</p>
            <p className={p}>Watch for: Entry tiers often strip out features (CRM integration, custom training, advanced analytics) that you'll want the moment your call volume justifies the service in the first place.</p>
            <h3 className={h3}>Flat-Rate Pricing</h3>
            <p className={p}>A fixed monthly fee covers a set (sometimes effectively unlimited) level of usage.</p>
            <p className={p}>Good for: Businesses that want a number they can budget against without watching a usage meter.</p>
            <p className={p}>Watch for: If your actual volume sits well under the cap, you may be paying for headroom you don't use. Check whether overage charges still apply past the cap.</p>
            <h3 className={h3}>Hybrid Pricing</h3>
            <p className={p}>A base fee plus a variable component, like a monthly minimum with per-minute overages layered on top.</p>
            <p className={p}>Good for: Businesses whose volume varies enough that pure flat-rate feels wasteful, but pure usage-based feels too unpredictable.</p>
            <p className={p}>Watch for: These plans are the hardest to compare side by side, since the total cost depends entirely on your specific call pattern. Always run your own numbers rather than comparing headline prices.</p>

            <h2 id="bill" className={h2}>What Actually Moves Your Bill</h2>
            <h3 className={h3}>Call Volume and Call Length</h3>
            <p className={p}>This is the single biggest factor regardless of pricing model. On a per-minute plan, longer average calls burn through your included minutes faster. On a per-call plan, a high number of short calls can still cost more than expected, since every answered call counts the same.</p>
            <p className={p}>Before you commit to any plan, pull your last 30 days of call logs if you have them. You need three numbers: total calls, average call length, and what percentage are spam or wrong numbers. Those three numbers tell you more than any pricing page.</p>
            <h3 className={h3}>Hours of Coverage</h3>
            <p className={p}>Business-hours-only coverage sits at the cheaper end. Full 24/7 coverage, including public holidays, costs more, but it's also where the highest-value calls tend to land: emergencies, after-hours bookings, and high-intent callers who won't wait until 9am to try again.</p>
            <h3 className={h3}>Industry and Compliance Requirements</h3>
            <p className={p}>Healthcare, legal, and financial services calls often involve sensitive information. Providers serving these industries may charge more to cover compliance handling, structured intake, and secure data storage. If you're in one of these categories, confirm this in writing before signing up rather than assuming standard coverage applies. Our breakdown of <Link href="/au/blog/ai-receptionist-medical-clinics-australia" className={link}>AI receptionists for medical clinics</Link> covers what to look for specifically in that space.</p>
            <h3 className={h3}>Features and Add-Ons</h3>
            <p className={p}>Calendar <Link href="/au/solutions/api-integrations" className={link}>integration</Link>, CRM sync, multilingual support, custom call flows, and advanced analytics are sometimes bundled in and sometimes billed separately. Callacy includes quote, invoice, and <Link href="/au/solutions/ai-appointment-booking" className={link}>appointment</Link> automation across every tier, including Pay As You Go, but confirm this with any provider you're comparing since practices vary widely across the market.</p>

            <h2 id="hidden-cost" className={h2}>The Hidden Cost Nobody Puts on the Pricing Page</h2>
            <p className={p}>Here's the part of the total cost equation that rarely gets discussed, and it's usually the biggest one.</p>
            <h3 className={h3}>Manual Cleanup After Calls</h3>
            <p className={p}>If a <Link href="/au/blog/best-ai-virtual-receptionist-hvac-australia" className={link}>virtual receptionist</Link> doesn't sync directly with your calendar or CRM, every single call still needs a human touch on the back end. Someone reads the message, checks availability, creates the booking, and updates the record. At even 10 calls a day, that's real hours every week that never show up on the invoice, but absolutely show up in your team's workload.</p>
            <p className={p}>This is exactly why CRM integration and appointment automation matter more than the headline price. A slightly more expensive plan that eliminates manual data entry almost always wins on total cost once you factor in staff time.</p>
            <h3 className={h3}>Unpredictable Billing on Your Best Months</h3>
            <p className={p}>Per-minute and per-call pricing have an uncomfortable property: your bill grows exactly when your business is doing well. A busy month, a marketing campaign that drives more calls, a seasonal spike, all of these translate directly into a bigger invoice on a usage-based plan. Flat-rate tiers avoid this entirely, which is worth factoring in even if the headline price looks slightly higher on paper.</p>
            <h3 className={h3}>Configuration Time on Generic Tools</h3>
            <p className={p}>A tool that isn't trained on your industry's terminology takes longer to set up properly, and it produces more misunderstood calls in the meantime. Every misunderstood call either becomes a half-complete lead someone has to manually chase and correct, or a caller who hangs up and tries the next business on the list.</p>
            <p className={p}>This is where industry-specific training and <Link href="/au/blog/how-to-customize-ai-receptionist-for-your-business" className={link}>custom agent personas</Link> pay for themselves. The time you'd otherwise spend correcting bad intake data is time your team gets back.</p>

            <h2 id="calculate" className={h2}>A Simple Way to Calculate Your Real Cost</h2>
            <p className={p}>Before comparing providers on price alone, run this quick estimate:</p>
            <ol className="mb-6 space-y-3 text-[16.5px] leading-relaxed text-gray-700 dark:text-gray-300">
              <li>1. Take the monthly plan cost.</li>
              <li>2. Estimate hours per week your team currently spends on manual call follow-up (checking messages, entering data, chasing incomplete leads). Multiply by your team's hourly cost.</li>
              <li>3. Add your realistic overage estimate based on your actual call volume, not the provider's best-case example.</li>
              <li>4. Compare that total, not the sticker price, across every provider you're considering.</li>
            </ol>
            <p className={p}>A A$249/month plan that requires five hours a week of manual cleanup is not cheaper than a A$329/month plan that requires zero.</p>
            <p className="rounded-xl border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20 px-6 py-5 mb-8 text-[16px] leading-relaxed text-gray-700 dark:text-gray-200">Stop paying twice: once for the plan, once in staff hours fixing half-finished leads. Callacy books straight into your calendar and pushes clean records into your CRM automatically. <Link href="/au" className={link}>See What's Included &rarr;</Link></p>

            <h2 id="choose" className={h2}>How to Choose Based on Your Budget and Call Pattern</h2>
            <p className={p}>Low, predictable volume (under 20 calls/month): A per-minute or Pay As You Go plan (like Callacy's A$0.35/min tier) avoids paying for capacity you won't use.</p>
            <p className={p}>Steady volume you can forecast (20-100 calls/month): A tiered flat-rate plan (Callacy Starter, A$129/month) gives you predictable billing without overpaying for headroom.</p>
            <p className={p}>Growing volume with real CRM and workflow needs: A Professional-tier plan (A$329/month) that includes CRM integration and custom training pays for itself quickly once you account for the manual work it removes.</p>
            <p className={p}>Highly variable or seasonal volume: A hybrid or enterprise plan with unlimited minutes avoids the worst-case scenario of a per-minute plan during your busiest month.</p>
            <p className={p}>Whatever you choose, ask every provider the same question before you sign anything: what is the realistic total monthly cost at my actual call volume, including any setup fees, overages, and features I'll need from day one? If a provider can't answer that clearly, that's worth treating as information in itself.</p>

            <h2 id="faq" className={h2}>Frequently Asked Questions</h2>
            <div className="space-y-3 mb-8">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.q} className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-[16px] font-semibold text-black dark:text-white">{item.q}</span>
                      <ChevronDown className={`h-4 w-4 flex-shrink-0 text-red-600 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    {isOpen && <div className="px-5 pb-5 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300">{item.a}</div>}
                  </div>
                );
              })}
            </div>

            <h2 id="bottom-line" className={h2}>The Bottom Line</h2>
            <p className={p}>The lowest number on a pricing page rarely tells you what you'll actually pay by month three. Before you sign up with any virtual receptionist, run the full total-cost estimate: the plan fee, the realistic overage at your actual volume, and the manual work you'll either eliminate or take on depending on how well the service integrates with your existing tools.</p>
            <p className={p}>Get that number right, and the "cheapest" option on paper often stops looking like the cheapest option in practice.</p>
            <p className="rounded-xl border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20 px-6 py-5 mb-8 text-[16px] leading-relaxed text-gray-700 dark:text-gray-200">Know your real monthly cost before you sign up anywhere. Try Callacy free for your first month, capped at 90 minutes, no setup fees, no lock-in contract. <a href="https://callacy.com/" className={link}>Start Your Free Month &rarr;</a></p>
          </article>

          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
