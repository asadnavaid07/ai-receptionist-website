import { useState, useEffect, useRef } from "react";
import { ChevronDown, Phone } from "lucide-react";
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import PublicFooter from "@/components/layout/public-footer";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "why-comparing", label: "Why Businesses Are Comparing These Two" },
  { id: "feature-comparison", label: "Feature Comparison at a Glance" },
  { id: "pricing", label: "Pricing Comparison" },
  { id: "differences", label: "7 Key Differences" },
  { id: "which", label: "Where Each Platform Performs Best" },
  { id: "industries", label: "Industry-Specific Considerations" },
  { id: "compliance", label: "Privacy Act Compliance" },
  { id: "faq", label: "Common Questions" },
  { id: "bottom-line", label: "The Bottom Line" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);

  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = TOC_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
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
    <div className="hidden lg:block w-56 flex-shrink-0 sticky top-24 self-start">
      <nav className="rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-5">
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
      <div className="text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 pb-3 border-b border-gray-200 dark:border-white/10">
        Contents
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
        url="https://callacy.com/au/blog/callacy-vs-vozi"
        title="Callacy vs Vozi: Which AI Receptionist Is Best in Australia?"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Is Vozi only for four industries?",
    a: "Based on publicly available information, Vozi's industry-specific configuration covers Trades, Health, Legal, and Property. Businesses outside these categories may find limited pre-built workflow support.",
  },
  {
    q: "Can Callacy match Vozi's Australian regional voices?",
    a: "Callacy's voice quality is built for natural, conversational Australian speech. Vozi offers four named regional voices (NSW, QLD, VIC, WA) for businesses where familiarity with regional voices matters to callers.",
  },
  {
    q: "Is $299/month a good value for Vozi?",
    a: "Compared to the true cost of a human receptionist in Australia ($65,000–$75,000/year per SEEK 2026 data), $299/month is cost-effective. The value comparison is whether Vozi's specific feature set justifies the price relative to Callacy's lower entry point and broader industry coverage.",
  },
  {
    q: "Does Callacy offer a free trial?",
    a: "Yes, Callacy offers a free trial. Vozi uses a Request-a-Demo model.",
  },
  {
    q: "Which platform is easier to set up?",
    a: "Callacy is designed for faster self-directed setup. Vozi's demo-led onboarding takes longer but provides more guided configuration, particularly for its four core industries.",
  },
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight mt-12 mb-4 text-black dark:text-white";
const h3 = "text-xl font-semibold mt-8 mb-3 text-black dark:text-white";
const p = "mb-4 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300";
const ul = "mb-6 space-y-2";
const li = "flex gap-3 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-300";
const bullet = <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 flex-shrink-0" />;
const th = "text-left p-4 text-[13px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10";
const td = "p-4 align-top text-[14.5px] text-gray-700 dark:text-gray-300 border-b border-gray-100 dark:border-white/5";
const tdFirst = "p-4 align-top text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5";

