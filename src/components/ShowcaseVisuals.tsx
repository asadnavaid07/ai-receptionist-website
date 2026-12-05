/* ---------------------------------------------------------------------------
   Sculptural, non-card motion graphics for the 6-tab ServiceShowcase.
   Built around organic geometry — radial constellations, curved journey arcs,
   sweeping conic radar scopes, circular clock-dials, orbital CRM rings,
   animated SVG donut charts, and kinetic pillar waves — so every single tab
   delivers a distinct, airy visual experience matching PhoneAnsweringVisual.
--------------------------------------------------------------------------- */
import type { CSSProperties } from 'react'
import type { LucideIcon } from 'lucide-react'
import type { IconType } from 'react-icons'
import { FaInstagram, FaWhatsapp } from 'react-icons/fa6'
import {
  BadgeCheck,
  CalendarCheck,
  CheckCheck,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Globe,
  Lock,
  Mail,
  MessageSquareText,
  PhoneCall,
  ReceiptText,
  ScanLine,
  Search,
  Send,
  Sparkles,
  TrendingUp,
  UserCheck,
} from 'lucide-react'

/* ============================================================================
   TAB 1 (LEFT) — AI FRONT OFFICE: FLOATING OMNICHANNEL DIALOGUE CASCADE
   Completely distinct silhouette from the radial Voice Orb on the right:
   a horizontal channel switcher bar synced with a clean, airy floating
   message exchange (Customer Incoming -> Callacy Instant Auto-Reply ->
   Action Confirmed) cycling smoothly across SMS, Email, WhatsApp & Social.
   Zero radial hub, zero browser chrome, 100% brand-red & white palette.
   ============================================================================ */

