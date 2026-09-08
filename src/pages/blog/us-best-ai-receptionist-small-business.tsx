import { useState, useEffect, useRef } from "react";
import PublicFooter from '@/components/layout/public-footer';
import PublicHeader from '@/components/layout/public-header';
import { useSEO } from "@/lib/seo";

const DEMO_SCRIPT = [
  { start: 0,  end: 5,  speaker: 'ai' as const, audioSrc: '/voices/dental/aiscript1.mp3', text: "Thank you for calling Green Valley Dental Clinic. This is Sarah, your AI receptionist. How can I help you today?" },
  { start: 5,  end: 10, speaker: 'caller' as const, audioSrc: '/voices/dental/sscript1.mp3', text: "Hi, I'd like to know what services your clinic offers." },
  { start: 10, end: 18, speaker: 'ai' as const, audioSrc: '/voices/dental/aiscript2.mp3', text: "We provide dental cleanings, exams, fillings, teeth whitening, crowns, and emergency dental care." },
  { start: 18, end: 24, speaker: 'caller' as const, audioSrc: '/voices/dental/sscript2.mp3', text: "Can I book an appointment after business hours, maybe in the evening or on the weekend?" },
  { start: 24, end: 33, speaker: 'ai' as const, audioSrc: '/voices/dental/aiscript3.mp3', text: "Absolutely. I can schedule appointments 24/7 and send you a text confirmation right after booking." },
  { start: 33, end: 44, speaker: 'caller' as const, audioSrc: '/voices/dental/sscript3.mp3', text: "That's really convenient. I usually don't have time to call during business hours, so being able to book in the evening and receive a confirmation right away would make things much easier for me." },
  { start: 44, end: 54, speaker: 'ai' as const, audioSrc: '/voices/dental/aiscript4.mp3', text: "Thank you. Whenever you're ready, I can help you book an appointment in just a few minutes. Have a wonderful day!" },
];

const DEMO_SCRIPT_2 = [
  { start: 0,  end: 5,  speaker: 'ai' as const, audioSrc: '/voices/callacy/sscript1.mp3', text: "Thank you for calling Callacy. I'm your AI receptionist. How can I help you today?" },

  { start: 5,  end: 10, speaker: 'caller' as const, audioSrc: '/voices/callacy/cscript.mp3', text: "Hi, I'd like to know how Callacy can help my business." },

  { start: 10, end: 19, speaker: 'ai' as const, audioSrc: '/voices/callacy/sscript2.mp3', text: "Callacy answers every call, qualifies leads, books appointments, and provides 24/7 customer support using AI." },

  { start: 19, end: 23, speaker: 'caller' as const, audioSrc: '/voices/callacy/cscript2.mp3', text: "Can it transfer calls to the right person and send appointment confirmations automatically, or would my team still need to handle that?" },

  { start: 23, end: 32, speaker: 'ai' as const, audioSrc: '/voices/callacy/sscript3.mp3', text: "Yes. It can transfer calls, schedule appointments, send confirmations, and capture customer details automatically." },

  { start: 32, end: 38, speaker: 'caller' as const, audioSrc: '/voices/callacy/cscript3.mp3', text: "That sounds great. Having calls handled and confirmations sent automatically would make our daily workflow much more efficient." },

  { start: 38, end: 45, speaker: 'ai' as const, audioSrc: '/voices/callacy/sscript4.mp3', text: "Start your free trial today and let Callacy answer every call for your business." },
];

type DemoLine = { start: number; end: number; speaker: 'ai' | 'caller'; text: string; audioSrc?: string };

