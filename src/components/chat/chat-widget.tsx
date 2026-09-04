import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLocation } from "wouter";
import {
  answerQuestion,
  getEntry,
  regionFromPath,
  starterSuggestions,
} from "./chatbot-engine";

/**
 * On-site assistant.
 *
 * Answers come from the local knowledge base in `chatbot-knowledge.ts` — there
 * is no backend, no API key, and no request leaves the browser. Mount once,
 * near the root. Open it from anywhere with:
 *
 *   window.dispatchEvent(new Event(OPEN_CHAT_EVENT))
 */

export const OPEN_CHAT_EVENT = "callacy:openChat";

const STORAGE_KEY = "callacy_chat_v1";
const NUDGE_KEY = "callacy_chat_nudge_v1";
const NUDGE_DELAY_MS = 20 * 1000;
const MAX_INPUT = 300;
const MAX_STORED_MESSAGES = 40;

/**
 * Panel palette. The values are CSS variables defined in the scoped style
 * block below, so the widget follows the site's `.dark` class on <html>
 * without any JS. The launcher stays brand red in both themes.
 */
const C = {
  surface: "var(--cy-surface)",
  surfaceMuted: "var(--cy-surface-muted)",
  border: "var(--cy-border)",
  text: "var(--cy-text)",
  strong: "var(--cy-strong)",
  subtle: "var(--cy-subtle)",
  brand: "var(--cy-brand)",
  brandSoft: "var(--cy-brand-soft)",
  dot: "var(--cy-dot)",
  offBg: "var(--cy-off-bg)",
  offFg: "var(--cy-off-fg)",
  avatar: "var(--cy-avatar)",
  edge: "var(--cy-edge)",
  shadow: "var(--cy-shadow)",
  shadowSm: "var(--cy-shadow-sm)",
};

interface ChatLink {
  label: string;
  href: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  links?: ChatLink[];
  suggestions?: string[];
}

let messageSeq = 0;
function nextId(): string {
  messageSeq += 1;
  return `m${Date.now().toString(36)}${messageSeq}`;
}

function loadHistory(): ChatMessage[] | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ChatMessage[];
    return Array.isArray(parsed) && parsed.length ? parsed : null;
  } catch {
    return null;
  }
}

function saveHistory(messages: ChatMessage[]) {
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(messages.slice(-MAX_STORED_MESSAGES)),
    );
  } catch {
    /* private mode / quota — history is a nicety, not a requirement */
  }
}

// ── Markdown-lite rendering ──────────────────────────────────────────────────
// Supports **bold**, [label](url), and "- " bullet lines. Rendered to React
// nodes rather than HTML so nothing is injected as markup.

const INLINE_PATTERN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;

function renderInline(
  text: string,
  onNavigate: (href: string) => void,
  keyPrefix: string,
): ReactNode[] {
  return text
    .split(INLINE_PATTERN)
    .filter(Boolean)
    .map((chunk, index) => {
      const key = `${keyPrefix}-${index}`;

      if (chunk.startsWith("**") && chunk.endsWith("**")) {
        return (
          <strong key={key} style={{ color: C.strong, fontWeight: 600 }}>
            {chunk.slice(2, -2)}
          </strong>
        );
      }

      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(chunk);
      if (link) {
        const [, label, href] = link;
        return (
          <InlineLink key={key} href={href} onNavigate={onNavigate}>
            {label}
          </InlineLink>
        );
      }

      return <span key={key}>{chunk}</span>;
    });
}

