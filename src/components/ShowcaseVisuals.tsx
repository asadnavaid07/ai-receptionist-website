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
      sender: 'Hannah Clarke',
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

      {/* Top Channel Switcher Strip — sleek modern pill bar with light sweep */}
      <div className="relative flex flex-wrap items-center justify-center gap-1.5 overflow-hidden rounded-full border border-rose-200/80 bg-white/95 p-1.5 shadow-[0_12px_28px_-14px_rgba(15,23,42,0.14)] dark:border-white/15 dark:bg-zinc-950">
        <span
          aria-hidden="true"
          className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-rose-200/45 to-transparent"
          style={{ '--sweep-delay': '0s' } as CSSProperties}
        />
        {threads.map(({ id, label, Icon, delay }) => (
          <div
            key={id}
            className="relative flex items-center gap-1.5 overflow-hidden rounded-full px-3 py-1.5 text-[0.6875rem] font-extrabold text-slate-600 dark:text-white/70"
          >
            {/* Active sleek crimson highlight layer */}
            <span
              aria-hidden="true"
              className="animate-msg-pill-active absolute inset-0 rounded-full bg-gradient-to-r from-red-700 to-rose-600 shadow-sm"
              style={{ '--msg-delay': delay } as CSSProperties}
            />
            <span className="relative z-10 flex items-center gap-1.5">
              <Icon className="h-3.5 w-3.5 shrink-0 text-red-700 dark:text-rose-400" aria-hidden="true" />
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
        {/* Crisp luminous vertical timeline thread with live traveling pulses */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 top-4 w-[2px] -translate-x-1/2 overflow-hidden rounded-full bg-gradient-to-b from-rose-300/60 via-rose-200/40 to-emerald-300/60"
        />
        <span
          aria-hidden="true"
          className="animate-track-pulse-y pointer-events-none absolute left-1/2 top-4 h-7 w-1.5 rounded-full bg-gradient-to-b from-transparent via-rose-500 to-emerald-400 shadow-[0_0_10px_2px_rgba(225,29,72,0.4)]"
          style={{ '--pulse-delay': '0s' } as CSSProperties}
        />
        <span
          aria-hidden="true"
          className="animate-track-pulse-y pointer-events-none absolute left-1/2 top-4 h-5 w-1.5 rounded-full bg-gradient-to-b from-transparent via-rose-400 to-rose-600 shadow-[0_0_8px_1px_rgba(225,29,72,0.3)]"
          style={{ '--pulse-delay': '1.4s' } as CSSProperties}
        />

        {threads.map(({ id, Icon, sender, channelTag, incoming, reply, speed, action, delay }) => (
          <div key={id} className="col-start-1 row-start-1 flex w-full flex-col gap-3.5">
            {/* Bubble 1: Incoming Customer Message with sleek light sweep */}
            <div
              className="animate-msg-in relative self-start max-w-[89%] overflow-hidden rounded-2xl rounded-tl-sm border border-rose-200/75 bg-white/95 px-4 py-3 shadow-[0_14px_32px_-16px_rgba(15,23,42,0.16)] dark:border-white/15 dark:bg-zinc-950"
              style={{ '--msg-delay': delay } as CSSProperties}
            >
              <span
                aria-hidden="true"
                className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-rose-200/40 to-transparent"
                style={{ '--sweep-delay': '0.5s' } as CSSProperties}
              />
              <div className="relative mb-1.5 flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-rose-50 text-red-700 dark:bg-rose-500/15 dark:text-rose-300">
                  <Icon className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">{sender}</span>
                <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[0.5625rem] font-bold text-red-700 dark:bg-white/10 dark:text-rose-300">
                  {channelTag}
                </span>
              </div>
              <p className="relative text-xs font-semibold leading-relaxed text-slate-700 sm:text-[0.8125rem] dark:text-white/85">
                {incoming}
              </p>
            </div>

            {/* Bubble 2: Callacy Instant Auto-Reply with sleek glass sheen */}
            <div
              className="animate-msg-out relative self-end max-w-[89%] overflow-hidden rounded-2xl rounded-tr-sm bg-gradient-to-br from-red-700 via-red-800 to-rose-800 px-4 py-3 text-white shadow-[0_18px_36px_-16px_rgba(159,18,57,0.5)] ring-1 ring-inset ring-white/20"
              style={{ '--msg-delay': delay } as CSSProperties}
            >
              <span
                aria-hidden="true"
                className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                style={{ '--sweep-delay': '1.2s' } as CSSProperties}
              />
              <div className="relative mb-1.5 flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-[0.625rem] font-extrabold uppercase tracking-wider text-white">
                  <Sparkles className="h-3 w-3" />
                  Callacy AI
                </span>
                <span className="flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[0.5625rem] font-bold text-white">
                  <CheckCheck className="h-3 w-3" />
                  {speed}
                </span>
              </div>
              <p className="relative text-xs font-semibold leading-relaxed text-white sm:text-[0.8125rem]">
                {reply}
              </p>
            </div>

            {/* Action Outcome Chip with emerald light sweep */}
            <div
              className="animate-msg-action relative mx-auto flex w-fit items-center gap-2 overflow-hidden rounded-full border border-emerald-200/90 bg-emerald-50/95 px-4 py-1.5 shadow-[0_10px_24px_-12px_rgba(16,185,129,0.28)] dark:border-emerald-500/30 dark:bg-emerald-500/15"
              style={{ '--msg-delay': delay } as CSSProperties}
            >
              <span
                aria-hidden="true"
                className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                style={{ '--sweep-delay': '1.8s' } as CSSProperties}
              />
              <CheckCircle2 className="relative h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="relative text-[0.6875rem] font-extrabold text-emerald-900 dark:text-emerald-200">{action}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Summary Pill with sleek light sweep */}
      <div className="relative flex items-center gap-2 overflow-hidden rounded-full border border-emerald-200/80 bg-white/95 px-4 py-2 shadow-[0_10px_24px_-14px_rgba(15,23,42,0.14)] dark:border-white/15 dark:bg-zinc-950">
        <span
          aria-hidden="true"
          className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-200/40 to-transparent"
          style={{ '--sweep-delay': '2.2s' } as CSSProperties}
        />
        <BadgeCheck className="relative h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        <span className="relative text-xs font-bold text-slate-800 sm:text-sm dark:text-white">
          Every message &amp; DM answered 24/7
        </span>
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 2 (LEFT) — WEBSITE & SEO: 3-NODE CURVED JOURNEY ARC
   Subtle warm blush-burgundy & sage Callacy theme (not washed-out white)
   with sleek light-sweep polish: 01 Buy Domain -> 02 Build Website -> 03 Go Live.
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
      iconChip: 'bg-rose-100 text-red-800 ring-1 ring-rose-300/80 dark:bg-rose-500/20 dark:text-rose-200 dark:ring-rose-500/30',
      halo: 'ring-rose-300/75 dark:ring-rose-500/35',
      tagTone: 'bg-rose-100 text-red-800 dark:bg-rose-500/20 dark:text-rose-200',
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
      iconChip: 'bg-red-800 text-white shadow-sm dark:bg-red-600 dark:text-white',
      halo: 'ring-red-400/70 dark:ring-red-500/40',
      tagTone: 'bg-red-800 text-white dark:bg-red-600',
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
      iconChip: 'bg-emerald-600 text-white shadow-sm dark:bg-emerald-600 dark:text-white',
      halo: 'ring-emerald-400/70 dark:ring-emerald-500/40',
      tagTone: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200',
      x: 84,
      y: 54,
      delay: '6s',
    },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-[26rem] flex-col items-center gap-4 px-1 py-2">
      {/* Subtle warm blush backdrop aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-8 bottom-8 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,rgba(255,228,230,0.55),rgba(254,205,211,0.22)_60%,transparent_100%)] blur-xl dark:bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,rgba(185,28,28,0.16),transparent_72%)]"
      />

      {/* Top domain bar — warm blush border + rich burgundy pill + light sweep */}
      <div className="relative flex items-center gap-2.5 overflow-hidden rounded-full border border-rose-200/85 bg-rose-50/80 px-4 py-2 shadow-[0_10px_28px_-14px_rgba(159,18,57,0.18)] dark:border-white/15 dark:bg-zinc-950">
        <span
          aria-hidden="true"
          className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
          style={{ '--sweep-delay': '0.3s' } as CSSProperties}
        />
        <Lock className="relative h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        <span className="relative text-xs font-extrabold text-slate-900 dark:text-white">https://rapidfix.com</span>
        <span className="relative rounded-full bg-red-800 px-2.5 py-0.5 text-[0.5625rem] font-bold text-white dark:bg-red-600">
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
          {/* Warm rose dashed guide path */}
          <path
            d="M 51.2 97.2 C 84 46.8, 122 46.8, 160 46.8 C 198 46.8, 236 46.8, 268.8 97.2"
            stroke="rgb(190 18 60 / 0.2)"
            strokeWidth="2"
            strokeDasharray="4 5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Segment 1: Buy Domain -> Build Website (luminous Callacy burgundy) */}
          <path
            d="M 51.2 97.2 C 84 46.8, 122 46.8, 160 46.8"
            pathLength={1}
            stroke="rgb(190 18 60 / 0.85)"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="animate-journey-arc-1 [filter:drop-shadow(0_0_5px_rgba(225,29,72,0.45))]"
          />

          {/* Segment 2: Build Website -> Go Live (luminous forest emerald) */}
          <path
            d="M 160 46.8 C 198 46.8, 236 46.8, 268.8 97.2"
            pathLength={1}
            stroke="rgb(5 150 105 / 0.85)"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="animate-journey-arc-2 [filter:drop-shadow(0_0_5px_rgba(16,185,129,0.45))]"
          />
        </svg>

        {/* 3 Cohesive Circular Milestone Medallions with live lighting */}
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
                className="animate-blip-ping pointer-events-none absolute -inset-1 rounded-full bg-rose-300/35 dark:bg-rose-500/20"
                style={{ '--row-delay': delay } as CSSProperties}
              />
              <span
                aria-hidden="true"
                className={`animate-journey-ring pointer-events-none absolute inset-0 rounded-full ring-[3px] ${halo}`}
                style={{ '--j-delay': delay } as CSSProperties}
              />
              <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-full bg-white p-1.5 shadow-[0_14px_30px_-14px_rgba(159,18,57,0.28)] ring-1 ring-rose-200/90 dark:bg-zinc-950 dark:ring-white/15">
                <span className={`relative grid h-full w-full place-items-center overflow-hidden rounded-full ${iconChip}`}>
                  <span
                    aria-hidden="true"
                    className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                    style={{ '--sweep-delay': delay } as CSSProperties}
                  />
                  <Icon className="relative h-5 w-5 sm:h-[1.35rem] sm:w-[1.35rem]" />
                </span>
              </div>
              <span className="absolute -right-1.5 -top-1 rounded-full border border-rose-200 bg-rose-50 px-1.5 py-0.5 text-[0.5rem] font-extrabold text-red-900 shadow-sm dark:border-white/15 dark:bg-zinc-900 dark:text-white/85">
                {step}
              </span>
            </div>

            <div className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-center">
              <span className="block text-xs font-extrabold text-slate-900 sm:text-[0.8125rem] dark:text-white">{title}</span>
              <span className="block text-[0.5625rem] font-semibold text-rose-900/65 sm:text-[0.625rem] dark:text-white/55">
                {sub}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Synced Live Step Card with warm blush tint & light sweep */}
      <div className="mt-2 grid w-full">
        {milestones.map(({ step, statusTitle, statusDetail, statusTag, Icon, iconChip, tagTone, delay }) => (
          <div
            key={step}
            className="animate-journey-step col-start-1 row-start-1 relative flex w-full min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-rose-200/80 bg-rose-50/75 px-4 py-3 shadow-[0_12px_30px_-16px_rgba(159,18,57,0.18)] dark:border-white/10 dark:bg-zinc-950"
            style={{ '--j-delay': delay } as CSSProperties}
          >
            <span
              aria-hidden="true"
              className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
              style={{ '--sweep-delay': '1.2s' } as CSSProperties}
            />
            <span className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-xl ${iconChip}`}>
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="relative min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs font-extrabold text-slate-900 dark:text-white">{statusTitle}</span>
                <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[0.5625rem] font-bold ${tagTone}`}>
                  <CheckCircle2 className="h-3 w-3" />
                  {statusTag}
                </span>
              </div>
              <p className="truncate text-[0.6875rem] font-medium text-slate-600 dark:text-white/65">{statusDetail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 2 (RIGHT) — WEBSITE & SEO: 3-SCENE STORY (BUILT -> PUBLISHED -> RANKING)
   Subtle warm blush-burgundy & forest-emerald Callacy theme (not whitish)
   with sleek light-sweep polish across the 3 writing lines and scenes.
   ============================================================================ */

export function SeoRankingVisual() {
  const stages = [
    { num: '1', label: 'Built', Icon: Sparkles, anim: 'seostep-1' },
    { num: '2', label: 'Published', Icon: Globe, anim: 'seostep-2' },
    { num: '3', label: 'Ranking #1', Icon: TrendingUp, anim: 'seostep-3' },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-[26rem] flex-col items-center gap-4 px-1 py-2">
      {/* Subtle warm blush backdrop aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-8 bottom-8 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,rgba(255,228,230,0.55),rgba(254,205,211,0.22)_60%,transparent_100%)] blur-xl dark:bg-[radial-gradient(ellipse_80%_70%_at_50%_45%,rgba(185,28,28,0.16),transparent_72%)]"
      />

      {/* Top 3-Step Sequential Bar with subtle blush tint & light sweep */}
      <div className="relative flex w-full items-center justify-between gap-1.5 overflow-hidden rounded-full border border-rose-200/85 bg-rose-50/75 px-2.5 py-1.5 shadow-[0_10px_28px_-14px_rgba(159,18,57,0.16)] dark:border-white/10 dark:bg-zinc-950">
        <span
          aria-hidden="true"
          className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
          style={{ '--sweep-delay': '0.2s' } as CSSProperties}
        />
        {stages.map(({ num, label, Icon, anim }, i) => (
          <div key={num} className="relative flex items-center gap-1.5">
            <span
              className={`${anim} inline-flex items-center gap-1.5 rounded-full border border-rose-200/90 bg-white px-2.5 py-1 text-[0.625rem] font-extrabold text-red-900 shadow-sm dark:border-white/10 dark:bg-white/[0.08] dark:text-white`}
            >
              <Icon className="h-3 w-3 shrink-0 text-red-700 dark:text-rose-400" />
              <span className="whitespace-nowrap">{num}. {label}</span>
            </span>
            {i < stages.length - 1 && (
              <span className="text-[0.625rem] font-bold text-rose-300 dark:text-white/25">→</span>
            )}
          </div>
        ))}
      </div>

      {/* Single Clean Center Stage: 3 Distinct Scenes Playing One at a Time */}
      <div className="relative grid min-h-[15.25rem] w-full items-center">
        {/* ── SCENE 1 (0s–4s): BUILT — AI writes & optimizes your SEO page ── */}
        <div className="seoslide-1 col-start-1 row-start-1 relative flex w-full flex-col gap-3 overflow-hidden rounded-2xl border border-rose-200/80 bg-gradient-to-br from-white via-rose-50/40 to-rose-50/75 p-4 shadow-[0_16px_38px_-18px_rgba(159,18,57,0.18)] dark:border-white/10 dark:from-zinc-950 dark:via-zinc-950 dark:to-rose-950/20">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-800 text-white shadow-sm dark:bg-red-600">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <span className="block truncate text-xs font-extrabold text-slate-900 dark:text-white">
                AI Writing Your SEO Page…
              </span>
              <span className="block truncate text-[0.625rem] font-semibold text-rose-900/65 dark:text-white/55">
                24/7 Emergency Plumber, Northside
              </span>
            </div>
            <span className="shrink-0 rounded-full bg-rose-100 px-2.5 py-0.5 text-[0.5625rem] font-extrabold text-red-800 dark:bg-rose-500/20 dark:text-rose-200">
              Step 1
            </span>
          </div>

          {/* Animated 3 writing lines with sleek light-sweep sheen */}
          <div className="relative space-y-2.5 overflow-hidden rounded-xl border border-rose-200/80 bg-white/90 p-3 shadow-inner dark:border-white/10 dark:bg-white/[0.04]">
            <span
              aria-hidden="true"
              className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-rose-200/45 to-transparent"
              style={{ '--sweep-delay': '0.3s' } as CSSProperties}
            />
            {[
              { w: 'w-full', delay: '0s', sweep: '0.1s' },
              { w: 'w-5/6', delay: '0.25s', sweep: '0.6s' },
              { w: 'w-2/3', delay: '0.5s', sweep: '1.1s' },
            ].map(({ w, delay, sweep }, idx) => (
              <span key={idx} className={`relative block h-2.5 ${w} overflow-hidden rounded-full bg-rose-100 dark:bg-white/10`}>
                <span
                  className="seo-write-bar relative block h-full w-full overflow-hidden rounded-full bg-gradient-to-r from-red-800 via-rose-600 to-rose-400 shadow-[0_0_8px_rgba(225,29,72,0.35)]"
                  style={{ '--row-delay': delay } as CSSProperties}
                >
                  <span
                    aria-hidden="true"
                    className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                    style={{ '--sweep-delay': sweep } as CSSProperties}
                  />
                </span>
              </span>
            ))}
          </div>

          {/* Auto-added SEO keywords & schema with sleek light sweeps */}
          <div className="flex flex-wrap gap-1.5">
            {['Local Keywords ✓', 'FAQ Schema ✓', 'Fast Mobile Page ✓'].map((chip, idx) => (
              <span
                key={chip}
                className="relative overflow-hidden rounded-full border border-rose-200/85 bg-white/95 px-2.5 py-1 text-[0.5625rem] font-bold text-red-900 shadow-sm dark:border-white/10 dark:bg-white/[0.06] dark:text-white/85"
              >
                <span
                  aria-hidden="true"
                  className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-rose-200/50 to-transparent"
                  style={{ '--sweep-delay': `${0.4 + idx * 0.5}s` } as CSSProperties}
                />
                <span className="relative">{chip}</span>
              </span>
            ))}
          </div>
        </div>

        {/* ── SCENE 2 (4s–8s): PUBLISHED — Pushed live to your site & Google ── */}
        <div className="seoslide-2 col-start-1 row-start-1 flex w-full flex-col gap-3.5 rounded-2xl border border-rose-200/80 bg-gradient-to-br from-white via-rose-50/40 to-rose-50/75 p-4 shadow-[0_16px_38px_-18px_rgba(159,18,57,0.18)] dark:border-white/10 dark:from-zinc-950 dark:via-zinc-950 dark:to-rose-950/20">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-slate-900 dark:text-white">
              Auto-Published &amp; Sent to Google
            </span>
            <span className="rounded-full bg-red-800 px-2.5 py-0.5 text-[0.5625rem] font-bold text-white dark:bg-red-600">
              Step 2
            </span>
          </div>

          {/* Visual handoff: Your Page ---> Live on Google with light sweep */}
          <div className="relative flex items-center justify-between gap-2 overflow-hidden rounded-xl border border-rose-100/90 bg-white/90 px-3.5 py-4 dark:border-white/10 dark:bg-white/[0.04]">
            <span
              aria-hidden="true"
              className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-rose-200/40 to-transparent"
              style={{ '--sweep-delay': '0.4s' } as CSSProperties}
            />
            <div className="relative flex flex-col items-center gap-1 text-center">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-rose-100 text-red-800 shadow-sm ring-1 ring-rose-200 dark:bg-rose-500/20 dark:text-rose-200">
                <Globe className="h-5 w-5" />
              </span>
              <span className="text-[0.5625rem] font-extrabold text-slate-800 dark:text-white">rapidfix.com</span>
            </div>

            {/* Animated pulse bridge */}
            <div className="relative mx-1 flex flex-1 flex-col items-center gap-1">
              <span className="text-[0.5rem] font-extrabold uppercase tracking-wider text-red-800 dark:text-rose-300">
                Publishing…
              </span>
              <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-rose-100 dark:bg-white/10">
                <span className="leadscene-pulse absolute inset-y-0 left-0 w-10 rounded-full bg-gradient-to-r from-transparent via-red-700 to-transparent" />
              </div>
            </div>

            <div className="relative flex flex-col items-center gap-1 text-center">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-600 text-white shadow-sm">
                <Search className="h-5 w-5" />
              </span>
              <span className="text-[0.5625rem] font-extrabold text-emerald-700 dark:text-emerald-400">Google Live</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[0.625rem] font-bold text-slate-700 dark:text-white/75">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              Indexed by Google
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              Maps &amp; Sitemap Synced
            </span>
          </div>
        </div>

        {/* ── SCENE 3 (8s–12s): RANKING #1 — Your site takes #1 on Google ── */}
        <div className="seoslide-3 col-start-1 row-start-1 flex w-full flex-col gap-2.5 rounded-2xl border border-rose-200/80 bg-gradient-to-br from-white via-rose-50/40 to-emerald-50/40 p-3.5 shadow-[0_16px_38px_-18px_rgba(159,18,57,0.18)] dark:border-white/10 dark:from-zinc-950 dark:via-zinc-950 dark:to-emerald-950/20">
          {/* Google Search Bar */}
          <div className="flex items-center gap-2 rounded-full border border-rose-200/80 bg-white/95 px-3 py-1.5 shadow-sm dark:border-white/10 dark:bg-white/[0.06]">
            <Search className="h-3.5 w-3.5 shrink-0 text-red-700 dark:text-rose-400" />
            <span className="min-w-0 flex-1 truncate text-[0.6875rem] font-bold text-slate-800 dark:text-white/85">
              emergency plumber near me
            </span>
            <span className="text-[0.5625rem] font-bold text-rose-900/50 dark:text-white/45">Google</span>
          </div>

          {/* Clean Top-to-Bottom Search Results: #1 ALWAYS on top with sleek light sweep */}
          <div className="space-y-1.5">
            {/* #1 — Your Business rising smoothly into the top spot */}
            <div className="seo-rank-rise relative flex items-center gap-2.5 overflow-hidden rounded-xl border border-emerald-200/90 bg-emerald-50/75 px-3 py-2 shadow-sm dark:border-emerald-500/30 dark:bg-emerald-500/15">
              <span
                aria-hidden="true"
                className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                style={{ '--sweep-delay': '0.6s' } as CSSProperties}
              />
              <span className="relative grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-red-800 font-display text-[0.6875rem] font-black text-white">
                #1
              </span>
              <div className="relative min-w-0 flex-1">
                <span className="block truncate text-xs font-extrabold text-slate-900 dark:text-white">
                  rapidfix.com · Your Business
                </span>
                <span className="block truncate text-[0.5625rem] font-semibold text-emerald-800 dark:text-emerald-300">
                  ★★★★★ 4.9 · 24/7 Local Plumbing
                </span>
              </div>
              <span className="relative inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[0.5625rem] font-bold text-white shadow-sm">
                <TrendingUp className="h-2.5 w-2.5" />
                Top #1
              </span>
            </div>

            {/* #2 — Competitor below */}
            <div className="flex items-center gap-2.5 rounded-xl border border-rose-100/80 bg-white/75 px-3 py-1.5 opacity-70 dark:border-white/5 dark:bg-white/[0.03]">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-rose-100 text-[0.5625rem] font-bold text-rose-900/60 dark:bg-white/10 dark:text-white/50">
                #2
              </span>
              <span className="min-w-0 flex-1 truncate text-[0.6875rem] font-semibold text-slate-500 dark:text-white/50">
                competitorplumbing.com
              </span>
            </div>

            {/* #3 — Directory below */}
            <div className="flex items-center gap-2.5 rounded-xl border border-rose-100/60 bg-white/60 px-3 py-1.5 opacity-55 dark:border-white/5 dark:bg-white/[0.02]">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-rose-100/70 text-[0.5625rem] font-bold text-rose-900/50 dark:bg-white/10 dark:text-white/40">
                #3
              </span>
              <span className="min-w-0 flex-1 truncate text-[0.6875rem] font-semibold text-slate-400 dark:text-white/45">
                localtradesdirectory.com
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Bottom Outcome Pill with sleek light sweep */}
      <div className="relative flex items-center gap-2 overflow-hidden rounded-full border border-emerald-200/80 bg-white/95 px-4 py-2 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.14)] dark:border-white/10 dark:bg-zinc-950">
        <span
          aria-hidden="true"
          className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-200/40 to-transparent"
          style={{ '--sweep-delay': '1.6s' } as CSSProperties}
        />
        <BadgeCheck className="relative h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        <span className="relative text-xs font-extrabold text-slate-900 dark:text-white">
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
      {/* Clear sequential workflow header: Find Leads -> Auto-Contact -> Booked */}
      <div className="flex w-full items-center justify-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/95 px-2.5 py-1.5 text-[0.625rem] font-bold text-slate-700 shadow-sm dark:border-white/10 dark:bg-zinc-950 dark:text-white/80">
        <span className="animate-step-cycle-1 rounded-full bg-rose-50 px-2.5 py-0.5 font-extrabold text-rose-800 dark:bg-rose-500/15 dark:text-rose-300">
          1. Find Leads
        </span>
        <span className="text-slate-300 dark:text-white/25">→</span>
        <span className="animate-step-cycle-2 rounded-full bg-rose-50 px-2.5 py-0.5 font-extrabold text-rose-800 dark:bg-rose-500/15 dark:text-rose-300">
          2. Auto-Contact
        </span>
        <span className="text-slate-300 dark:text-white/25">→</span>
        <span className="animate-step-cycle-3 rounded-full bg-emerald-50 px-2.5 py-0.5 font-extrabold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
          3. Booked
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
   Open-canvas vertical time track with live traveling light sweeps,
   pulsing availability indicator, and smooth 10:30 AM slot confirmation.
   ============================================================================ */

export function SmartBookingVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-[24rem] flex-col items-center gap-3 px-2 py-2">
      {/* Floating caller speech pill with subtle light sweep */}
      <div className="bookscene-req relative flex items-center gap-2.5 self-start overflow-hidden rounded-full rounded-bl-md border border-rose-200/80 bg-white/95 py-2 pl-2.5 pr-4 shadow-[0_12px_26px_-16px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-zinc-950">
        <span
          aria-hidden="true"
          className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-rose-200/45 to-transparent"
          style={{ '--sweep-delay': '0s' } as CSSProperties}
        />
        <span className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
          <PhoneCall className="h-3.5 w-3.5" />
        </span>
        <div className="relative min-w-0">
          <span className="block truncate text-[0.6875rem] font-extrabold text-slate-800 dark:text-white">
            Mia: “Thursday morning free?”
          </span>
        </div>
      </div>

      {/* Open-canvas time track with live traveling pulse & floating slot pills */}
      <div className="relative flex w-full flex-col gap-2 py-1">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-7 top-3 -z-10 w-px border-l border-dashed border-rose-300/65 dark:border-white/15"
        />
        <span
          aria-hidden="true"
          className="animate-track-pulse-y pointer-events-none absolute left-7 top-3 -z-10 h-6 w-1 rounded-full bg-gradient-to-b from-transparent via-rose-500/80 to-emerald-400/80"
          style={{ '--pulse-delay': '0.2s' } as CSSProperties}
        />

        {/* 8:30 AM muted pill */}
        <div className="flex items-center gap-2.5 rounded-full border border-zinc-200/70 bg-white/75 px-3 py-1.5 text-[0.6875rem] backdrop-blur-sm dark:border-white/10 dark:bg-zinc-950/70">
          <span className="font-bold text-slate-400 dark:text-white/45">8:30 AM</span>
          <span className="min-w-0 flex-1 truncate font-semibold text-slate-500 dark:text-white/60">
            Sarah M. · Pipe Check
          </span>
          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[0.5625rem] font-bold text-slate-500 dark:bg-white/10 dark:text-white/50">
            Booked
          </span>
        </div>

        {/* 10:30 AM animated target slot pill with light sweep */}
        <div className="relative grid h-[3.1rem] w-full">
          <div className="bookscene-slot-open col-start-1 row-start-1 relative flex items-center justify-between overflow-hidden rounded-full border border-dashed border-rose-300 bg-white/95 px-4 shadow-sm dark:border-rose-500/40 dark:bg-zinc-950">
            <span
              aria-hidden="true"
              className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-rose-200/50 to-transparent"
              style={{ '--sweep-delay': '0.9s' } as CSSProperties}
            />
            <span className="relative flex items-center gap-2 text-xs font-extrabold text-rose-700 dark:text-rose-300">
              <CalendarCheck className="h-4 w-4" />
              10:30 AM · Thu 13 Nov
            </span>
            <span className="relative inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[0.5625rem] font-bold text-rose-700 dark:bg-rose-500/15 dark:text-rose-300">
              <span className="call-dot h-1.5 w-1.5 rounded-full bg-rose-500" />
              Open slot
            </span>
          </div>

          <div className="bookscene-slot-locked col-start-1 row-start-1 relative flex items-center justify-between overflow-hidden rounded-full border border-emerald-200 bg-emerald-50/95 px-4 shadow-[0_12px_28px_-14px_rgba(16,185,129,0.28)] dark:border-emerald-500/30 dark:bg-emerald-500/15">
            <span
              aria-hidden="true"
              className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent"
              style={{ '--sweep-delay': '1.6s' } as CSSProperties}
            />
            <div className="relative flex min-w-0 items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span className="truncate text-xs font-extrabold text-emerald-900 dark:text-emerald-200">
                10:30 AM · Mia Thompson
              </span>
            </div>
            <span className="relative shrink-0 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[0.5625rem] font-bold text-white">
              Confirmed
            </span>
          </div>

          <span className="bookscene-ripple pointer-events-none absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-400/35" />
        </div>

        {/* 1:00 PM muted pill */}
        <div className="flex items-center gap-2.5 rounded-full border border-zinc-200/70 bg-white/75 px-3 py-1.5 text-[0.6875rem] backdrop-blur-sm dark:border-white/10 dark:bg-zinc-950/70">
          <span className="font-bold text-slate-400 dark:text-white/45">1:00 PM</span>
          <span className="min-w-0 flex-1 truncate font-semibold text-slate-500 dark:text-white/60">
            Dan R. · Hot Water
          </span>
          <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[0.5625rem] font-bold text-slate-500 dark:bg-white/10 dark:text-white/50">
            Booked
          </span>
        </div>
      </div>

      {/* Floating SMS confirmation pill with gentle light sweep */}
      <div className="bookscene-sms relative flex items-center gap-2 overflow-hidden rounded-full border border-emerald-200/80 bg-white/95 px-4 py-2 shadow-[0_10px_24px_-14px_rgba(16,185,129,0.22)] dark:border-emerald-500/25 dark:bg-zinc-950">
        <span
          aria-hidden="true"
          className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-200/40 to-transparent"
          style={{ '--sweep-delay': '2.1s' } as CSSProperties}
        />
        <Send className="relative h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        <span className="relative text-xs font-bold text-slate-700 dark:text-white/90">
          SMS &amp; calendar invite sent automatically
        </span>
        <CheckCheck className="relative h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 4 (RIGHT) — CUSTOMERS & BOOKINGS: FULL AI CRM
   Open-canvas circular customer hub with rotating halo, sequentially
   highlighting 3-stage lifecycle pills, and gently pulsing activity chips.
   ============================================================================ */

export function FullCrmVisual() {
  const stages = [
    { label: '1. New Lead', anim: 'animate-crm-stage-1', fill: 'bg-slate-800 text-white' },
    { label: '2. Qualified', anim: 'animate-crm-stage-2', fill: 'bg-red-800 text-white' },
    { label: '3. Booked ✓', anim: 'animate-crm-stage-3', fill: 'bg-emerald-600 text-white' },
  ]

  const activities = [
    {
      icon: PhoneCall,
      label: 'Call transcribed',
      time: '8:12 AM',
      anim: 'animate-crm-event-1',
      pill: 'border-rose-200/90 bg-rose-50/90 dark:border-rose-500/25 dark:bg-rose-500/15',
      iconTone: 'bg-red-800 text-white',
      sweep: '0.3s',
    },
    {
      icon: MessageSquareText,
      label: 'SMS logged',
      time: '8:13 AM',
      anim: 'animate-crm-event-2',
      pill: 'border-rose-200/90 bg-rose-50/90 dark:border-rose-500/25 dark:bg-rose-500/15',
      iconTone: 'bg-rose-600 text-white',
      sweep: '1.1s',
    },
    {
      icon: ReceiptText,
      label: 'Quote #Q-208',
      time: '8:15 AM',
      anim: 'animate-crm-event-3',
      pill: 'border-emerald-200/90 bg-emerald-50/90 dark:border-emerald-500/25 dark:bg-emerald-500/15',
      iconTone: 'bg-emerald-600 text-white',
      sweep: '1.9s',
    },
  ]

  const statuses = [
    { text: 'AI logging call transcript to CRM…', anim: 'animate-crm-status-1', tone: 'text-slate-700 dark:text-white/80' },
    { text: 'AI syncing confirmation SMS…', anim: 'animate-crm-status-2', tone: 'text-red-800 dark:text-rose-300' },
    { text: 'Deal updated · $448 Booked ✓', anim: 'animate-crm-status-3', tone: 'text-emerald-700 dark:text-emerald-300' },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-[24rem] flex-col items-center gap-3.5 px-2 py-2">
      {/* Warm blush-rose backdrop aura so it never looks washed-out white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-6 bottom-6 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_80%_75%_at_50%_45%,rgba(255,228,230,0.68),rgba(254,205,211,0.24)_60%,transparent_100%)] blur-xl dark:bg-[radial-gradient(ellipse_80%_75%_at_50%_45%,rgba(190,18,60,0.16),transparent_72%)]"
      />

      {/* 3-stage pipeline with tinted blush base & vivid cycling active fills */}
      <div className="flex w-full items-center justify-center gap-1.5 text-[0.625rem] font-extrabold">
        {stages.map(({ label, anim, fill }, i) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className="relative overflow-hidden rounded-full border border-rose-200/90 bg-rose-50/85 px-2.5 py-1 text-red-900/75 shadow-sm dark:border-white/10 dark:bg-zinc-950 dark:text-white/60">
              <span>{label}</span>
              <span
                aria-hidden="true"
                className={`${anim} ${fill} pointer-events-none absolute inset-0 flex items-center justify-center rounded-full shadow-sm`}
              >
                {label}
              </span>
            </div>
            {i < stages.length - 1 && (
              <span className="font-bold text-rose-400 dark:text-white/25">→</span>
            )}
          </div>
        ))}
      </div>

      {/* Central open-canvas Customer Avatar Hub with rich burgundy fill & orbiting dot */}
      <div className="relative flex flex-col items-center pt-2">
        <div className="relative grid h-20 w-20 place-items-center">
          {/* Dashed orbit track strictly around the avatar */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-rose-400/75 dark:border-white/20"
          />
          {/* Visibly orbiting glowing satellite dot */}
          <span
            aria-hidden="true"
            className="animate-crm-orbit pointer-events-none absolute inset-0"
          >
            <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-red-600 shadow-[0_0_8px_2px_rgba(220,38,38,0.55)] ring-2 ring-white dark:ring-zinc-950" />
          </span>

          {/* Soft pulsing aura */}
          <span
            aria-hidden="true"
            className="animate-blip-ping pointer-events-none absolute inset-2 rounded-full bg-rose-300/45 dark:bg-rose-500/20"
            style={{ '--row-delay': '0s' } as CSSProperties}
          />

          <div className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-red-700 via-red-800 to-rose-800 text-white shadow-[0_14px_30px_-10px_rgba(159,18,57,0.5)] ring-4 ring-rose-100 dark:ring-rose-500/20">
            <UserCheck className="h-6 w-6" />
            <span className="absolute -bottom-1 -right-2.5 rounded-full bg-emerald-600 px-2 py-0.5 font-display text-[0.625rem] font-black text-white shadow-sm ring-2 ring-white dark:ring-zinc-950">
              $448
            </span>
          </div>
        </div>

        <div className="mt-2 text-center">
          <span className="block text-sm font-extrabold text-slate-900 dark:text-white">Mia Thompson</span>
          <span className="block text-[0.625rem] font-semibold text-rose-900/65 dark:text-white/55">
            42 Pacific Rd · Emergency Plumbing
          </span>
        </div>

        {/* Live cycling AI sync status ticker */}
        <div className="relative mt-1.5 grid h-5 w-full place-items-center">
          {statuses.map(({ text, anim, tone }) => (
            <span
              key={text}
              className={`${anim} ${tone} col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap text-[0.625rem] font-extrabold`}
            >
              <span className="call-dot h-1.5 w-1.5 rounded-full bg-current" />
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* Color-accented auto-logged activity pills visibly lifting & lighting up in sequence */}
      <div className="flex w-full flex-wrap items-center justify-center gap-2">
        {activities.map(({ icon: Icon, label, time, anim, pill, iconTone, sweep }) => (
          <div
            key={label}
            className={`${anim} ${pill} relative flex items-center gap-1.5 overflow-hidden rounded-full border py-1.5 pl-2 pr-3 text-[0.625rem] shadow-sm`}
          >
            <span
              aria-hidden="true"
              className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent"
              style={{ '--sweep-delay': sweep } as CSSProperties}
            />
            <span className={`relative grid h-5 w-5 place-items-center rounded-full ${iconTone}`}>
              <Icon className="h-2.5 w-2.5" />
            </span>
            <span className="relative font-extrabold text-slate-800 dark:text-white/90">{label}</span>
            <span className="relative text-[0.5625rem] font-semibold text-slate-500 dark:text-white/50">{time}</span>
          </div>
        ))}
      </div>

      {/* Bottom Outcome Pill with soft emerald tint & traveling light sweep */}
      <div className="relative flex items-center gap-2 overflow-hidden rounded-full border border-emerald-200/90 bg-emerald-50/90 px-4 py-2 shadow-[0_10px_24px_-14px_rgba(16,185,129,0.24)] dark:border-emerald-500/30 dark:bg-emerald-500/15">
        <span
          aria-hidden="true"
          className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
          style={{ '--sweep-delay': '1.2s' } as CSSProperties}
        />
        <BadgeCheck className="relative h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        <span className="relative text-xs font-extrabold text-emerald-900 dark:text-emerald-200">
          Full CRM updated with zero manual entry
        </span>
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 6 (LEFT) — EXPENSES & REPORTS: SMART EXPENSE CAPTURE
   Open-canvas floating receipt slip with continuous OCR laser scan ->
   live pulsing extracted chips -> shimmering profit gauge -> live footer.
   ============================================================================ */

export function ExpenseTrackerVisual() {
  const extracted = [
    { kind: 'Category', value: 'Materials', anim: 'animate-crm-event-1', sweep: '0.2s', tone: 'text-red-800 bg-rose-50 border-rose-200/90 dark:bg-rose-500/15 dark:text-rose-200 dark:border-rose-500/30' },
    { kind: 'Tax', value: 'GST $16.77', anim: 'animate-crm-event-2', sweep: '1.1s', tone: 'text-red-800 bg-rose-50 border-rose-200/90 dark:bg-rose-500/15 dark:text-rose-200 dark:border-rose-500/30' },
    { kind: 'Job #208', value: 'Job Done ✓', anim: 'animate-crm-event-3', sweep: '2.0s', tone: 'text-emerald-800 bg-emerald-50 border-emerald-200/90 dark:bg-emerald-500/15 dark:text-emerald-200 dark:border-emerald-500/30' },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-[24rem] flex-col items-center gap-3 px-2 py-2">
      {/* Floating dashed receipt slip with continuous laser OCR scan */}
      <div className="relative w-full max-w-[21.5rem] overflow-hidden rounded-2xl border border-dashed border-rose-300/85 bg-white/95 px-4 py-3 shadow-[0_14px_30px_-18px_rgba(15,23,42,0.18)] dark:border-white/15 dark:bg-zinc-950">
        <span
          aria-hidden="true"
          className="expscene-laser pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 bg-gradient-to-r from-transparent via-rose-500 to-transparent shadow-[0_0_8px_1px_rgba(225,29,72,0.45)]"
        />
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-rose-50 text-red-700 dark:bg-rose-500/15 dark:text-rose-300">
              <ScanLine className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <span className="block truncate text-xs font-extrabold text-slate-900 dark:text-white">
                Reece Plumbing Supply
              </span>
              <span className="flex items-center gap-1.5 text-[0.5625rem] font-semibold text-slate-400 dark:text-white/50">
                <span className="call-dot h-1.5 w-1.5 rounded-full bg-rose-500" />
                Receipt #RP-9041 · AI Reading…
              </span>
            </div>
          </div>
          <span className="font-display text-base font-black text-slate-900 dark:text-white">$184.50</span>
        </div>
      </div>

      {/* Clear micro-label explaining what AI extracts from the receipt */}
      <span className="text-[0.5625rem] font-extrabold uppercase tracking-wider text-rose-800/75 dark:text-rose-300/80">
        ↓ Auto-extracted &amp; tagged ↓
      </span>

      {/* Clearly labeled, sequentially spotlighted extraction pills */}
      <div className="grid w-full max-w-[21.5rem] grid-cols-3 gap-2">
        {extracted.map(({ kind, value, anim, sweep, tone }) => (
          <div
            key={value}
            className={`${anim} ${tone} relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border px-2 py-2 text-center shadow-sm`}
          >
            <span
              aria-hidden="true"
              className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent"
              style={{ '--sweep-delay': sweep } as CSSProperties}
            />
            <span className="relative text-[0.5rem] font-bold uppercase tracking-wider opacity-70">{kind}</span>
            <span className="relative mt-0.5 truncate text-[0.6875rem] font-extrabold">{value}</span>
          </div>
        ))}
      </div>

      {/* Floating open profit meter pill with continuous light sweep */}
      <div className="relative w-full max-w-[21.5rem] overflow-hidden rounded-full border border-zinc-200/80 bg-white/95 px-4 py-2.5 shadow-sm dark:border-white/10 dark:bg-zinc-950">
        <div className="flex items-center justify-between gap-2 text-[0.6875rem]">
          <span className="font-bold text-slate-600 dark:text-white/70">Job #208 Net Profit</span>
          <span className="font-extrabold text-emerald-700 dark:text-emerald-400">$263.50 (59%)</span>
        </div>
        <span className="relative mt-1.5 block h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-white/10">
          <span className="expscene-meter relative block h-full w-[59%] overflow-hidden rounded-full bg-emerald-500/85">
            <span
              aria-hidden="true"
              className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent"
              style={{ '--sweep-delay': '0.8s' } as CSSProperties}
            />
          </span>
        </span>
      </div>

      {/* Bottom Outcome Pill with subtle live light sweep */}
      <div className="relative flex items-center gap-2 overflow-hidden rounded-full border border-emerald-200/80 bg-white/95 px-4 py-2 shadow-[0_10px_24px_-16px_rgba(15,23,42,0.14)] dark:border-white/10 dark:bg-zinc-950">
        <span
          aria-hidden="true"
          className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-200/40 to-transparent"
          style={{ '--sweep-delay': '1.8s' } as CSSProperties}
        />
        <BadgeCheck className="relative h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        <span className="relative text-xs font-bold text-slate-700 dark:text-white/90">
          Receipts scanned &amp; categorized automatically
        </span>
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 6 (RIGHT) — EXPENSES & REPORTS: PRE-WORK SITE SAFETY & STATUS FORM
   Paper-form inspection checklist filled out before work starts (checking for
   open trenches, hazards, power/water isolation, perimeter safety & photos)
   with sleek sequential check-off animations and light sweeps.
   ============================================================================ */

export function AutoReportsVisual() {
  const formRows = [
    { label: 'No open trenches or ground hazards', badge: 'Clear', anim: 'animate-crm-event-1', sweep: '0.2s' },
    { label: 'Power & water isolation checked', badge: 'Safe', anim: 'animate-crm-event-2', sweep: '1.0s' },
    { label: 'Site perimeter & PPE verified', badge: 'Verified', anim: 'animate-crm-event-3', sweep: '1.8s' },
    { label: 'Before-work site photos attached', badge: '4 Photos', anim: 'animate-soft-pulse-seq', sweep: '2.5s' },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-[24rem] flex-col items-center gap-3 px-2 py-2">
      {/* Top Paper-Form Clipboard Header Pill with sleek light sweep */}
      <div className="relative flex items-center gap-2 overflow-hidden rounded-full border border-rose-200/85 bg-white/95 px-4 py-1.5 shadow-sm dark:border-white/15 dark:bg-zinc-950">
        <span
          aria-hidden="true"
          className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-rose-200/45 to-transparent"
          style={{ '--sweep-delay': '0s' } as CSSProperties}
        />
        <span className="relative grid h-5 w-5 place-items-center rounded-full bg-rose-50 text-red-700 dark:bg-rose-500/15 dark:text-rose-300">
          <FileCheck2 className="h-3 w-3" />
        </span>
        <span className="relative text-xs font-extrabold text-slate-900 dark:text-white">
          Pre-Work Site Safety Form
        </span>
        <span className="relative rounded-full bg-rose-50 px-2 py-0.5 text-[0.5625rem] font-extrabold text-red-800 dark:bg-rose-500/20 dark:text-rose-200">
          Job #208
        </span>
      </div>

      {/* Paper Inspection Checklist Rows being ticked off automatically */}
      <div className="relative flex w-full flex-col gap-2 py-0.5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-6 top-3 -z-10 w-px border-l border-dashed border-rose-300/65 dark:border-white/15"
        />
        <span
          aria-hidden="true"
          className="animate-track-pulse-y pointer-events-none absolute left-6 top-3 -z-10 h-6 w-1 rounded-full bg-gradient-to-b from-transparent via-rose-500/80 to-emerald-400/80"
          style={{ '--pulse-delay': '0.3s' } as CSSProperties}
        />

        {formRows.map(({ label, badge, anim, sweep }) => (
          <div
            key={label}
            className={`${anim} relative flex items-center gap-2.5 overflow-hidden rounded-full border border-zinc-200/80 bg-white/95 py-2 pl-2.5 pr-3.5 shadow-[0_10px_22px_-16px_rgba(15,23,42,0.16)] dark:border-white/10 dark:bg-zinc-950`}
          >
            <span
              aria-hidden="true"
              className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-emerald-200/35 to-transparent"
              style={{ '--sweep-delay': sweep } as CSSProperties}
            />
            <span className="relative grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
            </span>
            <span className="relative min-w-0 flex-1 truncate text-[0.6875rem] font-bold text-slate-800 dark:text-white/90">
              {label}
            </span>
            <span className="relative shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.5625rem] font-extrabold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              {badge}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Signed & Auto-Filed Form Pill with sleek light sweep */}
      <div className="relative flex items-center gap-2 overflow-hidden rounded-full border border-emerald-200/85 bg-emerald-50/90 px-4 py-2 shadow-[0_10px_24px_-14px_rgba(16,185,129,0.22)] dark:border-emerald-500/30 dark:bg-emerald-500/15">
        <span
          aria-hidden="true"
          className="animate-light-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
          style={{ '--sweep-delay': '2.2s' } as CSSProperties}
        />
        <BadgeCheck className="relative h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        <span className="relative text-xs font-extrabold text-emerald-900 dark:text-emerald-200">
          Site-Safety-Check.pdf · Signed &amp; Auto-Filed
        </span>
      </div>
    </div>
  )
}