function VoiceDemo({ title, subtitle, script, displayDuration }: { title: string; subtitle: string; script: DemoLine[]; displayDuration?: number }) {
  const duration = script[script.length - 1].end;

  const [isPlaying, setIsPlaying] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [elapsed, setElapsed] = useState(0);

  const pausedAtRef = useRef(-1);
  const pausedElapsedRef = useRef(0);
  const wallStartRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const completionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isMountedRef = useRef(true);
  const shouldContinueRef = useRef(false);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      shouldContinueRef.current = false;
      if (timerRef.current) clearInterval(timerRef.current);
      if (completionTimerRef.current) clearTimeout(completionTimerRef.current);
      audioRef.current?.pause();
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
        setActiveIndex(script.length);
        const targetDuration = displayDuration ?? duration;
        const remainingMs = Math.max(0, targetDuration * 1000 - (Date.now() - wallStartRef.current));
        completionTimerRef.current = setTimeout(() => {
          if (!isMountedRef.current || !shouldContinueRef.current) return;
          setElapsed(targetDuration);
          setIsPlaying(false);
          setActiveIndex(script.length - 1);
          stopTimer();
        }, remainingMs);
        return;
      }
      const line = script[idx];
      setActiveIndex(idx);

      if (line.audioSrc) {
        const audio = new Audio(line.audioSrc);
        audioRef.current = audio;
        audio.currentTime = idx === startIndex
          ? Math.max(0, fromElapsed - line.start)
          : 0;
        audio.onended = () => {
          if (shouldContinueRef.current) { idx++; speakNext(); }
        };
        audio.onerror = () => {
          if (shouldContinueRef.current) { idx++; speakNext(); }
        };
        void audio.play();
        return;
      }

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
      if (completionTimerRef.current) {
        clearTimeout(completionTimerRef.current);
        completionTimerRef.current = null;
      }
      audioRef.current?.pause();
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
  const progressDuration = displayDuration ?? duration;
  const progress = Math.min((elapsed / progressDuration) * 100, 100);

  const prevLine = activeIndex > 0 ? script[activeIndex - 1] : null;
  const currLine = activeIndex >= 0 ? script[activeIndex] : null;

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
          <div className="smb-progress-time">{formatTime(elapsed)} / {formatTime(displayDuration ?? duration)}</div>
        </div>
        <div className="smb-demo-transcript">
          {activeIndex < 0 && (
            <div className="smb-demo-transcript-idle">Press play to hear the demo</div>
          )}
          {/* {prevLine && (
            <div className="smb-demo-transcript-line smb-demo-line-past">
              <div className={prevLine.speaker === 'ai' ? 'smb-demo-speaker-ai' : 'smb-demo-speaker-caller'}>
                {prevLine.speaker === 'ai' ? '🤖 AI Receptionist' : '📞 Caller'}
              </div>
              <span>"{prevLine.text}"</span>
            </div>
          )}
          {currLine && (
            <div className="smb-demo-transcript-line smb-demo-line-active">
              <div className={currLine.speaker === 'ai' ? 'smb-demo-speaker-ai' : 'smb-demo-speaker-caller'}>
                {currLine.speaker === 'ai' ? '🤖 AI Receptionist' : '📞 Caller'}
              </div>
              <span>"{currLine.text}"</span>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
}

/**
 * Lightweight YouTube facade: renders the thumbnail as an image and only loads
 * the iframe once the reader clicks, so eight tool cards don't drag the page down.
 */
function ToolVideo({
  id,
  title,
  heading,
  start,
}: {
  id: string;
  title: string;
  heading: string;
  start?: number;
}) {
  const [playing, setPlaying] = useState(false);
  const [hq, setHq] = useState(false);

  // Not every video has a maxres thumbnail. When it is missing YouTube answers
  // 404 with a 120x90 grey placeholder image, which browsers happily render, so
  // onError never fires — fall back on the decoded width instead.
  const thumb = `https://i.ytimg.com/vi/${id}/${hq ? "hqdefault" : "maxresdefault"}.jpg`;

  const src =
    `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` +
    (start ? `&start=${start}` : "");

  return (
    <figure className="smb-tool-video">
      <div className="smb-tool-video-heading">{heading}</div>
      {playing ? (
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="smb-tool-video-btn"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
        >
          <img
            src={thumb}
            alt={title}
            loading="lazy"
            onLoad={(e) => {
              if (e.currentTarget.naturalWidth <= 120) setHq(true);
            }}
            onError={() => setHq(true)}
          />
          <span className="smb-tool-video-play" aria-hidden="true" />
        </button>
      )}
      <figcaption>{title}</figcaption>
    </figure>
  );
}

const TOC_ITEMS = [
  { id: "article-overview", label: "Article Overview" },
  { id: "introduction",    label: "Introduction" },
  { id: "why-switching",   label: "Why Are Businesses Switching?" },
  { id: "comparison",      label: "Quick Comparison Table" },
  { id: "why-need",        label: "Why Small Businesses Need AI" },
  { id: "traditional",     label: "Traditional Receptionists" },
  { id: "after-hours",     label: "After-Hours Call Problems" },
  { id: "hidden-cost",     label: "The Hidden Cost of Missed Calls" },
  { id: "how-tested",      label: "How We Tested" },
  { id: "best-8",          label: "8 Best AI Receptionists" },
  { id: "how-choose",      label: "How to Choose the Right One" },
  { id: "compare",         label: "Compare Callacy vs Alternatives" },
  { id: "switching",       label: "Switching From Another Provider" },
  { id: "faq",             label: "Frequently Asked Questions" },
  { id: "bottom-line",     label: "The Bottom Line" },
];

const CANONICAL_URL = "https://callacy.com/blog/best-ai-receptionist-small-business-in-2026";
const SHARE_TITLE = "8 Best AI Receptionist for Small Business in 2026";

function StickyTOC() {
  const [activeId, setActiveId] = useState(TOC_ITEMS[0].id);
  const listRef = useRef<HTMLOListElement>(null);

  // Share the live URL so /au visitors share the page they are actually on.
  const shareUrl = encodeURIComponent(
    typeof window !== "undefined" ? window.location.href : CANONICAL_URL
  );
  const shareText = encodeURIComponent(SHARE_TITLE);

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

    const itemTop = activeItem.offsetTop;
    const itemBottom = itemTop + activeItem.offsetHeight;
    const visibleTop = list.scrollTop;
    const visibleBottom = visibleTop + list.clientHeight;

    if (itemTop < visibleTop || itemBottom > visibleBottom) {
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
    <div className="smb-toc-col">
      <nav className="smb-toc-sidebar">
        <div className="smb-toc-heading">Table of Contents</div>
        <ol ref={listRef} className="smb-toc-list">
          {TOC_ITEMS.map(({ id, label }) => (
            <li
              key={id}
              data-toc-id={id}
              className={activeId === id ? "smb-toc-active" : ""}
            >
              <button onClick={() => scrollTo(id)}>
                <span className="smb-toc-label">{label}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {/* Try Callacy CTA card */}
      <div className="smb-toc-cta">
        <img src="/logo-64.webp" alt="Callacy" className="smb-toc-cta-logo" width="48" height="48" />
        <div className="smb-toc-cta-title">Want to try Callacy?</div>
        <div className="smb-toc-cta-sub">Enjoy a <strong>30-Day</strong> Free Trial</div>
        <div className="smb-toc-cta-input">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          <input type="email" placeholder="What's your work email?" aria-label="Work email" />
        </div>
        <a href="/" className="smb-toc-cta-btn">
          Get Started for Free
          <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
        </a>
      </div>

      {/* Share this content */}
      <div className="smb-share">
        <div className="smb-share-label">Share this content</div>
        <div className="smb-share-btns">
          <a
            className="smb-share-btn"
            href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on X (Twitter)"
            title="Share on X (Twitter)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.953 4.57a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723 9.99 9.99 0 0 1-3.127 1.184 4.92 4.92 0 0 0-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.061a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.936 4.936 0 0 0 4.604 3.417 9.867 9.867 0 0 1-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0 0 7.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0 0 24 4.59z"/></svg>
          </a>
          <a
            className="smb-share-btn"
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on LinkedIn"
            title="Share on LinkedIn"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
          </a>
          <a
            className="smb-share-btn"
            href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Share on Facebook"
            title="Share on Facebook"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127c-.82-.088-1.643-.13-2.467-.129-2.443 0-4.13 1.492-4.13 4.229v2.365H7.332v3.209h2.753v8.196h3.312z"/></svg>
          </a>
        </div>
      </div>
    </div>
  );
}

const FAQ_ITEMS = [
  {
    q: "What is the best AI receptionist for small business in 2026?",
    a: "The best AI receptionist depends on your needs. Smith.ai leads for legal and professional services, Dialzara is a solid affordable option, Goodcall offers the most flexibility, and Callacy is strong for businesses that prioritize natural voice quality. There is no single tool that wins every category.",
  },
  {
    q: "Can an AI receptionist book appointments?",
    a: "Yes. Smith.ai, Goodcall, Callacy, My AI Front Desk, and most modern platforms connect directly to Google Calendar, Outlook, and Calendly and book appointments live during the call.",
  },
  {
    q: "How much does an AI receptionist cost?",
    a: "Most AI receptionists for small business cost between $29 and $300 per month, depending on call volume and features. That is far less than a human receptionist, who costs $40,000 to $60,000 per year in the US.",
  },
  {
    q: "Is an AI receptionist HIPAA-compliant?",
    a: "Some are. Goodcall and Smith.ai offer HIPAA-compliant plans with a Business Associate Agreement. Always ask any vendor for their BAA documentation before signing up if you handle protected health information.",
  },
  {
    q: "Will callers know they are talking to an AI?",
    a: "With older platforms, yes. With modern voice AI, most callers do not realise they are speaking with an AI unless they specifically ask. Voice quality has improved significantly in the last two years.",
  },
  {
    q: "How long does it take to set up an AI receptionist?",
    a: "Most modern AI receptionists can be set up in under an hour. Trillet advertises a five-minute setup, and several platforms including Callacy and My AI Front Desk can go live the same day. Enterprise platforms with deep integrations may take a few days.",
  },
];

// Drop the headshot at public/authors/danial-malik.webp; falls back to initials if missing.
const AUTHOR_AVATAR = "/authors/danial-malik.webp";

export default function USBestAIReceptionistSmallBusiness() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useSEO({
    title: "8 Best AI Receptionist for Small Business in 2026 | Callacy",
    description: "Compare the 8 best AI receptionists for small business in 2026. Honest reviews of Smith.ai, Dialzara, Goodcall, Callacy and more. Features, pricing, and which fits your business.",
    canonical: CANONICAL_URL,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":"https://callacy.com/blog/best-ai-receptionist-small-business-in-2026"},"name":"8 Best AI Receptionist for Small Business in 2026","headline":"8 Best AI Receptionist for Small Business in 2026","description":"Compare the 8 best AI receptionists for small business in 2026. Honest reviews of Smith.ai, Dialzara, Goodcall, Callacy and more. Features, pricing, and which fits your business.","image":"https://callacy.com/BlogPictures/AI-receptionist-for-small-business.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-09-08","dateModified":"2026-09-08","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.5","reviewCount":"209","bestRating":"5","worstRating":"1"}}) }} />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/BlogPictures/AI-receptionist-for-small-business.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/BlogPictures/AI-receptionist-for-small-business.webp" />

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
          background: var(--bg);
          color: var(--text);
          line-height: 1.7;
          font-size: 16px;
          -webkit-font-smoothing: antialiased;
        }
        .smb-container {
          max-width: 1500px;
          margin: 0 auto;
          background: transparent;
          padding: 48px 0 80px;
        }
        .smb-breadcrumb {
          font-size: 13px;
          color: var(--text-light);
          margin-bottom: 20px;
        }
        .smb-breadcrumb a { color: var(--text-light); text-decoration: none; }
        .smb-breadcrumb a:hover { color: var(--brand-primary); }
        .smb-page h1 {
          font-size: 46px;
          font-weight: 700;
          line-height: 1.12;
          letter-spacing: -0.03em;
          margin-bottom: 18px;
          color: var(--text);
        }
        /* ── Hero band (two-column) ── */
        .smb-hero-band {
          background: var(--bg-soft);
          border-bottom: 1px solid var(--border);
          /* top offset clears the fixed PublicHeader */
          padding: 112px 0 56px;
        }
        .smb-hero-inner {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 56px;
          align-items: center;
        }
        .smb-hero-copy { min-width: 0; }
        .smb-cat-badge {
          display: inline-block;
          background: var(--brand-light);
          color: var(--brand-dark);
          font-size: 12.5px; font-weight: 600;
          padding: 6px 12px; border-radius: 6px;
          margin-bottom: 18px;
        }
        .smb-hero-deck {
          font-size: 17.5px; line-height: 1.6;
          color: var(--text-muted);
          margin-bottom: 28px; max-width: 60ch;
        }
        .smb-hero-author { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 18px; }
        .smb-hero-author-name {
          display: flex; align-items: center; gap: 7px;
          font-size: 14.5px; font-weight: 700; color: var(--text);
        }
        .smb-hero-author-name-link {
          color: inherit; text-decoration: none;
          transition: color 0.15s;
        }
        .smb-hero-author-name-link:hover { color: #0A66C2; }
        .smb-hero-author-li {
          display: inline-flex; align-items: center;
          color: var(--text); transition: color 0.15s, transform 0.15s;
        }
        .smb-hero-author-li svg { width: 15px; height: 15px; fill: currentColor; display: block; }
        .smb-hero-author-li:hover { color: #0A66C2; transform: translateY(-1px); }
        .smb-hero-author-bio { font-size: 13.5px; color: var(--text-muted); line-height: 1.5; }
        .smb-hero-meta {
          display: flex; align-items: center; gap: 8px;
          font-size: 13.5px; color: var(--text-muted);
        }
        .smb-hero-meta svg { width: 16px; height: 16px; color: var(--text-light); flex-shrink: 0; }
        .smb-hero-meta .smb-dot { color: var(--text-light); }
        .smb-hero-figure { margin: 0; min-width: 0; }
        .smb-hero-figure img {
          width: 100%; display: block;
          aspect-ratio: 3 / 2; object-fit: cover;
          border-radius: 14px;
          box-shadow: 0 10px 34px rgba(0,0,0,0.10);
        }
        .smb-author { display: flex; align-items: center; gap: 8px; }
        .smb-author-avatar {
          width: 40px; height: 40px; border-radius: 50%;
          background: var(--brand-primary); color: white;
          display: flex; align-items: center; justify-content: center;
          font-size: 15px; font-weight: 700; flex-shrink: 0;
          overflow: hidden;
        }
        .smb-author-avatar img {
          width: 100%; height: 100%;
          object-fit: cover; border-radius: 50%; display: block;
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
        /* ── Article Overview ── */
        .smb-overview {
          margin: 0 0 40px;
          padding: 48px 28px 24px;
          background: #f7f7f7;
          border: 1px solid var(--border);
          border-radius: 14px;
        }
        .smb-overview h2 {
          display: flex; align-items: center; gap: 10px;
          margin: 0 0 16px;
          font-size: 22px; line-height: 1.35; letter-spacing: -0.01em;
        }
        .smb-overview-icon {
          width: 20px; height: 20px;
          color: #e42313; flex: 0 0 auto;
        }
        .smb-overview-list { list-style: none; padding: 0; margin: 0; }
        .smb-overview-list li {
          position: relative; padding: 4px 0 12px 24px;
          font-size: 15.5px; line-height: 1.55; color: var(--text-muted);
        }
        .smb-overview-list li::before {
          content: ''; position: absolute; left: 0; top: 16px;
          width: 12px; height: 2px;
          background: #e42313;
        }
        .smb-overview-list li strong { color: var(--text); font-weight: 700; }
        .smb-article-img {
          width: 100%; border-radius: 8px;
          display: block; margin: 32px 0;
          box-shadow: 0 8px 40px rgba(0,0,0,0.1);
        }
        /* Styled lists */
        .smb-ul { margin: 16px 0 24px; padding-left: 0; list-style: none; }
        .smb-ul li {
          /* padding-left keeps the text clear of the tick once it is indented */
          padding: 10px 0 10px 44px;
          position: relative; font-size: 15.5px; line-height: 1.65;
        }
        .smb-ul li::before {
          content: '';
          position: absolute; left: 16px; top: 16px;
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
        /* Tool cards */
        .smb-tool { margin: 32px 0; }
        .smb-tool-head {
          display: flex; align-items: flex-start; gap: 16px; margin-bottom: 16px;
        }
        .smb-tool-number {
          background: var(--bg-soft); color: var(--text);
          width: 36px; height: 36px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 15px; flex-shrink: 0;
          border: 1px solid var(--border);
        }
        .smb-tool-number.featured { background: var(--brand-primary); color: white; border-color: var(--brand-primary); }
        .smb-tool-title-wrap { flex: 1; }
        h3.smb-tool-title { font-size: 22px; font-weight: 700; margin: 0 0 4px; color: var(--text); line-height: 1.3; }
        .smb-tool-tagline { font-size: 14px; color: var(--brand-primary); font-weight: 600; }
        .smb-tool-meta {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 10px; margin: 0 0 16px;
        }
        .smb-tool-meta-item { background: var(--bg-soft); border-radius: var(--radius); padding: 12px 16px; }
        .smb-tool-meta-label {
          font-size: 11px; text-transform: uppercase;
          letter-spacing: 0.06em; color: var(--text-light);
          margin-bottom: 4px; font-weight: 600;
        }
        .smb-tool-meta-value { font-size: 14.5px; font-weight: 600; color: var(--text); line-height: 1.4; }
        /* Tool video */
        .smb-tool-video { margin: 0 0 18px; }
        .smb-tool-video-heading {
          font-size: 17px; font-weight: 600; color: var(--text);
          line-height: 1.4; margin-bottom: 10px;
        }
        .smb-tool-video iframe,
        .smb-tool-video-btn {
          display: block; width: 100%; aspect-ratio: 16 / 9;
          border: 1px solid var(--border); border-radius: var(--radius-lg);
          overflow: hidden; background: var(--bg-soft);
        }
        .smb-tool-video-btn {
          position: relative; padding: 0; cursor: pointer;
        }
        .smb-tool-video-btn img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.3s ease, filter 0.3s ease;
        }
        .smb-tool-video-btn:hover img { transform: scale(1.03); filter: brightness(0.88); }
        .smb-tool-video-play {
          position: absolute; top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 66px; height: 46px; border-radius: 12px;
          background: rgba(17, 24, 39, 0.72);
          box-shadow: 0 4px 14px rgba(0,0,0,0.25);
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .smb-tool-video-play::after {
          content: ""; position: absolute; top: 50%; left: 52%;
          transform: translate(-50%, -50%);
          border-style: solid; border-width: 9px 0 9px 15px;
          border-color: transparent transparent transparent #fff;
        }
        .smb-tool-video-btn:hover .smb-tool-video-play {
          background: var(--brand-primary); transform: translate(-50%, -50%) scale(1.06);
        }
        .smb-tool-video figcaption {
          margin-top: 8px; font-size: 13px; color: var(--text-light); line-height: 1.5;
        }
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
        /* Width + gutters mirror the PublicHeader container so the article
           lines up with the navbar: max-w-[1350px] px-4 sm:px-6 lg:px-5 2xl:px-0 */
        .smb-hero-inner,
        .smb-outer-wrap {
          max-width: 1350px;
          margin-left: auto;
          margin-right: auto;
          padding-left: 20px;
          padding-right: 20px;
        }
        .smb-outer-wrap {
          display: flex;
          gap: 48px;
          align-items: flex-start;
        }
        @media (min-width: 1536px) {
          .smb-hero-inner, .smb-outer-wrap { padding-left: 0; padding-right: 0; }
        }
        @media (max-width: 1023px) {
          .smb-hero-inner, .smb-outer-wrap { padding-left: 24px; padding-right: 24px; }
        }
        @media (max-width: 639px) {
          .smb-hero-inner, .smb-outer-wrap { padding-left: 16px; padding-right: 16px; }
        }
        .smb-container {
          flex: 1;
          min-width: 0;
        }
        /* TOC sidebar */
        .smb-toc-col {
          width: 290px;
          flex-shrink: 0;
          position: sticky;
          top: 88px;
          align-self: flex-start;
          margin-top: 48px;
          margin-bottom: 48px;
        }
        .smb-toc-sidebar {
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 22px 22px 20px;
        }
        /* TOC CTA card */
        .smb-toc-cta {
          margin-top: 16px;
          background: linear-gradient(160deg, #A93226 0%, #7B1D1D 100%);
          border-radius: var(--radius-lg);
          padding: 22px 18px 20px;
          text-align: center;
          color: #fff;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 26px rgba(169,50,38,0.24);
        }
        .smb-toc-cta::before {
          content: ''; position: absolute; top: -30%; right: -25%;
          width: 180px; height: 180px;
          background: radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%);
          pointer-events: none;
        }
        .smb-toc-cta-logo {
          width: 48px; height: 48px; margin: 0 auto 12px;
          display: block; object-fit: contain; position: relative;
        }
        .smb-toc-cta-title {
          font-size: 18px; font-weight: 700; line-height: 1.25;
          margin-bottom: 4px; color: #fff; position: relative;
        }
        .smb-toc-cta-title::after {
          content: ''; display: block; width: 26px; height: 3px;
          background: rgba(255,255,255,0.85); border-radius: 2px;
          margin: 8px auto 10px;
        }
        .smb-toc-cta-sub {
          font-size: 12.5px; opacity: 0.92; margin-bottom: 16px;
          color: #fff; position: relative;
        }
        .smb-toc-cta-sub strong { font-weight: 700; }
        .smb-toc-cta-input {
          display: flex; align-items: center; gap: 8px;
          background: #fff; border-radius: 10px;
          padding: 9px 12px; margin-bottom: 10px; position: relative;
        }
        .smb-toc-cta-input svg { width: 15px; height: 15px; color: #9AA3AF; flex-shrink: 0; }
        .smb-toc-cta-input input {
          border: none; outline: none; width: 100%;
          font-family: inherit; font-size: 12.5px; color: #1A1A1A; background: transparent;
        }
        .smb-toc-cta-input input::placeholder { color: #9AA3AF; }
        .smb-toc-cta-btn {
          display: flex; align-items: center; justify-content: center; gap: 6px;
          width: 100%; background: #fff; color: var(--brand-primary);
          border: none; cursor: pointer;
          padding: 11px 12px; border-radius: 10px;
          font-family: inherit; font-size: 13px; font-weight: 700;
          text-decoration: none; position: relative;
          transition: transform 0.15s, box-shadow 0.15s;
          box-shadow: 0 4px 12px rgba(0,0,0,0.14);
        }
        .smb-toc-cta-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(0,0,0,0.2); }
        /* Share this content */
        .smb-share {
          margin-top: 20px;
          padding-top: 18px;
          border-top: 1px solid var(--border);
        }
        .smb-share-label {
          font-size: 14px; color: var(--text-muted);
          margin-bottom: 10px;
        }
        .smb-share-btns { display: flex; gap: 8px; }
        .smb-share-btn {
          width: 34px; height: 34px; border-radius: 50%;
          background: var(--brand-primary);
          display: inline-flex; align-items: center; justify-content: center;
          transition: background 0.15s, transform 0.15s;
        }
        .smb-share-btn svg { width: 15px; height: 15px; fill: #fff; display: block; }
        .smb-share-btn:hover { background: var(--brand-dark); transform: translateY(-1px); }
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
          list-style: none;
          padding: 0 6px 0 0; margin: 0;
          display: flex; flex-direction: column; gap: 1px;
          max-height: 205px;
          overflow-y: auto;
          overscroll-behavior: contain;
          scrollbar-width: thin;
          scrollbar-color: rgba(169,50,38,0.42) transparent;
          scroll-behavior: smooth;
        }
        .smb-toc-list::-webkit-scrollbar { width: 5px; }
        .smb-toc-list::-webkit-scrollbar-track { background: transparent; }
        .smb-toc-list::-webkit-scrollbar-thumb {
          background: rgba(169,50,38,0.42);
          border-radius: 999px;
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
        .smb-toc-label {
          font-size: 13.5px; line-height: 1.45;
          color: var(--text-muted);
          transition: color 0.15s;
        }
        .smb-toc-list li.smb-toc-active button { background: rgba(169,50,38,0.07); }
        .smb-toc-list li.smb-toc-active .smb-toc-label { color: var(--text); font-weight: 600; }
        @media (max-width: 1024px) {
          .smb-hero-inner { grid-template-columns: 1fr; gap: 32px; }
          .smb-page h1 { font-size: 36px; }
        }
        @media (max-width: 960px) {
          .smb-toc-col { display: none; }
          .smb-outer-wrap { display: block; }
          .smb-container { max-width: 100%; }
        }
        @media (max-width: 720px) {
          .smb-hero-band { padding: 92px 0 36px; }
          .smb-container { padding: 32px 0 60px; }
          .smb-page h1 { font-size: 30px; }
          .smb-hero-deck { font-size: 16px; }
          .smb-overview { padding: 32px 20px 18px; }
          .smb-overview h2 { font-size: 20px; }
          .smb-overview-list li { font-size: 15.5px; }
          .smb-page h2 { font-size: 22px; }
          .smb-voice-demo { flex-direction: column; text-align: center; padding: 24px; }
          .smb-cta-features { grid-template-columns: 1fr; }
          .smb-tool-meta { grid-template-columns: 1fr; }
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
        .dark .smb-page { background: var(--bg); }
        .dark .smb-container { background: transparent; }
        .dark .smb-hero-band { background: var(--bg-soft); border-color: #2D2D2D; }
        .dark .smb-cat-badge { background: #3D1A1A; color: #F0C4BE; }
        .dark .smb-toc-sidebar { background: var(--bg); }
        .dark .smb-direct-answer { background: #2A1010; }
        .dark .smb-overview { background: var(--bg-card); }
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
        .dark .smb-share-btn { background: var(--brand-primary); }
        .dark .smb-share-btn:hover { background: #C0392B; }
      `}</style>

      <PublicHeader />
      <div className="smb-page">

        {/* ── Hero band ── */}
        <section className="smb-hero-band">
          <div className="smb-hero-inner">
            <div className="smb-hero-copy">

              {/* Breadcrumb */}
              <div className="smb-breadcrumb">
                <a href="/">Home</a> &nbsp;›&nbsp; <a href={window.location.pathname.startsWith("/au") ? "/au/blog" : "/blog"}>Blog</a> &nbsp;›&nbsp; AI Receptionist Guide
              </div>

              <span className="smb-cat-badge">AI &amp; Answering Services</span>

              <h1>8 Best AI Receptionist for Small Business in 2026 (Tested &amp; Ranked)</h1>

              <p className="smb-hero-deck">
                Missed calls cost small businesses booked jobs. See the 8 best AI receptionists for small business, compared on pricing, appointment booking, voice quality, and real-world fit.
              </p>

              <div className="smb-hero-author">
                <div className="smb-author-avatar">
                  {avatarFailed ? "D" : (
                    <img
                      src={AUTHOR_AVATAR}
                      alt="Danial Malik"
                      width="40"
                      height="40"
                      onError={() => setAvatarFailed(true)}
                    />
                  )}
                </div>
                <div>
                  <div className="smb-hero-author-name">
                    <a
                      href="https://www.linkedin.com/in/danialmalik1/"
                      className="smb-hero-author-name-link"
                      target="_blank"
                      rel="noopener noreferrer author"
                    >
                      Danial Malik
                    </a>
                    <a
                      href="https://www.linkedin.com/in/danialmalik1/"
                      className="smb-hero-author-li"
                      target="_blank"
                      rel="noopener noreferrer author"
                      aria-label="Danial Malik on LinkedIn"
                      title="Danial Malik on LinkedIn"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
                    </a>
                  </div>
                  <div className="smb-hero-author-bio">Danial writes about AI voice agents and phone automation for small businesses at Callacy.</div>
                </div>
              </div>

              <div className="smb-hero-meta">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 10h18M8 2v4M16 2v4"/></svg>
                <span>Updated on September 8, 2026</span>
                <span className="smb-dot">•</span>
                <span>9 min read</span>
              </div>
            </div>

            <figure className="smb-hero-figure">
              <img
                src="/BlogPictures/AI-receptionist-for-small-business.webp"
                alt="Best AI Receptionist for Small Business in 2026"
                width="800"
                height="533"
              />
            </figure>
          </div>
        </section>

        <div className="smb-outer-wrap">
          <div className="smb-container">

            {/* Article Overview */}
            

            {/* Introduction */}
            <h2 id="introduction">Introduction</h2>

            {/* Direct answer */}
            <div className="smb-direct-answer">
              <strong>The right AI receptionist depends on what your business actually needs.</strong> Smith.ai fits law firms and other high-stakes industries best. Dialzara is a solid, low-cost way to test the category. Goodcall wins on flexible, custom workflows. And Callacy stands out as the strongest all-rounder, built around natural-sounding voice quality and a setup any small team can run without technical help.
            </div>

            <p>This guide walks through all 8 leading <a href="/" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>AI receptionist</a> tools in 2026, compared on pricing, features, voice quality, and how well each one actually fits a small business in practice.</p>
            <div className="smb-overview">
              <h2 id="article-overview">
                <svg className="smb-overview-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="m9 11 3 3L22 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Key Takeaways
              </h2>
              <ul className="smb-overview-list">
                <li>Small businesses lose a significant share of revenue to missed calls every year, and most callers who reach voicemail never leave a message.</li>
                <li><a href="https://callacy.com/solutions/ai-receptionist" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>AI receptionists answer 24/7</a>, book appointments, and qualify leads, usually for somewhere between $29 and $300 a month.</li>
                <li><strong>Smith.ai</strong> works <a href="https://callacy.com/industries/law-firm" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>best for legal</a>, finance, and professional services that need a human backup on complicated calls.</li>
                <li><strong>Dialzara</strong> is one of the cheapest serious options and a good way to try the category without much risk.</li>
                <li><strong>Goodcall</strong> offers the most flexibility through a no-code visual workflow builder.</li>
                <li><strong>Callacy</strong> is the strongest choice for businesses that care most about a natural, human-like voice and a simple setup that scales.</li>
                <li>Each platform on this list fits a different kind of business. None of them wins every category.</li>
              </ul>
            </div>
            {/* Why switching */}
            <h2 id="why-switching">Why Are Small Businesses Switching to AI Receptionists?</h2>
            <p>Most small businesses do not have anyone whose only job is answering the phone. With a small team, everyone is busy serving customers, finishing jobs, or chasing the next sale, so calls slip through the cracks. The caller on the other end does not wait around. They move on to the next name on Google.</p>
                  <p>That gap adds up fast. Industry estimates put average annual losses from missed calls in the six figures for a typical small business, and the vast majority of callers who hit voicemail never leave a message. AI receptionists close that gap directly. They <a href="/solutions/ai-receptionist" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>answer every call around the clock</a>, <a href="https://callacy.com/solutions/ai-lead-qualification" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>capture leads</a>, <a href="https://callacy.com/solutions/ai-appointment-booking" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>book appointments</a>, and give callers an instant response, all without the cost of hiring extra staff.</p>

            {/* Voice demo 1 */}
            <VoiceDemo
              title="Hear a Callacy AI Receptionist for Small Businesses"
              subtitle="Real call · Natural pauses · Live booking flow"
              script={DEMO_SCRIPT}
              displayDuration={45}
            />

            {/* Comparison table */}
            <h2 id="comparison">Quick Comparison Table</h2>
            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Tool</th>
                    <th>Starting Price</th>
                    <th>Best For</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">1</span>Smith.ai</span></td><td><span className="smb-price-tag">$95/mo</span></td><td>Legal &amp; professional services</td></tr>
                  <tr><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">2</span>Dialzara</span></td><td><span className="smb-price-tag">$29/mo</span></td><td>Budget testing</td></tr>
                  <tr><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">3</span>Rosie</span></td><td><span className="smb-price-tag">$49/mo</span></td><td>Solo operators</td></tr>
                  <tr><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">4</span>Goodcall</span></td><td><span className="smb-price-tag">$59/mo</span></td><td>Custom workflows</td></tr>
                  <tr className="featured"><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">5</span>Callacy</span></td><td><span className="smb-price-tag">$89/mo</span></td><td>Human-like voice quality</td></tr>
                  <tr><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">6</span>My AI Front Desk</span></td><td><span className="smb-price-tag">Free / $65/mo</span></td><td>Multi-channel front office</td></tr>
                  <tr><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">7</span>RingCentral AIR</span></td><td><span className="smb-price-tag">Bundled</span></td><td>Existing RingCentral users</td></tr>
                  <tr><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">8</span>Trillet</span></td><td><span className="smb-price-tag">$49/mo</span></td><td>Value seekers</td></tr>
                </tbody>
              </table>
            </div>

            {/* Why need */}
            <h2 id="why-need">Why Do Small Businesses Need an AI Receptionist?</h2>
            <p>A full-time receptionist in the <a href='https://www.cloudtalk.io/blog/how-much-does-a-virtual-receptionist-cost-in-2025/' target='_blank' rel='noopener noreferrer' className='text-primary'>US typically costs $40,000 to $60,000</a> a year once salary, benefits, and training are factored in. For a business running on tight margins, that cost is often the difference between having someone answer the phone and not. And even with a full-time hire, calls still go unanswered during lunch, after hours, on weekends, and any time the team is heads-down on real work.</p>
            <ul className="smb-ul">
              <li><strong>Answer every call instantly.</strong> No hold music, no missed rings, no calls getting lost in a busy showroom or job site.</li>
              <li><strong>Works 24/7.</strong> A large share of calls for service businesses come outside the standard 9-to-5 window. An AI does not clock out at 6 p.m.</li>
              <li><strong>Books appointments in real time.</strong> It checks your calendar live during the call and locks in the slot before the caller hangs up.</li>
              <li><strong>Qualifies leads.</strong> Instead of forwarding every single inquiry to you, it asks the right questions first and only passes along the calls worth your time.</li>
              <li><strong>Handles multiple calls at once.</strong> During a sudden rush, ten callers can get help at the same time instead of nine of them going to voicemail.</li>
              <li><strong>Captures every detail.</strong> Names, numbers, and reasons for the call all get logged into your CRM automatically.</li>
              <li><strong>Costs a fraction of a human hire.</strong> Most plans run $50 to $300 a month, compared to $3,300 or more a month for a part-time human receptionist.</li>
            </ul>
            <p><a href="https://callacy.com/industries/medical-clinic" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>For a clinic</a>, a salon, a <a href="/industries/law-firm" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>law office</a>, an <a href="https://callacy.com/industries/hvac" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>HVAC crew</a>, a <a href="https://callacy.com/industries/real-estate" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>real estate team</a>, or any service business that runs on phone calls, the math is hard to argue with. Every recovered call pays back the monthly cost many times over.</p>

            {/* Traditional receptionists */}
            <h2 id="traditional">Why Traditional Receptionists Can't Keep Up Anymore</h2>
            <p>A human receptionist does the job well in isolation, but small businesses in 2026 do not operate in isolation. One person can only take one call at a time, breaks and shift changes create coverage gaps, and salaries keep climbing while output stays fixed. These limits show up quietly, in lost leads and inconsistent service rather than in any single obvious failure.</p>
            <ul className="smb-ul">
              <li><strong>One call at a time.</strong> The second and third caller during a busy hour go straight to voicemail.</li>
              <li><strong>No coverage after hours.</strong> Evenings, weekends, sick days, and vacations all turn into missed-revenue windows.</li>
              <li><strong>Rising cost, fixed output.</strong> US receptionist salaries now sit between $40,000 and $60,000 a year, before benefits.</li>
            </ul>

            {/* After-hours */}
            <h3 id="after-hours">After-Hours Call Problems</h3>
            <p>Most service businesses answer the phone during business hours and forget about everything that happens after 6 p.m. That blind spot is where money quietly walks out the door. A large share of customer calls happen outside the traditional 9-to-5 window, and many of those callers are ready to book right away. A homeowner whose water heater breaks at 8 p.m. A patient who needs an emergency dental appointment on a Saturday morning. A lead who is finally free to call a lawyer after putting the kids to bed. If the phone rings out, that customer goes straight to the next business in the search results.</p>

            <div className="smb-data-table">
              <div className="smb-data-header">
                <p className="smb-data-title">When Your Customers Actually Call</p>
              </div>
              <div className="smb-data-row">
                <span className="label">9 AM – 6 PM (weekdays)</span>
                <span className="value">~40% <span className="smb-badge-check">✓ Covered</span></span>
              </div>
              <div className="smb-data-row">
                <span className="label">6 PM – 11 PM (weekdays)</span>
                <span className="value">~28% <span className="smb-badge-cross">✗ Voicemail</span></span>
              </div>
              <div className="smb-data-row">
                <span className="label">Weekends &amp; holidays</span>
                <span className="value">~22% <span className="smb-badge-cross">✗ Voicemail</span></span>
              </div>
              <div className="smb-data-row">
                <span className="label">11 PM – 9 AM (overnight)</span>
                <span className="value">~10% <span className="smb-badge-cross">✗ Voicemail</span></span>
              </div>
              <div className="smb-data-row danger">
                <span className="label" style={{fontWeight: 600, color: '#7F1D1D'}}>Total uncovered window</span>
                <span className="value">60% missed</span>
              </div>
            </div>
            <div className="smb-table-credit">Callacy | AI Receptionist for Small Business</div>

            <p style={{marginTop: '24px'}}>An AI receptionist closes this gap completely. It picks up at 2 a.m. the same way it picks up at 2 p.m., gathers the same information, books the same appointments, and sends a follow-up text so the caller does not forget. For service businesses, after-hours calls are often the highest-intent calls of the day. Missing them is one of the most expensive habits a small business can have.</p>

            {/* Hidden cost */}
            <h3 id="hidden-cost">The Hidden Cost of Missed Calls</h3>
            <p>Most business owners underestimate what missed calls actually cost them, because the loss never shows up as a line item on any invoice. There is no bill for the lead who called a competitor instead. But the math is easy to run, and the number is almost always bigger than expected.</p>

            <div className="smb-data-table">
              <div className="smb-data-header">
                <p className="smb-data-title">Monthly Cost of Missed Calls (Average Small Business)</p>
              </div>
              <div className="smb-data-row">
                <span className="label">Calls per month (average small business)</span>
                <span className="value">50</span>
              </div>
              <div className="smb-data-row">
                <span className="label">Unanswered rate (60%)</span>
                <span className="value">30 missed</span>
              </div>
              <div className="smb-data-row">
                <span className="label">Close rate on answered calls</span>
                <span className="value">25%</span>
              </div>
              <div className="smb-data-row">
                <span className="label">Average customer value</span>
                <span className="value">$850</span>
              </div>
              <div className="smb-data-row highlight">
                <span className="label">Monthly revenue at risk</span>
                <span className="value">$6,375</span>
              </div>
              <div className="smb-data-row highlight">
                <span className="label">Annual revenue at risk</span>
                <span className="value">$76,500</span>
              </div>
            </div>
            <div className="smb-table-credit">Callacy | AI Receptionist for Small Business</div>

            <p style={{marginTop: '24px'}}>The numbers scale with your ticket size. For contractors, <a href="/industries/hvac" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>HVAC companies</a>, or <a href="/industries/law-firm" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>legal services</a> where the average customer is worth $3,000 or more, the same missed-call rate can leak $20,000 or more in revenue every single month. A few things worth remembering:</p>
            <ul className="smb-ul">
              <li><strong>Missed calls do not come back.</strong> Most voicemail callers never leave a message. They simply call the next business on the list.</li>
              <li><strong>High-intent calls cluster in the worst hours.</strong> Evening and weekend callers are usually ready to buy, but those are the hours most small businesses are offline.</li>
              <li><strong>A bigger ticket means a bigger leak.</strong> The higher your average customer value, the more painful every missed call becomes.</li>
              <li><strong>The fix costs less than one lost customer.</strong> Most AI receptionists run $50 to $300 a month, often less than the value of a single recovered job.</li>
            </ul>

            {/* CTA box */}
            <div className="smb-cta-box">
              <h3>Stop Losing Calls. Start Booking More Jobs.</h3>
              <p>Try Callacy free and see how much revenue you have been leaving on the table.</p>
              <div className="smb-cta-features">
                <div className="smb-cta-feature">
                  <div className="smb-cta-feature-icon">
                    <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 17.93V18h-2v1.93A8 8 0 0 1 4.07 13H6v-2H4.07A8 8 0 0 1 11 4.07V6h2V4.07A8 8 0 0 1 19.93 11H18v2h1.93A8 8 0 0 1 13 19.93z"/></svg>
                  </div>
                  <div className="smb-cta-feature-text">24/7 AI Answering Service</div>
                </div>
                <div className="smb-cta-feature">
                  <div className="smb-cta-feature-icon">
                    <svg viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14zM5 8V6h14v2zm5.5 5.5l-2-2L7 13l3.5 3.5L17 10l-1.5-1.5z"/></svg>
                  </div>
                  <div className="smb-cta-feature-text">Book Appointments Automatically</div>
                </div>
                <div className="smb-cta-feature">
                  <div className="smb-cta-feature-icon">
                    <svg viewBox="0 0 24 24"><path d="M9 11.75A1.25 1.25 0 1 0 10.25 13 1.25 1.25 0 0 0 9 11.75zm6 0A1.25 1.25 0 1 0 16.25 13 1.25 1.25 0 0 0 15 11.75zM12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18a8 8 0 0 1-7.18-4.5C5 14 8 13 12 13s7 1 7.18 2.5A8 8 0 0 1 12 20zm6.36-7.6C16.36 11.6 14.36 11 12 11s-4.36.6-6.36 1.4A8 8 0 0 1 12 4a8 8 0 0 1 6.36 8.4z"/></svg>
                  </div>
                  <div className="smb-cta-feature-text">Capture Qualified Leads</div>
                </div>
              </div>
              <a href="/" className="smb-cta-btn">
                Get Free Trial
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
              </a>
            </div>

            {/* How tested */}
            <h3 id="how-tested">How Did We Test These AI Receptionists?</h3>
            <p>Narrowing more than thirty tools down to eight is not something you do by skimming homepages. To make this list actually useful, and not just another "top 10" written by a vendor&apos;s marketing team, we ran every platform through the same evaluation:</p>
            <ul className="smb-ul">
              <li><strong>Voice quality on real calls.</strong> We placed test calls to each platform&apos;s demo line and judged how natural the AI sounded, including how it handled pauses and interruptions.</li>
              <li><strong>Transparent pricing.</strong> Any vendor hiding basic pricing behind a "talk to sales" wall lost points.</li>
              <li><strong>Setup time.</strong> Anything that needed an IT team or more than a day to launch was flagged as the wrong fit for a small business.</li>
              <li><strong>Real integrations.</strong> We checked support for Google Calendar, Outlook, HubSpot, Salesforce, Clio, Jobber, Calendly, and Zapier.</li>
              <li><strong>Appointment booking that actually works.</strong> We tested whether the AI books live during the call or just takes a message.</li>
              <li><strong>Honest fine print.</strong> We read through overage rates, feature gating, and contract terms on every pricing page.</li>
              <li><strong>Industry fit.</strong> We checked which platforms support HIPAA compliance, legal or CRM integrations, and home services workflows.</li>
            </ul>

            {/* 8 tools */}
            <h2 id="best-8">8 Best AI Receptionists for Small Business</h2>

           

            {/* Tool 1 */}
            <div className="smb-tool">
            <div className="flex items-center gap-4">
  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#d9d0cb] dark:border-[#3D3D3D] bg-[#f6f4f3] dark:bg-[#252525] text-black dark:text-white font-medium text-lg">
    1
  </div>

  <div>
    <h3 className="text-[18px] font-bold text-[#111827] dark:text-white leading-none">
      Smith.ai
    </h3>

    <div className="mt-2 text-[13px] font-semibold text-[#e54925]">
      Best AI + Human Hybrid
    </div>
  </div>
</div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value">From $95/mo</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Best For</div><div className="smb-tool-meta-value">Law firms &amp; agencies</div></div>
              </div>
              <ToolVideo id="myalg5Buu_E" heading="Smith.ai Demo Video" title="Smith.ai AI receptionist walkthrough" />
              <p>Smith.ai pioneered the hybrid model and still owns it. The AI handles routine calls, but anything complex gets handed off to a trained, US-based human agent, which matters in <a href="/industries/law-firm" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>legal</a> and finance, where a fumbled intake can mean losing a client worth thousands of dollars. It integrates deeply with Clio, HubSpot, Salesforce, and Calendly. The trade-off is price. Smith.ai is one of the more expensive options here, which makes it overkill for a business that just needs simple booking.</p>
            </div>

            {/* Tool 2 */}
            <div className="smb-tool">
              <div className="smb-tool-head">
                <div className="smb-tool-number">2</div>
                <div className="smb-tool-title-wrap">
                  <h3 className="smb-tool-title">Dialzara</h3>
                  <div className="smb-tool-tagline">Best Budget Option</div>
                </div>
              </div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value">From $29/mo (60 min)</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Best For</div><div className="smb-tool-meta-value">Budget testing</div></div>
              </div>
              <ToolVideo id="AIpR42SDhOY" heading="Dialzara Demo Video" title="Dialzara AI receptionist walkthrough" start={9} />
              <p>Dialzara is the cheapest serious option on this list. For $29 a month, you get a working AI receptionist with more than 50 voice choices and decent natural-language handling. The catch is in the fine print. Call transfers sit behind the $99/month plan, and the entry tier only includes 60 minutes, which an active business can burn through in a week. Overage runs around $0.48 a minute. Treat Dialzara as a low-risk way to validate the category, not a long-term home once your call volume grows.</p>
            </div>

            {/* Tool 3 */}
            <div className="smb-tool">
              <div className="smb-tool-head">
                <div className="smb-tool-number">3</div>
                <div className="smb-tool-title-wrap">
                  <h3 className="smb-tool-title">Rosie</h3>
                  <div className="smb-tool-tagline">Best for Simple Setups</div>
                </div>
              </div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value">From $49/mo (250 min)</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Best For</div><div className="smb-tool-meta-value">Solo operators</div></div>
              </div>
              <ToolVideo id="8UZ-EvJ2p8Q" heading="Rosie Demo Video" title="Rosie AI receptionist walkthrough" />
              <p>Rosie keeps things simple. It answers calls, takes messages, books appointments through a calendar link, and pulls answers from your website or Google Business Profile. A contractor or a solo therapist who just wants every call answered does not need a platform with two hundred integrations. If you want deep CRM workflows or advanced routing, Rosie will feel thin next to the bigger players on this list.</p>
            </div>

            {/* Tool 4 */}
            <div className="smb-tool">
              <div className="smb-tool-head">
                <div className="smb-tool-number">4</div>
                <div className="smb-tool-title-wrap">
                  <h3 className="smb-tool-title">Goodcall</h3>
                  <div className="smb-tool-tagline">Best for Custom Workflows</div>
                </div>
              </div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value">From $59/mo</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Best For</div><div className="smb-tool-meta-value">Custom call flows</div></div>
              </div>
              <ToolVideo id="bILCONdfaZ8" heading="Goodcall Demo Video" title="Goodcall AI receptionist walkthrough" />
              <p>Goodcall is backed by Google&apos;s AI fund and built around a visual, no-code workflow builder. If you want the AI to ask three specific qualification questions, only book on Tuesdays, and route emergency calls to a particular number, Goodcall lets you set that up without writing a line of code. It integrates with Google Business Profile and Zapier, and offers HIPAA compliance on the right plan, which makes it a genuine option for <a href="/industries/medical-clinic" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>clinics</a>.</p>
            </div>

            {/* Tool 5 — Callacy featured */}
            <div className="smb-tool">
              <div className="smb-tool-head">
                <div className="smb-tool-number featured">5</div>
                <div className="smb-tool-title-wrap">
                  <h3 className="smb-tool-title"><a href="https://callacy.com/" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy</a></h3>
                  <div className="smb-tool-tagline">Best for Human-Like Voice Quality</div>
                </div>
              </div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value"><a href="https://callacy.com/pricing" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Pricing starts at $89/month</a> or $0.25/min</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Best For</div><div className="smb-tool-meta-value">Voice-first SMBs</div></div>
              </div>
              <ToolVideo id="elOktgfNFNg" heading="Callacy Demo Video" title="Callacy AI receptionist walkthrough" />
              <p>Callacy is built around one idea: voice quality decides whether a caller trusts your business in the first thirty seconds. The AI handles natural pauses, mid-sentence interruptions, and accented speech in a way that feels close to a real conversation, which matters far more than most platforms give it credit for.</p>
            </div>

            {/* Voice demo 2 */}
            <VoiceDemo
              title="Hear It Before You Buy"
              subtitle="Listen to Callacy handle a real inbound call"
              script={DEMO_SCRIPT_2}
            />

            {/* Tool 6 */}
            <div className="smb-tool">
              <div className="smb-tool-head">
                <div className="smb-tool-number">6</div>
                <div className="smb-tool-title-wrap">
                  <h3 className="smb-tool-title">My AI Front Desk</h3>
                  <div className="smb-tool-tagline">Best for Multi-Channel Front Office</div>
                </div>
              </div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value">Free / $65/mo</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Best For</div><div className="smb-tool-meta-value">Phone + SMS + chat + email</div></div>
              </div>
              <ToolVideo id="EE8c22cnjwQ" heading="My AI Front Desk Demo Video" title="My AI Front Desk walkthrough" />
              <p>Most receptionists answer phones and stop there. My AI Front Desk extends the same AI across your website chatbot, SMS, and email, then logs every touchpoint in a built-in CRM. The platform comes preconfigured for hundreds of business types, including dental, legal, <a href="/industries/hvac" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>HVAC</a>, and salons. The free tier is a real, usable product rather than a limited trial, which makes it one of the lowest-risk ways to test the category.</p>
            </div>

            {/* Tool 7 */}
            <div className="smb-tool">
              <div className="smb-tool-head">
                <div className="smb-tool-number">7</div>
                <div className="smb-tool-title-wrap">
                  <h3 className="smb-tool-title">RingCentral AI Receptionist</h3>
                  <div className="smb-tool-tagline">Best for RingCentral Users</div>
                </div>
              </div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value">Bundled with plan</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Best For</div><div className="smb-tool-meta-value">Existing RingCentral users</div></div>
              </div>
              <ToolVideo id="8vXvg6WY-Ec" heading="RingCentral AI Receptionist Demo Video" title="RingCentral AI Receptionist walkthrough" />
              <p>If your business already runs on RingCentral, the native AI Receptionist is an easy add-on. It handles intent recognition, multi-language support, appointment booking, and smart handoffs inside the phone system you already pay for. Outside that ecosystem, it makes far less sense. The standalone capability is fine but unremarkable, and it only pays off once you are already invested in RingCentral.</p>
            </div>

            {/* Tool 8 */}
            <div className="smb-tool">
              <div className="smb-tool-head">
                <div className="smb-tool-number">8</div>
                <div className="smb-tool-title-wrap">
                  <h3 className="smb-tool-title">Trillet</h3>
                  <div className="smb-tool-tagline">Best New Entrant</div>
                </div>
              </div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value">From $49/mo (150 min)</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Best For</div><div className="smb-tool-meta-value">Value seekers</div></div>
              </div>
              <ToolVideo id="DU9urjTupbw" heading="Trillet Demo Video" title="Trillet AI receptionist walkthrough" />
              <p>Trillet pairs aggressive pricing with features that competitors often charge $100 extra for, including auto-callback scheduling, multi-channel support, and a five-minute setup. It also backs itself with a 28-day money-back guarantee, which removes most of the &quot;is this worth it&quot; hesitation. The integration library is still catching up to more established platforms, but the price-to-feature ratio is one of the strongest in the market right now.</p>
            </div>

            {/* How to choose */}
            <h3 id="how-choose">How Do You Choose the Right AI Receptionist?</h3>
            <p>The right tool comes down to three things: your call volume, your industry, and how much customization you actually need. If you handle a handful of calls a day and just want them answered, Rosie or Dialzara gets the job done affordably. If you work in legal or finance, Smith.ai&apos;s human backup is worth the higher price. If you want finely tuned call flows, Goodcall is the most flexible option. If voice quality is your top priority, Callacy is worth a demo. And if you are already on RingCentral, the bundled option saves you from managing another vendor. There is no single winner here. Match the tool to how your business actually works.</p>

            {/* Head-to-head comparisons */}
            <h2 id="compare">Compare Callacy Against Every Major Alternative</h2>
            <p>If you've already narrowed your shortlist down to Callacy and one or two other tools, these head-to-head guides go deeper than the table above pricing, including minutes, overage, voice quality, and base-plan features, side by side.</p>
            <ul className="smb-ul">
              <li><a href="/comparison/callacy-vs-dialzara" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs Dialzara</a> — best if you're deciding between voice quality and the lowest entry price.</li>
              <li><a href="/comparison/callacy-vs-rosie-ai" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs Rosie AI</a> — best if you're a solo operator weighing a simpler tool against a full front-desk workflow.</li>
              <li><a href="/comparison/callacy-vs-goodcall" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs Goodcall</a> — best if custom call-flow logic matters as much as voice quality.</li>
              <li><a href="/comparison/callacy-vs-my-ai-front-desk" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs My AI Front Desk</a> — best if you want phone, SMS, and chat handled by one platform.</li>
              <li><a href="/comparison/callacy-vs-synthflow-ai" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs Synthflow AI</a> — best if you're comparing AI-native voice infrastructure directly.</li>
              <li><a href="/comparison/callacy-vs-avoca" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs Avoca</a> — best for a direct feature-and-pricing side-by-side.</li>
              <li><a href="/comparison/callacy-vs-callbird-ai" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs Callbird AI</a> — best if you're weighing newer entrants against an established platform.</li>
              <li><a href="/comparison/callacy-vs-nexa" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs Nexa</a> — best if you're deciding between AI-first and a human-backed managed service.</li>
              <li><a href="/comparison/callacy-vs-ringcentral-ai-receptionist" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs RingCentral AI Receptionist</a> — best if you're already inside the RingCentral ecosystem and weighing the bundled option against a dedicated AI receptionist.</li>
            </ul>

            {/* Switching from another provider */}
            <h2 id="switching">Switching From Another Provider? Start Here</h2>
            <p>If you're already paying for a receptionist service, AI or human, and shopping for a replacement, the right next step is different from picking a first tool. You already know what's frustrating you: a rising bill, a robotic voice, or a plan that nickel-and-dimes you for features that should be standard. The guides below are built around that starting point, what people typically outgrow with each provider, and what changes when they move to Callacy.</p>
            <ul className="smb-ul">
              <li><a href="/alternative/smith-ai" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs Smith.ai Alternative</a> — for teams outgrowing Smith.ai's per-call pricing and want flat, predictable minutes instead.</li>
              <li><a href="/alternative/ruby" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs Ruby Alternative</a> — for businesses moving off a fully human, higher-cost answering service.</li>
              <li><a href="/alternative/nexa" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs Nexa Alternative</a> — for businesses tired of quote-gated pricing and want to see real numbers upfront.</li>
              <li><a href="/alternative/answerforce" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs AnswerForce Alternative</a> — for teams that want AI-first speed without losing the call-handling reliability they're used to.</li>
              <li><a href="/alternative/answerconnect" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs AnswerConnect Alternative</a> — for businesses comparing a traditional live-answering model against a modern AI voice platform.</li>
              <li><a href="/alternative/avoca" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs Avoca Alternative</a> — for a direct look at how the two platforms differ on setup and voice quality.</li>
              <li><a href="/alternative/my-ai-front-desk" style={{color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500}}>Callacy vs My AI Front Desk Alternative</a> — for businesses that want phone handling to feel less generic and more tailored to their industry.</li>
            </ul>
            <p>For the full breakdown of what each provider charges once overage and add-ons are factored in, see the pricing comparison.</p>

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
              <p>AI receptionists are no longer a futuristic experiment. They pay for themselves in recovered calls within the first month for most small businesses. The right choice depends on your workflow: pick <strong>Smith.ai</strong> for high-stakes industries, <strong>Dialzara</strong> to test on a budget, <strong>Goodcall</strong> for custom call flows, <strong>Callacy</strong> if voice quality matters most, or <strong>My AI Front Desk</strong> if you want phone, SMS, and chat in one tool. The real question is not which platform is the best on paper. It is how many leads you are losing every week the phone rings and no one answers.</p>
            </div>

          </div>

          <StickyTOC />
        </div>{/* smb-outer-wrap */}

      </div>{/* smb-page */}
        <PublicFooter />
    </>
  );
}
