import { useState, useEffect, useRef } from "react";
import { PhoneMissed } from "lucide-react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import BlogHero from "@/components/blog/BlogHero";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import { useSEO } from "@/lib/seo";
import { Link } from "wouter";

const TOC_ITEMS = [
  { id: "why-matters",  label: "Why Phone Answering Still Matters" },
  { id: "mistake-1",   label: "Mistake 1: Not Answering During Hours" },
  { id: "mistake-2",   label: "Mistake 2: No After-Hours Coverage" },
  { id: "mistake-3",   label: "Mistake 3: Unprofessional Greeting" },
  { id: "mistake-4",   label: "Mistake 4: Holding Without Warning" },
  { id: "mistake-5",   label: "Mistake 5: Not Training Staff" },
  { id: "mistake-6",   label: "Mistake 6: Missing Peak Hour Calls" },
  { id: "mistake-7",   label: "Mistake 7: No Call Routing System" },
  { id: "mistake-8",   label: "Mistake 8: Ignoring Voicemails" },
  { id: "mistake-9",   label: "Mistake 9: No Follow-Up System" },
  { id: "mistake-10",  label: "Mistake 10: Only Human Receptionists" },
  { id: "comparison",  label: "Human vs AI vs No System" },
  { id: "self-check",  label: "Is Your Business Making These Mistakes?" },
  { id: "faq",         label: "Frequently Asked Questions" },
  { id: "bottom-line", label: "The Bottom Line" },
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
        url="https://callacy.com/blog/phone-answering-mistakes-small-businesses"
        title="10 Phone Answering Mistakes Small Businesses Make"
      />
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "How many calls do small businesses miss on average?",
    a: "Research suggests small businesses miss a significant share of inbound calls — particularly during peak hours, lunch breaks, and after 6 PM. For a business running 20 to 30 calls per week, even a 30% miss rate compounds into thousands of dollars in lost opportunities every month.",
  },
  {
    q: "Is an AI receptionist good enough to replace a human for small businesses?",
    a: "For routine call <Link href='/blog/best-ai-appointment-booking-healthcare'>appointment booking</Link>, lead qualification, after-hours answering, and standard FAQ responses, AI receptionists handle the job consistently and at scale. Complex or high-stakes conversations still benefit from a human. The practical approach is using AI for volume and humans for nuance.",
  },
  {
    q: "What's the fastest fix for missed calls?",
    a: "Setting up after-hours coverage is the fastest and highest-impact fix. After-hours calls are often the highest-intent calls of the day, and most competitors aren't answering them either, which makes it a straightforward competitive advantage.",
  },
  {
    q: "Do callers know they're talking to an AI?",
    a: "With modern voice AI, most callers don't realize they're speaking with an AI unless they specifically ask. The voice handles natural pauses, interruptions, and back-and-forth conversation in a way that feels close to speaking with a real person.",
  },
  {
    q: "How long does it take to set up an AI receptionist?",
    a: "Most platforms, including Callacy, are set up within a few hours. No IT team required. Configure the greeting, connect your calendar, and the system starts handling calls the same day.",
  },
];

