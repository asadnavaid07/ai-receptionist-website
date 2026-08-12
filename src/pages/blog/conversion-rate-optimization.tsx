import { useState, useEffect, useRef } from "react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import { useSEO } from "@/lib/seo";
import { BlogShare, BlogTrialCTA } from "@/components/blog/BlogSidebarPromo";
import BlogHero from "@/components/blog/BlogHero";
import { TrendingUp } from "lucide-react";

const DEMO_SCRIPT = [
  { start: 0,   end: 6,   speaker: 'ai'     as const, text: "Thank you for calling Brightline Roofing. This is Ava, your AI receptionist. How can I help you today?" },
  { start: 6,   end: 13,  speaker: 'caller' as const, text: "Hi, I saw your ad online and wanted to get a quote for a roof repair." },
  { start: 13,  end: 24,  speaker: 'ai'     as const, text: "Great, I can help set that up. May I have your name and the best number to reach you so our team can follow up if we get disconnected?" },
  { start: 24,  end: 31,  speaker: 'caller' as const, text: "Sure, it's Daniel Reyes, and my number is 555-204-7781." },
  { start: 31,  end: 42,  speaker: 'ai'     as const, text: "Thank you, Daniel. To give you an accurate quote, is this for a leak repair, storm damage, or a full replacement?" },
  { start: 42,  end: 48,  speaker: 'caller' as const, text: "It's a leak, right above the garage." },
  { start: 48,  end: 60,  speaker: 'ai'     as const, text: "Got it. I can book a free inspection for you. I have Thursday at 9 AM or Friday at 1 PM open. Which works better?" },
  { start: 60,  end: 65,  speaker: 'caller' as const, text: "Thursday at 9 works." },
  { start: 65,  end: 78,  speaker: 'ai'     as const, text: "Perfect. You're booked for Thursday at 9 AM, and I'll send a text confirmation now. A specialist will call the day before to confirm details. Anything else I can help with?" },
  { start: 78,  end: 83,  speaker: 'caller' as const, text: "No, that's everything. Thanks." },
  { start: 83,  end: 92,  speaker: 'ai'     as const, text: "You're very welcome, Daniel. We'll see you Thursday at 9. Thank you for calling Brightline Roofing, and have a great day!" },
];

type DemoLine = { start: number; end: number; speaker: 'ai' | 'caller'; text: string };

function VoiceDemo({ title, subtitle, script }: { title: string; subtitle: string; script: DemoLine[] }) {
  const duration = script[script.length - 1].end;

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [elapsed, setElapsed] = useState(0);

  const pausedAtRef = useRef(-1);
  const pausedElapsedRef = useRef(0);
  const wallStartRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isMountedRef = useRef(true);
  const shouldContinueRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      shouldContinueRef.current = false;
      if (timerRef.current) clearInterval(timerRef.current);
      if (typeof window !== 'undefined') window.speechSynthesis?.cancel();
    };
  }, []);

  const startTimer = (fromElapsed: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    wallStartRef.current = Date.now() - fromElapsed * 1000;
    timerRef.current = setInterval(() => {
      const t = Math.min((Date.now() - wallStartRef.current) / 1000, duration);
      setElapsed(t);
      if (t >= duration && timerRef.current) clearInterval(timerRef.current);
    }, 80);
  };

  const stopTimer = () => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  };

  const pickVoice = (speaker: 'ai' | 'caller'): SpeechSynthesisVoice | null => {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    const enVoices = voices.filter(v => v.lang.startsWith('en'));
    if (speaker === 'ai') {
      return (
        enVoices.find(v => /samantha|karen|victoria|zira|google us english/i.test(v.name)) ||
        enVoices.find(v => /female/i.test(v.name)) ||
        enVoices[0] || null
      );
    }
    return (
      enVoices.find(v => /daniel|david|alex|george|mark|guy/i.test(v.name)) ||
      enVoices.find(v => /male/i.test(v.name)) ||
      enVoices[1] || enVoices[0] || null
    );
  };

  const speakFrom = (startIndex: number, fromElapsed: number) => {
    shouldContinueRef.current = true;
    window.speechSynthesis.cancel();
    startTimer(fromElapsed);
    let idx = startIndex;

    const speakNext = () => {
      if (!isMountedRef.current || !shouldContinueRef.current) return;
      if (idx >= script.length) {
        setIsPlaying(false);
        setActiveIndex(script.length - 1);
        stopTimer();
        return;
      }
      const line = script[idx];
      setActiveIndex(idx);

      const utt = new SpeechSynthesisUtterance(line.text);
      utt.rate = line.speaker === 'ai' ? 1.0 : 0.95;
      utt.pitch = line.speaker === 'ai' ? 1.1 : 0.85;
      const voice = pickVoice(line.speaker);
      if (voice) utt.voice = voice;

      utt.onend = () => {
        if (shouldContinueRef.current) { idx++; speakNext(); }
      };
      utt.onerror = (e) => {
        if (shouldContinueRef.current && e.error !== 'canceled') { idx++; speakNext(); }
      };
      window.speechSynthesis.speak(utt);
    };

    speakNext();
  };

  const toggle = () => {
    if (isPlaying) {
      shouldContinueRef.current = false;
      window.speechSynthesis.cancel();
      stopTimer();
      pausedAtRef.current = activeIndex;
      pausedElapsedRef.current = elapsed;
      setIsPlaying(false);
    } else {
      const fromIdx = pausedAtRef.current >= 0 ? pausedAtRef.current : 0;
      const fromTime = pausedAtRef.current >= 0 ? pausedElapsedRef.current : 0;
      pausedAtRef.current = -1;
      setIsPlaying(true);
      speakFrom(fromIdx, fromTime);
    }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const progress = Math.min((elapsed / duration) * 100, 100);

  return (
    <div className="smb-voice-demo">
      <div className="smb-demo-icon" onClick={toggle} style={{cursor: 'pointer'}}>
        {isPlaying ? (
          <svg viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
        ) : (
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        )}
      </div>
      <div className="smb-demo-content">
        <div className="smb-demo-label">Voice Demo</div>
        <div className="smb-demo-title">{title}</div>
        <div className="smb-demo-sub">{subtitle}</div>
        <div className="smb-demo-progress">
          <div className="smb-progress-bar">
            <div className="smb-progress-fill" style={{width: `${progress}%`, transition: 'width 0.4s ease'}}></div>
          </div>
          <div className="smb-progress-time">{formatTime(elapsed)} / {formatTime(duration)}</div>
        </div>
        <div className="smb-demo-transcript">
          {activeIndex < 0 && (
            <div className="smb-demo-transcript-idle">Press play to hear the demo</div>
          )}
        </div>
      </div>
    </div>
  );
}

