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
   TAB 3 (RIGHT) — LEADS & SOCIAL: BOUNDED LEAD RADAR & OUTREACH
   Responsive aspect-square radar (strictly bounded at every viewport) with
   clear workflow stepper (Find Leads -> Auto-Contact -> Booked).
   ============================================================================ */

export function LeadGenOutreachVisual() {
  const blips = [
    { label: 'Apex Strata · Booked', x: '28%', y: '25%', delay: '0s', Icon: PhoneCall },
    { label: 'Northside · Qualified', x: '73%', y: '36%', delay: '0.8s', Icon: MessageSquareText },
    { label: 'Bayside · Replied', x: '34%', y: '76%', delay: '1.6s', Icon: Mail },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-[25rem] flex-col items-center gap-3 px-1 py-2">
      {/* Clear workflow header strip */}
      <div className="flex w-full items-center justify-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/90 px-3 py-1.5 text-[0.625rem] font-bold text-slate-600 shadow-sm dark:border-white/10 dark:bg-zinc-950 dark:text-white/75">
        <span>Find Leads</span>
        <span className="text-slate-300 dark:text-white/25">→</span>
        <span>Auto-Contact</span>
        <span className="text-slate-300 dark:text-white/25">→</span>
        <span className="rounded-full bg-emerald-50/80 px-2 py-0.5 font-extrabold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
          Booked
        </span>
      </div>

      {/* Responsive bounded circular radar scope */}
      <div className="relative grid aspect-square w-full max-w-[17.5rem] place-items-center">
        <span className="absolute inset-0 rounded-full border border-rose-200/60 bg-rose-50/20 dark:border-white/10 dark:bg-white/[0.02]" />
        <span className="absolute inset-[13%] rounded-full border border-dashed border-rose-200/55 dark:border-white/10" />
        <span className="absolute inset-[27%] rounded-full border border-rose-200/50 bg-rose-50/25 dark:border-white/10 dark:bg-white/[0.02]" />
        <span className="absolute inset-[40%] rounded-full border border-rose-200/40 dark:border-white/10" />

        <span className="pointer-events-none absolute inset-x-4 top-1/2 h-px bg-rose-200/45 dark:bg-white/10" />
        <span className="pointer-events-none absolute inset-y-4 left-1/2 w-px bg-rose-200/45 dark:bg-white/10" />

        <div
          className="animate-radar-sweep pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(190,18,60,0.14) 0deg, rgba(190,18,60,0.03) 42deg, transparent 72deg, transparent 360deg)',
          }}
        />

        <div className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-rose-200/90 bg-rose-50 text-rose-700 shadow-sm ring-4 ring-white dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-zinc-950">
          <Sparkles className="h-5 w-5" />
        </div>

        {blips.map(({ label, x, y, delay, Icon }) => (
          <div
            key={label}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: x, top: y }}
          >
            <div className="relative flex flex-col items-center">
              <span className="relative grid h-7 w-7 place-items-center">
                <span
                  className="animate-blip-ping absolute inset-0 rounded-full bg-emerald-400/25"
                  style={{ '--row-delay': delay } as CSSProperties}
                />
                <span className="relative grid h-6 w-6 place-items-center rounded-full border border-emerald-200/90 bg-emerald-50 text-emerald-700 shadow-sm ring-2 ring-white dark:border-emerald-500/30 dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-zinc-950">
                  <Icon className="h-3 w-3" />
                </span>
              </span>
              <span className="mt-1 whitespace-nowrap rounded-full border border-zinc-200/80 bg-white/95 px-2 py-0.5 text-[0.5625rem] font-bold text-slate-700 shadow-sm dark:border-white/10 dark:bg-zinc-950/95 dark:text-white/90">
                {label}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/95 px-4 py-2 shadow-[0_10px_24px_-16px_rgba(15,23,42,0.14)] dark:border-white/10 dark:bg-zinc-950">
        <BadgeCheck className="h-4 w-4 text-emerald-600/90 dark:text-emerald-400" />
        <span className="text-xs font-bold text-slate-700 dark:text-white/90">
          Leads found &amp; contacted automatically
        </span>
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 4 (LEFT) — CUSTOMERS & BOOKINGS: AUTOMATED BOOKING FLOW
   Strictly bounded vertical workflow (zero overflowing side pills):
   Incoming caller request -> AI locks open 10:30 AM slot -> SMS invite sent.
   ============================================================================ */

export function SmartBookingVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-[25rem] flex-col items-center gap-3 px-1 py-2">
      {/* Step 1: Incoming booking request */}
      <div className="bookscene-req flex w-full items-center gap-2.5 rounded-2xl border border-rose-200/70 bg-white px-3.5 py-2.5 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.14)] dark:border-white/10 dark:bg-zinc-950">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-700 ring-1 ring-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300">
          <PhoneCall className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <span className="block truncate text-xs font-extrabold text-slate-800 dark:text-white">Mia Thompson</span>
          <span className="block truncate text-[0.6875rem] font-medium text-slate-500 dark:text-white/60">
            “Do you have anything Thursday morning?”
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-rose-50 px-2 py-0.5 text-[0.5625rem] font-bold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
          AI Matching
        </span>
      </div>

      {/* Step 2: Live Calendar Schedule (strictly contained, zero overflow) */}
      <div className="w-full rounded-2xl border border-zinc-200/80 bg-white p-3.5 shadow-[0_16px_38px_-18px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-zinc-950">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-2.5 dark:border-white/10">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
              <CalendarCheck className="h-4 w-4" />
            </span>
            <div>
              <span className="block text-xs font-extrabold text-slate-800 dark:text-white">Thursday, 13 Nov</span>
              <span className="block text-[0.5625rem] font-semibold text-slate-500 dark:text-white/50">
                Live calendar sync
              </span>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[0.5625rem] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
            Zero clashes
          </span>
        </div>

        <div className="mt-2.5 space-y-2">
          <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 text-[0.6875rem] dark:bg-white/[0.04]">
            <span className="font-bold text-slate-500 dark:text-white/55">8:30 AM</span>
            <span className="truncate font-semibold text-slate-600 dark:text-white/65">Priya K. · Pipe Check</span>
            <span className="rounded-full bg-zinc-200/70 px-2 py-0.5 text-[0.5625rem] font-bold text-slate-500 dark:bg-white/10 dark:text-white/50">
              Booked
            </span>
          </div>

          {/* Animated Target Slot: Open -> Confirmed */}
          <div className="relative grid h-[2.85rem]">
            <div className="bookscene-slot-open col-start-1 row-start-1 flex items-center justify-between rounded-xl border border-dashed border-rose-300 bg-rose-50/40 px-3 dark:border-rose-500/40 dark:bg-rose-500/10">
              <span className="text-[0.6875rem] font-extrabold text-rose-700 dark:text-rose-300">10:30 AM</span>
              <span className="text-[0.625rem] font-bold text-rose-600 dark:text-rose-300">Open slot found</span>
            </div>

            <div className="bookscene-slot-locked col-start-1 row-start-1 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/90 px-3 dark:border-emerald-500/30 dark:bg-emerald-500/15">
              <div className="min-w-0">
                <span className="flex items-center gap-1.5 text-[0.6875rem] font-extrabold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  10:30 AM · Mia Thompson
                </span>
                <span className="block truncate text-[0.5625rem] font-semibold text-emerald-700/80 dark:text-emerald-300/80">
                  42 Pacific Rd · Confirmed
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-600 px-2 py-0.5 text-[0.5625rem] font-bold text-white">
                Locked
              </span>
            </div>

            <span className="bookscene-ripple pointer-events-none absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-400/35" />
          </div>

          <div className="flex items-center justify-between rounded-xl bg-zinc-50 px-3 py-2 text-[0.6875rem] dark:bg-white/[0.04]">
            <span className="font-bold text-slate-500 dark:text-white/55">1:00 PM</span>
            <span className="truncate font-semibold text-slate-600 dark:text-white/65">Dan R. · Hot Water</span>
            <span className="rounded-full bg-zinc-200/70 px-2 py-0.5 text-[0.5625rem] font-bold text-slate-500 dark:bg-white/10 dark:text-white/50">
              Booked
            </span>
          </div>
        </div>
      </div>

      {/* Step 3: Confirmation SMS sent */}
      <div className="bookscene-sms flex w-full items-center justify-center gap-2 rounded-full border border-emerald-200/80 bg-white px-4 py-2 shadow-[0_10px_28px_-14px_rgba(16,185,129,0.25)] dark:border-emerald-500/25 dark:bg-zinc-950">
        <Send className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        <span className="truncate text-xs font-extrabold text-slate-800 dark:text-white">
          SMS &amp; calendar invite sent automatically
        </span>
        <CheckCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 4 (RIGHT) — CUSTOMERS & BOOKINGS: FULL AI CRM
   Strictly bounded 360° Customer Profile & Live Pipeline (zero overflowing
   satellites): Customer Card -> 3-Stage Pipeline -> Auto-Logged Activity.
   ============================================================================ */

export function FullCrmVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-[25rem] flex-col items-center gap-3 px-1 py-2">
      {/* Unified Customer Profile & Pipeline Card */}
      <div className="w-full rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-[0_16px_38px_-18px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-zinc-950">
        {/* Contact Header */}
        <div className="flex items-center gap-3 border-b border-zinc-100 pb-3 dark:border-white/10">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-rose-50 text-rose-700 ring-1 ring-rose-200/80 dark:bg-rose-500/15 dark:text-rose-300">
            <UserCheck className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <span className="block truncate text-sm font-extrabold text-slate-800 dark:text-white">Mia Thompson</span>
            <span className="block truncate text-[0.625rem] font-semibold text-slate-500 dark:text-white/55">
              42 Pacific Rd · Emergency Plumbing
            </span>
          </div>
          <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 font-display text-xs font-black text-emerald-700 ring-1 ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300">
            $448
          </span>
        </div>

        {/* Animated 3-Stage CRM Pipeline */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="crmscene-stage1 rounded-xl border border-zinc-200/80 bg-zinc-50 p-2 text-center dark:border-white/10 dark:bg-white/[0.04]">
            <span className="block text-[0.5rem] font-extrabold uppercase tracking-wider text-slate-400 dark:text-white/45">
              1. Captured
            </span>
            <span className="mt-0.5 block text-[0.6875rem] font-extrabold text-slate-800 dark:text-white">New Lead</span>
          </div>

          <div className="crmscene-stage2 rounded-xl border border-rose-200/90 bg-rose-50/70 p-2 text-center dark:border-rose-500/30 dark:bg-rose-500/10">
            <span className="block text-[0.5rem] font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-300">
              2. Scored
            </span>
            <span className="mt-0.5 block text-[0.6875rem] font-extrabold text-slate-800 dark:text-white">Qualified</span>
          </div>

          <div className="crmscene-stage3 rounded-xl border border-emerald-200/90 bg-emerald-50/80 p-2 text-center dark:border-emerald-500/30 dark:bg-emerald-500/15">
            <span className="block text-[0.5rem] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              3. Synced
            </span>
            <span className="mt-0.5 flex items-center justify-center gap-1 text-[0.6875rem] font-extrabold text-slate-800 dark:text-white">
              <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
              Booked
            </span>
          </div>
        </div>

        {/* Auto-Logged 360 Activity Timeline */}
        <div className="mt-3.5 space-y-2 border-t border-zinc-100 pt-3 dark:border-white/10">
          {[
            { icon: PhoneCall, label: 'Call recorded & transcribed', time: '8:12 AM' },
            { icon: MessageSquareText, label: 'Confirmation SMS logged', time: '8:13 AM' },
            { icon: ReceiptText, label: 'Quote #Q-208 attached', time: '8:15 AM' },
          ].map(({ icon: Icon, label, time }) => (
            <div key={label} className="flex items-center gap-2.5 text-[0.6875rem]">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                <Icon className="h-3 w-3" />
              </span>
              <span className="min-w-0 flex-1 truncate font-semibold text-slate-700 dark:text-white/80">{label}</span>
              <span className="shrink-0 text-[0.5625rem] font-bold text-slate-400 dark:text-white/40">{time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Outcome Pill */}
      <div className="flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-4 py-2 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.16)] dark:border-white/10 dark:bg-zinc-950">
        <BadgeCheck className="h-4 w-4 text-emerald-500" />
        <span className="text-xs font-extrabold text-slate-800 dark:text-white">
          Full CRM updated with zero manual entry
        </span>
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 6 (LEFT) — EXPENSES & REPORTS: SMART EXPENSE CAPTURE
   Strictly bounded receipt OCR -> extracted tags -> live job profit meter.
   Zero overflowing floating side pills!
   ============================================================================ */

export function ExpenseTrackerVisual() {
  const tags = [
    { label: 'Category', value: 'Materials', delay: '0s' },
    { label: 'Tax / GST', value: '$16.77', delay: '0.25s' },
    { label: 'Job', value: 'Job #208', delay: '0.5s' },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-[25rem] flex-col items-center gap-3 px-1 py-2">
      {/* Main Bounded Expense Card */}
      <div className="w-full rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-[0_16px_38px_-18px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-zinc-950">
        {/* Step 1: Receipt with Laser OCR Scan */}
        <div className="relative overflow-hidden rounded-xl border border-dashed border-zinc-300/90 bg-zinc-50/90 p-3 dark:border-white/15 dark:bg-white/[0.04]">
          <span
            aria-hidden="true"
            className="expscene-laser pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 bg-gradient-to-r from-transparent via-rose-500 to-transparent shadow-[0_0_10px_2px_rgba(225,29,72,0.5)]"
          />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
                <ScanLine className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <span className="block truncate text-xs font-extrabold text-slate-800 dark:text-white">
                  Reece Plumbing Supply
                </span>
                <span className="block text-[0.5625rem] font-semibold text-slate-500 dark:text-white/50">
                  Receipt #RP-9041 · Scanning
                </span>
              </div>
            </div>
            <span className="font-display text-base font-black text-slate-900 dark:text-white">$184.50</span>
          </div>
        </div>

        {/* Step 2: Auto-Extracted Structured Fields */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          {tags.map(({ label, value, delay }) => (
            <div
              key={label}
              className="expscene-chip rounded-xl border border-rose-100 bg-rose-50/40 px-2.5 py-2 text-center dark:border-white/10 dark:bg-white/[0.04]"
              style={{ '--row-delay': delay } as CSSProperties}
            >
              <span className="block text-[0.5rem] font-extrabold uppercase tracking-wider text-rose-700/80 dark:text-rose-300">
                {label}
              </span>
              <span className="mt-0.5 block truncate text-[0.6875rem] font-extrabold text-slate-800 dark:text-white">
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* Step 3: Live Job Margin Breakdown */}
        <div className="mt-3 rounded-xl bg-zinc-50 px-3 py-2.5 dark:bg-white/[0.04]">
          <div className="flex items-center justify-between gap-2 text-[0.6875rem]">
            <span className="font-bold text-slate-600 dark:text-white/70">Job #208 Net Profit</span>
            <span className="font-extrabold text-emerald-700 dark:text-emerald-400">$263.50 (59%)</span>
          </div>
          <span className="mt-1.5 block h-2 w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-white/10">
            <span className="expscene-meter block h-full w-[59%] rounded-full bg-emerald-500" />
          </span>
        </div>
      </div>

      {/* Bottom Outcome Pill */}
      <div className="flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-4 py-2 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.16)] dark:border-white/10 dark:bg-zinc-950">
        <BadgeCheck className="h-4 w-4 text-emerald-500" />
        <span className="text-xs font-extrabold text-slate-800 dark:text-white">
          Receipts scanned &amp; categorized automatically
        </span>
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 6 (RIGHT) — EXPENSES & REPORTS: AUTOMATED & CUSTOM REPORTS
   Strictly bounded report workspace highlighting customizable templates
   (Pre-Work Check, Site Status, Weekly P&L), ticking compliance checks,
   live weekly chart, and auto-emailed PDF confirmation.
   ============================================================================ */

export function AutoReportsVisual() {
  const checks = [
    { label: 'Pre-work safety check', detail: 'Passed on site', delay: '0s' },
    { label: 'Site status & photos', detail: '4 photos attached', delay: '0.35s' },
    { label: 'Client sign-off', detail: 'Verified by AI', delay: '0.7s' },
  ]

  const bars = [
    { h: '44%', label: 'M', delay: '0s' },
    { h: '64%', label: 'T', delay: '0.1s' },
    { h: '56%', label: 'W', delay: '0.2s' },
    { h: '82%', label: 'T', delay: '0.3s' },
    { h: '96%', label: 'F', delay: '0.4s' },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-[25rem] flex-col items-center gap-3 px-1 py-2">
      {/* Main Bounded Report Card */}
      <div className="w-full rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-[0_16px_38px_-18px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-zinc-950">
        {/* Customizable Template Selector */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-zinc-100 pb-3 dark:border-white/10">
          {[
            { label: 'Pre-Work Check', active: true },
            { label: 'Site Status', active: false },
            { label: 'Weekly P&L', active: false },
          ].map(({ label, active }) => (
            <span
              key={label}
              className={`rounded-full px-2.5 py-1 text-[0.5625rem] font-extrabold ${
                active
                  ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-500/20 dark:text-rose-300'
                  : 'bg-zinc-100/80 text-slate-500 dark:bg-white/[0.05] dark:text-white/55'
              }`}
            >
              {label}
            </span>
          ))}
        </div>

        {/* Checklist + Compact Weekly Bar Chart */}
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-[1.45fr_1fr]">
          <ul className="space-y-1.5">
            {checks.map(({ label, detail, delay }) => (
              <li
                key={label}
                className="flex items-center gap-2 rounded-xl bg-zinc-50 px-2.5 py-2 dark:bg-white/[0.04]"
              >
                <span
                  className="reportscene-check grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
                  style={{ '--row-delay': delay } as CSSProperties}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-[0.625rem] font-extrabold text-slate-800 dark:text-white">
                    {label}
                  </span>
                  <span className="block truncate text-[0.5rem] font-semibold text-slate-500 dark:text-white/50">
                    {detail}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col justify-between rounded-xl bg-zinc-50 p-2.5 dark:bg-white/[0.04]">
            <div className="flex items-center justify-between text-[0.5625rem] font-extrabold">
              <span className="text-slate-500 dark:text-white/55">Weekly</span>
              <span className="text-emerald-600 dark:text-emerald-400">+28%</span>
            </div>
            <div className="mt-2 flex h-16 items-end justify-between gap-1.5">
              {bars.map(({ h, label, delay }, i) => (
                <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <span
                    className="reportscene-bar w-full rounded-t-md bg-gradient-to-t from-rose-600/80 to-rose-400/75"
                    style={{ height: h, '--row-delay': delay } as CSSProperties}
                  />
                  <span className="text-[0.5rem] font-bold text-slate-400 dark:text-white/45">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Auto-Emailed PDF Dispatch Strip */}
        <div className="reportscene-send mt-3 flex items-center gap-2.5 rounded-xl border border-rose-200/70 bg-rose-50/40 px-3 py-2 dark:border-rose-500/25 dark:bg-rose-500/10">
          <FileCheck2 className="h-4 w-4 shrink-0 text-rose-700 dark:text-rose-300" />
          <span className="min-w-0 flex-1 truncate text-[0.625rem] font-extrabold text-slate-800 dark:text-white">
            Site-Status-Report.pdf · Auto-emailed
          </span>
          <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.5rem] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
            Sent
          </span>
        </div>
      </div>

      {/* Bottom Outcome Pill */}
      <div className="flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-4 py-2 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.16)] dark:border-white/10 dark:bg-zinc-950">
        <ClipboardCheck className="h-4 w-4 text-rose-600 dark:text-rose-400" />
        <span className="text-xs font-extrabold text-slate-800 dark:text-white">
          Custom reports generated &amp; sent on schedule
        </span>
      </div>
    </div>
  )
}
