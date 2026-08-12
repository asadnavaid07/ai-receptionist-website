import { useState, useEffect, useRef } from "react";
import { Scale } from "lucide-react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "what-they-do",   label: "What Callacy and Avoca Actually Do" },
  { id: "core-difference", label: "The Core Difference" },
  { id: "comparison",     label: "Side-by-Side Comparison" },
  { id: "callacy-fit",    label: "Callacy Is the Right Fit If..." },
  { id: "avoca-fit",      label: "Avoca Is the Right Fit If" },
  { id: "pricing-gap",    label: "The Pricing Gap Is Significant" },
  { id: "neither",        label: "When Neither Is the Right Answer" },
  { id: "faq",            label: "Frequently Asked Questions" },
  { id: "bottom-line",    label: "The Bottom Line" },
];

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = TOC_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );
    els.forEach(el => observer.observe(el));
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
    <div className="smb-toc-rail">
      <nav className="smb-toc-sidebar">
        <div className="smb-toc-heading">Table of Contents</div>
        <ol ref={listRef} className="smb-toc-list blog-toc-scroll">
        {TOC_ITEMS.map(({ id, label }, i) => (
          <li key={id} className={activeId === id ? "smb-toc-active" : ""}>
            <button onClick={() => scrollTo(id)}>
              <span className="smb-toc-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="smb-toc-label">{label}</span>
            </button>
          </li>
        ))}
        </ol>
      </nav>

      <BlogTrialCTA />
      <BlogShare
        url="https://callacy.com/blog/callacy-vs-avoca"
        title="Callacy vs Avoca: Which AI Receptionist Is Right for Your Business in 2026"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "Is Callacy better than Avoca for small businesses?",
    a: "For small businesses, yes. Callacy is built specifically for small and mid-sized operations that need professional call handling, fast setup, and predictable pricing. Avoca is an enterprise platform designed for home service franchises with dedicated CSR teams and $3M+ in annual revenue. Most small businesses will find Avoca's pricing, setup complexity, and feature set to be more than they need.",
  },
  {
    q: "How much does Avoca cost compared to Callacy?",
    a: "Callacy's Starter plan begins at $89/month. Avoca does not publish pricing and requires a custom sales process. Based on public estimates and its enterprise positioning, Avoca is priced between $1,000 and $3,000 per month significantly more than small-business-focused alternatives.",
  },
  {
    q: "Does Avoca work without ServiceTitan?",
    a: "Avoca primarily integrates with ServiceTitan and Housecall Pro. While it supports some other field service management platforms, its core product is built around the ServiceTitan ecosystem. Businesses not running ServiceTitan or Housecall Pro will find limited integration depth.",
  },
  {
    q: "Can Callacy handle the same call volume as Avoca?",
    a: "Callacy handles unlimited simultaneous calls, so call volume is not a constraint at any business size. The platform scales from a solo practitioner to a multi-location operation without locking features behind premium tiers.",
  },
  {
    q: "Does Callacy offer a free trial?",
    a: "Yes. Callacy offers a free trial with no credit card required. Avoca requires a demo and a custom sales process before pricing is disclosed.",
  },
];