function renderAnswer(
  text: string,
  onNavigate: (href: string) => void,
): ReactNode[] {
  const blocks: ReactNode[] = [];
  const lines = text.split("\n");
  let bullets: string[] = [];

  const flushBullets = () => {
    if (!bullets.length) return;
    blocks.push(
      <ul
        key={`ul-${blocks.length}`}
        style={{ margin: "6px 0 0", paddingLeft: 16, listStyle: "none" }}
      >
        {bullets.map((bullet, index) => (
          <li
            key={index}
            style={{
              position: "relative",
              margin: "0 0 5px",
              paddingLeft: 2,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: -12,
                top: 8,
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: C.brand,
              }}
            />
            {renderInline(bullet, onNavigate, `li-${blocks.length}-${index}`)}
          </li>
        ))}
      </ul>,
    );
    bullets = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("- ")) {
      bullets.push(trimmed.slice(2));
      continue;
    }
    flushBullets();
    if (!trimmed) continue;
    blocks.push(
      <p key={`p-${blocks.length}`} style={{ margin: blocks.length ? "8px 0 0" : 0 }}>
        {renderInline(trimmed, onNavigate, `p-${blocks.length}`)}
      </p>,
    );
  }
  flushBullets();

  return blocks;
}

function isExternal(href: string): boolean {
  return /^https?:\/\//i.test(href) || href.startsWith("mailto:");
}

// ── Icons ────────────────────────────────────────────────────────────────────
// Inline SVG rather than emoji or text glyphs: consistent across platforms and
// crisp at any size.

function iconProps(size: number) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: false,
  };
}

/** Speech bubble with a voice waveform — chat plus the fact that it's a call platform. */
function ChatIcon({ size = 27 }: { size?: number }) {
  return (
    <svg {...iconProps(size)} strokeWidth={2}>
      <path
        d="M20.5 11.6a8.4 8.4 0 0 1-9 8.4 8.9 8.9 0 0 1-3.6-.8L3.5 20.5l1.4-4.3a8.4 8.4 0 0 1-1.4-4.6 8.4 8.4 0 0 1 8.5-8.1 8.4 8.4 0 0 1 8.5 8.1Z"
        fill="currentColor"
        fillOpacity={0.18}
      />
      <path d="M7.4 11v1.9M10 9.2v5.6M12.6 10.1v3.9M15.2 8.6v6.8M17.8 11.2v1.5" />
    </svg>
  );
}

