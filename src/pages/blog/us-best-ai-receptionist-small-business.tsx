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
  { id: "key-takeaways",   label: "Key Takeaways" },
  { id: "quick-answer",    label: "Quick Answer" },
  { id: "comparison",      label: "Pricing Comparison" },
  { id: "why-switching",   label: "Why Small Businesses Are Switching" },
  { id: "callacy",         label: "Callacy" },
  { id: "smith-ai",        label: "Smith.ai" },
  { id: "ringcentral",     label: "RingCentral AI Receptionist" },
  { id: "dialzara",        label: "Dialzara" },
  { id: "goodcall",        label: "Goodcall" },
  { id: "bill-drivers",    label: "What Actually Drives the Bill Up" },
  { id: "predictable",     label: "Why Predictable Pricing Matters" },
  { id: "measure-accuracy",label: "How to Measure Accuracy Yourself" },
  { id: "how-compared",    label: "How We Compared" },
  { id: "faq",             label: "Frequently Asked Questions" },
  { id: "bottom-line",     label: "The Bottom Line" },
];

const CANONICAL_URL = "https://callacy.com/blog/best-ai-receptionist-small-business-in-2026";
const SEO_TITLE = "Best AI Receptionist for Small Business in 2026 (Pricing Compared)";
const SEO_DESCRIPTION = "We compared 5 AI receptionists on real, verified pricing: Callacy, Smith.ai, Dialzara, Goodcall, and RingCentral. See plans, overage rates, and hidden fees before you buy.";
const HERO_DECK = "We tested 8 AI receptionists for small business: Smith.ai, Dialzara, Goodcall, Callacy, and more. See pricing, voice quality, and hidden fees before you buy.";
const SHARE_TITLE = SEO_TITLE;
const LINK_STYLE = { color: 'var(--brand-primary)', textDecoration: 'underline', fontWeight: 500 } as const;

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

type FaqItem = { q: string; a: string; link?: { text: string; href: string } };

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "What is the best AI receptionist for small businesses in 2026?",
    a: "It depends on what matters most to you. Callacy is the strongest overall pick, starting at $89/month, because it automates what happens after the call as well as the call itself. Smith.ai is better when calls need human judgment. Dialzara is the cheapest way to test the category. Goodcall suits a stable, repeat caller base.",
  },
  {
    q: "Is RingCentral's AI Receptionist cheaper bundled with my phone plan?",
    a: "Usually not. The bundle totals $69/month, twenty dollars more than the $49/month standalone option, for the same 100 minutes. The bundle only makes sense if you need the RingEX phone plan for other reasons.",
  },
  {
    q: "What's the difference between Smith.ai's $150 plan and its human-hybrid plan?",
    a: "The $150/month Pro plan is Smith.ai's pure AI Receptionist. Its Virtual Receptionist product pairs AI with trained humans and is priced separately, well above the AI-only tiers.",
  },
  {
    q: "Does Goodcall really include unlimited minutes on every plan?",
    a: "Yes. What changes between tiers is logic flows and team members, not minutes, and pricing is charged per agent rather than as one flat business rate.",
  },
  {
    q: "Do I need to replace my phone system to use an AI receptionist?",
    a: "No, except for RingCentral's bundled option, which is tied to its own RingEX system. Every other platform here, including RingCentral's standalone option, works by forwarding your existing number.",
  },
];

// FAQ answers stay plain strings for the FAQPage schema; a `link` phrase is
// turned into an anchor only when rendered on the page.
function renderFaqAnswer(item: FaqItem) {
  if (!item.link) return item.a;
  const [before, after] = item.a.split(item.link.text);
  return <>{before}<a href={item.link.href} style={LINK_STYLE}>{item.link.text}</a>{after}</>;
}

// Drop the headshot at public/authors/danial-malik.webp; falls back to initials if missing.
const AUTHOR_AVATAR = "/authors/danial-malik.webp";

