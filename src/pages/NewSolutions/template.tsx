import { useState, useRef, useEffect, useCallback } from "react";
import {
  MessageCircle, ArrowRight, Check, X, Bot, Play, Square, RotateCcw,
  CircleDashed, CircleCheck, ChevronDown, Zap, CalendarPlus, MessagesSquare,
  Languages, UserCheck, ShieldCheck, Home, Wrench, ShoppingCart, MessageSquare,
  Phone, Mail, CalendarDays, Filter,
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useSEO } from "@/lib/seo";
import { useParams } from "wouter";

/* ──────────── shared styles ──────────── */
const btnPrimary =
  "inline-flex items-center gap-1.5 text-[13px] text-white bg-[#D85A30] hover:bg-[#c14e26] px-4 py-2 rounded-full transition-colors";
const btnOutline =
  "inline-flex items-center gap-1.5 text-[13px] text-gray-700 dark:text-white/90 px-4 py-2 rounded-full border border-gray-300 dark:border-white/20 hover:bg-gray-100 dark:hover:bg-white/5 bg-transparent transition-colors";
const btnGhost = "text-[13px] text-gray-700 dark:text-white/85 px-3.5 py-[7px] cursor-pointer";

const card = "bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.08] rounded-[14px] p-4 px-[18px]";
const cardTitle = "text-[15px] font-medium text-gray-900 dark:text-white mt-2.5 mb-1.5";
const cardBody = "text-[13px] text-gray-600 dark:text-white/65 leading-[1.55]";

const sectionEyebrow = "text-[11px] text-gray-500 dark:text-white/50 uppercase tracking-[0.8px] mb-2.5 text-center";
const sectionTitle = "text-2xl font-medium text-gray-900 dark:text-white text-center mb-2.5 leading-[1.3]";
const sectionSub = "text-sm text-gray-600 dark:text-white/60 max-w-[500px] mx-auto mb-6 text-center leading-[1.6]";

const sectionBorder = "border-t border-gray-200 dark:border-white/[0.06]";

/* ──────────── NAV ──────────── */