export default function PhoneAnsweringMistakesSmallBusinesses() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "10 Phone Answering Mistakes Small Businesses Make in 2026 | Callacy",
    description: "Phone answering mistakes are costing small businesses thousands in lost revenue. Discover the 10 most common call handling errors and exactly how to fix them in 2026.",
    canonical: "https://callacy.com/blog/phone-answering-mistakes-small-businesses",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/phone-answering-mistakes-small-businesses"},"name":"10 Phone Answering Mistakes Small Businesses Make in 2026","headline":"10 Phone Answering Mistakes Small Businesses Make in 2026","description":"Phone answering mistakes are costing small businesses thousands in lost revenue. Discover the 10 most common call handling errors and exactly how to fix them in 2026.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.0","reviewCount":"92","bestRating":"5","worstRating":"1"}}) }} />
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
          --warning-bg: #FFFBEB; --info-bg: #FDF2F1; --info: #A93226;
          --radius-sm: 6px; --radius: 10px; --radius-lg: 14px;
        }
        .smb-page * { box-sizing: border-box; margin: 0; padding: 0; }
        .smb-page { font-family: 'Inter',-apple-system,BlinkMacSystemFont,sans-serif; background: var(--bg-soft); color: var(--text); line-height: 1.7; font-size: 16px; -webkit-font-smoothing: antialiased; }
        .smb-outer-wrap { max-width: 1380px; margin: 0 auto; padding: 0 24px; display: flex; gap: 48px; align-items: flex-start; }
        .smb-container { flex: 1; min-width: 0; background: var(--bg); padding: 48px 56px 80px; }
        .smb-breadcrumb { font-size: 13px; color: var(--text-light); margin-bottom: 24px; }
        .smb-breadcrumb a { color: var(--text-light); text-decoration: none; }
        .smb-breadcrumb a:hover { color: var(--brand-primary); }
        .smb-page a:not(.smb-back-link):not(.smb-breadcrumb a) { color: var(--brand-primary); text-decoration: underline; text-underline-offset: 3px; }
        .smb-page a:not(.smb-back-link):not(.smb-breadcrumb a):hover { opacity: 0.8; }
        .smb-back-link { display: inline-flex; align-items: center; gap: 6px; font-size: 13.5px; font-weight: 600; color: var(--text-muted); text-decoration: none; margin-bottom: 20px; transition: color 0.15s; }
        .smb-back-link svg { width: 16px; height: 16px; }
        .smb-back-link:hover { color: var(--brand-primary); }
        .smb-page h1 { font-size: 38px; font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; margin-bottom: 16px; color: var(--text); }
        .smb-post-meta { display: flex; gap: 16px; align-items: center; font-size: 13px; color: var(--text-light); margin-top:20px;margin-bottom: 32px; padding-bottom: 24px; border-bottom: 1px solid var(--border); }
        .smb-author { display: flex; align-items: center; gap: 8px; }
        .smb-author-avatar { width: 28px; height: 28px; border-radius: 50%; background: var(--brand-primary); color: white; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 600; }
        .smb-direct-answer { background: var(--info-bg); border-left: 4px solid var(--info); border-radius: var(--radius); padding: 20px 24px; margin-bottom: 32px; font-size: 15.5px; line-height: 1.7; }
        .smb-page p { margin-bottom: 16px; color: var(--text); font-size: 16px; }
        .smb-page h2 { font-size: 26px; font-weight: 700; letter-spacing: -0.01em; margin: 48px 0 16px; line-height: 1.3; }
        .smb-takeaways { background: var(--bg-soft); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 24px 28px; margin: 24px 0 40px; }
        .smb-takeaways-title { font-size: 18px; font-weight: 700; margin: 0 0 16px; display: flex; align-items: center; gap: 10px; }
        .smb-takeaways ul { list-style: none; padding: 0; margin: 0; }
        .smb-takeaways li { padding: 8px 0 8px 24px; position: relative; font-size: 14.5px; line-height: 1.6; color: var(--text-muted); }
        .smb-takeaways li::before { content: ''; position: absolute; left: 0; top: 14px; width: 12px; height: 2px; background: var(--brand-primary); border-radius: 2px; }
        .smb-takeaways li strong { color: var(--text); font-weight: 600; }
        .smb-mistake-card { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 28px 32px; margin: 32px 0; }
        .smb-mistake-header { display: flex; align-items: center; gap: 14px; margin-bottom: 12px; }
        .smb-mistake-num { background: var(--brand-primary); color: white; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 16px; flex-shrink: 0; }
        .smb-mistake-title { font-size: 20px; font-weight: 700; color: var(--text); margin: 0; line-height: 1.3; }
        .smb-mistake-short { background: var(--bg-soft); border-left: 3px solid var(--brand-primary); padding: 12px 16px; border-radius: 0 var(--radius-sm) var(--radius-sm) 0; margin-bottom: 16px; font-size: 14.5px; color: var(--text-muted); font-style: italic; }
        .smb-fix-box { background: var(--success-bg); border: 1px solid rgba(4,120,87,0.15); border-radius: var(--radius); padding: 16px 20px; margin-top: 16px; }
        .smb-fix-label { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--success); margin-bottom: 8px; }
        .smb-fix-box p { margin: 0; font-size: 14.5px; color: var(--success-text); line-height: 1.65; }
        .smb-fix-box ul { list-style: none; margin: 8px 0 0; padding: 0; }
        .smb-fix-box ul li { font-size: 14.5px; color: var(--success-text); padding: 3px 0 3px 18px; position: relative; line-height: 1.55; }
        .smb-fix-box ul li::before { content: '→'; position: absolute; left: 0; color: var(--success); }
        .smb-table-wrap { margin: 24px 0 40px; border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; background: var(--bg-card); }
        .smb-table-wrap table { width: 100%; border-collapse: collapse; font-size: 14.5px; }
        .smb-table-wrap thead { background: var(--bg-soft); }
        .smb-table-wrap th { text-align: left; padding: 14px 20px; font-weight: 600; font-size: 13px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-muted); border-bottom: 1px solid var(--border); }
        .smb-table-wrap td { padding: 14px 20px; border-bottom: 1px solid var(--border); }
        .smb-table-wrap tr:last-child td { border-bottom: none; }
        .smb-badge-check { color: var(--success); font-weight: 600; }
        .smb-badge-cross { color: var(--danger); font-weight: 600; }
        .smb-self-check { margin: 32px 0; }
        .smb-self-check-heading { font-size: 26px; font-weight: 700; letter-spacing: -0.01em; margin: 0 0 6px; color: var(--text); }
        .smb-self-check-intro { font-size: 15px; color: var(--text-muted); margin-bottom: 24px; }
        .smb-self-check-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .smb-self-check-card { border-radius: var(--radius-lg); padding: 24px; border: 1px solid; }
        .smb-self-check-card.red    { background: #FFF5F5; border-color: #FCA5A5; }
        .smb-self-check-card.yellow { background: #FFFBEB; border-color: #FCD34D; }
        .smb-self-check-card.blue   { background: #EFF6FF; border-color: #93C5FD; }
        .smb-self-check-card-header { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
        .smb-self-check-dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; }
        .smb-self-check-dot.red    { background: #EF4444; }
        .smb-self-check-dot.yellow { background: #F59E0B; }
        .smb-self-check-dot.blue   { background: #3B82F6; }
        .smb-self-check-card-title { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; }
        .smb-self-check-card.red    .smb-self-check-card-title { color: #B91C1C; }
        .smb-self-check-card.yellow .smb-self-check-card-title { color: #92400E; }
        .smb-self-check-card.blue   .smb-self-check-card-title { color: #1E40AF; }
        .smb-self-check-card ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 0; }
        .smb-self-check-card li { font-size: 14px; color: var(--text-muted); padding: 9px 0; border-bottom: 1px solid rgba(0,0,0,0.06); line-height: 1.5; }
        .smb-self-check-card li:last-child { border-bottom: none; padding-bottom: 0; }
        @media (max-width: 720px) { .smb-self-check-grid { grid-template-columns: 1fr; } }
        .smb-callacy-note { background: var(--info-bg); border-radius: var(--radius); padding: 16px 20px; margin-top: 20px; font-size: 14.5px; color: var(--text-muted); line-height: 1.65; }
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
        @media (max-width: 960px) { .smb-toc-rail { display: none; } .smb-outer-wrap { display: block; padding: 0; } }
        @media (max-width: 720px) { .smb-container { padding: 32px 20px 60px; } .smb-page h1 { font-size: 28px; } .smb-page h2 { font-size: 22px; } .smb-mistake-card { padding: 20px; } }

        /* ── Dark mode ── */
        .dark { --brand-soft: #2D1515; --bg: #111111; --bg-soft: #1A1A1A; --bg-card: #1C1C1C;
          --text: #F0F0F0; --text-muted: #9CA3AF; --text-light: #6B7280; --border: #2D2D2D;
          --success-bg: #052e16; --success: #34D399; --success-text: #A7F3D0;
          --danger-bg: #3B0A0A; --danger: #F87171;
          --warning-bg: #2D1800; --info-bg: #2A1010; --info: #E57373; }
        .dark .smb-page { background: var(--bg-soft); }
        .dark .smb-container { background: var(--bg); }
        .dark .smb-toc-sidebar { background: var(--bg); }
        .dark .smb-mistake-card { background: #1C1C1C; border-color: #2D2D2D; }
        .dark .smb-mistake-short { background: #252525; border-left-color: var(--brand-primary); }
        .dark .smb-fix-box { background: rgba(52,211,153,0.08); border-color: rgba(52,211,153,0.18); }
        .dark .smb-table-wrap { background: #1C1C1C; border-color: #2D2D2D; }
        .dark .smb-table-wrap thead { background: #252525; }
        .dark .smb-table-wrap td, .dark .smb-table-wrap th { border-color: #2D2D2D; }
        .dark .smb-self-check-card.red    { background: #2A1010; border-color: #7F1D1D; }
        .dark .smb-self-check-card.yellow { background: #2A1E00; border-color: #78350F; }
        .dark .smb-self-check-card.blue   { background: #0D1E3A; border-color: #1E3A5F; }
        .dark .smb-self-check-card li { border-bottom-color: rgba(255,255,255,0.07); }
        .dark .smb-callacy-note { background: #2A1010; }
        .dark .smb-faq-item { border-color: #2D2D2D; }
        .dark .smb-faq-icon { background: #252525; }
        .dark .smb-bottom-line { background: #1A1A1A; }
        .dark .smb-takeaways { background: #1A1A1A; border-color: #2D2D2D; }
      `}</style>

      <PublicHeader />
      {/* Hero sits outside .smb-page so the page's element-level h1/p rules don't override it. */}
      <BlogHero
        category="Phone Answering"
        categoryIcon={<PhoneMissed className="w-3.5 h-3.5" />}
        title="10 Phone Answering Mistakes Small Businesses Make (And How to Stop Losing Customers in 2026)"
        deck="Phone answering mistakes are costing small businesses thousands in lost revenue. Discover the 10 most common call handling errors and exactly how to fix them in 2026."
        datePublished="2026-06-15"
        image={{
          src: "/BlogPictures/phone-answering-mistakes-small-businesses.webp",
          alt: "Phone answering mistakes small businesses make",
          title: "10 Phone Answering Mistakes Small Businesses Make",
        }}
      />

      <div className="smb-page">
        <div className="smb-outer-wrap">
          <div className="smb-container">

            <div className="smb-direct-answer">
              Most small businesses don't lose customers because of bad products or poor service. They lose them because no one picked up the phone. Missed calls, unprofessional greetings, and broken follow-up processes push potential customers straight to the next name on Google. This article covers the 10 most ordinary <Link href="/">phone answering</Link> mistakes small businesses make in 2026 and exactly what to do about each one.
            </div>

            <div className="smb-takeaways">
              <p className="smb-takeaways-title">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A93226" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                Key Takeaways
              </p>
              <ul>
                <li><Link href='/blog/2am-missed-calls-no-answer'>Missed calls</Link> cost small businesses an average of <strong>$126,000 in lost revenue</strong> every year.</li>
                <li>Most customers who reach voicemail don't leave a message; they call the next business on the list.</li>
                <li>After-hours calls are often the highest-intent calls of the day. Missing them is the most expensive habit a small business can have.</li>
                <li>A single unanswered call during peak hours can mean a lost customer worth hundreds or thousands of dollars.</li>
                <li>AI receptionists automatically resolve most of these mistakes at a fraction of the cost of a full-time hire.</li>
              </ul>
            </div>

            <h2 id="why-matters">Why Does Phone Answering Still Matter in 2026?</h2>
            <p>With WhatsApp, email, and live chat available everywhere, it's easy to assume phone calls matter less. The data says otherwise.</p>
            <p>Research shows that <Link href='/blog/2am-missed-calls-no-answer'>Missed calls</Link> cost small businesses an average of $126,000 in lost revenue every year. For a business taking 20 to 30 inbound calls a week, even missing 5 calls a day adds up to hundreds of lost opportunities every month.</p>
            <p>The businesses growing fastest in 2026 aren't necessarily the ones with the best social media presence. They're the ones that pick up every call, every time.</p>

            {/* Mistake 1 */}
            <div className="smb-mistake-card" id="mistake-1">
              <div className="smb-mistake-header">
                <div className="smb-mistake-num">1</div>
                <p className="smb-mistake-title">Not Answering Calls During Business Hours</p>
              </div>
              <div className="smb-mistake-short">Short answer: If your phone rings more than 3 times or goes to voicemail during business hours, you are actively losing customers.</div>
              <p>This sounds obvious. It isn't.</p>
              <p>Most small businesses assume someone will always be available to answer. In reality, the team is with a customer, on a job site, or in a back-to-back meeting. The phone rings. No one answers. The caller hangs up and moves on to the next option.</p>
              <div className="smb-fix-box">
                <div className="smb-fix-label">Fix</div>
                <p>Set a clear internal rule: every call is answered within 3 rings during business hours. If the team can't guarantee that consistently, it's time to automate.</p>
              </div>
            </div>

            {/* Mistake 2 */}
            <div className="smb-mistake-card" id="mistake-2">
              <div className="smb-mistake-header">
                <div className="smb-mistake-num">2</div>
                <p className="smb-mistake-title">Having No After-Hours Coverage</p>
              </div>
              <div className="smb-mistake-short">Short answer: A significant share of service business calls come in after 6 PM and on weekends. No coverage means no leads from those hours.</div>
              <p>A restaurant customer wants to make a reservation at 9 PM. A homeowner has a <Link href='/blog/ai-receptionist-plumbing-businesses-san-francisco'>plumbing emergencys</Link> on Saturday morning. A patient needs to reschedule an appointment on Sunday afternoon.</p>
              <p>If your phone rings out or hits a generic voicemail in any of these situations, those leads are already gone before your team clocks in the next morning.</p>
              <div className="smb-fix-box">
                <div className="smb-fix-label">Fix</div>
                <p>At a minimum, set up a clear after-hours voicemail that tells callers when to expect a callback. A better option is to use an AI receptionist that handles calls 24/7, books appointments in real time, and captures every lead, regardless of the hour.</p>
              </div>
            </div>

            {/* Mistake 3 */}
            <div className="smb-mistake-card" id="mistake-3">
              <div className="smb-mistake-header">
                <div className="smb-mistake-num">3</div>
                <p className="smb-mistake-title">Using an Unprofessional or Generic Greeting</p>
              </div>
              <div className="smb-mistake-short">Short answer: Your greeting is your first impression. "Hello?" or an awkward pause costs you credibility in the first five seconds.</div>
              <p>Callers make a judgment about your business almost immediately. A fumbled or generic greeting signals disorganization. It makes the caller question whether they've reached the right place and whether this business is worth their time.</p>
              <div className="smb-fix-box">
                <div className="smb-fix-label">Fix</div>
                <p>Standardize your greeting across every team member:</p>
                <ul>
                  <li>"Thank you for calling [Business Name]. This is [Name]. How can I help you today?"</li>
                </ul>
                <p style={{marginTop: '8px'}}>Simple. Professional. Consistent. If AI is handling calls, customize the script to match your brand tone and industry.</p>
              </div>
            </div>

            {/* Mistake 4 */}
            <div className="smb-mistake-card" id="mistake-4">
              <div className="smb-mistake-header">
                <div className="smb-mistake-num">4</div>
                <p className="smb-mistake-title">Putting Customers on Hold Without Warning</p>
              </div>
              <div className="smb-mistake-short">Short answer: Placing someone on hold without asking first, or leaving them there for more than 60 seconds, ends calls and damages trust.</div>
              <p>Nobody wants to sit in silence, wondering if they've been forgotten. Most callers hang up after about 90 seconds on hold. A portion of them never call back.</p>
              <div className="smb-fix-box">
                <div className="smb-fix-label">Fix</div>
                <p>Always ask before placing someone on hold, "Can I put you on hold for just one moment?" and actually return within 60 seconds. If the issue is likely to take longer, offer to call them back rather than making them wait.</p>
              </div>
            </div>

            {/* Mistake 5 */}
            <div className="smb-mistake-card" id="mistake-5">
              <div className="smb-mistake-header">
                <div className="smb-mistake-num">5</div>
                <p className="smb-mistake-title">Not Training Staff on Call Handling</p>
              </div>
              <div className="smb-mistake-short">Short answer: Answering a business call is a skill. Without training, even well-meaning staff will handle calls in ways that drive customers away.</div>
              <p>Most small business employees were never formally taught how to handle difficult callers, transfer calls without losing them, or capture the right information before ending the call. They improvise. Callers notice.</p>
              <div className="smb-fix-box">
                <div className="smb-fix-label">Fix</div>
                <p>Create a one-page call handling guide covering:</p>
                <ul>
                  <li>Standard greeting and sign-off</li>
                  <li>Answers to the most common questions</li>
                  <li>How to transfer calls correctly</li>
                  <li>What information to capture on every call (name, number, reason for calling)</li>
                  <li>How to handle complaints without escalating them</li>
                </ul>
                <p style={{marginTop: '8px'}}>Review it every quarter. Update it when callers' questions start to change.</p>
              </div>
            </div>

            {/* Mistake 6 */}
            <div className="smb-mistake-card" id="mistake-6">
              <div className="smb-mistake-header">
                <div className="smb-mistake-num">6</div>
                <p className="smb-mistake-title">Missing Calls During Peak Hours</p>
              </div>
              <div className="smb-mistake-short">Short answer: Peak call volume typically hits between 10 AM and 12 PM and 2 PM and 4 PM. If your team is stretched during those windows, calls will slip through.</div>
              <p>Lunch breaks, customer walk-ins, and scheduled meetings all compete with phone coverage at the same time, exactly when the most people are trying to reach you.</p>
              <div className="smb-fix-box">
                <div className="smb-fix-label">Fix</div>
                <p>Pull your phone system's call log data and identify which hours generate the most volume. Staff those windows specifically, or use call overflow automation to catch the calls your team can't reach in time.</p>
              </div>
            </div>

            {/* Mistake 7 */}
            <div className="smb-mistake-card" id="mistake-7">
              <div className="smb-mistake-header">
                <div className="smb-mistake-num">7</div>
                <p className="smb-mistake-title">No Call Routing System</p>
              </div>
              <div className="smb-mistake-short">Short answer: If every call lands on the same person or the same general line, calls will get missed, misrouted, or handled by the wrong person.</div>
              <p>A caller asking about billing shouldn't wait while the person who answered tries to figure out who handles invoices. That's a process failure, and the caller experiences it directly.</p>
              <div className="smb-fix-box">
                <div className="smb-fix-label">Fix</div>
                <p>Set up basic call routing:</p>
                <ul>
                  <li>Press 1 for new appointments</li>
                  <li>Press 2 for billing and payments</li>
                  <li>Press 3 for existing customers and follow-ups</li>
                </ul>
                <p style={{marginTop: '8px'}}>Even a simple IVR (Interactive Voice Response) system reduces misdirected calls and makes every caller feel like they've reached a professional operation.</p>
              </div>
            </div>

            {/* Mistake 8 */}
            <div className="smb-mistake-card" id="mistake-8">
              <div className="smb-mistake-header">
                <div className="smb-mistake-num">8</div>
                <p className="smb-mistake-title">Ignoring Voicemails</p>
              </div>
              <div className="smb-mistake-short">Short answer: If voicemails aren't returned within 2 hours during business hours, the lead is likely already gone.</div>
              <p>Most businesses have a voicemail inbox that fills up and is checked once a day, if at all. By the time the callback happens, the customer has already booked with whoever called them back first.</p>
              <div className="smb-fix-box">
                <div className="smb-fix-label">Fix</div>
                <p>Assign one person to own the voicemail response. Set a policy: every voicemail gets returned within 2 hours during business hours. Use transcription tools so messages can be read quickly without listening to each one individually.</p>
              </div>
            </div>

            {/* Mistake 9 */}
            <div className="smb-mistake-card" id="mistake-9">
              <div className="smb-mistake-header">
                <div className="smb-mistake-num">9</div>
                <p className="smb-mistake-title">No Follow-Up System After Calls</p>
              </div>
              <div className="smb-mistake-short">Short answer: Most leads don't convert on the first call. Without a follow-up system, those leads disappear.</div>
              <p>A caller asks about pricing, says they'll think about it, and hangs up. If there's no system to follow up within 24 hours, that lead cools off, and the competitor who does follow up gets the booking.</p>
              <div className="smb-fix-box">
                <div className="smb-fix-label">Fix</div>
                <p>Every call that doesn't end in a confirmed booking should trigger a follow-up action:</p>
                <ul>
                  <li>A CRM task set for the next business day</li>
                  <li>An automated SMS was sent 24 hours after the call.</li>
                  <li>A callback time is agreed upon before the call ends.</li>
                </ul>
                <p style={{marginTop: '8px'}}>The follow-up doesn't need to be a sales pitch. A simple "Just checking in, did you have any other questions?" converts more leads than silence.</p>
              </div>
            </div>

            {/* Mistake 10 */}
            <div className="smb-mistake-card" id="mistake-10">
              <div className="smb-mistake-header">
                <div className="smb-mistake-num">10</div>
                <p className="smb-mistake-title">Relying Only on Human Receptionists</p>
              </div>
              <div className="smb-mistake-short">Short answer: A human receptionist works 8 hours a day, 5 days a week. Your customers call 24 hours a day, 7 days a week.</div>
              <p>This isn't a criticism of human receptionists; it's a straightforward math problem. One person can't cover all hours, handle multiple simultaneous calls, or work without breaks. For a small business, hiring enough staff to cover every hour isn't financially realistic.</p>
              <div className="smb-fix-box">
                <div className="smb-fix-label">Fix</div>
                <p>Use AI to handle what humans can't, after-hours calls, overflow during peak times, simultaneous call handling, and automatic CRM logging. Keep humans for complex, high-stakes conversations that genuinely need judgment and empathy. Let AI handle the volume.</p>
              </div>
            </div>

            {/* Comparison table */}
            <h2 id="comparison">Human Receptionist vs AI Receptionist vs No System</h2>
            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th></th>
                    <th>Human Receptionist</th>
                    <th>AI Receptionist</th>
                    <th>No System</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Availability</strong></td>
                    <td>Business hours only</td>
                    <td className="smb-badge-check">24/7</td>
                    <td>None</td>
                  </tr>
                  <tr>
                    <td><strong>Cost</strong></td>
                    <td>High salary, benefits, training</td>
                    <td className="smb-badge-check">Fraction of human cost</td>
                    <td>$0 upfront, significant in lost leads</td>
                  </tr>
                  <tr>
                    <td><strong>Simultaneous Calls</strong></td>
                    <td>One at a time</td>
                    <td className="smb-badge-check">Unlimited</td>
                    <td>N/A</td>
                  </tr>
                  <tr>
                    <td><strong>Consistency</strong></td>
                    <td>Varies by person and day</td>
                    <td className="smb-badge-check">Always consistent</td>
                    <td>N/A</td>
                  </tr>
                  <tr>
                    <td><strong>CRM Integration</strong></td>
                    <td>Manual entry</td>
                    <td className="smb-badge-check">Automatic</td>
                    <td>None</td>
                  </tr>
                  <tr>
                    <td><strong>Setup Time</strong></td>
                    <td>Weeks — hiring plus training</td>
                    <td className="smb-badge-check">Hours</td>
                    <td>None</td>
                  </tr>
                  <tr>
                    <td><strong>After-Hours Coverage</strong></td>
                    <td className="smb-badge-cross">Rarely</td>
                    <td className="smb-badge-check">Always</td>
                    <td className="smb-badge-cross">Never</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Self-check */}
            <div className="smb-self-check" id="self-check">
              <h2 className="smb-self-check-heading">Is Your Business Making These Mistakes?</h2>
              <p className="smb-self-check-intro">Use this to decide where to focus first.</p>

              <div className="smb-self-check-grid">
                <div className="smb-self-check-card red">
                  <div className="smb-self-check-card-header">
                    <span className="smb-self-check-dot red" />
                    <span className="smb-self-check-card-title">Fix immediately if:</span>
                  </div>
                  <ul>
                    <li>Calls go unanswered during business hours.</li>
                    <li>You have zero after-hours coverage.</li>
                    <li>Voicemails sit unreturned for more than a day.</li>
                  </ul>
                </div>

                <div className="smb-self-check-card yellow">
                  <div className="smb-self-check-card-header">
                    <span className="smb-self-check-dot yellow" />
                    <span className="smb-self-check-card-title">Fix this month if:</span>
                  </div>
                  <ul>
                    <li>Your greeting is inconsistent across team members.</li>
                    <li>You have no call routing system in place.</li>
                    <li>Follow-ups happen randomly rather than systematically.</li>
                  </ul>
                </div>

                <div className="smb-self-check-card blue">
                  <div className="smb-self-check-card-header">
                    <span className="smb-self-check-dot blue" />
                    <span className="smb-self-check-card-title">Consider AI if:</span>
                  </div>
                  <ul>
                    <li>Your team regularly misses calls during peak hours.</li>
                    <li>After-hours leads are slipping through with no coverage.</li>
                    <li>You're spending on reception, but calls are still getting missed.</li>
                  </ul>
                </div>
              </div>

              <div className="smb-callacy-note">
                Tools like <Link href='/'>Callacy</Link> handle 24/7 answering, live <Link href='/blog/best-ai-appointment-booking-healthcare'>appointment booking</Link>, lead qualification, and CRM sync without the overhead of a full-time hire. For most small businesses, the cost pays for itself within the first month of recovered leads.
              </div>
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
              <p>Phone answering mistakes are quite revenue killers. They don't show up as a line item, but they compound every week. Fix the basics first: consistent greetings, faster voicemail responses, a clear follow-up system. Then build toward full coverage with the right tools.</p>
              <p style={{marginBottom: 0}}>The businesses winning in 2026 aren't just the ones with the best service. They're the ones that actually pick up.</p>
            </div>

          </div>
          <StickyTOC />
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
