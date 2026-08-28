import { useCallback, useEffect, useRef, useState } from "react";
import { m } from "framer-motion";
import {
  AlertCircle,
  Car,
  ChevronLeft,
  ChevronRight,
  Globe,
  Headset,
  Loader2,
  Mic,
  PhoneOff,
  Sparkles,
  Stethoscope,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { APP_BASE } from "@/lib/api";
import { DemoSignupModal } from "@/components/demo-signup-modal";
import { useLiveVoiceConversation } from "@/hooks/use-live-voice";
import { fadeInUp, getAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

/* Hear-before-you-buy. Three columns: the selected voice holds the wide centre
   card — one full-bleed photo, its copy on a blurred wash — with its two
   neighbours either side. The bar at the foot of that card is not a recording:
   it opens a real browser-mic call against the same demo agents the Try It Now
   section below dials, through the shared use-live-voice hook. */

type Voice = {
  id: string;
  name: string;
  /* Pill under the name on the featured card. */
  badge: string;
  description: string;
  icon: LucideIcon;
  /* Demo agent this voice dials. Must be one the server knows — the same four
     ids the Try It Now section offers. */
  scenario: "callacy" | "plumbing" | "dentist" | "car_dealership";
  /* Photo for the media panel — drop the file in /public and point at it from
     here. Until one exists (or if the path is wrong) the card falls back to a
     branded icon tile, so a voice can be listed before its photo is shot. */
  image?: string;
  /* object-position for the photo. The panel is far taller than the photos are,
     so a subject sitting off-centre needs nudging back into frame instead of
     being cropped out. Defaults to the centre. */
  focal?: string;
};

/* Ordered so the front-desk voice — the one most visitors came to hear — opens
   in the centre slot, with the dentist and plumber either side of it. */
const VOICES: Voice[] = [
  {
    id: "dentist",
    name: "Bright Smile Dental",
    badge: "Clinic Voice",
    description: "Friendly, calming, and patient-focused. Books check-ups and eases nerves.",
    icon: Stethoscope,
    scenario: "dentist",
    image: "/demo/demosection4.webp",
  },
  {
    id: "receptionist",
    name: "Callacy AI Receptionist",
    badge: "Front Desk Voice",
    description: "Warm, professional, and always ready to help your callers.",
    icon: Headset,
    scenario: "callacy",
    image: "/demo/demosection1.webp",
    /* She sits right of centre in a 16:9 frame. Holding the crop there keeps
       her on the sharp half of the card, clear of the wash over the copy, and
       still in frame once narrow screens crop the sides away. */
    focal: "68% center",
  },
  {
    id: "plumber",
    name: "Mike's Plumbing",
    badge: "Trade Voice",
    description: "Helpful, reliable, and solution-oriented. Triages jobs and books callouts.",
    icon: Wrench,
    scenario: "plumbing",
    image: "/demo/demosection2.webp",
  },
  {
    id: "mechanic",
    name: "Apex Motors",
    badge: "Workshop Voice",
    description: "Clear, confident, and service-driven. Books test drives and services.",
    icon: Car,
    scenario: "car_dealership",
    image: "/demo/demosection3.webp",
  },
];

const DEFAULT_INDEX = Math.max(0, VOICES.findIndex((v) => v.id === "receptionist"));

/* Same ceiling the Try It Now section puts on a demo call. */
const CALL_LIMIT = 2 * 60;

/* How long each voice holds the centre slot before the deck moves itself on. */
const AUTOPLAY_MS = 5500;

/* Two ways in: talk to one of the ready-made agents, or hand over a URL and
   have one built around the business behind it. */
const TABS = [
  { id: "live" as const, label: "Try Live Demo", icon: Mic },
  { id: "custom" as const, label: "Try Custom Website", icon: Globe },
];

type TabId = (typeof TABS)[number]["id"];

function formatTime(seconds: number) {
  const mins = Math.floor(Math.max(0, seconds) / 60);
  const secs = Math.floor(Math.max(0, seconds) % 60);
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

/* Photo when one exists and loads, branded icon tile otherwise. The error
   fallback matters because the photos land after the section does. */
function VoiceMedia({ voice }: { voice: Voice }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [voice.image]);

  if (voice.image && !failed) {
    return (
      <img
        src={voice.image}
        alt={`${voice.name} AI voice`}
        loading="lazy"
        decoding="async"
        width={1400}
        height={788}
        onError={() => setFailed(true)}
        style={{ objectPosition: voice.focal ?? "center" }}
        className="h-full w-full object-cover"
      />
    );
  }

  const Icon = voice.icon;

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-red-50 via-slate-100 to-rose-100 dark:from-viz/25 dark:via-zinc-900 dark:to-rose-500/15">
      <span
        aria-hidden="true"
        className="absolute inset-0 opacity-40 dark:opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgb(15 23 42 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(15 23 42 / 0.06) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white/90 shadow-sm dark:bg-white/10">
        <Icon className="h-7 w-7 text-red-600" strokeWidth={1.6} />
      </span>
    </div>
  );
}

/* One of the two flanking columns: photo on top, name and line of copy below,
   call button in the bottom-right corner. Deliberately shorter and narrower
   than the centre card so the selected voice stays the subject of the row.
   The tile promotes the voice to the centre slot; the button promotes it and
   dials in one gesture. */
function SideCard({ voice, onSelect, onCall }: { voice: Voice; onSelect: () => void; onCall: () => void }) {
  return (
    <div
      key={voice.id}
      className="animate-panel-swap relative overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-white shadow-[0_24px_60px_-40px_rgba(15,23,42,0.55)] transition hover:-translate-y-1 hover:shadow-[0_30px_70px_-40px_rgba(220,38,38,0.5)] dark:border-white/10 dark:bg-zinc-900"
    >
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Select the ${voice.name} voice`}
        className="block w-full text-left"
      >
        <div className="h-28 overflow-hidden sm:h-32">
          <VoiceMedia voice={voice} />
        </div>
        <div className="px-4 pb-5 pt-3">
          <h3 className="text-base font-black text-slate-900 dark:text-white">{voice.name}</h3>
          <p className="mt-1 line-clamp-2 pr-11 text-xs leading-5 text-slate-500 dark:text-slate-400">{voice.description}</p>
        </div>
      </button>

      <button
        type="button"
        onClick={onCall}
        aria-label={`Talk to the ${voice.name} agent`}
        className="absolute bottom-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-red-600 text-white shadow-[0_10px_22px_-8px_rgba(220,38,38,0.9)] transition hover:bg-red-700"
      >
        <Mic className="h-4 w-4" />
      </button>
    </div>
  );
}

interface Props {
  isUS?: boolean;
  /* Hands a URL to the vibe builder, which builds an agent from that site and
     dials it in the demo section below. Without it the custom tab can collect
     a URL but has nowhere to send it, so the build button stays disabled. */
  onBuildWebsite?: (url: string) => void;
}

export default function VoicePickerSection({ isUS = true, onBuildWebsite }: Props) {
  const shouldReduce = useShouldReduceAnimations();
  const [tab, setTab] = useState<TabId>("live");
  const [customUrl, setCustomUrl] = useState("");
  const [active, setActive] = useState(DEFAULT_INDEX);
  const [preparing, setPreparing] = useState(false);
  const [showRateLimitModal, setShowRateLimitModal] = useState(false);
  const [showDemoEndedModal, setShowDemoEndedModal] = useState(false);

  const total = VOICES.length;
  const current = VOICES[active];
  const prev = VOICES[(active - 1 + total) % total];
  const next = VOICES[(active + 1) % total];

  const { state, error, connect, disconnect, preWarmAudio, isConnected } = useLiveVoiceConversation({
    scenario: current.scenario,
  });

  /* The hook surfaces the rate limiter as a plain connection error, the same
     way the Try It Now section receives it. */
  useEffect(() => {
    if (error && error.includes("Too many requests")) setShowRateLimitModal(true);
  }, [error]);

  /* Let the promo popup hold its timer, and stop pull-to-refresh, while a call
     is up — the same two signals the Try It Now section raises. */
  useEffect(() => {
    window.dispatchEvent(new Event(isConnected ? "callacy:vibeActive" : "callacy:vibeIdle"));
  }, [isConnected]);

  useEffect(() => {
    window.dispatchEvent(new Event(isConnected ? "callacy:scrollLock" : "callacy:scrollUnlock"));
    /* Braces, not a concise body: dispatchEvent returns a boolean, and an
       effect cleanup has to return nothing. */
    return () => {
      window.dispatchEvent(new Event("callacy:scrollUnlock"));
    };
  }, [isConnected]);

  /* Two-minute cap, counted down for the caller and cut hard at zero. */
  const [secondsLeft, setSecondsLeft] = useState(CALL_LIMIT);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const callTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isConnected) {
      setSecondsLeft(CALL_LIMIT);
      countdownRef.current = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
      callTimerRef.current = setTimeout(() => {
        if (countdownRef.current) {
          clearInterval(countdownRef.current);
          countdownRef.current = null;
        }
        setSecondsLeft(0);
        disconnect();
        setShowDemoEndedModal(true);
        window.dispatchEvent(new Event("callacy:demoLimitReached"));
      }, CALL_LIMIT * 1000);
    } else {
      setSecondsLeft(CALL_LIMIT);
    }

    return () => {
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
        countdownRef.current = null;
      }
      if (callTimerRef.current) {
        clearTimeout(callTimerRef.current);
        callTimerRef.current = null;
      }
    };
  }, [isConnected, disconnect]);

  const startCall = useCallback(() => {
    preWarmAudio();
    setPreparing(true);
    /* The socket and the mic prompt go out together; the hook holds the agent's
       greeting back until permission is actually granted. */
    connect("", null, null);
    setPreparing(false);

    fetch(`${APP_BASE}/api/demo-rate-status`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { callAllowed?: boolean } | null) => {
        if (data?.callAllowed === false) {
          disconnect();
          setShowRateLimitModal(true);
        }
      })
      .catch(() => {});
  }, [connect, disconnect, preWarmAudio]);

  const toggleCall = useCallback(() => {
    if (isConnected) {
      disconnect();
      return;
    }
    startCall();
  }, [disconnect, isConnected, startCall]);

  /* Changing voice mid-call hangs up first: the scenario is fixed when the
     socket opens, so the old agent would otherwise keep talking. */
  const go = useCallback(
    (index: number) => {
      if (isConnected) disconnect();
      setActive(((index % total) + total) % total);
    },
    [disconnect, isConnected, total],
  );

  /* Selecting from a side card and dialling in one gesture. The scenario the
     hook uses comes from `current`, so the call has to wait for the render
     that moves this voice into the centre slot. */
  const pendingCallRef = useRef(false);

  const selectAndCall = useCallback(
    (index: number) => {
      go(index);
      pendingCallRef.current = true;
    },
    [go],
  );

  useEffect(() => {
    if (!pendingCallRef.current) return;
    pendingCallRef.current = false;
    startCall();
  }, [active, startCall]);

  /* Leaving the live tab mid-call hangs up — the call belongs to that tab. */
  const selectTab = useCallback(
    (id: TabId) => {
      if (id !== "live" && isConnected) disconnect();
      setTab(id);
    },
    [disconnect, isConnected],
  );

  const buildFromWebsite = useCallback(
    (event: React.FormEvent) => {
      event.preventDefault();
      const url = customUrl.trim();
      if (!url || !onBuildWebsite) return;
      /* Dismisses the iOS keyboard before the builder takes over the screen. */
      (document.activeElement as HTMLElement | null)?.blur();
      onBuildWebsite(url);
    },
    [customUrl, onBuildWebsite],
  );

  /* The deck walks itself along, and stops the moment it would talk over the
     visitor: on a call, on the custom tab, under the pointer or keyboard focus,
     on a hidden page, or where motion is reduced. `active` is a dependency so
     stepping through by hand restarts the clock rather than cutting it short. */
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const connecting = preparing || state === "connecting";
  /* Dialling or talking: the card drops the photo and the copy and becomes the
     call. An error falls back to the resting face, which carries the message. */
  const callActive = connecting || isConnected;

  useEffect(() => {
    if (shouldReduce || paused || callActive || tab !== "live") return;
    const timer = setInterval(() => setActive((i) => (i + 1) % total), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [shouldReduce, paused, callActive, tab, total, active]);

  const statusText = () => {
    switch (state) {
      case "connecting":
        return "Connecting…";
      case "live":
        return "Listening — go ahead";
      case "speaking":
        return `${current.name} is speaking…`;
      case "error":
        return error || "Something went wrong — try again";
      default:
        return `Tap to talk to ${current.name}`;
    }
  };

  return (
    <section
      id="voices"
      aria-label="Talk to the Callacy AI voices"
      className="relative overflow-hidden px-4 py-12 sm:px-5 sm:py-16 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="absolute -left-32 top-24 -z-10 h-[380px] w-[380px]"
        style={{ background: "radial-gradient(closest-side, rgba(239,68,68,0.10), transparent)" }}
      />
      <div
        aria-hidden="true"
        className="absolute -right-28 bottom-10 -z-10 h-[340px] w-[340px]"
        style={{ background: "radial-gradient(closest-side, rgba(244,63,94,0.10), transparent)" }}
      />

      <div className="mx-auto max-w-7xl">
        <m.div
          {...getAnimation(shouldReduce, fadeInUp)}
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* The eyebrow is a sentence, not a chip: it has to be free to wrap
              on a narrow screen rather than run off the side. */}
          <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium text-red-600 sm:text-sm">
            <span className="call-dot h-2.5 w-2.5 shrink-0 rounded-full bg-red-600 sm:h-3 sm:w-3" />
            Don&rsquo;t Take Our Word For It. Talk to It.
          </span>

          {/* Sized against the viewport rather than stepped through
              breakpoints, so it fills the width it is given at any size and
              never has to be caught by another breakpoint later. */}
          <h2
            className="mt-4 font-bold leading-[1.12] tracking-tight text-balance text-slate-900 dark:text-white"
            style={{ fontSize: "clamp(1.75rem, 7vw, 3.1rem)" }}
          >
            {isUS ? "Try Callacy" : "Try It"} <span className="text-red-600">Right Now</span>
          </h2>

          {/* Capped well short of the heading's measure — a full-width line of
              body copy is unreadable on a wide screen. */}
          <p className="mx-auto mt-4 max-w-7xl text-pretty text-sm leading-6 text-slate-500 sm:text-base sm:leading-7 lg:text-[15px] lg:leading-8 dark:text-slate-300">
            {isUS
              ? "People want a real voice on the other end. So do their customers. Pick a scenario below, and Callacy will run a real call with you, start to finish. No sign-up, no card, no waiting room."
              : "Pick an industry, tap the mic, and have a real conversation. No sign-up, no card, no waiting. Just hear how Callacy sounds before you commit to anything."}
          </p>
        </m.div>

        {/* Console-style switch: a slim bezel over a faint grid, mono labels in
            caps, and the live tab lit with the same sweep the CTAs wear. */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label="How to try Callacy"
            className="relative flex flex-wrap items-center justify-center gap-1 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-1 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.45)] sm:flex-nowrap dark:border-white/10 dark:bg-white/[0.04]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(rgb(15 23 42 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(15 23 42 / 0.05) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            />

            {TABS.map(({ id, label, icon: Icon }) => {
              const selected = tab === id;

              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => selectTab(id)}
                  className={`group relative flex items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-xl px-3.5 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] transition sm:px-5 sm:text-[11px] ${
                    selected
                      ? "bg-gradient-to-r from-red-600 to-red-700 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.18),0_10px_24px_-12px_rgba(220,38,38,0.95)]"
                      : "text-slate-400 hover:bg-white hover:text-slate-600 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-200"
                  }`}
                >
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="_btn-shimmer pointer-events-none absolute left-0 top-0 h-full w-1/3"
                      style={{
                        background:
                          "linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.4) 50%,transparent 100%)",
                        transform: "skewX(-20deg)",
                      }}
                    />
                  )}

                  <span
                    className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-md transition ${
                      selected
                        ? "bg-white/20 text-white"
                        : "bg-slate-200/70 text-slate-500 group-hover:text-red-600 dark:bg-white/10 dark:text-slate-300"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>

                  <span className="relative z-10">{label}</span>

                  {selected && (
                    <span aria-hidden="true" className="call-dot relative z-10 h-1.5 w-1.5 rounded-full bg-white" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {tab === "live" ? (
          <>
            {/* Three columns: the neighbour before, the selected voice, the
                neighbour after. Below lg the flanking cards drop away and the
                featured card carries the section on its own. */}
            <div
              className="relative mt-12 sm:px-12"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={() => setPaused(false)}
            >
              <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,2.1fr)_minmax(0,0.82fr)] lg:gap-6">
                <div className="hidden lg:block">
                  <SideCard voice={prev} onSelect={() => go(active - 1)} onCall={() => selectAndCall(active - 1)} />
                </div>

                {/* The featured card. Two faces: at rest, one full-bleed photo
                    with a wash blurred over its left half and a call bar at the
                    foot; once dialling, the photo and copy give way to the call
                    itself — hang-up button, status, clock, nothing else. */}
                <div>
                  <div className="relative min-h-[17rem] overflow-hidden rounded-[2rem] border border-red-100 bg-white shadow-[0_36px_90px_-36px_rgba(220,38,38,0.55)] sm:min-h-[20rem] dark:border-white/10 dark:bg-zinc-900">
                    {callActive ? (
                      <div className="relative flex min-h-[17rem] flex-col items-center justify-center gap-5 bg-gradient-to-br from-red-50 via-white to-rose-50 px-6 py-10 sm:min-h-[20rem] dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900">
                        <div className="relative">
                          {isConnected && (
                            <span
                              aria-hidden="true"
                              className="absolute -inset-2 animate-ping rounded-full bg-red-600/25"
                            />
                          )}
                          <button
                            type="button"
                            onClick={toggleCall}
                            disabled={connecting}
                            data-testid="button-voice-call"
                            aria-label={`End the call with the ${current.name} agent`}
                            className={`relative grid h-20 w-20 place-items-center rounded-full text-white shadow-[0_18px_40px_-14px_rgba(220,38,38,0.95)] transition ${
                              connecting ? "cursor-wait bg-red-600/70" : "bg-red-600 hover:bg-red-700"
                            }`}
                          >
                            {connecting ? (
                              <Loader2 className="h-8 w-8 animate-spin" />
                            ) : (
                              <PhoneOff className="h-8 w-8" />
                            )}
                          </button>
                        </div>

                        <p className="text-center text-sm font-bold text-slate-600 dark:text-slate-300">{statusText()}</p>

                        {isConnected && (
                          <div
                            className={`text-4xl font-black tabular-nums ${
                              secondsLeft <= 30 ? "text-red-600" : "text-slate-900 dark:text-white"
                            }`}
                          >
                            {formatTime(secondsLeft)}
                          </div>
                        )}
                      </div>
                    ) : (
                      <>
                        <div key={current.id} className="animate-panel-swap absolute inset-0">
                          <VoiceMedia voice={current} />
                        </div>

                        {/* Two layers do the wash: a gradient for contrast under the
                            copy, and a masked backdrop blur so the photo softens
                            behind the text and stays sharp from the middle out. Both
                            are inline gradients — the fades need stop positions, and
                            they have to clear the photo well before halfway so the
                            subject is never washed over. One layer per theme, because
                            an inline style cannot carry a dark variant. */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 dark:hidden"
                          style={{
                            backgroundImage:
                              "linear-gradient(to right, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.92) 30%, rgba(255,255,255,0.5) 48%, rgba(255,255,255,0) 64%)",
                          }}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 hidden dark:block"
                          style={{
                            backgroundImage:
                              "linear-gradient(to right, rgba(9,9,11,0.95) 0%, rgba(9,9,11,0.88) 30%, rgba(9,9,11,0.45) 48%, rgba(9,9,11,0) 64%)",
                          }}
                        />
                        {/* Phones crop the photo down to a sliver, so the copy would
                            otherwise sit on top of the subject. A light scrim there
                            only — desktop keeps the photo untouched. */}
                        <div aria-hidden="true" className="absolute inset-0 bg-white/35 sm:hidden dark:bg-black/40" />

                        <div
                      key={`${current.id}-copy`}
                      className="animate-panel-swap relative z-10 flex min-h-[17rem] flex-col px-5 pb-6 pt-5 sm:min-h-[20rem] sm:px-6"
                    >
                          <div className="flex items-start justify-start">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-red-600 shadow-sm dark:bg-black/70">
                              <span className="call-dot h-1.5 w-1.5 rounded-full bg-red-600" />
                              Live Preview
                            </span>
                          </div>

                          <h3 className="mt-3 text-xl font-black text-slate-900 sm:text-2xl lg:text-3xl dark:text-white">
                            {current.name}
                          </h3>
                          <span className="mt-3 inline-flex self-start rounded-full border border-red-200 bg-red-50/90 px-3 py-1 text-xs font-bold text-red-600 dark:border-white/10 dark:bg-white/10">
                            {current.badge}
                          </span>
                          <p className="mt-3 line-clamp-2 max-w-[17rem] text-sm font-medium leading-6 text-slate-600 dark:text-slate-300">
                            {current.description}
                          </p>

                          {/* The resting call bar: the button to dial and what
                              tapping it does. Sits with the copy rather than
                              against the bottom edge, and only as wide as the two
                              of them need, so the photo keeps the rest of the card. */}
                          <div className="mt-5 flex w-fit max-w-full items-center gap-2.5 rounded-2xl bg-white/95 p-2 pr-4 sm:gap-3 sm:p-2.5 sm:pr-5 shadow-[0_20px_45px_-20px_rgba(15,23,42,0.55)] dark:bg-zinc-800/95">
                            <button
                              type="button"
                              onPointerDown={preWarmAudio}
                              onClick={toggleCall}
                              data-testid="button-voice-call"
                              aria-label={`Call the ${current.name} agent`}
                              className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-white shadow-[0_12px_26px_-10px_rgba(220,38,38,0.95)] transition sm:h-11 sm:w-11 ${
                                state === "error" ? "bg-red-700 hover:bg-red-800" : "bg-red-600 hover:bg-red-700"
                              }`}
                            >
                              {state === "error" ? <AlertCircle className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                            </button>

                            <span
                              className={`min-w-0 truncate text-xs font-semibold ${
                                state === "error" ? "text-red-600" : "text-slate-500 dark:text-slate-400"
                              }`}
                            >
                              {statusText()}
                            </span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="hidden lg:block">
                  <SideCard voice={next} onSelect={() => go(active + 1)} onCall={() => selectAndCall(active + 1)} />
                </div>
              </div>

              <button
                type="button"
                onClick={() => go(active - 1)}
                aria-label="Previous voice"
                className="absolute left-0 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 sm:grid place-items-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-red-300 hover:text-red-600 dark:border-white/10 dark:bg-white/10 dark:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(active + 1)}
                aria-label="Next voice"
                className="absolute right-0 top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 sm:grid place-items-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-red-300 hover:text-red-600 dark:border-white/10 dark:bg-white/10 dark:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => go(active - 1)}
                aria-label="Previous voice"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-red-300 hover:text-red-600 sm:hidden dark:border-white/10 dark:bg-white/10 dark:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                {VOICES.map((voice, i) => (
                  <button
                    key={voice.id}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show the ${voice.name} voice`}
                    aria-current={i === active}
                    className={`h-1.5 rounded-full transition-all ${
                      i === active ? "w-6 bg-red-600" : "w-1.5 bg-slate-300 dark:bg-white/20"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => go(active + 1)}
                aria-label="Next voice"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-red-300 hover:text-red-600 sm:hidden dark:border-white/10 dark:bg-white/10 dark:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </>
        ) : (
          /* The other way in: hand over a website and the vibe builder puts an
             agent behind it, which the demo section below then dials. */
          <div className="mx-auto mt-12 max-w-2xl rounded-[2rem] border border-red-100 bg-white p-6 shadow-[0_36px_90px_-36px_rgba(220,38,38,0.35)] sm:p-8 dark:border-white/10 dark:bg-zinc-900">
            <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600 dark:bg-white/10">
              <Globe className="h-3.5 w-3.5" />
              Your Business
            </span>

            <h3 className="mt-4 text-2xl font-black text-slate-900 dark:text-white">
              Build an agent from your website
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              {isUS
                ? "Get a personalized agent built around your business in under three minutes."
                : "Drop in your URL and Callacy builds a personalized agent around what you actually do. Live in under three minutes."}
            </p>

            <form onSubmit={buildFromWebsite} className="mt-5 flex flex-col gap-3 sm:flex-row">
              {/* The wrapper is what shrinks — a bare input resists min-w-0 on
                  iOS Safari and pushes the button off the row. */}
              <div className="min-w-0 flex-1 overflow-hidden">
                <input
                  type="url"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="https://yourbusiness.com"
                  aria-label="Your website address"
                  data-testid="input-custom-website"
                  /* 16px keeps iOS from zooming the page on focus. */
                  style={{ fontSize: "16px" }}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 transition-colors placeholder:text-slate-400 focus:border-red-400 focus:outline-none dark:border-white/10 dark:bg-white/[0.06] dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={!customUrl.trim() || !onBuildWebsite}
                data-testid="button-build-agent"
                style={{ touchAction: "manipulation" }}
                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(220,38,38,0.95)] transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Sparkles className="h-4 w-4" />
                Build My Agent
              </button>
            </form>

            <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
              No sign-up and no card — we read the site, build the agent, and put you straight on a call with it.
            </p>
          </div>
        )}
      </div>

      {showRateLimitModal && <DemoSignupModal isRateLimit onClose={() => setShowRateLimitModal(false)} />}

      {showDemoEndedModal && (
        <DemoSignupModal agentName={current.name} isRateLimit onClose={() => setShowDemoEndedModal(false)} />
      )}
    </section>
  );
}