export default function CallacyVsAvoca() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Callacy vs Avoca: Which AI Receptionist Is Right for Your Business in 2026 | Callacy",
    description: "Callacy and Avoca are both AI receptionists, but they serve very different businesses. Here's an honest side-by-side comparison to help you choose the right one.",
    canonical: "https://callacy.com/blog/callacy-vs-avoca",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/callacy-vs-avoca"},"name":"Callacy vs Avoca: Which AI Receptionist Is Right for Your Business in 2026","headline":"Callacy vs Avoca: Which AI Receptionist Is Right for Your Business in 2026","description":"Callacy and Avoca are both AI receptionists, but they serve very different businesses. Here's an honest side-by-side comparison to help you choose the right one.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.5","reviewCount":"76","bestRating":"5","worstRating":"1"}}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <style>{`
        :root {
          --brand-primary: #A93226; --brand-dark: #7B1D1D; --brand-soft: #FDF2F1;
          --bg: #FFFFFF; --bg-soft: #FAF8F7; --bg-card: #FFFFFF;
          --text: #1A1A1A; --text-muted: #5B6471; --text-light: #8A93A1;
          --border: #E8E2E0;
          --success-bg: #ECFDF5; --success: #047857; --success-text: #064E3B;
          --danger-bg: #FEF2F2; --danger: #DC2626;
          --info-bg: #FDF2F1; --info: #A93226;
          --radius-sm: 6px; --radius: 10px; --radius-lg: 14px;
        }
        .smb-page * { box-sizing: border-box; margin: 0; padding: 0; }
        .smb-page { font-family: 'Inter',-apple-system,BlinkMacSystemFont,sans-serif; background: var(--bg-soft); color: var(--text); line-height: 1.7; font-size: 16px; -webkit-font-smoothing: antialiased; }
        .smb-outer-wrap { max-width: 1380px; margin: 0 auto; padding: 0 24px; display: flex; gap: 48px; align-items: flex-start; }
        .smb-container { flex: 1; min-width: 0; background: var(--bg); padding: 48px 56px 80px; }
        .smb-breadcrumb { font-size: 13px; color: var(--text-light); margin-bottom: 24px; }
        .smb-breadcrumb a { color: var(--text-light); text-decoration: none; }
        .smb-breadcrumb a:hover { color: var(--brand-primary); }
        .smb-back-link { display: inline-flex; align-items: center; gap: 6px; font-size: 13.5px; font-weight: 600; color: var(--text-muted); text-decoration: none; margin-bottom: 20px; transition: color 0.15s; }
        .smb-back-link svg { width: 16px; height: 16px; }
        .smb-back-link:hover { color: var(--brand-primary); }
        .smb-page h1 { font-size: 38px; font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; margin-bottom: 16px; color: var(--text); }
        .smb-post-meta { display: flex; gap: 16px; align-items: center; font-size: 13px; color: var(--text-light); margin-bottom: 32px; padding-bottom: 24px; border-bottom: 1px solid var(--border); margin-top: 40px; }
        .smb-author { display: flex; align-items: center; gap: 8px; }
        .smb-author-avatar { width: 28px; height: 28px; border-radius: 50%; background: var(--brand-primary); color: white; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; }
        .smb-direct-answer { background: var(--info-bg); border-left: 4px solid var(--info); border-radius: var(--radius); padding: 20px 24px; margin-bottom: 32px; font-size: 15.5px; line-height: 1.7; }
        .smb-page p { margin-bottom: 16px; color: var(--text); font-size: 16px; line-height: 1.75; }
        .smb-page h2 { font-size: 26px; font-weight: 700; letter-spacing: -0.01em; margin: 48px 0 16px; line-height: 1.3; }
        .smb-page h3 { font-size: 20px; font-weight: 600; margin: 32px 0 12px; line-height: 1.35; }
        .smb-takeaways { background: var(--bg-soft); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 24px 28px; margin: 24px 0 40px; }
        .smb-takeaways-title { font-size: 18px; font-weight: 700; margin: 0 0 16px; display: flex; align-items: center; gap: 10px; }
        .smb-takeaways ul { list-style: none; padding: 0; margin: 0; }
        .smb-takeaways li { padding: 8px 0 8px 24px; position: relative; font-size: 14.5px; line-height: 1.6; color: var(--text-muted); }
        .smb-takeaways li::before { content: ''; position: absolute; left: 0; top: 14px; width: 12px; height: 2px; background: var(--brand-primary); border-radius: 2px; }
        .smb-takeaways li strong { color: var(--text); font-weight: 600; }
        .smb-table-wrap { margin: 24px 0 40px; border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; }
        .smb-table-wrap table { width: 100%; border-collapse: collapse; font-size: 14.5px; }
        .smb-table-wrap thead { background: var(--bg-soft); }
        .smb-table-wrap th { text-align: left; padding: 14px 20px; font-weight: 600; font-size: 13px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-muted); border-bottom: 1px solid var(--border); }
        .smb-table-wrap td { padding: 13px 20px; border-bottom: 1px solid var(--border); vertical-align: top; }
        .smb-table-wrap tr:last-child td { border-bottom: none; }
        .smb-table-wrap tr:nth-child(even) { background: var(--bg-soft); }
        .smb-table-wrap td:first-child { font-weight: 600; color: var(--text); }
        .smb-cta-box { background: linear-gradient(135deg, #A93226 0%, #7B1D1D 100%); border-radius: var(--radius-lg); padding: 40px 32px; margin: 40px 0; text-align: center; color: white; position: relative; overflow: hidden; box-shadow: 0 12px 32px rgba(169,50,38,0.22); }
        .smb-cta-box::before { content: ''; position: absolute; top: -50%; right: -20%; width: 400px; height: 400px; background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%); }
        .smb-cta-box h3 { font-size: 24px; font-weight: 700; margin: 0 0 8px; color: white; position: relative; }
        .smb-cta-box p { font-size: 15px; opacity: 0.9; margin: 0 0 20px; color: white; position: relative; }
        .smb-cta-feats { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; margin: 0 0 24px; position: relative; }
        .smb-cta-feats span { font-size: 13px; font-weight: 600; color: white; display: inline-flex; align-items: center; gap: 6px; }
        .smb-cta-btn { display: inline-flex; align-items: center; gap: 8px; background: white; color: var(--brand-primary); padding: 14px 32px; border-radius: var(--radius); font-size: 15px; font-weight: 700; text-decoration: none; transition: transform 0.15s, box-shadow 0.15s; position: relative; box-shadow: 0 4px 12px rgba(0,0,0,0.12); }
        .smb-cta-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(0,0,0,0.18); }
        .smb-faq-item { border-bottom: 1px solid var(--border); }
        .smb-faq-item:first-child { border-top: 1px solid var(--border); }
        .smb-faq-btn { width: 100%; background: none; border: none; text-align: left; padding: 20px 0; font-size: 16.5px; font-weight: 600; color: var(--text); cursor: pointer; display: flex; justify-content: space-between; align-items: center; font-family: inherit; }
        .smb-faq-btn:hover { color: var(--brand-primary); }
        .smb-faq-icon { width: 28px; height: 28px; background: var(--bg-soft); border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; margin-left: 16px; font-size: 18px; color: var(--text-muted); transition: transform 0.2s; }
        .smb-faq-icon.open { transform: rotate(45deg); }
        .smb-faq-answer { padding: 0 0 20px; color: var(--text-muted); font-size: 15px; line-height: 1.7; }
        .smb-bottom-line { background: var(--bg-soft); border-radius: var(--radius-lg); padding: 28px 32px; margin: 48px 0 32px; border-left: 4px solid var(--brand-primary); }
        .smb-bottom-line h2 { margin-top: 0; font-size: 22px; }
        .smb-toc-rail { width: 260px; flex-shrink: 0; position: sticky; top: 88px; align-self: flex-start; margin-top: 48px; }
        .smb-toc-sidebar { background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 22px 20px 20px; }
        .smb-toc-heading { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.14em; color: var(--text-muted); margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
        .smb-toc-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 1px; }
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
        .blog-toc-scroll::-webkit-scrollbar-thumb { background: rgba(169,50,38,0.42); border-radius: 999px; }
        .smb-toc-list li button { display: flex; align-items: flex-start; gap: 8px; width: 100%; text-align: left; background: none; border: none; cursor: pointer; padding: 7px 8px; border-radius: 6px; transition: background 0.15s; font-family: inherit; }
        .smb-toc-list li button:hover { background: rgba(169,50,38,0.06); }
        .smb-toc-num { font-size: 10px; color: var(--text-light); flex-shrink: 0; margin-top: 2px; transition: color 0.15s; }
        .smb-toc-label { font-size: 12.5px; line-height: 1.45; color: var(--text-muted); transition: color 0.15s; }
        .smb-toc-list li.smb-toc-active button { background: rgba(169,50,38,0.07); }
        .smb-toc-list li.smb-toc-active .smb-toc-num { color: var(--brand-primary); }
        .smb-toc-list li.smb-toc-active .smb-toc-label { color: var(--text); font-weight: 600; }

        /* Dark mode */
        .dark { --brand-soft: #2D1515; --bg: #111111; --bg-soft: #1A1A1A; --bg-card: #1C1C1C;
          --text: #F0F0F0; --text-muted: #9CA3AF; --text-light: #6B7280; --border: #2D2D2D;
          --success-bg: #052e16; --success: #34D399; --success-text: #A7F3D0;
          --danger-bg: #3B0A0A; --danger: #F87171; --info-bg: #2A1010; --info: #E57373; }
        .dark .smb-page { background: var(--bg-soft); }
        .dark .smb-container { background: var(--bg); }
        .dark .smb-toc-sidebar { background: var(--bg); }
        .dark .smb-takeaways { background: #1A1A1A; border-color: #2D2D2D; }
        .dark .smb-table-wrap { border-color: #2D2D2D; }
        .dark .smb-table-wrap td, .dark .smb-table-wrap th { border-color: #2D2D2D; }
        .dark .smb-table-wrap thead { background: #252525; }
        .dark .smb-table-wrap tr:nth-child(even) { background: #1A1A1A; }
        .dark .smb-faq-item { border-color: #2D2D2D; }
        .dark .smb-faq-icon { background: #252525; }
        .dark .smb-bottom-line { background: #1A1A1A; }

        @media (max-width: 960px) { .smb-toc-rail { display: none; } .smb-outer-wrap { display: block; padding: 0; } }
        @media (max-width: 720px) { .smb-container { padding: 32px 20px 60px; } .smb-page h1 { font-size: 28px; } .smb-page h2 { font-size: 22px; } .smb-cta-box { padding: 28px 20px; } }
      `}</style>

      <PublicHeader />
      {/* Hero sits outside .smb-page so the page's element-level h1/p rules don't override it. */}
      <BlogHero
        category="Comparison"
        categoryIcon={<Scale className="w-3.5 h-3.5" />}
        title="Callacy vs Avoca: Which AI Receptionist Is Right for Your Business in 2026"
        deck="Callacy and Avoca are both AI receptionists, but they serve very different businesses. Here's an honest side-by-side comparison to help you choose the right one."
        datePublished="2026-07-02"
        image={{
          src: "/BlogPictures/callacy-vs-avoca.webp",
          alt: "Callacy vs Avoca AI receptionist comparison",
          title: "Callacy vs Avoca",
        }}
      />

      <div className="smb-page">
        <div className="smb-outer-wrap">
          <div className="smb-container">

            <div className="smb-direct-answer">
              Callacy and Avoca are both AI receptionist platforms, but they are built for completely different businesses. Callacy is designed for small businesses that need 24/7 call answering, lead capture, and <Link href='/solutions/ai-appointment-booking' className='underline'>appointment booking</Link> without enterprise overhead. Avoca is a multi-pillar AI workforce platform built for large home service operations running ServiceTitan or Housecall Pro. Choosing the wrong one means either overpaying for features you won't use or buying an enterprise tool that isn't designed for your scale.
            </div>

            <p>This comparison breaks down both platforms in terms of pricing, features, setup, and fit so you can make the right call before committing.</p>

            <div className="smb-takeaways">
              <p className="smb-takeaways-title">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A93226" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                Key Takeaways
              </p>
              <ul>
                <li><Link href='/' className='underline'>Callacy</Link> is built for small and mid-sized businesses that need a human-sounding AI receptionist with fast setup and predictable <Link href='/pricing' className='underline'>pricing</Link>.</li>
                <li>Avoca is an enterprise AI workforce platform for home service operators with $3M+ in revenue who run ServiceTitan or Housecall Pro.</li>
                <li>Avoca's pricing is sales-quoted and estimated at $1,000–$3,000/month; it does not publish rates or offer a free trial.</li>
                <li>Callacy starts at $89/month with a flexible pay-as-you-go option and same-day setup. If you run a small business and just need every call answered professionally, Avoca is the wrong tool for you.</li>
              </ul>
            </div>

            <p>The right choice depends entirely on your business size, CRM stack, and call volume.</p>

            {/* Section 1 */}
            <h2 id="what-they-do">What Callacy and Avoca Actually Do</h2>
            <p>Both platforms answer inbound calls using AI. That's where the overlap ends.</p>
            <p>Callacy focuses on one job: making every inbound call sound like it's being handled by a professional receptionist, regardless of the hour. It answers calls 24/7, captures caller information, qualifies leads, books appointments directly into your calendar, and automatically syncs everything to your CRM. The voice quality is built to sound genuinely human — natural pauses, accented speech handling, and conversational back-and-forth that most callers can't distinguish from a real person.</p>
            <p>Avoca operates across three pillars. Convert handles inbound calls across voice, SMS, and web chat. Nurture runs outbound follow-up campaigns with speed-to-lead under 15 seconds. Coach scores every call on a 0–100 scale and automatically trains your customer service rep team based on the results. It's built for <Link href='/blog/how-to-choose-the-best-ai-receptionist-for-home-services' className='underline'>home service</Link> franchises with dedicated CSR teams not for a solo plumber or a five-person clinic.</p>

            {/* Section 2 */}
            <h2 id="core-difference">The Core Difference Between Callacy and Avoca</h2>
            <p>Callacy is an AI receptionist. Avoca is an AI workforce platform.</p>
            <p>This distinction matters more than any feature comparison. Avoca's Coach and Nurture pillars only deliver value if you already have a CSR team to coach and outbound campaigns to run. For a small business owner who handles calls personally or has one front desk staff member, those pillars are unused overhead you're paying for.</p>
            <p>Callacy removes that overhead entirely. The platform is designed so a non-technical business owner can go from sign-up to live in a few hours, no IT team, no sales process, no custom implementation.</p>

            {/* Section 3 — Comparison table */}
            <h2 id="comparison">Callacy vs Avoca: Side-by-Side Comparison</h2>
            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Factor</th>
                    <th>Callacy</th>
                    <th>Avoca</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Best For</td><td>Small and mid-sized businesses</td><td>Mid-market home service operators ($3M+ revenue)</td></tr>
                  <tr><td>Pricing</td><td>From $89/month</td><td>Sales-quoted — est. $1,000–$3,000/month</td></tr>
                  <tr><td>Free Trial</td><td>Available</td><td>No — demo required</td></tr>
                  <tr><td>Setup Time</td><td>Hours</td><td>Weeks (managed deployment)</td></tr>
                  <tr><td>CRM Requirement</td><td>Flexible — Google Calendar, HubSpot, Salesforce</td><td>ServiceTitan or Housecall Pro (primary)</td></tr>
                  <tr><td>24/7 Call Answering</td><td>Yes</td><td>Yes</td></tr>
                  <tr><td>Appointment Booking</td><td>Yes — live during call</td><td>Yes — native CRM integration</td></tr>
                  <tr><td>Lead Qualification</td><td>Yes</td><td>Yes</td></tr>
                  <tr><td>Outbound Follow-Up</td><td>No</td><td>Yes — Nurture pillar</td></tr>
                  <tr><td>CSR Team Coaching</td><td>No</td><td>Yes — Coach pillar</td></tr>
                  <tr><td>Voice Quality</td><td>Human-like, natural conversation</td><td>Strong — enterprise-grade</td></tr>
                  <tr><td>Simultaneous Calls</td><td>Unlimited</td><td>Unlimited</td></tr>
                  <tr><td>Pricing Transparency</td><td>Public</td><td>Hidden — sales call required</td></tr>
                  <tr><td>Target CRM Stack</td><td>Any</td><td>ServiceTitan / Housecall Pro</td></tr>
                </tbody>
              </table>
            </div>

            {/* Section 4 */}
            <h2 id="callacy-fit">Callacy Is the Right Fit If...</h2>
            <p>A small business owner running a clinic, <Link href='/industries/salon-and-spa' className='underline'>salon</Link>, <Link href='/industries/law-firm' className='underline'>law office</Link>,<Link href='/industries/real-estate' className='underline'> real estate</Link> operation, <Link href='/industries/hvac' className='underline'>HVAC company</Link>, or any service business that runs on inbound calls is the exact profile Callacy is built for.</p>
            <p>The setup takes hours. The pricing is predictable. And the voice quality is built specifically so callers don't realize they're speaking to an AI which matters when callers are evaluating your business in the first thirty seconds of a conversation.</p>
            <p>The Starter plan covers 500 minutes, three AI agents, and two concurrent calls at $89/month, with a $0.12/minute overage rate. There's also a pay-as-you-go option at $0.25/minute for businesses with unpredictable call volume.</p>
            <p>For a small business currently missing after-hours calls, weekend leads, or peak-hour overflow, the math is straightforward. Most businesses recoup the monthly cost within the first week of lead recovery.</p>

            {/* Section 5 */}
            <h2 id="avoca-fit">Avoca Is the Right Fit If</h2>
            <p>Avoca is the right choice for mid-market home service operators HVAC, plumbing, and electrical franchises already running ServiceTitan or Housecall Pro with a dedicated customer service rep team.</p>
            <p>The platform's three-pillar architecture delivers real value when all three pillars are in use. Convert inbound calls across multiple channels. Nurture runs outbound follow-up sequences automatically. Coach scores every call and surfaces training gaps for your CSR team. With 800+ enterprise customers, including Authority Brands, Apex Service Partners, and TurnPoint, Avoca has a strong enterprise track record.</p>
            <p>But if you don't have a CSR team to coach, an outbound campaign to run, or a ServiceTitan implementation to integrate with, you're paying for infrastructure you won't use.</p>

            {/* Section 6 */}
            <h2 id="pricing-gap">The Pricing Gap Is Significant</h2>
            <p>This is the clearest differentiator between the two platforms.</p>
            <p>Callacy publishes its pricing. You can model your cost before signing up, calculate ROI on recovered calls, and start a trial without a sales conversation.</p>
            <p>Avoca does not publish pricing. Based on its enterprise positioning and customer profiles, estimates place the cost between $1,000 and $3,000 per month. To get an actual number, you go through a demo and a custom sales process — which signals that the platform isn't built for small-business buyers who need to compare costs quickly.</p>
            <p>For a small business watching every dollar, the ability to know exactly what you're paying before committing is not a minor detail. It's a deciding factor.</p>

            {/* Section 7 */}
            <h2 id="neither">When Neither Is the Right Answer</h2>
            <p>If your business takes fewer than 20 calls per week, a full AI receptionist platform may be more than you need. A well-configured voicemail system with a clear callback promise and a basic call routing setup can solve the core problem at a lower cost.</p>
            <p>If your business handles 50+ calls per week and you're running ServiceTitan with a CSR team, Avoca's three-pillar system is worth a serious evaluation.</p>
            <p>For everything in between, a growing small business that needs professional call handling, 24/7 availability, and seamless booking without enterprise overhead, Callacy is the more practical fit.</p>

            {/* CTA */}
            <div className="smb-cta-box">
              <h3>Stop Losing Calls. Start Booking More.</h3>
              <p>Callacy handles 24/7 answering, live <Link href='/solutions/ai-appointment-booking' className='underline'>appointment booking</Link>, <Link href='/solutions/ai-lead-qualification' className='underline'>lead qualification</Link>, and <Link href='/solutions/ai-crm-platform' className='underline'>CRM sync</Link> — without the cost or complexity of an enterprise platform.</p>
              <div className="smb-cta-feats">
                <span>✓ 24/7 AI Answering Service</span>
                <span>✓ Book Appointments Automatically</span>
                <span>✓ Capture Qualified Leads</span>
              </div>
              <a href="/" className="smb-cta-btn">
                Try Callacy Free
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
              </a>
            </div>

            {/* FAQ */}
            <h2 id="faq">Frequently Asked Questions</h2>
            <div>
              {FAQ_ITEMS.map((item, i) => (
                <div className="smb-faq-item" key={i}>
                  <button className="smb-faq-btn" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    {item.q}
                    <span className={`smb-faq-icon${openFaq === i ? ' open' : ''}`}>+</span>
                  </button>
                  {openFaq === i && <div className="smb-faq-answer">{item.a}</div>}
                </div>
              ))}
            </div>

            {/* Bottom line */}
            <div className="smb-bottom-line" id="bottom-line">
              <h2>The Bottom Line</h2>
              <p>Callacy and Avoca are not really competing for the same customer. Avoca is built for large home service franchises with enterprise CRM stacks and dedicated CSR teams. Callacy is built for the small business owner who needs every call answered professionally, every appointment booked automatically, and every lead captured — without a sales call, a six-week implementation, or a four-figure monthly bill.</p>
              <p>If you run a small business and your main problem is missed calls, Callacy is the most direct solution. If you run a multi-location home service operation on ServiceTitan with a team to coach and manage outbound campaigns, Avoca is worth a demo.</p>
              <p style={{marginBottom: 0}}>The real question isn't which platform has more features. It's the one that is actually built for your business.</p>
            </div>

          </div>
          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
