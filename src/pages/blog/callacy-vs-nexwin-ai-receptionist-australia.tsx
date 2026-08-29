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
  { id: "faq", label: "Frequently Asked Questions" },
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
        url="https://callacy.com/au/blog/callacy-vs-nexwin-ai-receptionist-australia"
        title="Callacy vs Nexwin: Which AI Receptionist Is Best in Australia?"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Is Callacy cheaper than Nexwin?",
    a: "At the entry level, yes — Callacy starts at $89/month versus Nexwin's $249/month. For high-volume businesses that receive 400+ calls per month, Nexwin's unlimited-minutes model can be more cost-effective. For low- to medium-volume businesses, Callacy is significantly cheaper.",
  },
  {
    q: "Does Nexwin offer Pay-As-You-Go pricing?",
    a: "Based on publicly available information, Nexwin uses a flat-rate monthly model with unlimited minutes. There is no Pay As You Go option listed. Callacy offers Pay As You Go at $0.25/minute — suited for businesses with variable or seasonal call volume.",
  },
  {
    q: "Does Callacy include website chat like Nexwin's N-Chat?",
    a: "Callacy focuses on phone call handling. Nexwin's N-Chat website chat widget is a separate product included in Nexwin's offering. If you need both phone and website chat covered from a single platform, Nexwin's dual-product approach is an advantage.",
  },
  {
    q: "Which platform is better for tradies?",
    a: "Both platforms serve trade businesses well. Nexwin's unlimited minutes and free setup suit high-volume trade businesses. Callacy's lower entry price suits tradies testing AI reception or operating at lower call volumes. For trades businesses using ServiceM8 or Simpro integrations, evaluate Johnni.ai as well.",
  },
  {
    q: "Which platform covers more industries?",
    a: "Callacy covers 11 industries: Healthcare, Real Estate, Financial Services, Legal, E-commerce, Hospitality, Tradies, Automotive, Recruitment, Government, and Security. Nexwin's primary focus is Tradies, Medical, and Real Estate.",
  },
  {
    q: "Is Nexwin HIPAA compliant?",
    a: "Yes, Nexwin holds HIPAA and ISO compliance certifications. Callacy aligns with Australia's Privacy Act 1988 and Australian Privacy Principles. For health businesses, verify compliance documentation in writing with your chosen provider before deploying.",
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
const lead = "font-semibold text-black dark:text-white";

export default function CallacyVsNexwin() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs Nexwin",
    description: "Callacy starts at $89/month across 11 industries. Nexwin starts at $249/month with unlimited minutes and website chat. Honest comparison of pricing, features, and which Australian business each one suits best.",
    canonical: "https://callacy.com/au/blog/callacy-vs-nexwin-ai-receptionist-australia",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"BlogPosting","mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/au/blog/callacy-vs-nexwin-ai-receptionist-australia"},"headline":"Callacy vs Nexwin","description":"Callacy starts at $89/month across 11 industries. Nexwin starts at $249/month with unlimited minutes and website chat. Honest comparison of pricing, features, and which Australian business each one suits best.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02"}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        <BlogHero
          category="AI Receptionist Comparison"
          categoryIcon={<Phone className="w-3.5 h-3.5" />}
          title="Callacy vs Nexwin: Which AI Receptionist Is Best in Australia?"
          deck="Callacy starts at $89/month across 11 industries. Nexwin starts at $249/month with unlimited minutes and website chat. Honest comparison of pricing, features, and which Australian business each one suits best."
          datePublished="2026-06-27"
          homeHref="/au"
          blogHref="/au/blog"
          image={{
            src: "/BlogPictures/callacy-vs-nexwin-ai-receptionist-australia.webp",
            alt: "Callacy vs Nexwin",
            title: "Callacy vs Nexwin: Which AI Receptionist Is Best in Australia?",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex gap-12 items-start">
          <article className="flex-1 min-w-0">
            <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50 dark:bg-rose-950/20 px-6 py-5 mb-8 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
              Callacy and Nexwin are both Australian-built AI receptionists that answer <Link href="/au/blog/how-ai-phone-agents-handle-multiple-calls" className="text-primary hover:underline">calls</Link> 24/7, book appointments, and automatically capture leads. Nexwin starts at $249/month with unlimited minutes, a flat-rate model, and a dual product offering: N-Voice for phone calls and N-Chat for website enquiries. Callacy starts at $89/month and covers 11 industries, including Financial Services, Government, Automotive, Recruitment, and E-commerce. Nexwin doesn't pre-configure these, and Callacy offers Pay-As-You-Go pricing for businesses with variable call volume. The right choice depends on your industry, call volume predictability, and whether you need phone-only or multi-channel coverage.
            </div>

            {/* Why comparing */}
            <h2 id="why-comparing" className={h2}>Why Australian Businesses Are Comparing These Two</h2>
            <p className={p}>Both <Link href="/au" className="text-primary hover:underline">Callacy</Link> and Nexwin are built specifically for the Australian market. Neither is a US platform adapted for local use. Both use natural Australian voices, understand Australian English and local terminology, and are designed for the way Australian businesses actually operate.</p>
            <p className={p}>That shared foundation makes this a genuinely useful comparison because the differences between them are real, and choosing the wrong one costs money.</p>
            <p className={p}>A tradie in Brisbane receiving 30 calls a month has different needs than a financial services firm in Sydney fielding 300 enquiries. A business with predictable call volume needs a different <Link href="/au/pricing" className="text-primary hover:underline">pricing</Link> model than one that experiences peak-season surges.</p>
            <p className={p}>This guide breaks down exactly where each platform performs, where each one falls short, and which type of Australian business is better served by each.</p>

            {/* Feature comparison */}
            <h2 id="feature-comparison" className={h2}>Callacy vs Nexwin: Feature Comparison at a Glance</h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-6">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Feature</th>
                    <th className={th}>Callacy</th>
                    <th className={th}>Nexwin</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>Starting price</td><td className={td}>$89/month</td><td className={td}>$249/month</td></tr>
                  <tr><td className={tdFirst}>Pay As You Go option</td><td className={td}>Yes — $0.25/min</td><td className={td}>No — flat rate only</td></tr>
                  <tr><td className={tdFirst}>Unlimited minutes</td><td className={td}>No — 500 min on Starter</td><td className={td}>Yes — unlimited on all plans</td></tr>
                  <tr><td className={tdFirst}>Australian voice</td><td className={td}>Yes</td><td className={td}>Yes — natural Australian voice</td></tr>
                  <tr><td className={tdFirst}>24/7 availability</td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                  <tr><td className={tdFirst}>Appointment booking</td><td className={td}>Yes — real-time calendar</td><td className={td}>Yes — Google Calendar</td></tr>
                  <tr><td className={tdFirst}>SMS follow-up</td><td className={td}>Yes</td><td className={td}>Yes — text with job details</td></tr>
                  <tr><td className={tdFirst}>Lead qualification</td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                  <tr><td className={tdFirst}>Call transfers</td><td className={td}>Yes</td><td className={td}>Yes — with custom trigger rules</td></tr>
                  <tr><td className={tdFirst}>Website chat (N-Chat)</td><td className={td}>No</td><td className={td}>Yes — included</td></tr>
                  <tr><td className={tdFirst}>Spam filtering</td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                  <tr><td className={tdFirst}>Free setup</td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                  <tr><td className={tdFirst}>Free trial</td><td className={td}>Yes</td><td className={td}>Yes — 7 days, 100 minutes</td></tr>
                  <tr><td className={tdFirst}>No lock-in contracts</td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                  <tr><td className={tdFirst}>Industries covered</td><td className={td}>11 industries</td><td className={td}>Tradies, Medical, Real Estate (primary focus)</td></tr>
                  <tr><td className={tdFirst}>HIPAA compliant</td><td className={td}>Yes</td><td className={td}>Yes — HIPAA &amp; ISO</td></tr>
                  <tr><td className={tdFirst}>Data stays in Australia</td><td className={td}>Yes</td><td className={td}>Yes</td></tr>
                </tbody>
              </table>
            </div>

            {/* Pricing */}
            <h2 id="pricing" className={h2}>Pricing Comparison</h2>
            <h3 className={h3}>Nexwin pricing:</h3>
            <ul className={ul}>
              {[
                "Flat rate: $249/month",
                "Unlimited calls — no per-minute charges, no overage fees",
                "No setup fee",
                "7-day free trial with 100 minutes",
                "No lock-in contracts",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>Callacy pricing:</h3>
            <ul className={ul}>
              {[
                "Starter plan: $89/month (500 minutes, 3 AI agents, 2 concurrent calls, $0.12/min overage)",
                "Pay As You Go: $0.25/minute — one month free for businesses with variable call volume",
                "No setup fee",
                "Free trial available",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>What this means in practice:</h3>
            <p className={p}>Nexwin's unlimited minutes model is genuinely valuable for businesses with high or unpredictable call volume. If your business receives 400+ calls a month, a flat $249 with no overage is financially predictable and cost-effective at scale.</p>
            <p className={p}>Callacy's lower entry point makes more sense for businesses testing the category, operating at lower call volumes, or experiencing significant month-to-month variation where paying per minute is cheaper than committing to a flat rate.</p>

            <h3 className={h3}>Annual cost comparison at different call volumes:</h3>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 mb-3">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    <th className={th}>Monthly Calls</th>
                    <th className={th}>Callacy (Starter)</th>
                    <th className={th}>Callacy (Pay As You Go)</th>
                    <th className={th}>Nexwin</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className={tdFirst}>50 calls/month</td><td className={td}>$89/mo = $1,068/yr</td><td className={td}>~$37/mo = ~$444/yr</td><td className={td}>$249/mo = $2,988/yr</td></tr>
                  <tr><td className={tdFirst}>150 calls/month</td><td className={td}>$89/mo = $1,068/yr</td><td className={td}>~$112/mo = ~$1,344/yr</td><td className={td}>$249/mo = $2,988/yr</td></tr>
                  <tr><td className={tdFirst}>400+ calls/month</td><td className={td}>$89 + overage</td><td className={td}>Higher</td><td className={td}>$249/mo = $2,988/yr — best value</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mb-8 text-[13.5px] italic text-gray-500 dark:text-gray-400">Estimates are based on the average call duration of 3 minutes.</p>

            {/* 7 differences */}
            <h2 id="differences" className={h2}>7 Key Differences Between Callacy and Nexwin</h2>

            <h3 className={h3}>Difference 1: Pricing Model</h3>
            <p className={p}>Nexwin charges a flat monthly fee with unlimited calls, no per-minute charges, regardless of how many calls come in. This is a genuine advantage for high-volume businesses. One busy Monday morning won't spike your bill.</p>
            <p className={p}>Callacy offers tiered subscription pricing starting at $89/month, plus a Pay-As-You-Go option at $0.25/minute. For low- to medium-volume businesses, Callacy is significantly cheaper. For very high-volume businesses, Nexwin's unlimited model becomes more competitive.</p>
            <p className={p}><span className={lead}>Bottom line:</span> High volume favours Nexwin's flat rate. Low-to-medium volume favours Callacy's entry pricing.</p>

            <h3 className={h3}>Difference 2: Website Chat (N-Chat)</h3>
            <p className={p}>Nexwin offers two products: N-Voice (phone answering) and N-Chat (website chat widget). Both are managed from a single dashboard. For businesses that want AI covering both their phone and website enquiries simultaneously, this is a meaningful advantage.</p>
            <p className={p}>Callacy focuses on phone call handling. If your primary missed-opportunity problem is phone calls rather than website chat, this distinction may not matter. But if you're losing leads through both channels, Nexwin's dual-product approach addresses both in one subscription.</p>

            <h3 className={h3}>Difference 3: Industry Coverage</h3>
            <p className={p}>Nexwin's primary industry focus is Tradies, Medical, and Real Estate, with dedicated pages and pre-configured workflows for these segments.</p>
            <p className={p}>Callacy covers 11 industries, including <Link href="/au/industries/healthcare" className="text-primary hover:underline">Healthcare</Link>, <Link href="/au/industries/real-estate" className="text-primary hover:underline">Real Estate</Link>, <Link href="/au/industries/financial-services" className="text-primary hover:underline">Financial Services</Link>, <Link href="/au/industries/legal" className="text-primary hover:underline">Legal</Link>, <Link href="/au/industries/e-commerce" className="text-primary hover:underline">E-commerce &amp; Retail</Link>, <Link href="/au/industries/hospital-travel" className="text-primary hover:underline">Hospitality &amp; Travel</Link>, <Link href="/au/industries/tradies" className="text-primary hover:underline">Tradies</Link>, <Link href="/au/industries/automotive" className="text-primary hover:underline">Automotive</Link>, <Link href="/au/industries/recruitment-hr" className="text-primary hover:underline">Recruitment &amp; HR</Link>, <Link href="/au/industries/government" className="text-primary hover:underline">Government</Link>, and <Link href="/au/industries/security" className="text-primary hover:underline">Security</Link>.</p>
            <p className={p}>For businesses in Financial Services, Government, Automotive, Recruitment, or E-commerce industries, Nexwin doesn't pre-configure. Callacy is the clearer choice.</p>

            <h3 className={h3}>Difference 4: Entry Price Point</h3>
            <p className={p}>At $89/month, Callacy's Starter plan is accessible for sole traders, solo practitioners, and small businesses testing AI adoption for the first time. The Pay As You Go option at $0.25/minute means a business receiving 20 calls a month pays roughly $15, not $249.</p>
            <p className={p}>At $249/month, Nexwin is positioned for established businesses that have already validated the need and are committing to a solution. It's not a low-risk test entry point.</p>
            <p className={p}>For Australian small businesses cautious about new category spend — particularly sole traders, new practices, and seasonal businesses — the $160/month entry price difference is significant.</p>

            <h3 className={h3}>Difference 5: Call Transfer Rules</h3>
            <p className={p}>Nexwin allows detailed call transfer configuration. Businesses can set rules for which calls get forwarded to a mobile, including emergencies, VIP clients, or callers who specifically ask for a human. This level of routing control is particularly useful for trades businesses handling urgent callouts.</p>
            <p className={p}>Callacy also supports call routing and escalation. The configuration depth for specific trigger conditions is comparable for standard use cases.</p>

            <h3 className={h3}>Difference 6: Setup and Onboarding</h3>
            <p className={p}>Both platforms offer free setup with no lock-in contracts. Nexwin explicitly includes free setup as part of the service; they configure the AI based on your business information, reducing the effort required of the business owner.</p>
            <p className={p}>Callacy is designed for fast self-directed setup and is built for non-technical owners who want to go live quickly without a lengthy onboarding process.</p>
            <p className={p}><span className={lead}>Which is better:</span> Depends on your preference. If you want someone to handle configuration for you, Nexwin's setup service is an advantage. If you want to control the configuration yourself and go live faster, Callacy's approach suits.</p>

            <h3 className={h3}>Difference 7: Compliance</h3>
            <p className={p}>Both platforms are Australian-built with data stored in Australia. Nexwin holds HIPAA and ISO compliance certifications, which are particularly relevant for <Link href="/au/blog/ai-receptionist-medical-practice-sydney" className="text-primary hover:underline">medical</Link> and dental clinics handling patient data.</p>
            <p className={p}>Callacy operates in accordance with data storage and processing practices that align with Australia's Privacy Act 1988 and the Australian Privacy Principles (APPs).</p>
            <p className={p}>For health businesses specifically: verify that either platform's compliance documentation meets your specific obligations under the APPs and the Notifiable Data Breaches scheme before deploying.</p>

            {/* Which */}
            <h2 id="which" className={h2}>Where Each Platform Performs Best</h2>
            <h3 className={h3}>Callacy is the stronger choice when:</h3>
            <ul className={ul}>
              {[
                "Your business is outside Nexwin's primary industries: Financial Services, Automotive, Government, Recruitment, E-commerce, Security, Hospitality.",
                "Call volume is low to medium (under 300 calls/month). Callacy is significantly cheaper.",
                "You want Pay-As-You-Go flexibility for seasonal or variable call volume.",
                "Lower entry price matters — testing the category before committing to $249/month.",
                "You need coverage across 11 industries from a single platform.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <h3 className={h3}>Nexwin is the stronger choice when:</h3>
            <ul className={ul}>
              {[
                "Call volume is high (400+ calls/month) — unlimited minutes deliver real value at scale.",
                "You want phone + website chat covered in a single subscription (N-Voice + N-Chat).",
                "You're in Tradies, Medical, or Real Estate and want pre-configured workflows.",
                "You want free setup handled by the provider rather than a self-directed configuration.",
                "HIPAA and ISO certification documentation is required for your compliance obligations.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>

            {/* Industry-specific */}
            <h2 id="industries" className={h2}>Industry-Specific Considerations</h2>
            <p className={p}><span className={lead}>Tradies (Plumbers, Electricians, HVAC).</span> Both platforms cover trades well. Nexwin's unlimited minutes and free setup are appealing for busy trade businesses with high inbound volume. Callacy's lower entry price suits tradies testing AI reception for the first time. If you use ServiceM8 or Simpro, also evaluate Johnni.ai, which specialises in trade integrations.</p>
            <p className={p}><span className={lead}>Medical and Dental Clinics.</span> Nexwin's HIPAA compliance documentation is a relevant credential for health businesses. Callacy's Healthcare industry page covers GP clinics, allied health, and specialist practices, with alignment to the Privacy Act 1988. For health businesses, verify compliance documentation in writing with either provider before deploying.</p>
            <p className={p}><span className={lead}>Real Estate Agencies.</span> Both platforms handle after-hours enquiry capture, lead qualification, and inspection booking. The decision here comes down to call volume and pricing model. High-volume agencies benefit from Nexwin's unlimited minutes; lower-volume agencies save significantly on Callacy's entry pricing.</p>
            <p className={p}><span className={lead}>Financial Services, Government, Automotive, and Recruitment.</span> These industries are covered by Callacy's 11-industry framework. Nexwin's primary focus doesn't pre-configure for these segments. Callacy is the clearer choice for businesses in these categories.</p>

            {/* Compliance */}
            <h2 id="compliance" className={h2}>Privacy Act Compliance: What Both Platforms Must Meet</h2>
            <p className={p}>Both Callacy and Nexwin are Australian-built platforms with data stored in Australia. For any AI receptionist handling patient data, client intake, or sensitive personal information, the following applies to both:</p>
            <ul className={ul}>
              {[
                "Privacy Act 1988 — all private sector businesses handling personal information must comply with the Australian Privacy Principles (APPs).",
                "Notifiable Data Breaches scheme — data breach notification obligations apply regardless of business size for health service providers.",
                "Data residency — confirm that call recordings, transcripts, and client details are stored within Australia.",
              ].map((t) => <li key={t} className={li}>{bullet}<span>{t}</span></li>)}
            </ul>
            <p className={p}>Nexwin holds HIPAA and ISO certifications. Callacy aligns with the APPs' requirements. Before deploying either platform in a regulated industry, confirm in writing with your provider that compliance obligations are met.</p>

            {/* FAQ */}
            <h2 id="faq" className={h2}>Frequently Asked Questions</h2>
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
              <p className={p}>Callacy and Nexwin are both serious, Australian-built AI receptionist platforms. The comparison is genuinely close, and the right answer depends on your specific business situation.</p>
              <p className={p}><span className={lead}>Choose Nexwin</span> if call volume is high (400+ calls/month), you want phone and website chat covered in one subscription, you're in Tradies, Medical, or Real Estate with pre-configured workflows, and you want free setup handled by the provider.</p>
              <p className="mb-0 text-[16px] leading-relaxed text-gray-700 dark:text-gray-300"><span className={lead}>Choose Callacy</span> if you're outside Nexwin's core industries, call volume is low to medium, Pay As You Go flexibility matters, or you want a lower entry price to test AI reception before committing to $249/month. The missed-call problem is real for customers on both platforms — the solution that fits your volume, industry, and budget is the one to choose.</p>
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