/* ──────────── HERO ──────────── */
function Hero() {
  return (
    <section className="px-7 pt-14 pb-10 text-center" style={{ background: "radial-gradient(ellipse at top, rgba(216, 90, 48, 0.1) 0%, transparent 60%)" }}>
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#c14e26] dark:text-[#F0997B] bg-[#D85A30]/[0.16] px-3.5 py-[5px] rounded-full">
        <MessageCircle className="w-3.5 h-3.5" /> AI Messaging Solution
      </span>
      <h1 className="text-[28px] sm:text-[60px] font-medium text-gray-900 dark:text-white leading-[1.2] mt-[18px] mb-3.5 max-w-[600px] mx-auto">
        Every Text Answered. Every Lead Followed Up.
      </h1>
      <p className="text-[15px] text-gray-600 dark:text-white/65 leading-[1.65] max-w-[560px] mx-auto mb-6">
        Turn SMS, WhatsApp, and webchat into a 24/7 sales channel. Callacy's AI replies in under 5 seconds, books appointments, sends reminders, and recovers no-shows — automatically.
      </p>
      <div className="flex gap-2.5 justify-center mb-5 flex-wrap">
        <button className={btnPrimary}>Start Free Trial <ArrowRight className="w-4 h-4" /></button>
        <button className={btnOutline}>Watch Demo</button>
      </div>
      <div className="flex gap-6 justify-center flex-wrap text-[13px] text-gray-500 dark:text-white/55">
        <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-[#5DCAA5]" /> 24/7 Availability</span>
        <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-[#5DCAA5]" /> CRM Integrations</span>
        <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-[#5DCAA5]" /> No Setup Fee</span>
      </div>
    </section>
  );
}

/* ──────────── PROBLEM ──────────── */
function Problem() {
  const items = [
    { title: "Slow Reply Times", body: "90% of leads go cold after 5 minutes. Manual texting can't keep up with inbound volume." },
    { title: "After-Hours Black Hole", body: "Texts sent at night or weekends sit until Monday. Most prospects move on by then." },
    { title: "Scattered Inboxes", body: "SMS, WhatsApp, webchat — each in its own tool. Messages get lost between channels." },
  ];
  return (
    <section className="px-7 py-9 border-t border-gray-200 dark:border-white/[0.06]">
      <div className={sectionEyebrow}>The Problem</div>
      <h2 className={sectionTitle}>Every Unanswered Text Is a Lost Customer</h2>
      <p className={sectionSub}>Modern buyers expect instant replies. The slower you respond, the colder the lead.</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {items.map((it) => (
          <div key={it.title} className={card}>
            <X className="w-[18px] h-[18px] text-[#E24B4A]" />
            <h3 className={cardTitle}>{it.title}</h3>
            <p className={cardBody}>{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────── LIVE DEMO ──────────── */
type ChatMsg = { side: "in" | "out"; text: string };
type Pipe = { title: string; status: string; done: boolean };

const STEP_COLORS: Record<number, { bg: string; border: string; text: string }> = {
  1: { bg: "rgba(55, 138, 221, 0.12)", border: "rgba(55, 138, 221, 0.4)", text: "#85B7EB" },
  2: { bg: "rgba(99, 153, 34, 0.12)", border: "rgba(99, 153, 34, 0.4)", text: "#97C459" },
  3: { bg: "rgba(239, 159, 39, 0.12)", border: "rgba(239, 159, 39, 0.4)", text: "#EF9F27" },
  4: { bg: "rgba(216, 90, 48, 0.14)", border: "rgba(216, 90, 48, 0.45)", text: "#F0997B" },
};

type TLEvent =
  | { t: number; type: "step"; n: number; title: string; body: string; status: string }
  | { t: number; type: "msg"; side: "in" | "out"; text: string }
  | { t: number; type: "typing" }
  | { t: number; type: "final" };

const TIMELINE: TLEvent[] = [
  { t: 300, type: "step", n: 1, status: "Auto-replied", title: "1. Text Received", body: "Sarah sends a text to your business at 11pm. Callacy picks it up in real time — no human needed, no waiting until morning." },
  { t: 400, type: "msg", side: "in", text: "Hey, do you guys do same-day boiler repair?" },
  { t: 600, type: "typing" },
  { t: 1300, type: "msg", side: "out", text: "Hi Sarah! Yes, we have 3:30 PM and 6:00 PM open today. Which works best?" },
  { t: 700, type: "step", n: 2, status: "Calendar synced", title: "2. Job Booked", body: "AI checks your calendar live, offers real slots, and books the appointment — synced to Google Calendar and your CRM the moment Sarah confirms." },
  { t: 500, type: "msg", side: "in", text: "3:30 please. Address is 42 Mill Lane." },
  { t: 600, type: "typing" },
  { t: 1200, type: "msg", side: "out", text: "Booked ✓ Sam will arrive at 3:30 PM today. You'll get a reminder 30 min before." },
  { t: 800, type: "step", n: 3, status: "Delivered", title: "3. Reminder Sent", body: "At 3pm, Callacy auto-texts Sarah a reminder with the technician's name and ETA. No-shows drop, customer experience goes up." },
  { t: 600, type: "msg", side: "out", text: "⏰ Reminder: Sam is heading to 42 Mill Lane now — ETA 3:30 PM." },
  { t: 800, type: "step", n: 4, status: "Paid via SMS", title: "4. Invoice Paid", body: "Job done. Callacy sends the invoice over text with a one-tap payment link. Sarah pays in seconds — you get notified instantly." },
  { t: 500, type: "msg", side: "out", text: "Job complete ✓ Invoice for $180 — tap to pay: pay.callacy.io/sk-2241" },
  { t: 600, type: "typing" },
  { t: 1100, type: "msg", side: "in", text: "Paid! Thanks, Sam was great 👍" },
  { t: 500, type: "final" },
];

const INITIAL_PIPE: Pipe[] = [
  { title: "Text Received", status: "Pending", done: false },
  { title: "Job Booked", status: "Pending", done: false },
  { title: "Reminder Sent", status: "Pending", done: false },
  { title: "Invoice Paid", status: "Pending", done: false },
];

const IDLE_EXP = { title: "Press play to start", body: "The demo will walk through a real customer text — from arrival to paid invoice — and explain what Callacy does at each step." };

function LiveDemo() {
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [typing, setTyping] = useState(false);
  const [pipe, setPipe] = useState<Pipe[]>(INITIAL_PIPE);
  const [stepLabel, setStepLabel] = useState("Step 1 of 4");
  const [stepColor, setStepColor] = useState(STEP_COLORS[4]);
  const [exp, setExp] = useState(IDLE_EXP);
  const [elapsed, setElapsed] = useState(0);
  const [playState, setPlayState] = useState<"idle" | "playing" | "done">("idle");

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const elapsedRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const playingRef = useRef(false);

  const reset = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (elapsedRef.current) clearInterval(elapsedRef.current);
    playingRef.current = false;
    setMessages([]);
    setTyping(false);
    setPipe(INITIAL_PIPE);
    setStepLabel("Step 1 of 4");
    setStepColor(STEP_COLORS[4]);
    setExp(IDLE_EXP);
    setElapsed(0);
    setPlayState("idle");
  }, []);

  useEffect(() => () => reset(), [reset]);

  const play = useCallback(() => {
    if (playingRef.current) { reset(); return; }
    reset();
    playingRef.current = true;
    setPlayState("playing");
    const start = Date.now();
    elapsedRef.current = setInterval(() => setElapsed((Date.now() - start) / 1000), 100);

    let cum = 0;
    TIMELINE.forEach((ev) => {
      cum += ev.t;
      const id = setTimeout(() => {
        if (!playingRef.current) return;
        if (ev.type === "step") {
          setStepColor(STEP_COLORS[ev.n]);
          setStepLabel(`Step ${ev.n} of 4`);
          setExp({ title: ev.title, body: ev.body });
          setPipe((prev) => prev.map((c, i) => (i === ev.n - 1 ? { ...c, done: true, status: ev.status } : c)));
        } else if (ev.type === "msg") {
          setTyping(false);
          setMessages((prev) => [...prev, { side: ev.side, text: ev.text }]);
        } else if (ev.type === "typing") {
          setTyping(true);
        } else if (ev.type === "final") {
          if (elapsedRef.current) clearInterval(elapsedRef.current);
          playingRef.current = false;
          setStepLabel("Complete ✓");
          setPlayState("done");
        }
      }, cum);
      timersRef.current.push(id);
    });
  }, [reset]);

  return (
    <section className="px-7 py-9 border-t border-gray-200 dark:border-white/[0.06] bg-white/[0.015]">
      <div className={sectionEyebrow}>See It Work · Live Demo</div>
      <h2 className={sectionTitle}>Watch one text turn into a paid job</h2>
      <p className={sectionSub}>Press play and follow a real customer message from "hello" to "paid".</p>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-[18px] items-start">
        {/* Chat box */}
        <div className="bg-gray-50 dark:bg-[#18181b] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-4 min-h-[400px] flex flex-col">
          <div className="flex items-center gap-3 pb-3 border-b border-gray-200 dark:border-white/[0.08] mb-3.5">
            <div className="w-[34px] h-[34px] rounded-full bg-[#D85A30]/[0.18] flex items-center justify-center">
              <Bot className="w-[17px] h-[17px] text-[#D85A30] dark:text-[#F0997B]" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900 dark:text-white">Customer: Sarah K.</div>
              <div className="text-[11px] text-[#5DCAA5] flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 bg-[#5DCAA5] rounded-full" /> AI is handling
              </div>
            </div>
            <span className="text-[11px] px-2.5 py-1 rounded-full whitespace-nowrap" style={{ color: stepColor.text, background: stepColor.bg }}>{stepLabel}</span>
          </div>

          <div className="flex flex-col gap-2 flex-1 min-h-[200px]">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[80%] px-[13px] py-[9px] text-[13.5px] leading-[1.45] ${
                  m.side === "in"
                    ? "self-start bg-gray-200 dark:bg-white/[0.06] text-gray-800 dark:text-white/[0.92] rounded-[14px_14px_14px_4px]"
                    : "self-end bg-[#D85A30] text-white rounded-[14px_14px_4px_14px]"
                }`}
              >
                {m.text}
              </div>
            ))}
            {typing && <div className="self-end bg-[#D85A30]/[0.55] text-white px-4 py-[9px] rounded-[14px_14px_4px_14px] text-sm tracking-[2px]">• • •</div>}
          </div>

          <div className="mt-3.5 pt-3 border-t border-gray-200 dark:border-white/[0.06] flex gap-2 items-center">
            <button className={btnPrimary} onClick={play}>
              {playState === "playing" ? <Square className="w-4 h-4" /> : playState === "done" ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {playState === "playing" ? "Stop" : playState === "done" ? "Replay" : "Play demo"}
            </button>
            <button className={btnOutline} onClick={reset}><RotateCcw className="w-4 h-4" /> Reset</button>
            <div className="flex-1 text-right text-xs text-gray-500 dark:text-white/50">{elapsed.toFixed(1)}s elapsed</div>
          </div>
        </div>

        {/* Pipeline */}
        <div className="flex flex-col">
          <div className="text-[11px] text-gray-500 dark:text-white/45 uppercase tracking-[0.8px] mb-3">Pipeline</div>
          {pipe.map((c, i) => (
            <div key={c.title}>
              <div
                className={`rounded-xl p-[13px] px-[15px] flex items-center gap-3 transition-all duration-[400ms] ${
                  c.done ? "" : "bg-gray-100 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.08]"
                }`}
                style={c.done ? { background: STEP_COLORS[i + 1].bg, border: `1px solid ${STEP_COLORS[i + 1].border}` } : undefined}
              >
                {c.done
                  ? <CircleCheck className="w-[22px] h-[22px]" style={{ color: STEP_COLORS[i + 1].text }} />
                  : <CircleDashed className="w-[22px] h-[22px] text-gray-400 dark:text-white/35" />}
                <div>
                  <div className="text-[13.5px] font-medium text-gray-900 dark:text-white">{c.title}</div>
                  {c.done ? (
                    <div className="text-[11px] mt-0.5" style={{ color: STEP_COLORS[i + 1].text }}>✓ {c.status}</div>
                  ) : (
                    <div className="text-[11px] mt-0.5 text-gray-500 dark:text-white/50">Pending</div>
                  )}
                </div>
              </div>
              {i < pipe.length - 1 && <div className="flex justify-center py-1 text-gray-300 dark:text-white/25"><ChevronDown className="w-4 h-4" /></div>}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[18px] bg-[#D85A30]/[0.06] border border-[#D85A30]/[0.25] rounded-[14px] p-4 px-5">
        <div className="text-[13px] text-[#c14e26] dark:text-[#F0997B] font-medium mb-1.5">{exp.title}</div>
        <div className="text-sm text-gray-700 dark:text-white/[0.78] leading-[1.55]">{exp.body}</div>
      </div>
    </section>
  );
}

/* ──────────── FEATURES ──────────── */
function Features() {
  const feats = [
    { Icon: Zap, color: "#EF9F27", title: "Sub-5-Second Replies", body: "Every text gets an instant, human-quality reply — no delays, no \"we'll get back to you\"." },
    { Icon: CalendarPlus, color: "#5DCAA5", title: "Booking Over Text", body: "Suggests slots, confirms times, and writes the appointment to your calendar — in the chat thread." },
    { Icon: MessagesSquare, color: "#378ADD", title: "Unified Inbox", body: "SMS, WhatsApp, webchat, Messenger — all in one stream with full conversation history." },
    { Icon: Languages, color: "#AFA9EC", title: "30+ Languages", body: "Auto-detects the customer's language and replies in it — perfect for diverse markets." },
    { Icon: UserCheck, color: "#F0997B", title: "Human Handoff", body: "Escalates complex threads to your team with full context — no \"let me explain again\" moments." },
    { Icon: ShieldCheck, color: "#97C459", title: "Compliance Built-In", body: "TCPA, GDPR, opt-out handling — automatic. Audit logs for every conversation." },
  ];
  return (
    <section className="px-7 py-9 border-t border-gray-200 dark:border-white/[0.06]">
      <div className={sectionEyebrow}>Features</div>
      <h2 className={sectionTitle}>Built for Real Business Messaging</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {feats.map(({ Icon, color, title, body }) => (
          <div key={title} className={card}>
            <Icon className="w-[22px] h-[22px]" style={{ color }} />
            <h3 className={cardTitle}>{title}</h3>
            <p className={cardBody}>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────── USE CASES ──────────── */
function UseCases() {
  const cases = [
    { Icon: Home, color: "#AFA9EC", bg: "rgba(127,119,221,0.18)", title: "Real Estate", body: "Auto-replies to listing enquiries, books viewings, and qualifies buyers — even at midnight after open-house weekends." },
    { Icon: Wrench, color: "#97C459", bg: "rgba(99,153,34,0.18)", title: "Tradies & Services", body: "On the job and can't text back? AI handles enquiries, captures job details, and schedules quotes for the next slot." },
    { Icon: ShoppingCart, color: "#85B7EB", bg: "rgba(55,138,221,0.18)", title: "E-commerce", body: "Recovers abandoned carts via SMS, handles order questions, and upsells with personalised follow-ups." },
  ];
  return (
    <section className="px-7 py-9 border-t border-gray-200 dark:border-white/[0.06]">
      <div className={sectionEyebrow}>Use Cases</div>
      <h2 className={sectionTitle}>Tuned for Industries That Live in the Inbox</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {cases.map(({ Icon, color, bg, title, body }) => (
          <div key={title} className={card}>
            <div className="w-10 h-10 rounded-[10px] flex items-center justify-center mb-3" style={{ background: bg }}>
              <Icon className="w-5 h-5" style={{ color }} />
            </div>
            <h3 className={cardTitle}>{title}</h3>
            <p className={`${cardBody} mb-2.5`}>{body}</p>
            <span className="text-[13px] text-[#c14e26] dark:text-[#F0997B] cursor-pointer inline-flex items-center gap-1">Learn more <ArrowRight className="w-3.5 h-3.5" /></span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────── COMPARISON ──────────── */
function Comparison() {
  const rows = [
    { f: "Reply Time", ai: "Under 5 seconds", man: "15-60 minutes avg" },
    { f: "Cost per Conversation", ai: "$0.20", man: "$3-$8" },
    { f: "Availability", ai: "24/7/365", man: "Business hours only" },
    { f: "Concurrent Conversations", ai: "Unlimited", man: "5-10 per rep" },
    { f: "Languages", ai: "30+ Auto-detected", man: "English only typically" },
    { f: "CRM Sync", ai: "Real-time, automatic", man: "Manual, often skipped" },
  ];
  return (
    <section className="px-7 py-9 border-t border-gray-200 dark:border-white/[0.06]">
      <div className={sectionEyebrow}>Comparison</div>
      <h2 className={sectionTitle}>AI Messaging vs. Manual Replies</h2>
      <div className="bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.08] rounded-[14px] overflow-hidden">
        <div className="grid grid-cols-[1.4fr_1fr_1fr] px-[18px] py-[13px] text-[13px] font-medium bg-gray-100 dark:bg-white/[0.04]">
          <div className="text-gray-900 dark:text-white">Feature</div>
          <div className="text-[#c14e26] dark:text-[#F0997B]">Callacy AI</div>
          <div className="text-gray-500 dark:text-white/60">Manual Team</div>
        </div>
        {rows.map((r) => (
          <div key={r.f} className="grid grid-cols-[1.4fr_1fr_1fr] px-[18px] py-[13px] text-[13px] border-t border-gray-200 dark:border-white/[0.06]">
            <div className="text-gray-700 dark:text-white/75">{r.f}</div>
            <div className="text-gray-900 dark:text-white flex items-center gap-1"><Check className="w-3.5 h-3.5 text-[#5DCAA5]" /> {r.ai}</div>
            <div className="text-gray-500 dark:text-white/55">{r.man}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────── INTEGRATIONS ──────────── */
function Integrations() {
  const pills = [
    { label: "WhatsApp", Icon: MessageCircle, color: "#5DCAA5" },
    { label: "Twilio SMS", Icon: MessageSquare, color: "#85B7EB" },
    { label: "HubSpot" }, { label: "Salesforce" }, { label: "Zapier" },
    { label: "Calendly" }, { label: "GoHighLevel" }, { label: "Shopify" },
  ];
  return (
    <section className="px-7 py-8 border-t border-gray-200 dark:border-white/[0.06]">
      <p className="text-center text-[13px] text-gray-500 dark:text-white/55 mb-4">Plug directly into the tools your team already uses</p>
      <div className="flex flex-wrap justify-center gap-[9px]">
        {pills.map(({ label, Icon, color }) => (
          <span key={label} className="text-[13px] text-gray-700 dark:text-white/80 px-3.5 py-[7px] bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/10 rounded-full inline-flex items-center gap-1.5">
            {Icon && <Icon className="w-3.5 h-3.5" style={{ color }} />}
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ──────────── RESULTS ──────────── */
function Results() {
  const stats = [
    { num: "98%", label: "Open Rate" },
    { num: "< 5s", label: "Avg Reply Time" },
    { num: "3.2x", label: "More Conversions" },
    { num: "82%", label: "Cost Reduction" },
  ];
  return (
    <section className="px-7 py-9 border-t border-gray-200 dark:border-white/[0.06]">
      <div className={sectionEyebrow}>Results</div>
      <h2 className={sectionTitle}>Proven Business Impact</h2>
      <p className={sectionSub}>Real numbers from businesses that switched their texting to Callacy AI.</p>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="bg-gray-50 dark:bg-white/[0.04] border border-gray-200 dark:border-white/[0.08] rounded-xl p-4 text-center">
            <div className="text-[28px] font-medium text-gray-900 dark:text-white">{s.num}</div>
            <div className="text-xs text-gray-500 dark:text-white/60 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────── FAQ ──────────── */
function FAQ() {
  const faqs = [
    { q: "What is an AI text messaging service?", a: "It is an automated messaging system powered by natural language AI. It reads incoming SMS, WhatsApp, and webchat messages, replies in your brand voice, qualifies the customer, and takes action — books an appointment, sends a quote, or hands off to a human — without your team lifting a finger." },
    { q: "How much does AI text messaging cost?", a: "Most plans start at around $0.20 per conversation, with tiered pricing based on volume. Compared to $3-$8 per manual conversation, businesses typically see 70-85% cost reduction." },
    { q: "Will it sound like a robot?", a: "No. Callacy uses conversational AI tuned to your business tone, with natural phrasing, emoji handling, and context memory. Most customers cannot tell they are not chatting with a human." },
    { q: "Can a real person take over a conversation?", a: "Yes. The AI escalates to your team based on rules you set — for example, when a customer asks for a refund or mentions a complaint. Your team picks up with full conversation context." },
    { q: "Is it compliant with TCPA and GDPR?", a: "Yes. Callacy handles opt-ins, opt-outs, consent tracking, and audit logs automatically. Every conversation is encrypted and stored per GDPR and TCPA requirements." },
    { q: "How fast can I get started?", a: "Most businesses are live within 30 minutes. Connect your messaging channels, upload your business info, and the AI is ready to handle inbound traffic." },
  ];
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="px-7 py-9 border-t border-gray-200 dark:border-white/[0.06]">
      <div className={sectionEyebrow}>FAQ</div>
      <h2 className={sectionTitle}>Frequently Asked Questions</h2>
      <div className="max-w-[640px] mx-auto">
        {faqs.map((f, i) => (
          <div key={i} className="bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.08] rounded-xl overflow-hidden mb-2.5">
            <div className="px-[18px] py-3.5 flex items-center justify-between cursor-pointer text-sm text-gray-900 dark:text-white font-medium" onClick={() => setOpen(open === i ? null : i)}>
              <span>{f.q}</span>
              <ChevronDown className={`w-4 h-4 text-gray-400 dark:text-white/50 transition-transform ${open === i ? "rotate-180" : ""}`} />
            </div>
            {open === i && <div className="px-[18px] pb-4 text-[13px] text-gray-600 dark:text-white/65 leading-[1.6]">{f.a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────── RELATED ──────────── */
function Related() {
  const items = [
    { Icon: Phone, color: "#F0997B", label: "AI Phone Answering" },
    { Icon: Mail, color: "#85B7EB", label: "AI Email Responder" },
    { Icon: CalendarDays, color: "#5DCAA5", label: "AI Appointment Booking" },
    { Icon: Filter, color: "#AFA9EC", label: "AI Lead Qualification" },
  ];
  return (
    <section className="px-7 pt-7 pb-9 border-t border-gray-200 dark:border-white/[0.06]">
      <p className="text-center text-sm text-gray-600 dark:text-white/70 mb-4">Explore more AI solutions</p>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        {items.map(({ Icon, color, label }) => (
          <div key={label} className="bg-gray-50 dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 rounded-xl px-3.5 py-3 text-[13px] text-gray-900 dark:text-white cursor-pointer flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-white/[0.06] transition-colors">
            <Icon className="w-4 h-4" style={{ color }} /> {label}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ──────────── FINAL CTA ──────────── */
function FinalCTA() {
  return (
    <section className="px-7 py-11 border-t border-gray-200 dark:border-white/[0.06] text-center" style={{ background: "radial-gradient(ellipse at center, rgba(216, 90, 48, 0.12) 0%, transparent 70%)" }}>
      <h2 className="text-[26px] font-medium text-gray-900 dark:text-white mb-2.5">Start Replying to Every Text Today</h2>
      <p className="text-sm text-gray-600 dark:text-white/65 max-w-[480px] mx-auto mb-5 leading-[1.6]">
        Join 1,500+ businesses turning inbound messages into booked jobs — automatically, 24/7.
      </p>
      <div className="flex gap-2.5 justify-center flex-wrap">
        <button className={btnPrimary}>Start Free Trial <ArrowRight className="w-4 h-4" /></button>
        <button className={btnOutline}>Talk to Sales</button>
      </div>
    </section>
  );
}

/* ──────────── FOOTER ──────────── */
function Footer() {
  return (
    <footer className="px-7 py-6 border-t border-gray-200 dark:border-white/[0.06] flex justify-between items-center text-xs text-gray-500 dark:text-white/45 flex-wrap gap-3">
      <div className="flex items-center gap-2.5">
        <div className="w-[22px] h-[22px] rounded-[7px] bg-[#D85A30] flex items-center justify-center text-white font-semibold text-xs">C</div>
        <span>© 2026 Callacy AI</span>
      </div>
      <div className="flex gap-[18px]">
        {["Privacy", "Terms", "Security", "Contact"].map((l) => (
          <span key={l} className="cursor-pointer">{l}</span>
        ))}
      </div>
    </footer>
  );
}

/* ──────────── PER-SLUG SEO ──────────── */
// Meta title + description for each slug served by this single /solution/:slug
// template, per country (US default vs AU). Slug keys MUST match the nav hrefs in
// public-header.tsx (e.g. "invoicing" / "quoting", not "automated-invoicing").
type Meta = { title: string; description: string };
const SOLUTION_META: Record<string, { us: Meta; au: Meta }> = {
  "live-call-transfers": {
    us: {
      title: "Smart Live Call Transfers for Business | Callacy",
      description: "Important calls routed to the right person instantly. Callacy transfers live calls based on caller intent so your team only handles what matters.",
    },
    au: {
      title: "Smart Live Call Transfers for Australian Businesses | Callacy",
      description: "Calls routed to the right team member the moment it matters. AI handles the screening so your Australian team only picks up what needs a real person.",
    },
  },
  "call-transcripts": {
    us: {
      title: "Automatic Call Transcripts for Every Business Call | Callacy",
      description: "Every call recorded and transcribed automatically. Search, review, and act on any conversation without taking a single note.",
    },
    au: {
      title: "Automatic Call Transcripts for Australian Businesses | Callacy",
      description: "Every call logged and transcribed in real time. Full conversation history at your fingertips. Built for busy Australian businesses.",
    },
  },
  "automated-email": {
    us: {
      title: "Automated Email Follow-Ups for Business | Callacy",
      description: "Follow-up emails sent automatically after every call, chat, or inquiry. Keep leads warm and customers informed without lifting a finger.",
    },
    au: {
      title: "Automated Email Follow-Ups for Australian Businesses | Callacy",
      description: "Quotes, confirmations and follow-ups sent automatically after every interaction. Keep Australian customers informed without any manual effort.",
    },
  },
  "smart-scheduling": {
    us: {
      title: "Smart AI Scheduling for Business Appointments | Callacy",
      description: "Scheduling made effortless. Callacy finds the best available time, books it, and sends reminders to reduce no-shows automatically.",
    },
    au: {
      title: "Smart AI Scheduling for Australian Businesses | Callacy",
      description: "Jobs and appointments scheduled automatically, reminders sent, no-shows reduced. Keep your Australian business calendar running without the admin.",
    },
  },
  "jobs-manager": {
    us: {
      title: "AI Jobs Manager for Service Businesses | Callacy",
      description: "Track every job request from first call to completion. Callacy keeps your jobs organized, updated, and moving without manual work.",
    },
    au: {
      title: "AI Jobs Manager for Australian Service Businesses | Callacy",
      description: "Every job tracked from first inquiry to completion. Automated updates, zero manual follow-up. Built for Australian trade and service businesses.",
    },
  },
  "invoicing": {
    us: {
      title: "Automated Invoicing for Service Businesses | Callacy",
      description: "Invoices generated and sent automatically after every completed job. Get paid faster without chasing customers or creating invoices manually.",
    },
    au: {
      title: "Automated Invoicing for Australian Service Businesses | Callacy",
      description: "Invoices out the door the moment a job wraps. Get paid faster and stop chasing payments. Built for Australian service businesses.",
    },
  },
  "quoting": {
    us: {
      title: "Instant Automated Quotes for Service Businesses | Callacy",
      description: "Quotes sent to customers automatically based on their job request. Speed up your sales process and win more jobs before competitors respond.",
    },
    au: {
      title: "Instant Automated Quoting for Australian Businesses | Callacy",
      description: "Quotes generated and sent before competitors even pick up the phone. Win more Australian jobs by responding faster, automatically.",
    },
  },
  "multilingual-support": {
    us: {
      title: "Multilingual AI Phone Answering for Businesses | Callacy",
      description: "Serve customers in their own language. Callacy's AI handles calls and chats in multiple languages so you never lose a customer due to a language barrier.",
    },
    au: {
      title: "Multilingual AI Support for Australian Businesses | Callacy",
      description: "Serve every customer in their own language across phone, chat and SMS. Built for the diverse communities that Australian businesses serve every day.",
    },
  },
  "train-your-agent": {
    us: {
      title: "Train Your AI Agent on Your Business | Callacy",
      description: "Teach your AI agent your services, FAQs, pricing, and tone. A fully customized front desk that handles every conversation the way you would.",
    },
    au: {
      title: "Train Your AI Agent for Your Australian Business | Callacy",
      description: "Set your FAQs, services and tone once and your AI handles the rest. A fully customised front desk built around how your Australian business operates.",
    },
  },
  "analytics-dashboard": {
    us: {
      title: "AI Front Office Analytics Dashboard | Callacy",
      description: "See every call, chat, booking, and lead in one dashboard. Track performance, spot trends, and make smarter business decisions with real data.",
    },
    au: {
      title: "AI Analytics Dashboard for Australian Businesses | Callacy",
      description: "Every call, booking, lead and conversion tracked in one place. Make smarter decisions with real data built for your Australian business.",
    },
  },
  "api-integrations": {
    us: {
      title: "API Integrations for the Callacy AI Platform | Callacy",
      description: "Connect Callacy to the tools you already use. Seamless integrations with your CRM, calendar, and business apps via a simple API.",
    },
    au: {
      title: "API Integrations for Australian Businesses | Callacy",
      description: "Plug Callacy into the tools your Australian business already runs on. CRM, calendar, booking apps and more connected via a simple API.",
    },
  },
  "customer-crm": {
    us: {
      title: "Built-In CRM for Small and Medium Businesses | Callacy",
      description: "Every lead and customer automatically saved and organized. Track conversations, follow-ups, and history across every channel without a separate CRM tool.",
    },
    au: {
      title: "AI-Powered CRM for Australian Small Businesses | Callacy",
      description: "Every customer, call and follow-up stored and organised automatically. Full visibility across every channel. No separate CRM needed for your Australian business.",
    },
  },
};

/* ──────────── PAGE ──────────── */
export default function Template({countryconfig}: {countryconfig: any}) {
   const { slug } = useParams();
   const country: "us" | "au" = countryconfig === "au" ? "au" : "us";
   const entry = slug ? SOLUTION_META[slug] : undefined;
   const meta = entry ? entry[country] : {
     title: `Solution, ${slug}`,
     description:
       "Expert insights on AI voice automation, call handling strategies, platform comparisons, and industry guides. Learn how to transform your business communication with AI phone agents.",
   };
   useSEO({
  title: meta.title,
  description: meta.description,
 canonical:
  'https://callacy.com' +
  (countryconfig === 'au' ? '/au' : '') +
  '/solution/' +
  slug,
});
  return (
    <div className=" dark:bg-black  py-6 px-4 min-h-screen antialiased">
       <PublicHeader/>
      <div className="max-w-7xl mt-6 mx-auto rounded-2xl overflow-hidden bg-background   ">
        <Hero  />
        <Problem />
        {/* <LiveDemo /> */}
        <Features />
        <UseCases />
        <Comparison />
        <Integrations />
        <Results />
        <FAQ />
        <Related />
        <FinalCTA />
      </div>
        <PublicFooter/>
    </div>
  );
}