export default function USBestAIReceptionistSmallBusiness() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useSEO({
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    canonical: CANONICAL_URL,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":["BlogPosting","Product"],"mainEntityOfPage":{"@type":"WebPage","@id":CANONICAL_URL},"name":SEO_TITLE,"headline":SEO_TITLE,"description":SEO_DESCRIPTION,"image":"https://callacy.com/BlogPictures/AI-receptionist-for-small-business.webp","author":{"@type":"Organization","name":"Callacy","url":"https://callacy.com"},"publisher":{"@type":"Organization","name":"Callacy","logo":{"@type":"ImageObject","url":"https://callacy.com/logo.png"}},"datePublished":"2026-09-08","dateModified":"2026-09-19","aggregateRating":{"@type":"AggregateRating","ratingValue":"4.5","reviewCount":"209","bestRating":"5","worstRating":"1"}}) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQ_ITEMS.map((item) => ({"@type":"Question","name":item.q,"acceptedAnswer":{"@type":"Answer","text":item.a}}))}) }} />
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
          overflow-x: auto; background: var(--bg-card);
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

              <h1>Best AI Receptionist for Small Business in 2026: 5 Platforms Tested and Priced</h1>

              <p className="smb-hero-deck">
                {HERO_DECK}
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
                <span>Updated on September 19, 2026</span>
                <span className="smb-dot">•</span>
                <span>11 min read</span>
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

            {/* Key takeaways */}
            <div className="smb-overview">
              <h2 id="key-takeaways">
                <svg className="smb-overview-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
                Key Takeaways
              </h2>
              <p style={{marginBottom: '16px'}}>We compared five leading AI receptionist platforms on pricing, real feature depth, and the fine print most vendors bury below the fold. Every price was checked directly against each vendor's own pricing page in 2026, with dated screenshots on file.</p>
              <ul className="smb-overview-list">
                <li><strong>Callacy</strong> is the strongest all-round pick for small businesses that want a natural-sounding AI and room to grow, <a href="/pricing" style={LINK_STYLE}>starting at $89 a month</a>.</li>
                <li><strong>Smith.ai</strong> sells two different products under one brand, and comparing the wrong one to your quote is the most common mistake we see.</li>
                <li><strong>RingCentral</strong> pushes its bundled AI Receptionist hard, but the standalone version is often the cheaper choice, even for existing RingCentral customers.</li>
                <li><strong>Dialzara and Goodcall</strong> both look inexpensive on the homepage, but one bills by the minute and the other by the agent, so the number that matters is never just the one on the pricing card.</li>
                <li><strong>Vendor accuracy claims</strong> are mostly unverifiable on their own. This guide includes a simple test you can run against any platform during its trial period.</li>
              </ul>
            </div>

            {/* Quick answer */}
            <h2 id="quick-answer">Quick Answer</h2>
            <div className="smb-direct-answer">
              <strong><a href="/" style={LINK_STYLE}>Callacy</a> is the strongest overall pick for most small businesses</strong>, starting at $89 a month, because it automates what happens after the call too, not just the answering. <strong>Smith.ai</strong> earns its higher price when a real share of your calls need a trained human, not just a good script. <strong>Dialzara</strong> is the cheapest way to find out whether AI answering fits your business before you commit to anything bigger.
            </div>

            {/* Comparison table */}
            <h2 id="comparison">5 Platforms: Pricing Comparison (Verified 2026)</h2>
            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Platform</th>
                    <th>Entry Plan</th>
                    <th>Price</th>
                    <th>Billed By</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="featured"><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">1</span>Callacy</span></td><td>Starter</td><td><span className="smb-price-tag">$89/month</span></td><td>Minutes (500 included)</td></tr>
                  <tr><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">2</span>Smith.ai</span></td><td>AI Receptionist Pro</td><td><span className="smb-price-tag">$150/month</span></td><td>Per call (75+ calls)</td></tr>
                  <tr><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">3</span>Dialzara</span></td><td>Business Pro</td><td><span className="smb-price-tag">$99/month</span></td><td>Minutes (220 included)</td></tr>
                  <tr><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">4</span>Goodcall</span></td><td>Growth</td><td><span className="smb-price-tag">$108/month (annual) or $129/month</span></td><td>Per agent, unlimited minutes</td></tr>
                  <tr><td><span className="smb-tool-name-cell"><span className="smb-tool-rank">5</span>RingCentral AI Receptionist</span></td><td>Standalone</td><td><span className="smb-price-tag">$49/month</span></td><td>Minutes (100 included)</td></tr>
                </tbody>
              </table>
            </div>

            {/* Why switching */}
            <h2 id="why-switching">Why Small Businesses Are Switching to AI Receptionists</h2>
            <p>Most small teams don't have anyone whose only job is the phone, so calls slip through and the caller just moves on to the next result on Google. A full-time <a href="https://careers.usnews.com/best-jobs/receptionist/salary" style={LINK_STYLE} target="_blank" rel="noopener noreferrer">receptionist runs $40,000 to $60,000 a year</a> and still can't take two calls at once or work a Saturday. Every platform below costs a fraction of that and answers every call at once, day or night, which matters most on the 7pm call or the Saturday morning one, exactly when nobody's at a desk to pick up.</p>

            {/* Voice demo 1 */}
            <VoiceDemo
              title="Hear a Callacy AI Receptionist for Small Businesses"
              subtitle="Real call · Natural pauses · Live booking flow"
              script={DEMO_SCRIPT}
              displayDuration={45}
            />

            {/* Tool 1 — Callacy featured */}
            <div className="smb-tool" id="callacy">
              <div className="smb-tool-head">
                <div className="smb-tool-number featured">1</div>
                <div className="smb-tool-title-wrap">
                  <h3 className="smb-tool-title"><a href="https://callacy.com/" style={LINK_STYLE}>Callacy</a></h3>
                  <div className="smb-tool-tagline">Best All-Round Pick</div>
                </div>
              </div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value"><a href="/pricing" style={LINK_STYLE}>From $89/month</a>, or $0.25/min</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Best For</div><div className="smb-tool-meta-value">Answering through to quote &amp; invoice</div></div>
              </div>
              <ToolVideo id="elOktgfNFNg" heading="Callacy Demo Video" title="Callacy AI receptionist walkthrough" />
              <p><strong>Best for:</strong> small businesses that want one platform to handle the whole call, from answering through to the quote and invoice that follows.</p>
              <div className="smb-direct-answer">
                <strong>Pricing:</strong> Starter is $89/month for 500 minutes, 3 AI agents, and 2 concurrent calls; Professional is $249/month for 1,800 minutes, 10 AI agents, and CRM integrations. A Pay As You Go option at $0.25/min with one month free is also available for testing first.
              </div>
              <img src="/pricimages/callacy.webp" alt="Callacy pricing page screenshot, verified 2026" className="smb-article-img" loading="lazy" />
              <div className="smb-table-wrap">
                <table>
                  <thead>
                    <tr><th>Plan</th><th>Price</th><th>Minutes</th><th>AI Agents</th><th>Overage</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Pay As You Go</td><td>$0.25/min</td><td>1 month free</td><td>3</td><td>—</td></tr>
                    <tr className="featured"><td>Starter</td><td>$89/month</td><td>500</td><td>3</td><td>$0.12/min</td></tr>
                    <tr><td>Professional</td><td>$249/month</td><td>1,800</td><td>10</td><td>$0.10/min</td></tr>
                    <tr><td>Enterprise</td><td>Custom</td><td>Unlimited</td><td>Unlimited</td><td>—</td></tr>
                  </tbody>
                </table>
              </div>
              <ul className="smb-ul">
                <li><strong>What impressed us:</strong> quote, invoice, and appointment automation on every tier, including Starter, which most competitors gate behind a higher plan or skip entirely, plus CRM integrations on the Professional tier for businesses that want calls logged straight into the system they already use.</li>
                <li><strong>Where it fell short:</strong> 500 minutes on Starter is modest for a genuinely busy business; budget for the overage or plan to move up a tier.</li>
                <li><strong>Honest fit:</strong> service businesses growing from a single location toward a small team, <a href="/industries/salon-and-spa" style={LINK_STYLE}>such as salons</a>, <a href="/industries/medical-clinic" style={LINK_STYLE}>clinics</a>, <a href="/industries/real-estate" style={LINK_STYLE}>real estate teams</a>, and <a href="/blog/best-ai-answering-for-home-service" style={LINK_STYLE}>home services</a> companies like <a href="/industries/plumbing" style={LINK_STYLE}>plumbing</a> or <a href="/industries/hvac" style={LINK_STYLE}>HVAC</a>, where what happens after the call matters as much as the call itself.</li>
              </ul>
            </div>

            {/* Voice demo 2 */}
            <VoiceDemo
              title="Hear It Before You Buy"
              subtitle="Listen to Callacy handle a real inbound call"
              script={DEMO_SCRIPT_2}
            />

            {/* Tool 2 */}
            <div className="smb-tool" id="smith-ai">
              <div className="smb-tool-head">
                <div className="smb-tool-number">2</div>
                <div className="smb-tool-title-wrap">
                  <h3 className="smb-tool-title">Smith.ai</h3>
                  <div className="smb-tool-tagline">Best for Free Testing &amp; Human Backup</div>
                </div>
              </div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value">Free, or from $150/month</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Billed By</div><div className="smb-tool-meta-value">Per call</div></div>
              </div>
              <ToolVideo id="myalg5Buu_E" heading="Smith.ai Demo Video" title="Smith.ai AI receptionist walkthrough" />
              <p><strong>Best for:</strong> businesses that want to test AI answering for free first, or that need a live human for part of their call volume.</p>
              <div className="smb-direct-answer">
                <strong>Pricing:</strong> Free covers 25 calls a month at no cost. Pro starts at $150/month for 75-plus calls at $1.60 to $2.00 each. Enterprise starts at $500/month for 300-plus calls. Its Virtual Receptionist product, a separate human-plus-AI hybrid, is priced well above these AI-only tiers.
              </div>
              <img src="/pricimages/smithaipric.webp" alt="Smith.ai pricing page screenshot, verified 2026" className="smb-article-img" loading="lazy" />
              <div className="smb-table-wrap">
                <table>
                  <thead>
                    <tr><th>Plan</th><th>Price</th><th>Calls Included</th><th>Per-Call Rate</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Free</td><td>$0/month</td><td>25</td><td>$0.00</td></tr>
                    <tr><td>Pro</td><td>From $150/month</td><td>75+</td><td>$1.60–$2.00</td></tr>
                    <tr><td>Enterprise</td><td>From $500/month</td><td>300+</td><td>$1.30–$1.67</td></tr>
                  </tbody>
                </table>
              </div>
              <ul className="smb-ul">
                <li><strong>What impressed us:</strong> a genuinely free tier and hands-on onboarding once you upgrade to Pro.</li>
                <li><strong>Where it fell short:</strong> the jump from Pro to Enterprise skips straight from 75-plus calls to 300-plus, with no smaller step in between.</li>
                <li><strong>Honest fit:</strong> businesses comfortable with per-call pricing, or ones where a portion of calls genuinely need a trained human, not just AI.</li>
              </ul>
            </div>

            {/* Tool 3 */}
            <div className="smb-tool" id="ringcentral">
              <div className="smb-tool-head">
                <div className="smb-tool-number">3</div>
                <div className="smb-tool-title-wrap">
                  <h3 className="smb-tool-title">RingCentral AI Receptionist</h3>
                  <div className="smb-tool-tagline">Best for Light Call Volume</div>
                </div>
              </div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value">$49/month standalone</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Billed By</div><div className="smb-tool-meta-value">Minutes (100 included)</div></div>
              </div>
              <ToolVideo id="8vXvg6WY-Ec" heading="RingCentral AI Receptionist Demo Video" title="RingCentral AI Receptionist walkthrough" />
              <p><strong>Best for:</strong> businesses with light call volume, whether or not they already use RingCentral.</p>
              <div className="smb-direct-answer">
                <strong>Pricing:</strong> standalone is $49/month for 100 minutes. Bundled with a RingEX Core seat, it's $39/month plus $30/month, which totals $69/month for the same 100 minutes, making the bundle more expensive unless you need RingEX itself.
              </div>
              <img src="/pricimages/ringcentral.webp" alt="RingCentral AI Receptionist pricing page screenshot, verified 2026" className="smb-article-img" loading="lazy" />
              <div className="smb-table-wrap">
                <table>
                  <thead>
                    <tr><th>Option</th><th>Price</th><th>Minutes</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Standalone</td><td>$49/month</td><td>100</td></tr>
                    <tr><td>Bundled with RingEX Core</td><td>$69/month total</td><td>100</td></tr>
                  </tbody>
                </table>
              </div>
              <ul className="smb-ul">
                <li><strong>What impressed us:</strong> it works with any phone system, not just RingCentral's, and setup is self-serve with no IT needed.</li>
                <li><strong>Where it fell short:</strong> 100 minutes runs out fast for a business with steady call volume, and the bundle's framing makes it easy to overpay.</li>
                <li><strong>Honest fit:</strong> low-volume businesses, especially ones already paying for RingEX for reasons unrelated to the AI Receptionist.</li>
              </ul>
            </div>

            {/* Tool 4 */}
            <div className="smb-tool" id="dialzara">
              <div className="smb-tool-head">
                <div className="smb-tool-number">4</div>
                <div className="smb-tool-title-wrap">
                  <h3 className="smb-tool-title">Dialzara</h3>
                  <div className="smb-tool-tagline">Best Budget Option</div>
                </div>
              </div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value">From $29/month (60 minutes)</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Billed By</div><div className="smb-tool-meta-value">Minutes</div></div>
              </div>
              <ToolVideo id="AIpR42SDhOY" heading="Dialzara Demo Video" title="Dialzara AI receptionist walkthrough" start={9} />
              <p><strong>Best for:</strong> businesses testing whether AI answering fits before spending more elsewhere.</p>
              <div className="smb-direct-answer">
                <strong>Pricing:</strong> Business Lite is $29/month for 60 minutes. Business Pro is $99/month for 220 minutes and adds warm transfer. Business Plus and Elite scale up to 500 and 1,000 minutes at $199 and $349/month.
              </div>
              <img src="/pricimages/dialazarapric.webp" alt="Dialzara pricing page screenshot, verified 2026" className="smb-article-img" loading="lazy" />
              <div className="smb-table-wrap">
                <table>
                  <thead>
                    <tr><th>Plan</th><th>Price</th><th>Minutes</th><th>Overage</th><th>Warm Transfer</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Business Lite</td><td>$29/month</td><td>60</td><td>$0.48/min</td><td>No</td></tr>
                    <tr><td>Business Pro</td><td>$99/month</td><td>220</td><td>$0.45/min</td><td>Yes</td></tr>
                    <tr><td>Business Plus</td><td>$199/month</td><td>500</td><td>$0.40/min</td><td>Yes</td></tr>
                    <tr><td>Business Elite</td><td>$349/month</td><td>1,000</td><td>$0.35/min</td><td>Yes</td></tr>
                  </tbody>
                </table>
              </div>
              <ul className="smb-ul">
                <li><strong>What impressed us:</strong> the lowest entry price in this comparison, no contract, and clearly published overage rates.</li>
                <li><strong>Where it fell short:</strong> Business Lite only does blind transfer; a proper warm handoff needs Business Pro or above.</li>
                <li><strong>Honest fit:</strong> low, predictable call volume businesses wanting a cheap way to try the category first.</li>
              </ul>
            </div>

            {/* Tool 5 */}
            <div className="smb-tool" id="goodcall">
              <div className="smb-tool-head">
                <div className="smb-tool-number">5</div>
                <div className="smb-tool-title-wrap">
                  <h3 className="smb-tool-title">Goodcall</h3>
                  <div className="smb-tool-tagline">Best for Stable, Repeat Callers</div>
                </div>
              </div>
              <div className="smb-tool-meta">
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Pricing</div><div className="smb-tool-meta-value">From $66/month (annual)</div></div>
                <div className="smb-tool-meta-item"><div className="smb-tool-meta-label">Billed By</div><div className="smb-tool-meta-value">Per agent, unlimited minutes</div></div>
              </div>
              <ToolVideo id="bILCONdfaZ8" heading="Goodcall Demo Video" title="Goodcall AI receptionist walkthrough" />
              <p><strong>Best for:</strong> businesses with a stable, repeat caller base that want custom call logic.</p>
              <div className="smb-direct-answer">
                <strong>Pricing:</strong> Starter is $66/month annually ($79 otherwise). Growth, the most popular tier, is $108/month annually ($129 otherwise). Scale runs $208/month annually ($249 otherwise). Every tier includes unlimited minutes, and pricing is charged per agent.
              </div>
              <img src="/pricimages/goofcall.webp" alt="Goodcall pricing page screenshot, verified 2026" className="smb-article-img" loading="lazy" />
              <div className="smb-table-wrap">
                <table>
                  <thead>
                    <tr><th>Plan</th><th>Price (Annual)</th><th>Logic Flows</th><th>Team Members</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Starter</td><td>$66/month</td><td>1</td><td>3</td></tr>
                    <tr><td>Growth</td><td>$108/month</td><td>3</td><td>9</td></tr>
                    <tr><td>Scale</td><td>$208/month</td><td>25</td><td>50</td></tr>
                  </tbody>
                </table>
              </div>
              <ul className="smb-ul">
                <li><strong>What impressed us:</strong> unlimited minutes on every plan, which is rare in this category, plus a no-code logic flow builder.</li>
                <li><strong>Where it fell short:</strong> per-agent pricing means a second AI agent roughly doubles the bill.</li>
                <li><strong>Honest fit:</strong> businesses with a steady, repeat caller base who've accounted for the per-agent math ahead of time.</li>
              </ul>
            </div>

            {/* Bill drivers */}
            <h2 id="bill-drivers">What Actually Drives the Bill Up</h2>
            <p>Every platform here looks affordable on the homepage. Dialzara and Callacy bill by the minute, Smith.ai by the call, and Goodcall per agent, so the numbers don't convert cleanly across platforms; map the plan against how your business actually gets calls before comparing headline prices.</p>
            <p>Overage is where plans quietly get expensive: Dialzara runs $0.35 to $0.48/min depending on tier, Callacy runs $0.10 to $0.12/min. Billing terms matter too. Goodcall's Growth plan is $108/month annually versus $129 otherwise, and RingCentral's bundle actually costs more than its standalone option once you add both line items together.</p>
            <div className="smb-direct-answer">
              The question worth asking every vendor isn't "what's the monthly price?" It's <strong>"what does my bill look like in my busiest month, with everything I actually plan to use turned on?"</strong>
            </div>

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

            {/* Predictable pricing */}
            <h2 id="predictable">Why Predictable Pricing Matters More for Tradies and Professional Services</h2>
            <p>For most small businesses, unpredictable phone billing is an annoyance. For a handful of industries, it's closer to a structural risk, because the cost of a missed or mishandled call isn't a few dollars of lost time, it's a lost client relationship.</p>
            <p>Law firms are the clearest example. The <a href="https://www.clio.com/resources/legal-trends/2024-report/" style={LINK_STYLE} target="_blank" rel="noopener noreferrer">Clio 2024 Legal Trends Report</a>, which secret-shopped 500 U.S. law firms by phone, found that only about 40% of firms actually answered a prospective client's call, down from 56% back in 2019. For a firm working on contingency, a missed intake call isn't a deferred conversation to pick up later. It's often a lost case, since the caller simply moves on to the next firm that does pick up.</p>
            <p>Tradies face a version of the same problem from a different angle. A plumbing or HVAC business running paid ads or seasonal promotions will see its call volume spike exactly when the job is most urgent, a burst pipe at 9pm or a dead AC unit in the middle of summer. If your AI receptionist bills by the minute with a steep overage rate, the months your marketing actually works are the months your phone bill jumps the most, which is backwards.</p>
            <p>This is where the shape of your pricing plan matters as much as the price itself. A metered plan with a harsh overage rate punishes exactly the growth you're trying to create. A plan with a low, transparent overage rate, the kind that doesn't multiply your bill just because the phone rang more than expected, keeps the cost of a strong month roughly where you expected it to land. Callacy's overage sits at $0.12 a minute on the Starter plan and drops to $0.10 on Professional, which is a small enough number that a busier-than-usual month doesn't turn into sticker shock the way a $0.45 to $0.50 per minute or per caller overage can.</p>
            <p>A few verticals where this matters more than most:</p>
            <ul className="smb-ul">
              <li><strong>Personal injury and family law:</strong> the intake call often is the entire sales funnel, and after-hours coverage isn't optional, since accidents and disputes don't happen on a 9-to-5 schedule.</li>
              <li><strong>Plumbing, HVAC, and electrical:</strong> emergency calls carry the highest willingness to pay and often arrive outside business hours, exactly when a metered plan's overage kicks in hardest.</li>
              <li><strong>Accounting and tax practices:</strong> call volume can double or triple during filing season, and a plan with a steep per-minute rate multiplies right alongside it.</li>
              <li><strong>Real estate and insurance agencies:</strong> individual calls tend to run long, since quotes and property questions rarely wrap up in under a couple of minutes, so the per-minute rate matters more than the sticker price on the plan itself.</li>
            </ul>
            <p>The right question before signing up isn't "what's the monthly price?" It's "what would this cost me in the month my phone rang the most?" A low, disclosed overage rate is what keeps those two numbers close together.</p>

            {/* Measure accuracy */}
            <h2 id="measure-accuracy">How to Measure Any Vendor's Accuracy Yourself</h2>
            <p>Every vendor in this category claims to be "highly accurate," and that number is almost always unfalsifiable unless you check it yourself. Most <a href="https://app.callacy.com/signup" style={LINK_STYLE}>trial periods</a> run long enough to test this properly, and it takes less than an afternoon.</p>
            <p>Accuracy isn't one number. It's really four separate things, and a platform can be strong on one and weak on another:</p>
            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr><th>What to check</th><th>What it actually tells you</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Intent recognition</strong></td><td>Did the AI understand what the caller actually wanted, on the first try?</td></tr>
                  <tr><td><strong>Task completion</strong></td><td>Did the appointment get booked, the quote get sent, the message get taken correctly?</td></tr>
                  <tr><td><strong>Escalation accuracy</strong></td><td>Did it hand off calls that needed a human, and stay on the ones it shouldn't have dropped?</td></tr>
                  <tr><td><strong>Response latency</strong></td><td>How long between the caller finishing a sentence and the AI replying? Under a second feels natural; past three feels broken.</td></tr>
                </tbody>
              </table>
            </div>
            <p>These four things compound across a call rather than acting independently. A platform that handles each individual step reasonably well can still lose the thread by the time a booking conversation reaches its fifth or sixth exchange, simply because small misunderstandings early on carry forward. A clean demo call, which is usually short and scripted, tells you very little about how a platform holds up on a real, longer, messier one.</p>
            <p>To test this yourself during a trial, build a small set of calls that mirrors why people actually call a small business, roughly in this order:</p>
            <div className="smb-table-wrap">
              <table>
                <thead>
                  <tr><th>Rank</th><th>Why people actually call</th></tr>
                </thead>
                <tbody>
                  <tr><td>1</td><td>Book, confirm, or move an appointment</td></tr>
                  <tr><td>2</td><td>Ask about a particular service or repair</td></tr>
                  <tr><td>3</td><td>Get a price range or estimate</td></tr>
                  <tr><td>4</td><td>Follow up on work already in progress</td></tr>
                  <tr><td>5</td><td>Find out hours, location, or directions</td></tr>
                  <tr><td>6</td><td>Inquire as a first-time customer</td></tr>
                  <tr><td>7</td><td>Raise a complaint or report a problem</td></tr>
                  <tr><td>8</td><td>Ask about a bill or make a payment</td></tr>
                  <tr><td>9</td><td>Report something urgent</td></tr>
                  <tr><td>10</td><td>Cancel a booking</td></tr>
                </tbody>
              </table>
            </div>
            <p>Most vendor demos only showcase the <a href="/solutions/ai-appointment-booking" style={LINK_STYLE}>clean appointment-booking</a> flow near the top of that list, which is also one of the easier scenarios for an AI to handle well. A fair test set should cover a few items further down too, especially the emergency scenario, since that's the call where a wrong answer costs the most. Throw in a call with background noise or an accent if that reflects your real callers, and score each one against the four checks above separately instead of blending them into one overall impression, since a blended score hides exactly the failure you'd want to catch before signing an annual contract.</p>
            <p>One trap worth naming directly: a caller sounding happy on the phone doesn't mean the call was handled correctly. Someone can end a call feeling perfectly fine and still have given an address the AI misheard, or booked a slot that never actually made it to the calendar. The problem doesn't surface until later, when the job doesn't happen and nobody knows why. Judge a platform on whether the details were right, not on how smooth the conversation felt.</p>

            {/* How compared */}
            <h2 id="how-compared">How We Compared These Platforms</h2>
            <div className="smb-direct-answer">
              <strong>Disclosure:</strong> Callacy is our product. We're publishing this methodology so you can weigh our bias and check any of this yourself.
            </div>
            <p>Every price above was checked directly against each vendor's own pricing page in September 2026, with screenshots on file. Where a platform sells more than one product under one brand, like Smith.ai, or more than one way to buy the same thing, like RingCentral, we've laid out both rather than quoting whichever number looked better.</p>
            <p>Beyond pricing, we ran each platform through the same set of real-world call scenarios: booking and rescheduling an appointment, an after-hours call, a routine question about hours or services, and a more complex inquiry that should trigger a handoff rather than a guessed answer. We also paid attention to what happens after the call ends, since that's often the more expensive gap. Does the booking actually land on a calendar, or does it just take a message? Can it pass along a quote without a human stepping in? A platform that sounds polished on a routine call but stalls on the harder ones isn't one we'd recommend, whatever its pricing page says.</p>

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
                    <div className="smb-faq-answer">{renderFaqAnswer(item)}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Bottom line */}
            <div className="smb-bottom-line">
              <h3 id="bottom-line">The Bottom Line</h3>
              <p>None of these platforms is a bad choice compared to what most callers actually get today, which is a ring that goes unanswered or a voicemail nobody checks back on. Pick <strong>Callacy</strong> when you want a natural-sounding AI that handles what happens after the call too, <strong>Smith.ai</strong> when calls need real human judgment, <strong>Dialzara</strong> to test cheaply, <strong>Goodcall</strong> when your caller base is stable, and <strong>RingCentral's standalone option</strong> when you're already in that ecosystem and volume is light. Then confirm current pricing yourself before signing anything.</p>
            </div>

          </div>

          <StickyTOC />
        </div>{/* smb-outer-wrap */}

      </div>{/* smb-page */}
        <PublicFooter />
    </>
  );
}