export function FrontOfficeChannelsVisual() {
  const threads: {
    id: string
    label: string
    Icon: IconType | LucideIcon
    sender: string
    channelTag: string
    incoming: string
    reply: string
    speed: string
    action: string
    delay: string
  }[] = [
    {
      id: 'sms',
      label: 'SMS',
      Icon: MessageSquareText,
      sender: 'Mia Thompson',
      channelTag: 'SMS Text',
      incoming: 'Hi, can a plumber come out around 2pm today?',
      reply: 'Yes, 2:00 PM is open. I’ve booked it and sent your confirmation.',
      speed: '1.1s',
      action: 'Booked · Calendar & CRM synced',
      delay: '0s',
    },
    {
      id: 'email',
      label: 'Email',
      Icon: Mail,
      sender: 'Daniel Brooks',
      channelTag: 'Email Enquiry',
      incoming: 'Could you send a quote for replacing a hot water unit?',
      reply: 'Just emailed itemized Quote #Q-208 ($448) with tomorrow’s slots.',
      speed: '1.4s',
      action: 'Quote #Q-208 sent · Follow-up scheduled',
      delay: '3s',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      Icon: FaWhatsapp,
      sender: 'Priya Patel',
      channelTag: 'WhatsApp',
      incoming: 'Do you service Northside for urgent leaks after hours?',
      reply: 'Yes, we offer 24/7 same day dispatch. Want me to lock in 10:30 AM?',
      speed: '0.9s',
      action: 'Lead qualified · Priority slot held',
      delay: '6s',
    },
    {
      id: 'social',
      label: 'Social & Chat',
      Icon: FaInstagram,
      sender: 'Luke Chen',
      channelTag: 'Instagram DM',
      incoming: 'Saw your post! What is your standard callout fee?',
      reply: '$90 flat callout, waived if you go ahead. Ready to book a time?',
      speed: '1.0s',
      action: 'DM answered · Lead captured in CRM',
      delay: '9s',
    },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-[26.5rem] flex-col items-center gap-5 px-1 py-2">
      {/* Bright luminous backdrop aura behind the floating dialogue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-8 bottom-8 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_85%_75%_at_50%_45%,rgba(255,255,255,0.95),rgba(254,226,226,0.38)_58%,transparent_100%)] blur-xl dark:bg-[radial-gradient(ellipse_85%_75%_at_50%_45%,rgba(239,35,60,0.18),transparent_72%)]"
      />

      {/* Top Channel Switcher Strip — brighter white pill bar & vibrant red active highlight */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-rose-200/70 bg-white p-1.5 shadow-[0_14px_36px_-14px_rgba(220,38,38,0.2)] dark:border-white/15 dark:bg-zinc-950">
        {threads.map(({ id, label, Icon, delay }) => (
          <div
            key={id}
            className="relative flex items-center gap-1.5 overflow-hidden rounded-full px-3 py-1.5 text-[0.6875rem] font-black text-slate-600 dark:text-white/70"
          >
            {/* Active bright crimson highlight layer */}
            <span
              aria-hidden="true"
              className="animate-msg-pill-active absolute inset-0 rounded-full bg-gradient-to-r from-[#EF233C] to-viz shadow-[0_8px_20px_-6px_rgba(239,35,60,0.65)]"
              style={{ '--msg-delay': delay } as CSSProperties}
            />
            <span className="relative z-10 flex items-center gap-1.5">
              <Icon className="h-3.5 w-3.5 shrink-0 text-[#E11D48]" aria-hidden="true" />
              <span className="whitespace-nowrap">{label}</span>
            </span>
            {/* Crisp white text overlay while active */}
            <span
              aria-hidden="true"
              className="animate-msg-pill-active pointer-events-none absolute inset-0 z-20 flex items-center justify-center gap-1.5 text-white"
              style={{ '--msg-delay': delay } as CSSProperties}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="whitespace-nowrap">{label}</span>
            </span>
          </div>
        ))}
      </div>

      {/* Floating Dialogue Stage — single fixed grid cell so height never shifts */}
      <div className="relative grid w-full min-h-[16.75rem] items-center">
        {/* Crisp luminous vertical timeline thread */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 top-4 w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#EF233C]/35 via-viz/25 to-emerald-500/35"
        />

        {threads.map(({ id, Icon, sender, channelTag, incoming, reply, speed, action, delay }) => (
          <div key={id} className="col-start-1 row-start-1 flex w-full flex-col gap-3.5">
            {/* Bubble 1: Incoming Customer Message (Bright crisp white card) */}
            <div
              className="animate-msg-in self-start max-w-[89%] rounded-2xl rounded-tl-sm border border-rose-100 bg-white px-4 py-3 shadow-[0_20px_44px_-16px_rgba(220,38,38,0.16)] ring-1 ring-white dark:border-white/15 dark:bg-zinc-950 dark:ring-white/5"
              style={{ '--msg-delay': delay } as CSSProperties}
            >
              <div className="mb-1.5 flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-rose-500/15 text-[#E11D48]">
                  <Icon className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="text-xs font-black text-slate-900 dark:text-white">{sender}</span>
                <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[0.5625rem] font-extrabold text-[#E11D48] dark:bg-white/10 dark:text-rose-300">
                  {channelTag}
                </span>
              </div>
              <p className="text-xs font-semibold leading-relaxed text-slate-700 sm:text-[0.8125rem] dark:text-white/85">
                {incoming}
              </p>
            </div>

            {/* Bubble 2: Callacy Instant Auto-Reply (Bright luminous crimson gradient) */}
            <div
              className="animate-msg-out self-end max-w-[89%] rounded-2xl rounded-tr-sm bg-gradient-to-br from-[#EF233C] via-[#DC2626] to-[#B91C1C] px-4 py-3 text-white shadow-[0_22px_48px_-14px_rgba(239,35,60,0.6)] ring-1 ring-inset ring-white/25"
              style={{ '--msg-delay': delay } as CSSProperties}
            >
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-[0.625rem] font-black uppercase tracking-wider text-white">
                  <Sparkles className="h-3 w-3" />
                  Callacy AI
                </span>
                <span className="flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[0.5625rem] font-extrabold text-white">
                  <CheckCheck className="h-3 w-3" />
                  {speed}
                </span>
              </div>
              <p className="text-xs font-semibold leading-relaxed text-white sm:text-[0.8125rem]">
                {reply}
              </p>
            </div>

            {/* Action Outcome Chip (Bright emerald confirmation) */}
            <div
              className="animate-msg-action mx-auto flex w-fit items-center gap-2 rounded-full border border-emerald-400/40 bg-white px-4 py-1.5 shadow-[0_14px_32px_-12px_rgba(16,185,129,0.4)] dark:bg-zinc-950"
              style={{ '--msg-delay': delay } as CSSProperties}
            >
              <span className="grid h-4 w-4 place-items-center rounded-full bg-emerald-500 text-white">
                <CheckCircle2 className="h-3 w-3 shrink-0" />
              </span>
              <span className="text-[0.6875rem] font-black text-slate-900 dark:text-white">{action}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Summary Pill (crisp, bright, high-contrast) */}
      <div className="flex items-center gap-2 rounded-full border border-rose-200/70 bg-white px-4 py-2 shadow-[0_16px_36px_-14px_rgba(220,38,38,0.2)] dark:border-white/15 dark:bg-zinc-950">
        <BadgeCheck className="h-4 w-4 text-emerald-500" />
        <span className="text-xs font-black text-slate-900 sm:text-sm dark:text-white">
          Every message &amp; DM answered 24/7
        </span>
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 2 (LEFT) — WEBSITE & SEO: 3-NODE CURVED JOURNEY ARC
   Refined, softer color palette (crisp white + muted rose/sage tints instead
   of harsh saturated fills) while keeping the exact 3-step sequential flow:
   01 Buy Domain -> 02 Build Website -> 03 Go Live.
   ============================================================================ */

export function WebsiteJourneyVisual() {
  const milestones: {
    step: string
    title: string
    sub: string
    statusTitle: string
    statusDetail: string
    statusTag: string
    Icon: LucideIcon
    iconChip: string
    halo: string
    tagTone: string
    x: number
    y: number
    delay: string
  }[] = [
    {
      step: '01',
      title: 'Buy Domain',
      sub: 'rapidfix.com · SSL',
      statusTitle: 'Step 1 · Buy Domain',
      statusDetail: 'rapidfix.com claimed with instant SSL & DNS',
      statusTag: 'Connected',
      Icon: Lock,
      iconChip: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-500/25',
      halo: 'ring-rose-300/60 dark:ring-rose-500/35',
      tagTone: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
      x: 16,
      y: 54,
      delay: '0s',
    },
    {
      step: '02',
      title: 'Build Website',
      sub: 'AI layout & copy',
      statusTitle: 'Step 2 · Build Website',
      statusDetail: 'Mobile-first pages, copy & AI booking generated',
      statusTag: 'Built in 5m',
      Icon: Sparkles,
      iconChip: 'bg-rose-100/80 text-rose-700 ring-1 ring-rose-200/90 dark:bg-viz/20 dark:text-rose-300 dark:ring-viz/30',
      halo: 'ring-rose-300/60 dark:ring-viz/35',
      tagTone: 'bg-rose-50 text-rose-700 dark:bg-viz/20 dark:text-rose-300',
      x: 50,
      y: 26,
      delay: '3s',
    },
    {
      step: '03',
      title: 'Go Live',
      sub: '99/100 speed',
      statusTitle: 'Step 3 · Go Live',
      statusDetail: 'Published worldwide and ready to rank on Google',
      statusTag: 'Live Now',
      Icon: Globe,
      iconChip: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-500/25',
      halo: 'ring-emerald-300/60 dark:ring-emerald-500/35',
      tagTone: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
      x: 84,
      y: 54,
      delay: '6s',
    },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-[26rem] flex-col items-center gap-4 px-1 py-2">
      {/* Gentle soft backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-8 bottom-8 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,rgba(255,255,255,0.88),rgba(254,226,226,0.22)_60%,transparent_100%)] blur-xl dark:bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,rgba(220,38,38,0.10),transparent_72%)]"
      />

      {/* Top domain bar — soft, balanced contrast */}
      <div className="flex items-center gap-2.5 rounded-full border border-zinc-200/80 bg-white px-4 py-2 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-zinc-950">
        <Lock className="h-3.5 w-3.5 text-emerald-600/85 dark:text-emerald-400" />
        <span className="text-xs font-extrabold text-slate-800 dark:text-white">https://rapidfix.com</span>
        <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[0.5625rem] font-bold text-rose-700 dark:bg-viz/15 dark:text-rose-300">
          5 min launch
        </span>
      </div>

      {/* Exact 16:9 stage matching viewBox 320x180 1:1 */}
      <div className="relative aspect-[16/9] w-full">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 320 180"
          fill="none"
          aria-hidden="true"
        >
          {/* Subtle dashed guide path */}
          <path
            d="M 51.2 97.2 C 84 46.8, 122 46.8, 160 46.8 C 198 46.8, 236 46.8, 268.8 97.2"
            stroke="rgb(185 28 28 / 0.16)"
            strokeWidth="2"
            strokeDasharray="4 5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Segment 1: Buy Domain -> Build Website (softened rose) */}
          <path
            d="M 51.2 97.2 C 84 46.8, 122 46.8, 160 46.8"
            pathLength={1}
            stroke="rgb(225 29 72 / 0.65)"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="animate-journey-arc-1"
          />

          {/* Segment 2: Build Website -> Go Live (softened sage/emerald) */}
          <path
            d="M 160 46.8 C 198 46.8, 236 46.8, 268.8 97.2"
            pathLength={1}
            stroke="rgb(16 185 129 / 0.65)"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="animate-journey-arc-2"
          />
        </svg>

        {/* 3 Soft, Refined Circular Milestone Medallions */}
        {milestones.map(({ step, title, sub, Icon, iconChip, halo, x, y, delay }) => (
          <div
            key={step}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <div
              className="animate-journey-lift relative grid h-14 w-14 place-items-center sm:h-[4.25rem] sm:w-[4.25rem]"
              style={{ '--j-delay': delay } as CSSProperties}
            >
              <span
                aria-hidden="true"
                className={`animate-journey-ring pointer-events-none absolute inset-0 rounded-full ring-[3px] ${halo}`}
                style={{ '--j-delay': delay } as CSSProperties}
              />
              <div className="relative grid h-full w-full place-items-center rounded-full bg-white p-1.5 shadow-[0_14px_30px_-14px_rgba(15,23,42,0.22)] ring-1 ring-zinc-200/80 dark:bg-zinc-950 dark:ring-white/15">
                <span className={`grid h-full w-full place-items-center rounded-full ${iconChip}`}>
                  <Icon className="h-5 w-5 sm:h-[1.35rem] sm:w-[1.35rem]" />
                </span>
              </div>
              <span className="absolute -right-1.5 -top-1 rounded-full border border-zinc-200/90 bg-white px-1.5 py-0.5 text-[0.5rem] font-extrabold text-slate-600 shadow-sm dark:border-white/15 dark:bg-zinc-900 dark:text-white/80">
                {step}
              </span>
            </div>

            <div className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-center">
              <span className="block text-xs font-extrabold text-slate-800 sm:text-[0.8125rem] dark:text-white">{title}</span>
              <span className="block text-[0.5625rem] font-semibold text-slate-500 sm:text-[0.625rem] dark:text-white/55">
                {sub}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Synced Live Step Card (cycles smoothly 01 -> 02 -> 03) */}
      <div className="mt-2 grid w-full">
        {milestones.map(({ step, statusTitle, statusDetail, statusTag, Icon, iconChip, tagTone, delay }) => (
          <div
            key={step}
            className="animate-journey-step col-start-1 row-start-1 flex w-full min-w-0 items-center gap-3 rounded-2xl border border-zinc-200/75 bg-white px-4 py-3 shadow-[0_12px_30px_-16px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-zinc-950"
            style={{ '--j-delay': delay } as CSSProperties}
          >
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${iconChip}`}>
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs font-extrabold text-slate-800 dark:text-white">{statusTitle}</span>
                <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[0.5625rem] font-bold ${tagTone}`}>
                  <CheckCircle2 className="h-3 w-3" />
                  {statusTag}
                </span>
              </div>
              <p className="truncate text-[0.6875rem] font-medium text-slate-500 dark:text-white/60">{statusDetail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 2 (RIGHT) — WEBSITE & SEO: 3-SCENE STORY (BUILT -> PUBLISHED -> RANKING)
   Plays 3 clean, distinct visual scenes one at a time (4s each in a 12s loop)
   so any viewer understands immediately in 1 second:
   Scene 1 (Built):     AI writes & optimizes your SEO page + keywords.
   Scene 2 (Published): Page publishes live & indexes directly onto Google.
   Scene 3 (Ranking):   Google Search opens — Your Business rises to #1 on top.
   ============================================================================ */

export function SeoRankingVisual() {
  const stages = [
    { num: '1', label: 'Built', Icon: Sparkles, anim: 'seostep-1' },
    { num: '2', label: 'Published', Icon: Globe, anim: 'seostep-2' },
    { num: '3', label: 'Ranking #1', Icon: TrendingUp, anim: 'seostep-3' },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-[26rem] flex-col items-center gap-4 px-1 py-2">
      {/* Gentle soft backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-8 bottom-8 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,rgba(255,255,255,0.88),rgba(254,226,226,0.22)_60%,transparent_100%)] blur-xl dark:bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,rgba(220,38,38,0.10),transparent_72%)]"
      />

      {/* Top 3-Step Sequential Bar: 1. Built -> 2. Published -> 3. Ranking #1 */}
      <div className="flex w-full items-center justify-between gap-1.5 rounded-full border border-zinc-200/80 bg-white px-2.5 py-1.5 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.16)] dark:border-white/10 dark:bg-zinc-950">
        {stages.map(({ num, label, Icon, anim }, i) => (
          <div key={num} className="flex items-center gap-1.5">
            <span
              className={`${anim} inline-flex items-center gap-1.5 rounded-full border border-rose-200/70 bg-rose-50/80 px-2.5 py-1 text-[0.625rem] font-extrabold text-slate-800 dark:border-white/10 dark:bg-white/[0.06] dark:text-white`}
            >
              <Icon className="h-3 w-3 shrink-0 text-rose-600 dark:text-rose-400" />
              <span className="whitespace-nowrap">{num}. {label}</span>
            </span>
            {i < stages.length - 1 && (
              <span className="text-[0.625rem] font-bold text-slate-300 dark:text-white/25">→</span>
            )}
          </div>
        ))}
      </div>

      {/* Single Clean Center Stage: 3 Distinct Scenes Playing One at a Time */}
      <div className="relative grid min-h-[15.25rem] w-full items-center">
        {/* ── SCENE 1 (0s–4s): BUILT — AI writes & optimizes your SEO page ── */}
        <div className="seoslide-1 col-start-1 row-start-1 flex w-full flex-col gap-3 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-[0_16px_38px_-18px_rgba(15,23,42,0.2)] dark:border-white/10 dark:bg-zinc-950">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-700 ring-1 ring-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <span className="block truncate text-xs font-extrabold text-slate-800 dark:text-white">
                AI Writing Your SEO Page…
              </span>
              <span className="block truncate text-[0.625rem] font-semibold text-slate-500 dark:text-white/55">
                24/7 Emergency Plumber, Northside
              </span>
            </div>
            <span className="shrink-0 rounded-full bg-rose-50 px-2 py-0.5 text-[0.5625rem] font-bold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
              Step 1
            </span>
          </div>

          {/* Animated writing bars showing content being built */}
          <div className="space-y-2 rounded-xl bg-zinc-50/90 p-3 dark:bg-white/[0.04]">
            {[
              { w: 'w-full', delay: '0s' },
              { w: 'w-5/6', delay: '0.25s' },
              { w: 'w-2/3', delay: '0.5s' },
            ].map(({ w, delay }, idx) => (
              <span key={idx} className={`block h-2 ${w} overflow-hidden rounded-full bg-zinc-200/70 dark:bg-white/10`}>
                <span
                  className="seo-write-bar block h-full w-full rounded-full bg-rose-400/70 dark:bg-rose-400/60"
                  style={{ '--row-delay': delay } as CSSProperties}
                />
              </span>
            ))}
          </div>

          {/* Auto-added SEO keywords & schema */}
          <div className="flex flex-wrap gap-1.5">
            {['Local Keywords ✓', 'FAQ Schema ✓', 'Fast Mobile Page ✓'].map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 text-[0.5625rem] font-bold text-slate-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-white/80"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* ── SCENE 2 (4s–8s): PUBLISHED — Pushed live to your site & Google ── */}
        <div className="seoslide-2 col-start-1 row-start-1 flex w-full flex-col gap-3.5 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-[0_16px_38px_-18px_rgba(15,23,42,0.2)] dark:border-white/10 dark:bg-zinc-950">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-slate-800 dark:text-white">
              Auto-Published &amp; Sent to Google
            </span>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[0.5625rem] font-bold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
              Step 2
            </span>
          </div>

          {/* Visual handoff: Your Page ---> Live on Google */}
          <div className="flex items-center justify-between gap-2 rounded-xl bg-zinc-50/90 px-3.5 py-4 dark:bg-white/[0.04]">
            <div className="flex flex-col items-center gap-1 text-center">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-rose-700 shadow-sm ring-1 ring-rose-200/80 dark:bg-zinc-900 dark:text-rose-300">
                <Globe className="h-5 w-5" />
              </span>
              <span className="text-[0.5625rem] font-extrabold text-slate-700 dark:text-white">rapidfix.com</span>
            </div>

            {/* Animated pulse bridge */}
            <div className="relative mx-1 flex flex-1 flex-col items-center gap-1">
              <span className="text-[0.5rem] font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                Publishing…
              </span>
              <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-rose-100 dark:bg-white/10">
                <span className="leadscene-pulse absolute inset-y-0 left-0 w-10 rounded-full bg-gradient-to-r from-transparent via-rose-500 to-transparent" />
              </div>
            </div>

            <div className="flex flex-col items-center gap-1 text-center">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 shadow-sm ring-1 ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300">
                <Search className="h-5 w-5" />
              </span>
              <span className="text-[0.5625rem] font-extrabold text-emerald-700 dark:text-emerald-400">Google Live</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[0.625rem] font-bold text-slate-600 dark:text-white/70">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              Indexed by Google
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              Maps &amp; Sitemap Synced
            </span>
          </div>
        </div>

        {/* ── SCENE 3 (8s–12s): RANKING #1 — Your site takes #1 on Google ── */}
        <div className="seoslide-3 col-start-1 row-start-1 flex w-full flex-col gap-2.5 rounded-2xl border border-zinc-200/80 bg-white p-3.5 shadow-[0_16px_38px_-18px_rgba(15,23,42,0.2)] dark:border-white/10 dark:bg-zinc-950">
          {/* Google Search Bar */}
          <div className="flex items-center gap-2 rounded-full border border-zinc-200/80 bg-zinc-50/80 px-3 py-1.5 dark:border-white/10 dark:bg-white/[0.05]">
            <Search className="h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
            <span className="min-w-0 flex-1 truncate text-[0.6875rem] font-bold text-slate-700 dark:text-white/85">
              emergency plumber near me
            </span>
            <span className="text-[0.5625rem] font-bold text-slate-400">Google</span>
          </div>

          {/* Clean Top-to-Bottom Search Results: #1 ALWAYS on top! */}
          <div className="space-y-1.5">
            {/* #1 — Your Business rising smoothly into the top spot */}
            <div className="seo-rank-rise flex items-center gap-2.5 rounded-xl border border-rose-300/80 bg-rose-50/40 px-3 py-2 shadow-sm dark:border-rose-500/35 dark:bg-rose-500/10">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-rose-600 font-display text-[0.6875rem] font-black text-white">
                #1
              </span>
              <div className="min-w-0 flex-1">
                <span className="block truncate text-xs font-extrabold text-slate-900 dark:text-white">
                  rapidfix.com · Your Business
                </span>
                <span className="block truncate text-[0.5625rem] font-semibold text-emerald-700 dark:text-emerald-400">
                  ★★★★★ 4.9 · 24/7 Local Plumbing
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.5625rem] font-bold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300">
                <TrendingUp className="h-2.5 w-2.5" />
                Top #1
              </span>
            </div>

            {/* #2 — Competitor below */}
            <div className="flex items-center gap-2.5 rounded-xl border border-zinc-100 bg-zinc-50/70 px-3 py-1.5 opacity-65 dark:border-white/5 dark:bg-white/[0.03]">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-zinc-200/80 text-[0.5625rem] font-bold text-slate-500 dark:bg-white/10 dark:text-white/50">
                #2
              </span>
              <span className="min-w-0 flex-1 truncate text-[0.6875rem] font-semibold text-slate-500 dark:text-white/50">
                competitorplumbing.com
              </span>
            </div>

            {/* #3 — Directory below */}
            <div className="flex items-center gap-2.5 rounded-xl border border-zinc-100 bg-zinc-50/50 px-3 py-1.5 opacity-50 dark:border-white/5 dark:bg-white/[0.02]">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-zinc-200/70 text-[0.5625rem] font-bold text-slate-400 dark:bg-white/10 dark:text-white/40">
                #3
              </span>
              <span className="min-w-0 flex-1 truncate text-[0.6875rem] font-semibold text-slate-400 dark:text-white/45">
                localtradesdirectory.com
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Bottom Outcome Pill */}
      <div className="flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-4 py-2 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.16)] dark:border-white/10 dark:bg-zinc-950">
        <BadgeCheck className="h-4 w-4 text-emerald-500" />
        <span className="text-xs font-extrabold text-slate-800 dark:text-white">
          Built → Published → Ranking #1 on Google
        </span>
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 3 (RIGHT) — LEADS & SOCIAL: ROTATING CONIC-GRADIENT RADAR SCOPE
   True circular sweeping radar dish with concentric rings, rotating sweep beam,
   and 3 pinging lead blips around the perimeter! Zero stacked cards!
   ============================================================================ */

export function LeadGenOutreachVisual() {
  const blips = [
    { label: 'Apex Strata · Booked', x: '20%', y: '24%', delay: '0s', Icon: PhoneCall },
    { label: 'Northside Co · Qualified', x: '80%', y: '34%', delay: '0.8s', Icon: MessageSquareText },
    { label: 'Bayside Group · Replied', x: '26%', y: '78%', delay: '1.6s', Icon: Mail },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col items-center py-2">
      {/* Circular Radar Scope */}
      <div className="relative grid h-[19rem] w-[19rem] place-items-center">
        {/* Concentric radar rings */}
        <span className="absolute inset-0 rounded-full border border-viz/20 bg-viz/[0.03]" />
        <span className="absolute inset-7 rounded-full border border-dashed border-viz/25" />
        <span className="absolute inset-16 rounded-full border border-viz/20 bg-viz/[0.04]" />
        <span className="absolute inset-[5.75rem] rounded-full border border-viz/15" />

        {/* Crosshair axes */}
        <span className="pointer-events-none absolute inset-x-4 top-1/2 h-px bg-viz/10" />
        <span className="pointer-events-none absolute inset-y-4 left-1/2 w-px bg-viz/10" />

        {/* Rotating Conic Radar Sweep Arm */}
        <div
          className="animate-radar-sweep pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(220,38,38,0.34) 0deg, rgba(220,38,38,0.08) 42deg, transparent 72deg, transparent 360deg)',
          }}
        />

        {/* Center AI Outbound Core */}
        <div className="relative z-10 grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-viz to-deep text-white shadow-glow ring-4 ring-white dark:ring-zinc-950">
          <Sparkles className="h-6 w-6" />
        </div>

        {/* 3 Pinging Lead Blips on the Radar */}
        {blips.map(({ label, x, y, delay, Icon }) => (
          <div
            key={label}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: x, top: y }}
          >
            <div className="relative flex flex-col items-center">
              <span className="relative grid h-8 w-8 place-items-center">
                <span
                  className="animate-blip-ping absolute inset-0 rounded-full bg-emerald-500/50"
                  style={{ '--row-delay': delay } as CSSProperties}
                />
                <span className="relative grid h-7 w-7 place-items-center rounded-full bg-emerald-500 text-white shadow-md ring-2 ring-white dark:ring-zinc-950">
                  <Icon className="h-3.5 w-3.5" />
                </span>
              </span>
              <span className="mt-1 whitespace-nowrap rounded-full border border-zinc-100 bg-white/95 px-2.5 py-0.5 text-[0.5625rem] font-black text-ink shadow-md dark:border-white/10 dark:bg-zinc-950/95 dark:text-white">
                {label}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-zinc-950">
        <BadgeCheck className="h-4 w-4 text-emerald-500" />
        <span className="text-xs font-black text-ink dark:text-white">Leads discovered &amp; contacted automatically</span>
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 4 (LEFT) — CUSTOMERS & BOOKINGS: CIRCULAR 24/7 CLOCK-DIAL WHEEL
   Sculptural circular day-wheel with glowing booked arcs & floating speech/SMS
   confirmation bubbles — zero rectangular calendar grids!
   ============================================================================ */

export function SmartBookingVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col items-center py-2">
      <div className="relative grid h-[19rem] w-full max-w-[21rem] place-items-center">
        {/* Circular Clock-Dial SVG */}
        <svg className="h-56 w-56 -rotate-90" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="48" stroke="currentColor" className="text-zinc-200/80 dark:text-white/10" strokeWidth="10" />
          {/* Morning booked arc */}
          <circle
            cx="60"
            cy="60"
            r="48"
            pathLength={1}
            stroke="rgb(220 38 38)"
            strokeWidth="10"
            strokeLinecap="round"
            className="animate-donut-draw"
            style={{ '--donut-target': 0.72, '--row-delay': '0s' } as CSSProperties}
          />
          {/* Confirmed new slot arc (emerald) */}
          <circle
            cx="60"
            cy="60"
            r="48"
            pathLength={1}
            stroke="#10B981"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="0.22 1"
            strokeDashoffset="-0.34"
          />
        </svg>

        {/* Center Live Time Readout */}
        <div className="absolute flex flex-col items-center text-center">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <CalendarCheck className="h-5 w-5" />
          </span>
          <span className="mt-1 font-display text-lg font-black text-ink dark:text-white">10:30 AM</span>
          <span className="text-[0.5625rem] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Thu · Confirmed
          </span>
        </div>

        {/* Floating Caller Request Pill (top-left) */}
        <div className="animate-float-gentle absolute left-0 top-3 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-3 py-1.5 shadow-lg dark:border-white/10 dark:bg-zinc-950">
          <PhoneCall className="h-3.5 w-3.5 text-viz" />
          <span className="text-[0.625rem] font-black text-ink dark:text-white">“Thu morning?”</span>
        </div>

        {/* Floating Booked Slot Pill (right) */}
        <div
          className="animate-float-gentle absolute right-0 top-[44%] flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1.5 text-white shadow-lg"
          style={{ '--row-delay': '0.5s' } as CSSProperties}
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span className="text-[0.625rem] font-black">Mia Thompson</span>
        </div>

        {/* Floating SMS Invite Pill (bottom-left) */}
        <div
          className="animate-float-gentle absolute bottom-3 left-2 flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-white px-3 py-1.5 shadow-lg dark:bg-zinc-950"
          style={{ '--row-delay': '1s' } as CSSProperties}
        >
          <Send className="h-3 w-3 text-emerald-500" />
          <span className="text-[0.5625rem] font-black text-ink dark:text-white">SMS &amp; calendar invite sent</span>
          <CheckCheck className="h-3 w-3 text-emerald-500" />
        </div>
      </div>

      <div className="mt-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-zinc-950">
        <CalendarCheck className="h-4 w-4 text-emerald-500" />
        <span className="text-xs font-black text-ink dark:text-white">Booked &amp; synced, zero double bookings</span>
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 4 (RIGHT) — CUSTOMERS & BOOKINGS: ORBITAL 360° CUSTOMER RING
   Central glowing customer hub surrounded by rotating dashed orbit and 4
   circular touchpoint nodes (Call, SMS, Quote, Booked) + 3-stage progress pill.
   ============================================================================ */

export function FullCrmVisual() {
  const satellites: { Icon: LucideIcon; label: string; x: string; y: string; tone: string; delay: string }[] = [
    { Icon: PhoneCall, label: 'Call Log', x: '16%', y: '24%', tone: 'bg-viz text-white', delay: '0s' },
    { Icon: MessageSquareText, label: 'SMS Thread', x: '84%', y: '24%', tone: 'bg-orange-500 text-white', delay: '0.4s' },
    { Icon: ReceiptText, label: 'Quote $448', x: '16%', y: '76%', tone: 'bg-violet-600 text-white', delay: '0.8s' },
    { Icon: CalendarCheck, label: 'Job Booked', x: '84%', y: '76%', tone: 'bg-emerald-500 text-white', delay: '1.2s' },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col items-center py-2">
      <div className="relative grid h-[18rem] w-full max-w-[22rem] place-items-center">
        {/* Rotating Orbital Ring */}
        <span className="animate-radar-sweep pointer-events-none absolute h-48 w-48 rounded-full border border-dashed border-viz/30" />
        <span className="pointer-events-none absolute h-32 w-32 rounded-full bg-viz/[0.06] ring-1 ring-viz/15" />

        {/* Central 360° Customer Avatar Hub */}
        <div className="relative z-10 flex flex-col items-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-viz to-deep text-white shadow-glow ring-4 ring-white dark:ring-zinc-950">
            <UserCheck className="h-7 w-7" />
          </span>
          <span className="mt-1.5 rounded-full bg-white px-3 py-0.5 text-xs font-black text-ink shadow-md dark:bg-zinc-950 dark:text-white">
            Mia Thompson
          </span>
          <span className="text-[0.5625rem] font-black text-emerald-600 dark:text-emerald-400">VIP · $448 Value</span>
        </div>

        {/* 4 Floating Circular Touchpoint Satellites */}
        {satellites.map(({ Icon, label, x, y, tone, delay }) => (
          <div
            key={label}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: x, top: y }}
          >
            <div
              className="animate-float-gentle flex flex-col items-center gap-1"
              style={{ '--row-delay': delay } as CSSProperties}
            >
              <span className={`grid h-11 w-11 place-items-center rounded-full shadow-lg ring-4 ring-white dark:ring-zinc-950 ${tone}`}>
                <Icon className="h-4 w-4" />
              </span>
              <span className="whitespace-nowrap rounded-full bg-white/95 px-2 py-0.5 text-[0.5625rem] font-black text-ink shadow-sm dark:bg-zinc-900/95 dark:text-white">
                {label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Sleek 3-Step Pipeline Pill */}
      <div className="mt-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-zinc-950">
        <span className="text-[0.625rem] font-black text-ink/45 dark:text-white/45">New</span>
        <span className="text-ink/25 dark:text-white/25">→</span>
        <span className="text-[0.625rem] font-black text-viz">Qualified</span>
        <span className="text-ink/25 dark:text-white/25">→</span>
        <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[0.625rem] font-black text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-3 w-3" />
          Booked in CRM
        </span>
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 6 (LEFT) — EXPENSES & REPORTS: ANIMATED SVG PROFIT/EXPENSE DONUT RING
   Large hollow SVG ring chart animating smoothly via stroke-dashoffset with
   net margin in the center + 3 floating pill tags around the perimeter.
   ============================================================================ */

export function ExpenseTrackerVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col items-center py-2">
      <div className="relative grid h-[19rem] w-full max-w-[22rem] place-items-center">
        {/* Animated SVG Donut Chart */}
        <svg className="h-56 w-56 -rotate-90" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <circle cx="60" cy="60" r="46" stroke="currentColor" className="text-zinc-200/70 dark:text-white/10" strokeWidth="12" />
          {/* 59% Profit Arc (Emerald) */}
          <circle
            cx="60"
            cy="60"
            r="46"
            pathLength={1}
            stroke="#10B981"
            strokeWidth="12"
            strokeLinecap="round"
            className="animate-donut-draw"
            style={{ '--donut-target': 0.41, '--row-delay': '0s' } as CSSProperties}
          />
          {/* 28% Parts & Materials Arc (Crimson) */}
          <circle
            cx="60"
            cy="60"
            r="46"
            pathLength={1}
            stroke="rgb(220 38 38)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="0.26 1"
            strokeDashoffset="-0.62"
          />
        </svg>

        {/* Center Hollow Net Profit Readout */}
        <div className="absolute flex flex-col items-center text-center">
          <span className="text-[0.5625rem] font-black uppercase tracking-[0.14em] text-ink/45 dark:text-white/45">
            Job #208 Profit
          </span>
          <span className="font-display text-2xl font-black text-ink dark:text-white">$263.50</span>
          <span className="mt-0.5 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[0.5625rem] font-black text-emerald-600 dark:text-emerald-400">
            59% margin
          </span>
        </div>

        {/* 3 Floating Expense Pill Tags */}
        <div className="animate-float-gentle absolute left-0 top-4 flex items-center gap-1.5 rounded-full border border-zinc-100 bg-white px-3 py-1.5 shadow-lg dark:border-white/10 dark:bg-zinc-950">
          <ScanLine className="h-3.5 w-3.5 text-viz" />
          <span className="text-[0.625rem] font-black text-ink dark:text-white">Receipt OCR · $184.50</span>
        </div>

        <div
          className="animate-float-gentle absolute right-0 top-[46%] flex items-center gap-1.5 rounded-full border border-zinc-100 bg-white px-3 py-1.5 shadow-lg dark:border-white/10 dark:bg-zinc-950"
          style={{ '--row-delay': '0.5s' } as CSSProperties}
        >
          <span className="h-2 w-2 rounded-full bg-viz" />
          <span className="text-[0.625rem] font-black text-ink dark:text-white">Materials · 28%</span>
        </div>

        <div
          className="animate-float-gentle absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-white px-3 py-1.5 shadow-lg dark:bg-zinc-950"
          style={{ '--row-delay': '1s' } as CSSProperties}
        >
          <ReceiptText className="h-3.5 w-3.5 text-emerald-500" />
          <span className="text-[0.625rem] font-black text-ink dark:text-white">GST $16.77 auto-logged</span>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-zinc-950">
        <BadgeCheck className="h-4 w-4 text-emerald-500" />
        <span className="text-xs font-black text-ink dark:text-white">Every receipt scanned &amp; categorized</span>
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 6 (RIGHT) — EXPENSES & REPORTS: KINETIC PILLAR WAVE & CHECK PILLS
   Open-canvas rising pill-shaped equalizer bars crowned by floating customizable
   report chips (Pre-Work Check, Site Status, Weekly P&L) — zero boxy frames!
   ============================================================================ */

export function AutoReportsVisual() {
  const pillars = [
    { h: '42%', label: 'Mon', delay: '0s', tone: 'from-viz/60 to-rose-400/70' },
    { h: '64%', label: 'Tue', delay: '0.12s', tone: 'from-viz/75 to-rose-400/85' },
    { h: '52%', label: 'Wed', delay: '0.24s', tone: 'from-viz/70 to-rose-400/80' },
    { h: '78%', label: 'Thu', delay: '0.36s', tone: 'from-viz to-rose-500' },
    { h: '68%', label: 'Fri', delay: '0.48s', tone: 'from-viz/85 to-rose-400' },
    { h: '92%', label: 'Sat', delay: '0.6s', tone: 'from-viz to-deep' },
    { h: '100%', label: 'Sun', delay: '0.72s', tone: 'from-emerald-500 to-teal-400' },
  ]

  const templates = [
    { label: 'Pre-Work Check', delay: '0s' },
    { label: 'Site Status', delay: '0.35s' },
    { label: 'Weekly P&L', delay: '0.7s' },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col items-center py-2">
      {/* Floating Customizable Template Check Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {templates.map(({ label, delay }) => (
          <span
            key={label}
            className="animate-float-gentle inline-flex items-center gap-1.5 rounded-full border border-zinc-100 bg-white px-3 py-1.5 text-[0.625rem] font-black text-ink shadow-md dark:border-white/10 dark:bg-zinc-950 dark:text-white"
            style={{ '--row-delay': delay } as CSSProperties}
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            {label}
          </span>
        ))}
      </div>

      {/* Open Kinetic Pillar Wave (Zero Box!) */}
      <div className="relative mt-6 flex h-44 w-full max-w-[21rem] items-end justify-between gap-3 px-2">
        <div className="pointer-events-none absolute inset-x-4 bottom-4 h-24 rounded-full bg-viz/10 blur-3xl" />

        {pillars.map(({ h, label, delay, tone }) => (
          <div key={label} className="relative z-10 flex h-full flex-1 flex-col items-center justify-end gap-2">
            <span
              className={`reportscene-bar w-full rounded-full bg-gradient-to-t shadow-md ${tone}`}
              style={{ height: h, '--row-delay': delay } as CSSProperties}
            />
            <span className="text-[0.5625rem] font-black uppercase tracking-wider text-ink/45 dark:text-white/45">
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Auto-Sent PDF Confirmation Pill */}
      <div className="mt-5 flex items-center gap-2.5 rounded-full border border-viz/20 bg-white px-4 py-2 shadow-[0_14px_34px_-16px_rgba(225,29,72,0.35)] dark:border-white/10 dark:bg-zinc-950">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-viz to-deep text-white">
          <FileCheck2 className="h-3.5 w-3.5" />
        </span>
        <span className="text-xs font-black text-ink dark:text-white">Custom PDF reports auto-sent on schedule</span>
        <ClipboardCheck className="h-3.5 w-3.5 text-emerald-500" />
      </div>
    </div>
  )
}