export default function CallacyVsVozi() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs Vozi: Which AI Receptionist Is Best in Australia?",
    description: "Compare Callacy and Vozi AI receptionists. Explore pricing, features, voice quality, industry coverage, and which suits Australian businesses best.",
    canonical: "https://callacy.com/au/blog/callacy-vs-vozi",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/au/blog/callacy-vs-vozi"},"headline":"Callacy vs Vozi: Which AI Receptionist Is Best in Australia?","description":"Compare Callacy and Vozi AI receptionists. Explore pricing, features, voice quality, industry coverage, and which suits Australian businesses best.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02"}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        <BlogHero
          category="AI Receptionist Comparison"
          categoryIcon={<Phone className="w-3.5 h-3.5" />}
          title="Callacy vs Vozi: Which AI Receptionist Is Best in Australia?"
          deck="Compare Callacy and Vozi AI receptionists. Explore pricing, features, voice quality, industry coverage, and which suits Australian businesses best."
          datePublished="2026-06-17"
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/callacy-vs-vozi.webp",
            alt: "callacy-vs-vozi",
            title: "Callacy vs Vozi: Which AI Receptionist Is Best in Australia?",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">
            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              Callacy and Vozi are both Australian-market AI receptionists that answer calls 24/7, book appointments, and capture leads automatically. Vozi starts at $299/month with a fixed pricing model and focuses on four core industries: Trades, Health, Legal, and Property. Callacy starts at $89/month, covers 12 industries including Healthcare, Real Estate, Financial Services, Government, Recruitment, Automotive, and more, and offers flexible Pay As You Go pricing for businesses with unpredictable call volume. For most Australian <Link href='/au/blog/best-ai-receptionist-for-small-business' className='underline'></Link>small businesses, the decision comes down to industry fit, pricing model, and the level of customisation your call flows require.
            </div>

            {/* Why comparing */}
            <h2 id="why-comparing" className={h2}>Why Australian Businesses Are Comparing These Two</h2>
            <p className={p}>Both <Link href='/' className='underline'>Callacy</Link> and Vozi are built specifically for the Australian market. Neither is a US platform with an Australian phone number bolted on. Both understand Australian accents, suburbs, postcodes, and the way Australians actually speak on the phone.</p>
            <p className={p}>That shared foundation makes the comparison meaningful and the differences between them worth understanding carefully before committing.</p>
            <p className={p}>This guide covers what each platform actually does, where each one falls short, and which type of Australian business is better served by each.</p>

            {/* Feature comparison */}
            <h2 id="feature-comparison" className={h2}>Callacy vs Vozi: Feature Comparison at a Glance</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Feature</th>
                    <th className={th}>Callacy</th>
                    <th className={th}>Vozi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Starting price</td><td className={td}>$89/month</td><td className={td}>$299/month</td></tr>
                  <tr><td className={tdFirst}>Pay As You Go option</td><td className={td}>Yes — $0.25/min</td><td className={td}>Not listed</td></tr>
                  <tr><td className={tdFirst}>Australian voice &amp; accent</td><td className={td}>Yes</td><td className={td}>Yes — Mia, Tom, Sofia, Liam</td></tr>
                  <tr><td className={tdFirst}>24/7 availability</td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                  <tr><td className={tdFirst}>Appointment booking</td><td className={td}>Yes — real-time calendar</td><td className={td}>Yes — Google &amp; Outlook</td></tr>
                  <tr><td className={tdFirst}>SMS follow-up</td><td className={td}>Yes</td><td className={td}>Yes — after every call</td></tr>
                  <tr><td className={tdFirst}>Lead qualification</td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                  <tr><td className={tdFirst}>Call routing &amp; escalation</td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                  <tr><td className={tdFirst}>CRM integration</td><td className={td}>Yes</td><td className={td}>Limited publicly available info</td></tr>
                  <tr><td className={tdFirst}>Industries covered</td><td className={td}>12 industries</td><td className={td}>4 industries</td></tr>
                  <tr><td className={tdFirst}>Privacy Act 1988 compliant</td><td className={td}>Yes</td><td className={td}>Australian-built</td></tr>
                  <tr><td className={tdFirst}>Free trial</td><td className={td}>Yes</td><td className={td}>Request a demo</td></tr>
                  <tr><td className={tdFirst}>Setup time</td><td className={td}>Fast</td><td className={td}>Not publicly specified</td></tr>
                </tbody>
              </table>
            </div>

            {/* Pricing */}
            <h2 id="pricing" className={h2}>Pricing Comparison</h2>
            <p className={p}>This is where the two platforms diverge most significantly.</p>
            <h3 className={h3}>Vozi pricing:</h3>
            <ul className={ul}>
              {[
                "Flat rate: $299/month",
                "Positioned as \"The Aussie Standard\"",
                "No publicly listed Pay As You Go option",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>Callacy pricing:</h3>
            <ul className={ul}>
              {[
                "Starter plan: $89/month (500 minutes, 3 AI agents, 2 concurrent calls)",
                "Pay As You Go: $0.25/minute — one month free for businesses with variable call volume",
                "Overage rate: $0.12/minute on Starter plan",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>What this means in practice:</h3>
            <p className={p}>For a business receiving 100–150 calls per month with predictable volume, Vozi's flat $299 removes the mental overhead of tracking minutes. You pay one number and move on.</p>
            <p className={p}>For a business that receives 50 calls in a quiet month and 300 in a busy one — a real estate agency during auction season, a tradie business after a storm, or a clinic with irregular demand — Callacy's flexible pricing model is significantly more cost-effective.</p>
            <p className={p}>At $89/month entry versus $299/month entry, the annual cost difference is $2,520 before any usage considerations.</p>

            {/* 7 differences */}
            <h2 id="differences" className={h2}>7 Key Differences Between Callacy and Vozi</h2>

            <h3 className={h3}>Difference 1: Industry Coverage</h3>
            <p className={p}>Vozi serves four industries out of the box: Trades, Health, Legal, and Property. Each comes with industry-specific playbooks, terminology, and integrations pre-configured.</p>
            <p className={p}>Callacy serves 12 industries: <Link href="/au/industries/healthcare" className='underline'>Healthcare</Link>, <Link className='underline' href='/au/industries/real-estate'>Real Estate</Link>, <Link href='au/industries/financial-services' className='underline'>Financial Services</Link>,<Link href='/au/industries/legal' className='underline'>Legal</Link>,<Link className='underline' href='/au/industries/education'>Education</Link> , <Link href='/au/industries/e-commerce' className='underline'>E-commerce &amp; Retail</Link>,<Link href='/au/industries/hospital-travel' className='underline'>Hospitality &amp; Travel</Link> ,<Link href="/au/industries/tradies" className='underline'>Tradies</Link>, <Link href='/au/industries/automotive' className='underline'>Automativ</Link>, <Link href="/au/industries/recruitment-hr" className='underline'>Recruitment &amp; HR</Link>, <Link href="/au/industries/government">Government</Link>, and <Link href="/au/industries/security" className='underline'>Security</Link>.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Why it matters:</span> If your business sits outside Vozi's four core industries — automotive, recruitment, government, security, and financial services — Callacy is the straightforward choice. If you're in trades, health, legal, or property and want a pre-configured solution, Vozi's industry-specific setup reduces configuration time.</p>

            <h3 className={h3}>Difference 2: Pricing Model Flexibility</h3>
            <p className={p}>Vozi's $299/month flat rate works well for businesses with consistent, predictable call volume. There is no public Pay As You Go option.</p>
            <p className={p}>Callacy offers both a subscription model and a Pay-As-You-Go option at $0.25/minute, designed specifically for Australian businesses with fluctuating call volumes week to week.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Practical example:</span> A boutique property management firm handling 40 calls in a quiet month versus 200 during a lease renewal peak pays very differently on each platform. On Callacy's Pay As You Go, that variability is priced accordingly. On Vozi's flat rate, you pay $299 regardless.</p>

            <h3 className={h3}>Difference 3: Entry Price Point</h3>
            <p className={p}>At $89/month, Callacy's entry tier is accessible for sole traders, solo practitioners, and early-stage small businesses testing <Link href='/au/blog/how-to-build-ai-receptionists'>AI reception</Link> for the first time.</p>
            <p className={p}>At $299/month, Vozi is priced for established businesses that have already validated the need and are ready to commit. It's not a test-and-learn entry point.</p>
            <p className={p}>For Australian small businesses cautious about committing to a new category of spend, the $210/month difference at entry level is meaningful.</p>

            <h3 className={h3}>Difference 4: Australian Voice Options</h3>
            <p className={p}>Vozi offers four named Australian voices: Mia (NSW), Tom (QLD), Sofia (VIC), and Liam (WA), each trained on regional Australian speech patterns, slang, suburbs, and postcodes.</p>
            <p className={p}>Callacy's voice quality is built around natural conversation handling — pauses, interruptions, and accented speech — in a way callers don't immediately identify as automated.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">The distinction:</span> Vozi's named regional voices are a thoughtful design choice for businesses where regional familiarity matters — such as a Brisbane tradie business, a Melbourne clinic, or a Perth law firm. Callacy's approach prioritises conversational naturalness across all Australian contexts.</p>

            <h3 className={h3}>Difference 5: SMS Follow-Up</h3>
            <p className={p}>Vozi sends an automatic SMS after every call with confirmation details, address, and a calendar link. It's built into the core product, not an add-on.</p>
            <p className={p}>Callacy also supports SMS follow-up and CRM logging post-call.</p>
            <p className={p}>Both platforms cover this. The execution detail that matters is the content of the SMS — what information it sends, how it's customised, and whether it includes booking confirmation, directions, and cancellation options (all visible in Vozi's product demo).</p>

            <h3 className={h3}>Difference 6: Setup and Onboarding</h3>
            <p className={p}>Vozi uses a "Request a Demo" model, where you speak with their team before going live. This guided approach suits businesses that want hand-holding through setup and industry-specific configuration.</p>
            <p className={p}>Callacy is designed for faster, more self-directed setup — built for non-technical business owners who want to go live without a sales process in the way.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Which is better:</span> It depends on what you want. If you'd rather have an expert configure your AI receptionist based on your specific industry and <Link href="/au/solutions/ai-workflow-automation">workflows</Link>, Vozi's demo-led model is an advantage. If you want to get live quickly and test before committing, Callacy's approach is faster.</p>

            <h3 className={h3}>Difference 7: Business Scale and Use Case</h3>
            <p className={p}>Vozi's positioning of "The Aussie Standard" at $299/month with four focused industries suggests it's built for established service businesses that have already decided they need AI call answering and want a polished, pre-configured solution.</p>
            <p className={p}>Callacy's <Link href="/pricing">pricing </Link>tiers, 12 industries, and Pay As You Go flexibility suggest it's built for a broader range of Australian businesses — from solo operators testing the category to growing businesses across less traditional industries.</p>

            {/* Which */}
            <h2 id="which" className={h2}>Where Each Platform Performs Best</h2>
            <h3 className={h3}>Callacy is the stronger choice when:</h3>
            <ul className={ul}>
              {[
                "Your business is outside the four Vozi industries: automotive, government, security, and financial services, as well as recruitment and e-commerce.",
                "Call volume fluctuates significantly month to month.",
                "You want a lower entry price to test AI reception before fully committing.",
                "You need flexible pricing that doesn't penalise quiet months.",
                "You're running a Pay-As-You-Go operation where the predictability of spend matters.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>Vozi is the stronger choice when:</h3>
            <ul className={ul}>
              {[
                "You're in Trades, Health, Legal, or Property and want industry playbooks pre-configured out of the box.",
                "You prefer a demo-led, guided onboarding process.",
                "Consistent flat-rate pricing is worth more to you than flexibility.",
                "Regional Australian voice matching (NSW, QLD, VIC, WA) is a priority for your caller experience.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>

            {/* Industry-specific */}
            <h2 id="industries" className={h2}>Industry-Specific Considerations for Australian Businesses</h2>
            <p className={p}><span className="font-semibold text-black dark:text-white">Trades (Sparkies, plumbers, HVAC).</span> Both platforms cover this. Vozi captures urgent jobs, qualifies leads, and books on the spot. Callacy's Tradies industry page covers the same core workflows. The differentiator here is voice preference and pricing model.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Health (Allied health, dental, vet).</span> Vozi books appointments, takes pre-screening notes, and sends confirmations. Callacy's <Link href="/au/industries/healthcare" className='underline'>Healthcare industry page </Link>covers GP clinics, allied health, and specialist practices with Privacy Act 1988 compliance. For health businesses, both platforms require verification that their data handling meets the Australian Privacy Principles.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Legal (Family, conveyancing, intake).</span> Vozi intakes new clients, captures matter details, and flags urgency. Callacy's Legal industry page covers similar intake and after-hours enquiry capture. For complex legal intake, verify that either platform's escalation logic handles sensitive call types appropriately.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Property (Real estate, strata, PM).</span> Vozi logs maintenance requests, schedules inspections, and qualifies enquiries. Callacy's Real Estate industry page covers after-hours enquiry capture and lead qualification. Both address the core after-hours problem that costs property businesses every weekend.</p>
            <p className={p}><span className="font-semibold text-black dark:text-white">Industries Vozi doesn't cover:</span> Automotive, Financial Services, Government, Security, Recruitment &amp; HR, E-commerce &amp; Retail, Hospitality &amp; Travel — all covered by Callacy, none pre-configured by Vozi.</p>

            {/* Compliance */}
            <h2 id="compliance" className={h2}>Privacy Act Compliance: What Both Platforms Must Meet</h2>
            <p className={p}>Both Callacy and Vozi are Australian-built platforms. However, "Australian-built" does not automatically mean fully compliant with all obligations under Australia's Privacy Act 1988 and the Australian Privacy Principles.</p>
            <p className={p}>For any AI receptionist handling patient data, client intake, or personal financial information, the following questions apply to both platforms:</p>
            <ul className={ul}>
              {[
                "Where is call data stored? (Australian data residency)",
                "Is data encrypted in transit and at rest?",
                "Does the platform have a notifiable data breach process? (Required under the NDB scheme)",
                "Can client data be deleted on request? (APP 13)",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <p className={p}>All private-sector health service providers must comply with the APPs, regardless of their annual turnover. Verify these obligations in writing with whichever platform you choose.</p>

            {/* FAQ */}
            <h2 id="faq" className={h2}>Common Questions When Comparing Callacy and Vozi</h2>
            <div className="border-t border-gray-200 dark:border-white/10">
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

            {/* Bottom line */}
            <div id="bottom-line" className="mt-12 rounded-2xl bg-gray-50 dark:bg-white/[0.03] border-l-4 border-red-600 px-7 py-7">
              <h2 className="text-2xl font-bold mb-4 text-black dark:text-white">The Bottom Line</h2>
              <p className={p}>Callacy and Vozi are both serious, Australian-built AI receptionist platforms. Neither is the wrong choice for the right business.</p>
              <p className={p}><span className="font-semibold text-black dark:text-white">Choose Vozi</span> if you're in Trades, Health, Legal, or Property; you want pre-configured industry playbooks; guided onboarding matters to you; and consistent flat-rate pricing at $299/month suits your call volume.</p>
              <p className={p}><span className="font-semibold text-black dark:text-white">Choose Callacy</span> if your business is outside Vozi's four industries, call volume varies significantly, you want a lower entry price to test the category, or you need Pay As You Go flexibility without penalising quiet months.</p>
              <p className="mb-0 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300">The missed call problem is the same for both. The solution that fits your business is the one worth choosing.</p>
            </div>

            {/* CTA */}
            <div className="mt-10 rounded-2xl bg-gradient-to-br from-rose-600 to-red-800 px-8 py-10 text-center text-white shadow-xl shadow-rose-500/20">
              <h3 className="text-2xl font-bold mb-3">See how Callacy handles inbound calls for Australian businesses</h3>
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 transition-transform hover:scale-105"
              >
                Book a free demo →
              </a>
            </div>

          </article>

          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}