function CloseIcon({ size = 15 }: { size?: number }) {
  return (
    <svg {...iconProps(size)} strokeWidth={2}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function RefreshIcon({ size = 14 }: { size?: number }) {
  return (
    <svg {...iconProps(size)}>
      <path d="M3 11a9 9 0 0 1 15-5.7L21 8" />
      <path d="M21 4v4h-4" />
      <path d="M21 13a9 9 0 0 1-15 5.7L3 16" />
      <path d="M3 20v-4h4" />
    </svg>
  );
}

function SendIcon({ size = 16 }: { size?: number }) {
  return (
    <svg {...iconProps(size)}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

function InlineLink({
  href,
  onNavigate,
  children,
}: {
  href: string;
  onNavigate: (href: string) => void;
  children: ReactNode;
}) {
  const external = isExternal(href);
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={(event) => {
        if (external) return;
        event.preventDefault();
        onNavigate(href);
      }}
      style={{
        color: C.brand,
        textDecoration: "underline",
        textUnderlineOffset: 2,
      }}
    >
      {children}
    </a>
  );
}

// ── Widget ───────────────────────────────────────────────────────────────────

export function ChatWidget() {
  const [location, navigate] = useLocation();
  const region = useMemo(() => regionFromPath(location), [location]);

  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const greet = useCallback(
    (): ChatMessage => ({
      id: nextId(),
      role: "bot",
      text: "Hi — I'm the Callacy assistant.\n\nAsk me about how the AI phone agents work, pricing, features, or your industry. I answer instantly.",
      suggestions: starterSuggestions(region),
    }),
    [region],
  );

  // Restore this session's conversation, or start a fresh one.
  useEffect(() => {
    const history = loadHistory();
    setMessages(history ?? [greet()]);
    // greet() only depends on region, which is stable enough for first paint
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (messages.length) saveHistory(messages);
  }, [messages]);

  // Let any CTA on the site open the assistant.
  useEffect(() => {
    const openFromEvent = () => {
      setNudge(false);
      setOpen(true);
    };
    window.addEventListener(OPEN_CHAT_EVENT, openFromEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, openFromEvent);
  }, []);

  // One gentle prompt per session, well after the page has settled.
  useEffect(() => {
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(NUDGE_KEY) === "1";
    } catch {
      /* ignore */
    }
    if (dismissed || loadHistory()) return;

    const timer = setTimeout(() => setNudge(true), NUDGE_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    else launcherRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, thinking, open]);

  useEffect(
    () => () => {
      if (replyTimer.current) clearTimeout(replyTimer.current);
    },
    [],
  );

  const dismissNudge = useCallback(() => {
    setNudge(false);
    try {
      sessionStorage.setItem(NUDGE_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  const ask = useCallback(
    (question: string) => {
      const trimmed = question.trim().slice(0, MAX_INPUT);
      if (!trimmed || thinking) return;

      setMessages((current) => [
        ...current,
        { id: nextId(), role: "user", text: trimmed },
      ]);
      setInput("");
      setThinking(true);

      const reply = answerQuestion(trimmed, region);
      // A short pause reads as considered rather than canned.
      const delay = Math.min(900, 280 + reply.answer.length * 3);

      replyTimer.current = setTimeout(() => {
        setMessages((current) => [
          ...current,
          {
            id: nextId(),
            role: "bot",
            text: reply.answer,
            links: reply.links,
            suggestions: reply.suggestions,
          },
        ]);
        setThinking(false);
      }, delay);
    },
    [region, thinking],
  );

  const askSuggestion = useCallback(
    (entryId: string) => {
      const entry = getEntry(entryId, region);
      if (entry) ask(entry.title);
    },
    [ask, region],
  );

  const goTo = useCallback(
    (href: string) => {
      setOpen(false);
      navigate(href);
      window.scrollTo({ top: 0, behavior: "auto" });
    },
    [navigate],
  );

  const resetChat = useCallback(() => {
    if (replyTimer.current) clearTimeout(replyTimer.current);
    setThinking(false);
    setMessages([greet()]);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, [greet]);

  const lastMessage = messages[messages.length - 1];
  const chips =
    !thinking && lastMessage?.role === "bot" ? lastMessage.suggestions ?? [] : [];

  return (
    <>
      <style>{`
        .cy-chat-root {
          --cy-surface: #ffffff;
          --cy-surface-muted: #f6f6f8;
          --cy-border: #e8e8ee;
          --cy-text: #3f3f46;
          --cy-strong: #111827;
          --cy-subtle: #8b8b95;
          --cy-brand: #dc2626;
          --cy-brand-soft: rgba(220,38,38,0.07);
          --cy-dot: #9ca3af;
          --cy-off-bg: #ececf0;
          --cy-off-fg: #a1a1ab;
          --cy-avatar: #0b0b0f;
          --cy-hover: rgba(0,0,0,0.05);
          --cy-scroll: rgba(0,0,0,0.16);
          --cy-edge: linear-gradient(150deg,rgba(220,38,38,0.35) 0%,rgba(0,0,0,0.08) 45%,rgba(139,92,246,0.22) 100%);
          --cy-shadow: 0 30px 70px -20px rgba(0,0,0,0.35),0 8px 24px -12px rgba(0,0,0,0.2);
          --cy-shadow-sm: 0 16px 40px -14px rgba(0,0,0,0.35);
        }
        .dark .cy-chat-root {
          --cy-surface: #0a0a0d;
          --cy-surface-muted: rgba(255,255,255,0.045);
          --cy-border: rgba(255,255,255,0.09);
          --cy-text: rgba(255,255,255,0.85);
          --cy-strong: #ffffff;
          --cy-subtle: rgba(255,255,255,0.45);
          --cy-brand: #f87171;
          --cy-brand-soft: rgba(220,38,38,0.14);
          --cy-dot: rgba(255,255,255,0.7);
          --cy-off-bg: rgba(255,255,255,0.08);
          --cy-off-fg: rgba(255,255,255,0.3);
          --cy-avatar: rgba(255,255,255,0.06);
          --cy-hover: rgba(255,255,255,0.09);
          --cy-scroll: rgba(255,255,255,0.14);
          --cy-edge: linear-gradient(150deg,rgba(220,38,38,0.55) 0%,rgba(255,255,255,0.07) 45%,rgba(139,92,246,0.35) 100%);
          --cy-shadow: 0 30px 80px -20px rgba(0,0,0,0.9),0 0 50px -24px rgba(180,20,20,0.35);
          --cy-shadow-sm: 0 16px 40px -12px rgba(0,0,0,0.8);
        }
        .cy-chat-panel {
          width: 384px;
          height: min(600px, calc(100vh - 140px));
        }
        .cy-chat-launcher:hover { transform: translateY(-2px); }
        .cy-chat-icon-btn:hover { color: var(--cy-text); background: var(--cy-hover); }
        .cy-chat-chip:hover { border-color: rgba(220,38,38,0.45); color: var(--cy-brand); background: var(--cy-brand-soft); }
        .cy-chat-link:hover { background: rgba(220,38,38,0.18); border-color: rgba(220,38,38,0.5); }
        .cy-chat-send:not(:disabled):hover { filter: brightness(1.08); }
        .cy-chat-input::placeholder { color: var(--cy-subtle); }
        .cy-chat-input:focus { border-color: rgba(220,38,38,0.45); background: var(--cy-surface); }
        .cy-chat-scroll::-webkit-scrollbar { width: 6px; }
        .cy-chat-scroll::-webkit-scrollbar-thumb { background: var(--cy-scroll); border-radius: 3px; }
        .cy-chat-scroll::-webkit-scrollbar-track { background: transparent; }
        @keyframes cy-chat-in {
          from { opacity: 0; transform: translateY(12px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes cy-chat-bubble {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes cy-chat-dot {
          0%, 60%, 100% { opacity: 0.25; transform: translateY(0); }
          30%           { opacity: 1;    transform: translateY(-3px); }
        }
        @media (max-width: 520px) {
          .cy-chat-panel {
            width: calc(100vw - 24px);
            height: min(560px, calc(100vh - 110px));
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .cy-chat-panel, .cy-chat-msg { animation: none !important; }
          .cy-chat-launcher:hover { transform: none; }
        }
      `}</style>

      <div
        className="cy-chat-root"
        style={{
          position: "fixed",
          right: 20,
          bottom: 20,
          zIndex: 9000,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 12,
          fontFamily:
            "-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",
        }}
      >
        {open && (
          <div
            className="cy-chat-panel"
            role="dialog"
            aria-label="Callacy assistant"
            style={{
              borderRadius: 18,
              padding: 1,
              background: C.edge,
              boxShadow: C.shadow,
              animation: "cy-chat-in 0.25s cubic-bezier(0.4,0,0.2,1)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                borderRadius: 17,
                overflow: "hidden",
                background: C.surface,
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "13px 12px 13px 14px",
                  borderBottom: `1px solid ${C.border}`,
                  background: C.surfaceMuted,
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    flex: "0 0 auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: C.avatar,
                    overflow: "hidden",
                  }}
                >
                  <img
                    src="/logo-64.webp"
                    alt=""
                    width={22}
                    height={22}
                    loading="lazy"
                    decoding="async"
                    style={{ width: 22, height: 22, objectFit: "contain" }}
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      color: C.strong,
                      fontSize: 14,
                      fontWeight: 600,
                      lineHeight: 1.2,
                    }}
                  >
                    Callacy Assistant
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      color: C.subtle,
                      fontSize: 11.5,
                      marginTop: 2,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "#22c55e",
                      }}
                    />
                    Answers instantly
                  </div>
                </div>
                <button
                  type="button"
                  className="cy-chat-icon-btn"
                  onClick={resetChat}
                  aria-label="Start a new conversation"
                  title="New conversation"
                  style={iconButtonStyle}
                >
                  <RefreshIcon />
                </button>
                <button
                  type="button"
                  className="cy-chat-icon-btn"
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant"
                  style={iconButtonStyle}
                >
                  <CloseIcon />
                </button>
              </div>

              {/* Messages */}
              <div
                ref={listRef}
                className="cy-chat-scroll"
                aria-live="polite"
                style={{
                  flex: 1,
                  overflowY: "auto",
                  padding: "14px 14px 4px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className="cy-chat-msg"
                    style={{
                      alignSelf:
                        message.role === "user" ? "flex-end" : "flex-start",
                      maxWidth: "88%",
                      animation: "cy-chat-bubble 0.2s ease-out",
                    }}
                  >
                    <div
                      style={
                        message.role === "user"
                          ? {
                              background:
                                "linear-gradient(135deg,#dc2626 0%,#b91c1c 100%)",
                              color: "#fff",
                              borderRadius: "14px 14px 4px 14px",
                              padding: "9px 12px",
                              fontSize: 13.5,
                              lineHeight: 1.5,
                            }
                          : {
                              background: C.surfaceMuted,
                              border: `1px solid ${C.border}`,
                              color: C.text,
                              borderRadius: "14px 14px 14px 4px",
                              padding: "10px 13px",
                              fontSize: 13.5,
                              lineHeight: 1.55,
                            }
                      }
                    >
                      {message.role === "user"
                        ? message.text
                        : renderAnswer(message.text, goTo)}
                    </div>

                    {message.links && message.links.length > 0 && (
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: 6,
                          marginTop: 8,
                        }}
                      >
                        {message.links.map((link) => {
                          const external = isExternal(link.href);
                          return (
                            <a
                              key={link.href}
                              className="cy-chat-link"
                              href={link.href}
                              target={external ? "_blank" : undefined}
                              rel={external ? "noopener noreferrer" : undefined}
                              onClick={(event) => {
                                if (external) return;
                                event.preventDefault();
                                goTo(link.href);
                              }}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 5,
                                padding: "6px 11px",
                                borderRadius: 999,
                                border: "1px solid rgba(220,38,38,0.3)",
                                background: C.brandSoft,
                                color: C.brand,
                                fontSize: 12,
                                fontWeight: 500,
                                textDecoration: "none",
                                transition: "all 0.15s",
                              }}
                            >
                              {link.label}
                              <span aria-hidden="true">→</span>
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}

                {thinking && (
                  <div
                    aria-label="Assistant is typing"
                    style={{
                      alignSelf: "flex-start",
                      display: "flex",
                      gap: 4,
                      padding: "12px 14px",
                      borderRadius: "14px 14px 14px 4px",
                      background: C.surfaceMuted,
                      border: `1px solid ${C.border}`,
                    }}
                  >
                    {[0, 1, 2].map((index) => (
                      <span
                        key={index}
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: "50%",
                          background: C.dot,
                          animation: `cy-chat-dot 1.1s ${index * 0.16}s infinite`,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Quick replies */}
              {chips.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 6,
                    padding: "8px 14px 4px",
                  }}
                >
                  {chips.map((entryId) => {
                    const entry = getEntry(entryId, region);
                    if (!entry) return null;
                    return (
                      <button
                        key={entryId}
                        type="button"
                        className="cy-chat-chip"
                        onClick={() => askSuggestion(entryId)}
                        style={{
                          padding: "6px 11px",
                          borderRadius: 999,
                          border: `1px solid ${C.border}`,
                          background: C.surface,
                          color: C.subtle,
                          fontSize: 12,
                          cursor: "pointer",
                          transition: "all 0.15s",
                          fontFamily: "inherit",
                        }}
                      >
                        {entry.title}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Composer */}
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  ask(input);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 12px 12px",
                }}
              >
                <input
                  ref={inputRef}
                  className="cy-chat-input"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  maxLength={MAX_INPUT}
                  placeholder="Ask about pricing, features, setup…"
                  aria-label="Ask a question"
                  style={{
                    flex: 1,
                    minWidth: 0,
                    padding: "10px 13px",
                    borderRadius: 999,
                    border: `1px solid ${C.border}`,
                    background: C.surfaceMuted,
                    color: C.strong,
                    fontSize: 13.5,
                    outline: "none",
                    transition: "border-color 0.15s, background 0.15s",
                    fontFamily: "inherit",
                  }}
                />
                <button
                  type="submit"
                  className="cy-chat-send"
                  disabled={!input.trim() || thinking}
                  aria-label="Send message"
                  style={{
                    width: 38,
                    height: 38,
                    flex: "0 0 auto",
                    borderRadius: "50%",
                    border: "none",
                    background:
                      !input.trim() || thinking
                        ? C.offBg
                        : "linear-gradient(135deg,#dc2626 0%,#b91c1c 100%)",
                    color: !input.trim() || thinking ? C.offFg : "#fff",
                    cursor: !input.trim() || thinking ? "default" : "pointer",
                    transition: "all 0.15s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <SendIcon />
                </button>
              </form>

              <div
                style={{
                  padding: "0 14px 11px",
                  color: C.offFg,
                  fontSize: 10.5,
                  textAlign: "center",
                }}
              >
                Answers from Callacy's own knowledge base ·{" "}
                <a
                  href="/contact-us"
                  onClick={(event) => {
                    event.preventDefault();
                    goTo("/contact-us");
                  }}
                  style={{ color: C.subtle }}
                >
                  talk to a human
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Nudge */}
        {!open && nudge && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              maxWidth: 240,
              padding: "9px 12px",
              borderRadius: 14,
              border: `1px solid ${C.border}`,
              background: C.surface,
              boxShadow: C.shadowSm,
              color: C.text,
              fontSize: 12.5,
              lineHeight: 1.4,
              animation: "cy-chat-bubble 0.25s ease-out",
            }}
          >
            <button
              type="button"
              onClick={() => {
                dismissNudge();
                setOpen(true);
              }}
              style={{
                border: "none",
                background: "none",
                color: "inherit",
                font: "inherit",
                textAlign: "left",
                cursor: "pointer",
                padding: 0,
              }}
            >
              Questions about Callacy? Ask me — I answer instantly.
            </button>
            <button
              type="button"
              onClick={dismissNudge}
              aria-label="Dismiss"
              style={{
                border: "none",
                background: "none",
                color: C.subtle,
                cursor: "pointer",
                padding: 0,
                display: "flex",
                flex: "0 0 auto",
              }}
            >
              <CloseIcon size={13} />
            </button>
          </div>
        )}

        {/* Launcher */}
        <button
          ref={launcherRef}
          type="button"
          className="cy-chat-launcher"
          onClick={() => {
            dismissNudge();
            setOpen((current) => !current);
          }}
          aria-label={open ? "Close assistant" : "Open the Callacy assistant"}
          aria-expanded={open}
          style={{
            position: "relative",
            width: 58,
            height: 58,
            borderRadius: "50%",
            border: "1px solid rgba(210,19,35,0.55)",
            background:
              "radial-gradient(120% 120% at 30% 22%,#3D4552 0%,#1C222D 45%,#0B0F16 100%)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow:
              "0 14px 34px -10px rgba(210,19,35,0.45),0 8px 22px -8px rgba(0,0,0,0.6),inset 0 1px 0 rgba(255,255,255,0.28)",
            transition: "transform 0.18s ease",
          }}
        >
          {open ? <CloseIcon size={20} /> : <ChatIcon />}
        </button>
      </div>
    </>
  );
}

const iconButtonStyle = {
  width: 26,
  height: 26,
  flex: "0 0 auto",
  borderRadius: 8,
  border: "none",
  background: "transparent",
  color: "var(--cy-subtle)",
  lineHeight: 1,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  transition: "all 0.15s",
} as const;

export default ChatWidget;