const TOC_ITEMS = [
  { id: "what-is",        label: "What Is CRO?" },
  { id: "calculate",      label: "How to Calculate Conversion Rate" },
  { id: "good-rate",      label: "What's a Good Conversion Rate?" },
  { id: "why-convert",    label: "Why Visitors Convert (or Don't)" },
  { id: "positioning",    label: "The Layer Guides Skip: Positioning" },
  { id: "where-focus",    label: "Where to Focus Your Efforts" },
  { id: "pie",            label: "The PIE Framework" },
  { id: "testing",        label: "Testing Methods" },
  { id: "process",        label: "The CRO Process, Step by Step" },
  { id: "tactics",        label: "Proven Tactics Worth Testing" },
  { id: "seo",            label: "How CRO and SEO Work Together" },
  { id: "cost",           label: "How Much Does CRO Cost?" },
  { id: "choose",         label: "DIY, Freelancer, or Agency" },
  { id: "mistakes",       label: "Common Mistakes to Avoid" },
  { id: "phone",          label: "The Overlooked Phone Channel" },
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

  useEffect(() => {
    const list = listRef.current;
    const activeItem = list?.querySelector<HTMLElement>(`[data-toc-id="${activeId}"]`);
    if (!list || !activeItem) return;
    const listRect = list.getBoundingClientRect();
    const itemRect = activeItem.getBoundingClientRect();
    const itemTop = itemRect.top - listRect.top + list.scrollTop;
    const itemBottom = itemTop + itemRect.height;
    if (itemTop < list.scrollTop || itemBottom > list.scrollTop + list.clientHeight) {
      list.scrollTo({ top: itemTop - (list.clientHeight - itemRect.height) / 2, behavior: "smooth" });
    }
  }, [activeId]);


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
    <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-24 self-start">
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
    <nav className="smb-toc-sidebar !block !w-full !static">
      <div className="smb-toc-heading">Table of Contents</div>
      <ol ref={listRef} className="blog-toc-scroll smb-toc-list">
        {TOC_ITEMS.map(({ id, label }, i) => (
          <li key={id} data-toc-id={id} className={activeId === id ? "smb-toc-active" : ""}>
            <button onClick={() => scrollTo(id)}>
              <span className="smb-toc-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="smb-toc-label">{label}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
    <BlogTrialCTA />
    <BlogShare url="https://callacy.com/blog/conversion-rate-optimization" title="Conversion Rate Optimization" />
    </aside>
  );
}

const FAQ_ITEMS = [
  {
    q: "What is a CRO strategy?",
    a: "A CRO strategy is a structured plan to increase the percentage of visitors who complete a desired action on your site or app, built around testing, data, and prioritisation rather than guesswork.",
  },
  {
    q: "Is conversion rate optimization hard?",
    a: "It takes time and discipline more than technical difficulty. The hard part isn't running a test; it's building a correct hypothesis and waiting for enough data before trusting the result.",
  },
  {
    q: "What is a good conversion rate for ecommerce?",
    a: "Anything above roughly 3% is generally considered strong, though this varies significantly by category. Food and beverage brands often average close to 6%, while luxury categories can sit under 1% and still be healthy.",
  },
  {
    q: "How long does CRO take to show results?",
    a: "Small changes, like fixing a CTA, can show early signals within two to three weeks. Structural changes, like fixing checkout flow or repositioning your messaging, need longer to test properly but tend to produce bigger, more lasting gains.",
  },
  {
    q: "Do I need a big budget to start?",
    a: "No. The highest-leverage first step, defining every conversion point and finding where visitors actually drop off, costs time, not money. Paid tools and outside help matter more once you're ready to scale.",
  },
  {
    q: "Should I hire a freelancer or an agency?",
    a: "Freelancers work well for a specific, bounded problem, such as an audit. Agencies make more sense when you need ongoing testing across multiple pages and channels. Neither is automatically better; it depends on the size and complexity of what you're optimizing.",
  },
  {
    q: "Is CRO just for ecommerce?",
    a: "No. Service businesses, SaaS companies, and local businesses all have conversion points worth optimizing, including ones that never touch a webpage, like phone calls and booking confirmations.",
  },
  {
    q: "What's the most overlooked conversion channel?",
    a: "The phone, for any business that takes calls. It rarely appears in a standard analytics dashboard, so it rarely gets optimized, even though a missed call is exactly as costly as an abandoned cart.",
  },
];

export default function ConversionRateOptimization() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Conversion Rate Optimization: Strategy, Costs & CRO Tips 2026",
    description: "Everything you need to know about conversion rate optimization in 2026, from the real math behind it to what CRO actually costs, plus the conversion channel most businesses forget to track.",
    canonical: "https://callacy.com/blog/conversion-rate-optimization",
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/conversion-rate-optimization"},"name":"Conversion Rate Optimization: Strategy, Costs & CRO Tips 2026","headline":"Conversion Rate Optimization: Strategy, Costs & CRO Tips 2026","description":"Everything you need to know about conversion rate optimization in 2026, from the real math behind it to what CRO actually costs, plus the conversion channel most businesses forget to track.","image":"https://callacy.com/logo.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-07-02","dateModified":"2026-07-02","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.2","reviewCount":"325","bestRating":"5","worstRating":"1"}}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />

      <style>{`
        :root {
          --brand: #1A1A1A;
          --brand-primary: #A93226;
          --brand-accent: #A93226;
          --brand-dark: #7B1D1D;
          --brand-soft: #FDF2F1;
          --brand-light: #F8DCD9;
          --bg: #FFFFFF;
          --bg-soft: #FAF8F7;
          --bg-card: #FFFFFF;
          --text: #1A1A1A;
          --text-muted: #5B6471;
          --text-light: #8A93A1;
          --border: #E8E2E0;
          --border-strong: #D4CCC9;
          --success-bg: #ECFDF5;
          --success: #047857;
          --success-text: #064E3B;
          --danger-bg: #FEF2F2;
          --danger: #DC2626;
          --warning-bg: #FFFBEB;
          --info-bg: #FDF2F1;
          --info: #A93226;
          --radius-sm: 6px;
          --radius: 10px;
          --radius-lg: 14px;
          --shadow-sm: 0 1px 2px rgba(0,0,0,0.04);
          --shadow: 0 4px 12px rgba(169, 50, 38, 0.08);
        }
        .smb-page * { box-sizing: border-box; margin: 0; padding: 0; }
        .smb-page {
font-family: var(--font-sans);
          background: var(--bg-soft);
          color: var(--text);
          line-height: 1.7;
          font-size: 16px;
          -webkit-font-smoothing: antialiased;
        }
        .smb-container {
          max-width: 1500px;
          margin: 0 auto;
          background: var(--bg);
          padding: 48px 56px 80px;
          min-height: 100vh;
        }
        .smb-breadcrumb {
          font-size: 13px;
          color: var(--text-light);
          margin-bottom: 24px;
        }
        .smb-breadcrumb a { color: var(--text-light); text-decoration: none; }
        .smb-breadcrumb a:hover { color: var(--brand-primary); }
        .smb-back-link {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 13.5px; font-weight: 600; color: var(--text-muted);
          text-decoration: none; margin-bottom: 20px;
          transition: color 0.15s;
        }
        .smb-back-link svg { width: 16px; height: 16px; }
        .smb-back-link:hover { color: var(--brand-primary); }
        .smb-page h1 {
          font-size: 38px;
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.02em;
          margin-bottom: 16px;
          color: var(--text);
        }
        .smb-post-meta {
          display: flex;
          gap: 16px;
          margin-top:10px;
          align-items: center;
          font-size: 13px;
          color: var(--text-light);
          margin-bottom: 32px;
          padding-bottom: 24px;
          border-bottom: 1px solid var(--border);
        }
        .smb-author { display: flex; align-items: center; gap: 8px; }
        .smb-author-avatar {
          width: 28px; height: 28px; border-radius: 50%;
          background: var(--brand-primary); color: white;
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 600;
        }
        .smb-direct-answer {
          background: var(--info-bg);
          border-left: 4px solid var(--info);
          border-radius: var(--radius);
          padding: 20px 24px;
          margin-bottom: 32px;
          font-size: 15.5px;
          line-height: 1.7;
        }
        .smb-direct-answer strong { font-weight: 600; }
        .smb-page p { margin-bottom: 16px; color: var(--text); font-size: 16px; }
        .smb-page h2 {
          font-size: 26px; font-weight: 700;
          letter-spacing: -0.01em;
          margin: 48px 0 16px; line-height: 1.3;
        }
        .smb-page h3 {
          font-size: 20px; font-weight: 600;
          margin: 32px 0 12px; line-height: 1.35;
        }
        .smb-hero-img {
          width: 90%; border-radius: 12px;
          display: block; margin: 0 0 32px;
          box-shadow: 0 8px 40px rgba(0,0,0,0.1);
        }
        .smb-article-img {
          width: 100%; border-radius: 8px;
          display: block; margin: 32px 0;
          box-shadow: 0 8px 40px rgba(0,0,0,0.1);
        }
        /* Key Takeaways */
        .smb-takeaways {
          background: var(--bg-soft);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 24px 28px;
          margin: 24px 0 40px;
        }
        .smb-takeaways h2 {
          font-size: 18px; margin: 0 0 16px;
          display: flex; align-items: center; gap: 10px;
        }
        .smb-takeaways h3 svg { width: 22px; height: 22px; color: var(--brand-primary); }
        .smb-takeaways ul { list-style: none; padding: 0; margin: 0; }
        .smb-takeaways li {
          padding: 8px 0 8px 24px;
          position: relative; font-size: 14.5px;
          line-height: 1.6; color: var(--text-muted);
        }
        .smb-takeaways li::before {
          content: ''; position: absolute; left: 0; top: 14px;
          width: 12px; height: 2px;
          background: var(--brand-primary); border-radius: 2px;
        }
        .smb-takeaways li strong { color: var(--text); font-weight: 600; }
        /* Styled lists */
        .smb-ul { margin: 16px 0 24px; padding-left: 0; list-style: none; }
        .smb-ul li {
          padding: 10px 0 10px 32px;
          position: relative; font-size: 15.5px; line-height: 1.65;
        }
        .smb-ul li::before {
          content: '';
          position: absolute; left: 4px; top: 16px;
          width: 18px; height: 18px;
          background: var(--brand-primary); border-radius: 50%;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='white'><path d='M6.5 10.5L4 8l-1 1 3.5 3.5L13 6l-1-1-5.5 5.5z'/></svg>");
          background-size: contain; background-repeat: no-repeat;
        }
        .smb-ul li strong { font-weight: 600; color: var(--text); }
        /* Voice demo */
        .smb-voice-demo {
          background: linear-gradient(135deg, #7B1D1D 0%, #A93226 60%, #8B2018 100%);
          border-radius: var(--radius-lg);
          padding: 28px; margin: 32px 0;
          color: white;
          display: flex; align-items: center; gap: 20px;
          box-shadow: 0 8px 24px rgba(169,50,38,0.18);
          position: relative; overflow: hidden;
        }
        .smb-voice-demo::before {
          content: ''; position: absolute; top: -30%; right: -10%;
          width: 280px; height: 280px;
          background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .smb-demo-icon {
          width: 64px; height: 64px;
          background: rgba(255,255,255,0.15); border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; cursor: pointer; transition: all 0.2s;
        }
        .smb-demo-icon:hover { background: rgba(255,255,255,0.25); transform: scale(1.05); }
        .smb-demo-icon svg { width: 28px; height: 28px; fill: white; }
        .smb-demo-content { flex: 1; min-width: 0; }
        .smb-demo-label {
          font-size: 11px; text-transform: uppercase;
          letter-spacing: 0.1em; opacity: 0.7; margin-bottom: 4px;
        }
        .smb-demo-title { font-size: 17px; font-weight: 600; margin-bottom: 4px; color: white; }
        .smb-demo-sub { font-size: 13px; opacity: 0.8; margin-bottom: 12px; color: white; }
        .smb-demo-progress { display: flex; align-items: center; gap: 12px; }
        .smb-progress-bar {
          flex: 1; height: 4px;
          background: rgba(255,255,255,0.2); border-radius: 2px; overflow: hidden;
        }
        .smb-progress-fill { height: 100%; background: white; border-radius: 2px; }
        .smb-progress-time { font-size: 12px; font-variant-numeric: tabular-nums; opacity: 0.7; }
        .smb-demo-transcript { margin-top: 14px; border-top: 1px solid rgba(255,255,255,0.15); padding-top: 12px; min-height: 56px; }
        .smb-demo-transcript-idle { font-size: 12px; opacity: 0.55; font-style: italic; color: white; }
        .smb-demo-transcript-line { font-size: 13px; line-height: 1.5; color: white; padding: 3px 0; transition: opacity 0.35s; }
        .smb-demo-line-past { opacity: 0.4; }
        .smb-demo-line-active { opacity: 1; }
        .smb-demo-speaker-ai { font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: rgba(255,210,170,0.95); font-weight: 700; margin-bottom: 2px; }
        .smb-demo-speaker-caller { font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; color: rgba(180,220,255,0.95); font-weight: 700; margin-bottom: 2px; }
        /* Comparison table */
        .smb-table-wrap {
          margin: 24px 0 40px;
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          overflow: hidden; background: var(--bg-card);
        }
        .smb-table-wrap table { width: 100%; border-collapse: collapse; font-size: 14.5px; }
        .smb-table-wrap thead { background: var(--bg-soft); border-bottom: 1px solid var(--border); }
        .smb-table-wrap th {
          text-align: left; padding: 14px 20px;
          font-weight: 600; font-size: 13px;
          text-transform: uppercase; letter-spacing: 0.04em;
          color: var(--text-muted); border-bottom: 1px solid var(--border);
        }
        .smb-table-wrap td { padding: 14px 20px; border-bottom: 1px solid var(--border); }
        .smb-table-wrap tr:last-child td { border-bottom: none; }
        .smb-table-wrap tr.featured { background: var(--brand-soft); }
        .smb-table-wrap tr.featured td:first-child { font-weight: 600; }
        .smb-tool-name-cell { display: flex; align-items: center; gap: 10px; }
        .smb-tool-rank {
          background: var(--bg-soft); color: var(--text-muted);
          width: 24px; height: 24px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 600;
        }
        .smb-price-tag {
          display: inline-block; background: var(--bg-soft);
          padding: 4px 10px; border-radius: var(--radius-sm);
          font-size: 13px; font-weight: 600; color: var(--text);
        }
        /* Data tables */
        .smb-data-table {
          background: var(--bg-card); border: 1px solid var(--border);
          border-radius: var(--radius-lg); overflow: hidden; margin: 16px 0;
        }
        .smb-data-header {
          padding: 16px 24px; background: var(--bg-soft);
          border-bottom: 1px solid var(--border);
        }
        .smb-data-title {
          font-size: 12px; text-transform: uppercase;
          letter-spacing: 0.08em; color: var(--text-muted);
          margin: 0; font-weight: 600;
        }
        .smb-data-row {
          display: flex; justify-content: space-between; align-items: center;
          padding: 16px 24px; border-bottom: 1px solid var(--border); font-size: 15px;
        }
        .smb-data-row:last-child { border-bottom: none; }
        .smb-data-row .label { color: var(--text-muted); }
        .smb-data-row .value { font-weight: 600; color: var(--text); }
        .smb-data-row.highlight { background: var(--success-bg); padding: 20px 24px; }
        .smb-data-row.highlight .label,
        .smb-data-row.highlight .value {
          color: var(--success-text); font-weight: 700; font-size: 16px;
        }
        .smb-data-row.danger { background: var(--danger-bg); }
        .smb-data-row.danger .value { color: var(--danger); }
        .smb-badge-check { color: var(--success); font-weight: 600; }
        .smb-badge-cross { color: var(--danger); font-weight: 600; }
        .smb-table-credit {
          font-size: 12px; color: var(--text-light);
          margin-top: 10px;
          display: flex; align-items: center; gap: 6px;
        }
        .smb-table-credit::before {
          content: ''; display: inline-block;
          width: 8px; height: 8px;
          background: var(--brand-primary); border-radius: 2px;
        }
        /* CTA box */
        .smb-cta-box {
          background: linear-gradient(135deg, #A93226 0%, #7B1D1D 100%);
          border-radius: var(--radius-lg); padding: 40px 32px;
          margin: 40px 0; text-align: center; color: white;
          position: relative; overflow: hidden;
          box-shadow: 0 12px 32px rgba(169,50,38,0.22);
        }
        .smb-cta-box::before {
          content: ''; position: absolute; top: -50%; right: -20%;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
        }
        .smb-cta-box h3 {
          font-size: 24px; font-weight: 700; margin: 0 0 8px; color: white; position: relative;
        }
        .smb-cta-box p { font-size: 15px; opacity: 0.9; margin: 0 0 24px; color: white; position: relative; }
        .smb-cta-features {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 12px; margin: 0 0 28px;
          max-width: 560px; margin-left: auto; margin-right: auto; position: relative;
        }
        .smb-cta-feature {
          background: rgba(255,255,255,0.12); backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: var(--radius); padding: 16px 12px;
        }
        .smb-cta-feature-icon {
          width: 36px; height: 36px;
          background: rgba(255,255,255,0.2); border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 8px;
        }
        .smb-cta-feature-icon svg { width: 18px; height: 18px; fill: white; }
        .smb-cta-feature-text { font-size: 13px; font-weight: 600; color: white; line-height: 1.3; }
        .smb-cta-btn {
          display: inline-flex; align-items: center; gap: 8px;
          background: white; color: var(--brand-primary);
          padding: 14px 32px; border-radius: var(--radius);
          font-size: 15px; font-weight: 700; text-decoration: none;
          transition: transform 0.15s, box-shadow 0.15s; position: relative;
          box-shadow: 0 4px 12px rgba(0,0,0,0.12);
        }
        .smb-cta-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(0,0,0,0.18); }
        .smb-cta-btn svg { width: 18px; height: 18px; }
        /* FAQ */
        .smb-faq-item { border-bottom: 1px solid var(--border); }
        .smb-faq-item:first-child { border-top: 1px solid var(--border); }
        .smb-faq-btn {
          width: 100%; background: none; border: none; text-align: left;
          padding: 20px 0; font-size: 16.5px; font-weight: 600;
          color: var(--text); cursor: pointer;
          display: flex; justify-content: space-between; align-items: center;
          font-family: inherit;
        }
        .smb-faq-btn:hover { color: var(--brand-primary); }
        .smb-faq-icon {
          width: 28px; height: 28px; background: var(--bg-soft); border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          flex-shrink: 0; margin-left: 16px;
          font-size: 18px; color: var(--text-muted);
          transition: transform 0.2s;
        }
        .smb-faq-icon.open { transform: rotate(45deg); }
        .smb-faq-answer { padding: 0 0 20px; color: var(--text-muted); font-size: 15px; line-height: 1.7; }
        /* Bottom line */
        .smb-bottom-line {
          background: var(--bg-soft); border-radius: var(--radius-lg);
          padding: 28px 32px; margin: 48px 0 32px;
          border-left: 4px solid var(--brand-primary);
        }
        .smb-bottom-line h2 { margin-top: 0; font-size: 22px; }
        /* Two-column layout with sticky TOC */
        .smb-outer-wrap {
          max-width: 1380px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          gap: 48px;
          align-items: flex-start;
        }
        .smb-container {
          flex: 1;
          min-width: 0;
        }
        /* TOC sidebar */
        .smb-toc-sidebar {
          width: 220px;
          flex-shrink: 0;
          position: sticky;
          top: 88px;
          align-self: flex-start;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 22px 20px 20px;
          margin-top: 48px;
        }
        .smb-toc-heading {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          color: var(--text-muted);
          margin-bottom: 16px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--border);
        }
.smb-toc-list {
          max-height: 260px; overflow-y: auto; overscroll-behavior: contain; scroll-behavior: smooth; scrollbar-width: thin; scrollbar-color: rgba(169,50,38,0.42) transparent;
          list-style: none;
          padding: 0; margin: 0;
          display: flex; flex-direction: column; gap: 1px;
        }
        .smb-toc-list li button {
          display: flex; align-items: flex-start; gap: 8px;
          width: 100%; text-align: left;
          background: none; border: none; cursor: pointer;
          padding: 7px 8px; border-radius: 6px;
          transition: background 0.15s;
          font-family: inherit;
        }
        .smb-toc-list li button:hover { background: rgba(169,50,38,0.06); }
        .smb-toc-num {
          font-size: 10px; color: var(--text-light);
          flex-shrink: 0; margin-top: 2px;
          font-variant-numeric: tabular-nums;
          transition: color 0.15s;
        }
        .smb-toc-label {
          font-size: 12.5px; line-height: 1.45;
          color: var(--text-muted);
          transition: color 0.15s;
        }
        .smb-toc-list li.smb-toc-active button { background: rgba(169,50,38,0.07); }
        .smb-toc-list li.smb-toc-active .smb-toc-num { color: var(--brand-primary); }
        .smb-toc-list li.smb-toc-active .smb-toc-label { color: var(--text); font-weight: 600; }
        @media (max-width: 960px) {
          .smb-toc-sidebar { display: none; }
          .smb-outer-wrap { display: block; padding: 0; }
          .smb-container { max-width: 100%; }
        }
        @media (max-width: 720px) {
          .smb-container { padding: 32px 20px 60px; }
          .smb-page h1 { font-size: 28px; }
          .smb-page h2 { font-size: 22px; }
          .smb-voice-demo { flex-direction: column; text-align: center; padding: 24px; }
          .smb-cta-features { grid-template-columns: 1fr; }
          .smb-cta-box { padding: 28px 20px; }
        }

        /* ── Dark mode ── */
        .dark { --brand: #F0F0F0; --brand-soft: #2D1515; --brand-light: #3D1A1A;
          --bg: #111111; --bg-soft: #1A1A1A; --bg-card: #1C1C1C;
          --text: #F0F0F0; --text-muted: #9CA3AF; --text-light: #6B7280;
          --border: #2D2D2D; --border-strong: #3D3D3D;
          --success-bg: #052e16; --success: #34D399; --success-text: #A7F3D0;
          --danger-bg: #3B0A0A; --danger: #F87171;
          --warning-bg: #2D1800; --info-bg: #2A1010; --info: #E57373; }
        .dark .smb-page { background: var(--bg-soft); }
        .dark .smb-container { background: var(--bg); }
        .dark .smb-toc-sidebar { background: var(--bg); }
        .dark .smb-takeaways { background: #1A1A1A; border-color: #2D2D2D; }
        .dark .smb-direct-answer { background: #2A1010; }
        .dark .smb-table-wrap { background: #1C1C1C; border-color: #2D2D2D; }
        .dark .smb-table-wrap thead { background: #252525; }
        .dark .smb-table-wrap td, .dark .smb-table-wrap th { border-color: #2D2D2D; }
        .dark .smb-table-wrap tr.featured { background: #2D1515; }
        .dark .smb-data-table { background: #1C1C1C; border-color: #2D2D2D; }
        .dark .smb-data-header { background: #252525; border-color: #2D2D2D; }
        .dark .smb-data-row { border-color: #2D2D2D; }
        .dark .smb-tool { border-color: #2D2D2D; }
        .dark .smb-tool-number { background: #252525; border-color: #2D2D2D; color: #F0F0F0; }
        .dark .smb-tool-meta-item { background: #1C1C1C; }
        .dark .smb-faq-item { border-color: #2D2D2D; }
        .dark .smb-faq-icon { background: #252525; }
        .dark .smb-bottom-line { background: #1A1A1A; }
      `}</style>

      <PublicHeader />
      <BlogHero category="Conversion Optimization" categoryIcon={<TrendingUp className="w-3.5 h-3.5" />} title="Conversion Rate Optimization" deck="A practical guide to improving conversion rates with clearer customer journeys, better testing, and faster lead response." datePublished="2026-07-02" image={{ src: "/BlogPictures/conversion-rate-optimization.webp", alt: "Conversion rate optimization guide" }} />
      <style>{`.smb-container > .smb-breadcrumb, .smb-container > .smb-back-link, .smb-container > h1, .smb-container > img, .smb-container > .smb-post-meta { display: none; }`}</style>
      <div className="smb-page">
        <div className="smb-outer-wrap">
          <div className="smb-container">

            {/* Breadcrumb */}
            <div className="smb-breadcrumb">
              <a href="/">Home</a> &nbsp;›&nbsp; <a href={window.location.pathname.startsWith("/au") ? "/au/blog" : "/blog"}>Blog</a> &nbsp;›&nbsp; Conversion Rate Optimization
            </div>

            {/* Back to blog */}
            <a href={window.location.pathname.startsWith("/au") ? "/au/blog" : "/blog"} className="smb-back-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
              Back to Blog
            </a>

            {/* H1 */}
            <h1>Conversion Rate Optimization: Strategy, Costs &amp; CRO Tips 2026</h1>

            {/* Post meta */}
        <img src='/BlogPictures/conversion-rate-optimization.webp' className='my-8' alt='conversion-rate-optimization'/>
            <div className="smb-post-meta">
              <div className="smb-author">
                <div className="smb-author-avatar">C</div>
                <span>By Callacy Team</span>
              </div>
              <span>•</span>
              <span>Published on July 2, 2026</span>
              <span>•</span>
              <span>14 min read</span>
            </div>
            {/* Direct answer */}
            <div className="smb-direct-answer">
              <strong>Conversion rate optimization (CRO) is the process of turning more of your existing visitors and callers into paying customers, without spending more on ads.</strong> Most businesses convert somewhere between 1.7% and 5% of their traffic, depending on industry. The button colours and popups you'll find in most guides help, but the bigger wins come from fixing positioning, tracking every conversion point including the phone, and knowing who's actually qualified to run the work.
            </div>

            <p>The tactics you'll find in most guides help, but they rarely move the needle on their own. The bigger wins usually come from fixing positioning, tracking every conversion point including the phone, and knowing who's actually qualified to run the work. This guide covers it all, from the formulas to the pricing to the mistakes that quietly kill results.</p>

            {/* Key Takeaways */}
            <div className="smb-takeaways">
              <h3 className='flex gap-2'>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                Key Takeaways
              </h3>
              <ul>
                <li>A "good" conversion rate depends entirely on your industry. There's <strong>no single universal benchmark</strong>.</li>
                <li>CRO is not just A/B testing, and it's not just changing button colours. It spans your <strong>full funnel</strong>, from the first click to the follow-up after purchase.</li>
                <li><strong>Positioning and trust</strong> often matter more than on-page tweaks, and almost no guide covers this in depth.</li>
                <li>CRO agencies and freelancers price differently depending on the model: hourly, project-based, retainer, or performance-based.</li>
                <li><strong>Phone conversions</strong> are the most overlooked channel in almost every CRO guide, and they matter enormously for local and service businesses.</li>
                <li>Knowing how to vet CRO help matters as much as the optimization itself.</li>
              </ul>
            </div>

            {/* What is CRO */}
            <h2 id="what-is">What Is Conversion Rate Optimization?</h2>
            <p>CRO is the systematic, ongoing process of increasing the percentage of visitors who complete a specific action on your site or app. That action could be a purchase, a form submission, a phone call, a sign-up, or an add-to-cart. Each one is called a conversion.</p>
            <p>The core idea is simple. Instead of spending more to attract new traffic, you get more value out of the traffic you already have. This lowers your cost per lead and increases the return on every marketing dollar you already spend.</p>

            <h3>What CRO Is Not</h3>
            <p>A lot of confusion around CRO comes from what people assume it means. A few corrections worth making upfront:</p>
            <ul className="smb-ul">
              <li><strong>CRO is not just changing the button colour.</strong> Cosmetic tweaks are part of it, but the bigger wins come from fixing entire flows: navigation, checkout, product discovery.</li>
              <li><strong>CRO is not the same thing as A/B testing.</strong> A/B testing is one method inside the broader CRO process, not the whole thing.</li>
              <li><strong>CRO is not only about the last click.</strong> It's tempting to focus only on checkout, but the work spans the full funnel, from the landing page to the confirmation email.</li>
              <li><strong>CRO is not about getting a conversion at any cost.</strong> Tricking visitors into signing up might spike a number short term, but it burns trust and hurts retention.</li>
            </ul>

            {/* Calculate */}
            <h2 id="calculate">How to Calculate Your Conversion Rate</h2>
            <p>The base formula:</p>
            <div className="smb-direct-answer">
              <strong>Conversion rate = (Total conversions ÷ Total visitors) × 100</strong>
            </div>
            <p>If your site gets 1,000 visitors and 50 of them buy something, your conversion rate is 5%. Depending on what you're trying to learn, there are a few variations worth knowing.</p>
            <ul className="smb-ul">
              <li><strong>By sessions:</strong> (Sessions that completed checkout ÷ Total sessions) × 100. The standard for most e-commerce platforms; it measures how well a single visit performs.</li>
              <li><strong>By unique visitors:</strong> (Total conversions ÷ Total unique visitors) × 100. Useful when you want to know how many individual people convert, regardless of how many times they visited.</li>
              <li><strong>By leads:</strong> (Total leads ÷ Total visitors) × 100. Best for businesses with a sales team or follow-up process, since it measures traffic quality rather than final sales.</li>
            </ul>

            <h3>Two Formulas That Matter Beyond the Basic Rate</h3>
            <ul className="smb-ul">
              <li><strong>Net new customers needed:</strong> Revenue goal ÷ Average sale price. A business with a $500,000 revenue goal and an average sale of $5,000 needs 100 new customers.</li>
              <li><strong>Lead goal:</strong> New customers needed ÷ Lead-to-customer close rate. If you need 30 new customers and your close rate is 10%, you need 300 leads to hit that target.</li>
            </ul>
            <p>These two formulas matter because they turn a vague goal like "convert more" into a specific number you're actually working toward.</p>

            {/* Good rate */}
            <h2 id="good-rate">What's a Good Conversion Rate?</h2>
            <p>There's no universal number. It depends on your industry, your traffic source, and what counts as a conversion for your business.</p>
            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Industry</th>
                    <th>Typical Conversion Rate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Food and beverage</td><td><span className="smb-price-tag">4% to 6%</span></td></tr>
                  <tr><td>Skincare and beauty</td><td><span className="smb-price-tag">2.5% to 4.2%</span></td></tr>
                  <tr><td>General apparel</td><td><span className="smb-price-tag">1.9% to 2.9%</span></td></tr>
                  <tr><td>Consumer goods</td><td><span className="smb-price-tag">2.8%</span></td></tr>
                  <tr><td>Electronics and accessories</td><td><span className="smb-price-tag">1.5%</span></td></tr>
                  <tr><td>Home and furniture</td><td><span className="smb-price-tag">0.7% to 1.5%</span></td></tr>
                  <tr><td>Luxury apparel and jewelry</td><td><span className="smb-price-tag">0.4% to 0.9%</span></td></tr>
                  <tr className="featured"><td>Overall average, all sectors</td><td><span className="smb-price-tag">~1.7% to 3%</span></td></tr>
                </tbody>
              </table>
            </div>
            <p>A niche B2B service converting at 1% can be more profitable than an ecommerce store converting at 5% if the deal size and margins differ enough. Compare your rate to your own history and your specific niche, not a generic benchmark.</p>

            {/* Why convert */}
            <h2 id="why-convert">Why Visitors Convert (or Don't)</h2>
            <p>Conversion isn't only about good design. It's about how people make decisions.</p>
            <ul className="smb-ul">
              <li><strong>Social proof.</strong> Reviews, testimonials, and visible user counts reduce hesitation. People trust other people's decisions more than a company's claims about itself.</li>
              <li><strong>Urgency.</strong> Limited-time offers and low-stock indicators push people to decide now instead of later, when "later" often means never.</li>
              <li><strong>Clarity.</strong> A specific, clear value proposition builds confidence. Vague claims create doubt.</li>
              <li><strong>Cognitive ease.</strong> Simple layouts and focused calls to action make deciding easier. Every extra choice or distraction adds friction.</li>
            </ul>
            <p>On the other side, people hesitate when they're confused, overwhelmed, or unsure they can trust you. Every test or change should aim to remove one of those three things.</p>

            {/* Positioning */}
            <h2 id="positioning">The Layer Most Guides Skip: Positioning</h2>
            <p>Here's where most CRO content stops short. It treats conversion problems as page-level problems, even though the real issue is often one level up. A visitor doesn't just ask, "Does this look professional?" They ask, "Does this business actually understand my problem, and can I trust them with it?"</p>
            <p>A site can have flawless design, fast load times, and a perfect CTA button, and still convert poorly if the messaging focuses on features rather than outcomes, or if it reads like every competitor's site with a different logo swapped in.</p>
            <p>This matters because on-site UX changes alone tend to have a smaller impact on your overall conversion rate than people expect. A one-time 20% lift on a page doesn't reverse a downward trend caused by weak positioning, unclear pricing, or a crowded competitive market. That doesn't mean CRO fails. It means expecting it to fix a business-level problem single-handedly sets you up for disappointment. The fix isn't a five-minute headline test. It's knowing your audience well enough to speak to their actual hesitation, not a generic version of it borrowed from a template.</p>

            {/* Where to focus */}
            <h2 id="where-focus">Where to Focus Your CRO Efforts</h2>
            <p>Not every page deserves equal attention. Here's where the highest-leverage work usually lives.</p>
            <h3>Homepage</h3>
            <p>Your homepage is both a first impression and a routing hub. Focus on a clear value-driven headline, a visible CTA above the fold, and intuitive navigation toward your key pages.</p>
            <h3>Product and Landing Pages</h3>
            <p>For product pages, three things drive conversion more than anything else: photography quality, description clarity, and consistent brand voice. High-resolution images, or better yet a demo video or 360-degree view, close the gap between browsing and buying. For landing pages, keep the information hierarchy tight. Value proposition and CTA go above the fold; testimonials and extra detail go further down. One page, one goal, minimal distraction.</p>
            <h3>Pricing Page</h3>
            <p>Pricing pages are where hesitation peaks. Clear tiers, visible feature comparisons, and social proof near the price itself all reduce anxiety. Testing pricing intervals (monthly versus annual) and form length here often outperforms cosmetic changes elsewhere.</p>
            <h3>Forms</h3>
            <p>Every extra field is a small tax on your conversion rate. Ask only for what you truly need. Break long forms into multiple steps if you need more information, and add short reassurance text, such as "we never share your information," near sensitive fields.</p>
            <h3>Checkout</h3>
            <p>For ecommerce, checkout is where conversions are won or lost in real time. Speed and certainty matter most here. The longer someone lingers, the more likely they are to reconsider and abandon the cart.</p>
            <h3>Blog and Content Pages</h3>
            <p>A blog isn't just for traffic. It's an underused conversion opportunity. Posts with high traffic but low conversion rates are worth revisiting with a relevant offer or a well-placed, contextual CTA rather than a generic banner at the bottom that most readers never see.</p>

            {/* PIE */}
            <h2 id="pie">Prioritising What to Fix First: The PIE Framework</h2>
            <p>With limited time, you need a way to decide what to test first. The PIE framework scores each idea on three factors, from 1 to 10:</p>
            <ul className="smb-ul">
              <li><strong>Potential:</strong> How much room is there for improvement? A page that already performs well has less upside.</li>
              <li><strong>Importance:</strong> How much traffic and revenue does this page touch? A checkout fix usually outranks an About page fix.</li>
              <li><strong>Ease:</strong> How hard is this to implement? A five-minute copy change scores higher than a change requiring a full development sprint.</li>
            </ul>
            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>CRO Idea</th>
                    <th>Potential</th>
                    <th>Importance</th>
                    <th>Ease</th>
                    <th>Average Score</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="featured"><td>Simplify checkout form</td><td>8</td><td>9</td><td>6</td><td><span className="smb-price-tag">7.7</span></td></tr>
                  <tr><td>Improve product page CTAs</td><td>6</td><td>7</td><td>8</td><td><span className="smb-price-tag">7.0</span></td></tr>
                  <tr><td>Rewrite homepage hero</td><td>5</td><td>6</td><td>9</td><td><span className="smb-price-tag">6.7</span></td></tr>
                </tbody>
              </table>
            </div>
            <p>Whatever page scores highest becomes your next test. This keeps you from chasing whatever idea feels exciting instead of whatever idea actually matters.</p>

            {/* Testing methods */}
            <h2 id="testing">Testing Methods: A/B, Split, and Multivariate</h2>
            <p>Not every test needs the same method. Choosing the wrong one wastes traffic and time.</p>
            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Method</th>
                    <th>Best For</th>
                    <th>Traffic Needed</th>
                    <th>Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>A/B testing</td><td>One variable at a time</td><td>Moderate</td><td>Testing two headlines against each other</td></tr>
                  <tr><td>Split testing</td><td>Entirely different page designs</td><td>Moderate to high</td><td>Two completely different landing page layouts on separate URLs</td></tr>
                  <tr><td>Multivariate testing</td><td>Multiple elements at once</td><td>High</td><td>Testing headline, image, and CTA combinations simultaneously</td></tr>
                </tbody>
              </table>
            </div>
            <p>A/B testing is the most common starting point because it's the easiest to run and interpret. Multivariate testing provides richer insights but requires significantly more traffic to yield reliable results, so smaller sites should usually stick to A/B tests.</p>

            {/* Process */}
            <h2 id="process">The Actual CRO Process, Step by Step</h2>
            <ul className="smb-ul">
              <li><strong>Identify where visitors drop off.</strong> Use a mix of quantitative data (heatmaps, funnel reports) and qualitative data (session recordings, surveys) to find friction points.</li>
              <li><strong>Build a specific hypothesis.</strong> Not "let's try a new headline," but "visitors are bouncing because the pricing isn't visible until step three, so we'll test making it visible on page one."</li>
              <li><strong>Decide how to test the change.</strong> Either significantly change a page and measure before and after, or run a proper A/B test with a control group.</li>
              <li><strong>Choose what to test using PIE.</strong> Prioritise by potential, importance, and ease so you're not guessing.</li>
              <li><strong>Run the test long enough to reach statistical significance.</strong> Small sample sizes consistently produce false positives. A "winner" declared after three days on a low-traffic page is often just noise.</li>
              <li><strong>Analyse the why, not just the what.</strong> If a variant won, understand why before applying the same logic elsewhere on the site.</li>
            </ul>
            <p>This is a loop, not a one-time project. Every result feeds the next hypothesis.</p>

            {/* Tactics */}
            <h2 id="tactics">Proven Tactics Worth Testing</h2>
            <p>Once you know where to look, here are the tactics that consistently show results across industries. Not all of these will apply to your business, so test rather than copy blindly.</p>
            <ul className="smb-ul">
              <li><strong>Clarify your value proposition above the fold.</strong> A visitor should understand what you offer and why it matters within seconds of landing.</li>
              <li><strong>Use social proof near the decision point.</strong> Ratings on product pages, testimonials near the buy button, and behavioural proof like "most customers also bought X" all work better placed close to the moment of action.</li>
              <li><strong>Add urgency without faking it.</strong> Real limited-time offers and genuine low-stock indicators work. Fake countdown timers that reset get noticed and erode trust.</li>
              <li><strong>Simplify your CTA language.</strong> Generic buttons like "Submit" convert worse than specific, benefit-driven language like "Get My Free Quote."</li>
              <li><strong>Reduce cart and pricing anxiety.</strong> Trust badges, clear return policies, and visible security signals near the checkout button all reduce last-second hesitation.</li>
              <li><strong>Use heatmaps and session recordings.</strong> These tools show you where visitors click, scroll, and stall, turning guesswork into a hypothesis rather than a hunch.</li>
              <li><strong>Send abandoned-cart or abandoned-form emails.</strong> A well-timed reminder, sometimes with a small incentive, recovers a meaningful share of near-conversions.</li>
              <li><strong>Make your site fast and mobile-first.</strong> With most traffic now coming from phones, a slow or clunky mobile experience quietly caps your conversion rate no matter what else you fix.</li>
              <li><strong>Reinforce retention after the first conversion.</strong> A discount code or a simple thank-you flow after purchase increases the odds of a repeat customer, which is a conversion in its own right.</li>
            </ul>

            <h3>Tools of the Trade</h3>
            <p>CRO tools generally fall into a few categories. You rarely need all of them at once.</p>
            <ul className="smb-ul">
              <li><strong>Behaviour analytics:</strong> Heatmaps, scroll maps, and session recordings that show how visitors actually interact with your pages, not how you assume they do.</li>
              <li><strong>Testing platforms:</strong> Tools that let you run A/B, split, or multivariate tests and calculate statistical significance automatically.</li>
              <li><strong>Quantitative analytics:</strong> Standard traffic and funnel reporting that shows where visitors enter, where they drop, and where they convert.</li>
              <li><strong>Qualitative research tools:</strong> Surveys, on-site polls, and feedback widgets that tell you why a visitor didn't convert, not just that they didn't.</li>
              <li><strong>Social proof tools:</strong> Review collection and display tools that pull ratings directly onto product or landing pages.</li>
            </ul>
            <p>Choose based on the question you're trying to answer, not the longest feature list. A small site with modest traffic often gets more value from one solid analytics tool and a handful of well-designed surveys than from five overlapping platforms.</p>

            {/* SEO */}
            <h2 id="seo">How CRO and SEO Work Together</h2>
            <p>CRO and SEO aim at different parts of the same problem. SEO gets people to your site. CRO gets them to act once they're there. They overlap in a few important places:</p>
            <ul className="smb-ul">
              <li><strong>Site speed matters to both.</strong> Search engines rank fast sites higher, and slow sites lose conversions regardless of ranking.</li>
              <li><strong>Mobile-friendliness</strong> is required for both good rankings and a usable buying experience.</li>
              <li><strong>Matching search intent helps both.</strong> A page that actually answers what someone searched for ranks better and converts better, because the visitor doesn't have to work to figure out if they're in the right place.</li>
            </ul>
            <p>Where they differ: SEO content is written to help search engines understand a page. CRO content is written to persuade a human to take action once they arrive. Good pages do both without sacrificing either.</p>

            <h3>What CRO Professionals Actually Do</h3>
            <p>There's a lot of confusion about what you're actually paying for when you hire CRO help. In practice, the work usually breaks down into a few consistent stages.</p>
            <ul className="smb-ul">
              <li><strong>Learning the business.</strong> Before touching anything, a good CRO practitioner needs to understand revenue drivers, cost structure, traffic sources, and what actually makes money for that specific business.</li>
              <li><strong>Running audits.</strong> A structured review of the site or app that produces a scored list of issues, usually sorted by impact and effort.</li>
              <li><strong>Building a testing calendar.</strong> Findings get translated into hypotheses, which get tested against a control group. Winning variants move into permanent development.</li>
              <li><strong>Acting as a strategist, not just a tester.</strong> This includes copy, UX flow, and messaging decisions, like reducing checkout form fields or surfacing a buy-now-pay-later option earlier in the journey.</li>
            </ul>
            <p><strong>Done For You (DFY)</strong> means the team implements changes directly: less hands-on work but more dependency on the provider. <strong>Done With You (DWY)</strong> means the team hands you a prioritised list of findings and recommendations, and you or your internal team implement them, with support available. DFY suits businesses without internal dev or design resources; DWY suits businesses that want to build internal capability over time.</p>

            {/* Cost */}
            <h2 id="cost">How Much Does CRO Cost?</h2>
            <p>Pricing varies widely depending on business size, complexity, and the model you choose.</p>
            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Business Type</th>
                    <th>Typical Monthly Range</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Ecommerce</td><td><span className="smb-price-tag">$6,000 to $18,000</span></td></tr>
                  <tr><td>SaaS</td><td><span className="smb-price-tag">$6,000 to $25,000</span></td></tr>
                  <tr><td>Lead generation</td><td><span className="smb-price-tag">$5,000 to $15,000</span></td></tr>
                  <tr><td>Enterprise</td><td><span className="smb-price-tag">$15,000 to $35,000+</span></td></tr>
                </tbody>
              </table>
            </div>
            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Model</th>
                    <th>Typical Rate</th>
                    <th>Best For</th>
                    <th>Watch Out For</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Hourly</td><td>$75 to $250+/hr</td><td>Small tasks, one-off audits</td><td>Can get expensive fast on bigger projects</td></tr>
                  <tr><td>Project-based</td><td>$6,000 to $12,000+</td><td>Defined scope, like an audit or roadmap</td><td>Less flexibility once scope is locked in</td></tr>
                  <tr><td>Monthly retainer</td><td>$5,000 to $10,000+/mo</td><td>Ongoing testing and iteration</td><td>Requires commitment even in slower months</td></tr>
                  <tr><td>Performance-based</td><td>10% to 30% of incremental revenue</td><td>Businesses with strong existing analytics</td><td>Harder to agree on attribution and baseline</td></tr>
                </tbody>
              </table>
            </div>
            <p>Boutique agencies and specialised consultants typically charge $5,000 to $8,000 per month and often focus on a specific niche. Larger, established agencies with a decade or more of case studies usually start at $10,000 to $15,000 per month, with a minimum engagement length. Experienced freelance CRO consultants often charge $250 to $300 per hour. Be cautious of rates far below that, since a very low rate is often a signal rather than a bargain.</p>

            {/* Choose */}
            <h2 id="choose">DIY, Freelancer, or Agency: How to Choose</h2>
            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Option</th>
                    <th>Best For</th>
                    <th>Cost</th>
                    <th>Tradeoff</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>DIY</td><td>One or two clear conversion points, limited budget</td><td>Time, not money</td><td>Learning curve, slower iteration</td></tr>
                  <tr><td>Freelancer</td><td>A specific, bounded problem like an audit</td><td>$75 to $300+/hr</td><td>No team backup, quality varies widely</td></tr>
                  <tr><td>Agency</td><td>Ongoing testing across multiple pages and channels</td><td>$5,000 to $35,000+/mo</td><td>Higher cost, but broader coverage</td></tr>
                </tbody>
              </table>
            </div>
            <p>If you're hiring outside help, don't stop at a portfolio of logos. Ask them to walk through a real page on your site and explain what they'd test and why. A generic answer pulled from a standard checklist is a signal to keep looking. A specific, reasoned answer tied to your actual traffic and audience is what you're paying for.</p>

            {/* Mistakes */}
            <h2 id="mistakes">Common Mistakes to Avoid</h2>
            <ul className="smb-ul">
              <li>Copying a tactic because it worked for a completely different business in a different industry.</li>
              <li>Changing five things on a page at once and having no idea which change actually mattered.</li>
              <li>Declaring a test "won" before reaching statistical significance.</li>
              <li>Treating a low conversion rate as purely a website problem when the real issue is pricing clarity, trust, or a channel that isn't even being tracked.</li>
              <li>Hiring based on a list of past client logos instead of asking how someone actually reasons through a problem.</li>
              <li>Ignoring the phone as a conversion channel, especially for service businesses where calls are often the primary way customers convert.</li>
              <li>Expecting a single round of tests to reverse a downward trend caused by bigger issues like pricing or market positioning.</li>
            </ul>

            {/* Phone */}
            <h2 id="phone">The Conversion Channel Most Guides Forget: The Phone</h2>
            <p>Phone conversions are rarely tracked or optimised. For any business that takes calls, a missed call after hours or during a busy shift is a lost conversion exactly like an abandoned cart, but it rarely shows up in a dashboard or gets discussed the same way. Most CRO content online is written by companies that sell CRO tools, which explains why so much of it repeats the same five tactics and skips the harder, less demo-friendly work like positioning and phone tracking.</p>
            <p>If your business relies on phone bookings, whether that's a <a href="/industries/dental" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>dental office</a>, an <a href="/industries/hvac" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>HVAC company</a>, a <a href="/industries/law-firm" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>law firm</a>, or a <a href="/blog/how-to-choose-the-best-ai-receptionist-for-home-services" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>home services provider</a>, your CRO strategy is incomplete if it stops at the website.</p>

            {/* Voice demo */}
       

            <p>An <a href="/blog/best-ai-receptionist-small-business-in-2026" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>AI receptionist</a> that answers every call, even after hours or during a rush, closes exactly the kind of leak this guide has been describing: a conversion that was already won and then lost to a channel nobody was tracking. A simple way to check if this applies to you: do calls ever go to voicemail? If yes, that's a measurable CRO problem, even if your website conversion rate already looks healthy.</p>

            {/* CTA box */}
            <div className="smb-cta-box">
              <h3>Stop Losing Conversions to Missed Calls</h3>
              <p>Callacy answers every call 24/7, qualifies leads, and books appointments live, so the highest-intent conversions never slip through the cracks.</p>
              <div className="smb-cta-features">
                <div className="smb-cta-feature">
                  <div className="smb-cta-feature-icon">
                    <svg viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zm7 11a7 7 0 0 1-14 0H3a9 9 0 0 0 8 8.94V24h2v-3.06A9 9 0 0 0 21 12h-2z"/></svg>
                  </div>
                  <div className="smb-cta-feature-text">Answers 24/7</div>
                </div>
                <div className="smb-cta-feature">
                  <div className="smb-cta-feature-icon">
                    <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  </div>
                  <div className="smb-cta-feature-text">Qualifies Leads</div>
                </div>
                <div className="smb-cta-feature">
                  <div className="smb-cta-feature-icon">
                    <svg viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H5V8h14v11z"/></svg>
                  </div>
                  <div className="smb-cta-feature-text">Books Appointments</div>
                </div>
              </div>
              <a href="/pricing" className="smb-cta-btn">
                Start Your Free Trial
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>

            {/* FAQ */}
            <h2 id="faq">Frequently Asked Questions</h2>
            <div>
              {FAQ_ITEMS.map((item, i) => (
                <div className="smb-faq-item" key={i}>
                  <button
                    className="smb-faq-btn"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {item.q}
                    <span className={`smb-faq-icon${openFaq === i ? ' open' : ''}`}>+</span>
                  </button>
                  {openFaq === i && (
                    <div className="smb-faq-answer">{item.a}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom line */}
            <div className="smb-bottom-line">
              <h3 id="bottom-line">The Bottom Line</h3>
              <p>Most conversion rate advice stops at the page: change the button, shorten the form, add a popup. Those things help, but they're rarely where the biggest gains are hiding. Real CRO goes further. It questions whether you're solving the right problem for the right visitor, whether the person doing the work actually understands your business or is running through a generic checklist, and whether you're tracking every place a customer can actually say yes, not just the ones that show up in a standard dashboard. Fix the small things. But don't stop there, and don't assume your website tells the whole story. For many businesses, the biggest conversion-rate problem isn't on the site at all. It's the phone ringing with nobody there to answer it.</p>
            </div>

          </div>

          <StickyTOC />
        </div>{/* smb-outer-wrap */}

      </div>{/* smb-page */}
        <PublicFooter />
    </>
  );
}
