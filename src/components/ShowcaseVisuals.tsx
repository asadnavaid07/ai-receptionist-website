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
  Bot,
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
   TAB 1 (LEFT) — AI FRONT OFFICE: BOUNDED RADIAL CHANNEL CONSTELLATION
   Strictly contained geometry: everything lives inside one aspect-square box
   (max 20rem) whose SVG viewBox is also 100x100, so tethers always land
   exactly on the orbs at any width. Five channel orbs sit on a regular
   pentagon at radius 34% (inset well away from every edge), the dashed orbit
   ring is drawn at that same radius, and a single cycling reply chip below
   shows one channel being auto-answered at a time, synced to a highlight
   ring on that channel's orb. Nothing is positioned outside the box.
   ============================================================================ */

const FO_CENTER_X = 50
const FO_CENTER_Y = 48
const FO_RADIUS = 33

export function FrontOfficeChannelsVisual() {
  const channels: {
    Icon: IconType | LucideIcon
    label: string
    angle: number
    from: string
    incoming: string
    reply: string
    status: string
  }[] = [
    {
      Icon: FaInstagram,
      label: 'Social',
      angle: -90,
      from: 'Instagram DM',
      incoming: '“Saw your reel — callout fee?”',
      reply: '$90 flat, waived on repair',
      status: 'Replied',
    },
    {
      Icon: Mail,
      label: 'Email',
      angle: -18,
      from: 'Email Enquiry',
      incoming: '“Quote for a hot water unit?”',
      reply: 'Sent Quote #Q-208 ($448)',
      status: 'Sent',
    },
    {
      Icon: FaWhatsapp,
      label: 'WhatsApp',
      angle: 54,
      from: 'WhatsApp',
      incoming: '“Free Thursday morning?”',
      reply: 'Confirmed Thu 10:30 AM',
      status: 'Booked',
    },
    {
      Icon: Bot,
      label: 'Chatbot',
      angle: 126,
      from: 'Website Chat',
      incoming: '“Do you cover Northside?”',
      reply: 'Yes — lead saved & booked',
      status: 'Saved',
    },
    {
      Icon: MessageSquareText,
      label: 'SMS',
      angle: 198,
      from: 'SMS Text',
      incoming: '“Can a plumber come at 2pm?”',
      reply: 'Booked 2:00 PM · SMS sent',
      status: 'Booked',
    },
  ]

  const nodes = channels.map((c, i) => {
    const rad = (c.angle * Math.PI) / 180
    return {
      ...c,
      x: FO_CENTER_X + FO_RADIUS * Math.cos(rad),
      y: FO_CENTER_Y + FO_RADIUS * Math.sin(rad),
      // Each channel owns a clean 2s slot in the shared 10s fo-cycle loop.
      delay: `${i * 2}s`,
    }
  })

  return (
    <div className="relative mx-auto flex w-full max-w-[24.5rem] flex-col items-center gap-3.5 px-1 py-1">
      {/* Header status pill — balances the Mia Thompson bar on the right card */}
      <div className="mx-auto flex w-fit items-center gap-3 rounded-full border border-zinc-200/80 bg-white px-4 py-2 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-zinc-950">
        <span className="relative grid h-8 w-8 shrink-0 place-items-center">
          <span className="animate-launcher-ping absolute inset-0 rounded-full bg-viz/30" />
          <span className="relative grid h-8 w-8 place-items-center rounded-full bg-viz/15 text-viz">
            <Sparkles className="h-4 w-4" />
          </span>
        </span>
        <span className="min-w-0">
          <span className="block truncate text-xs font-black text-ink sm:text-sm dark:text-white">
            Omnichannel Auto-Reply
          </span>
          <span className="block truncate text-[0.6875rem] font-bold text-viz">
            5 channels active · Instant response
          </span>
        </span>
      </div>

      {/* Strictly bounded square stage scaled up ~15% for laptop readability.
          Unified brand-red & white palette matching PhoneAnsweringVisual. */}
      <div className="relative aspect-square w-full max-w-[21.5rem]">
        {/* Deeper crimson ambient aura for crisp contrast */}
        <div className="pointer-events-none absolute inset-[10%] rounded-full bg-[radial-gradient(circle,rgba(185,28,28,0.22),rgba(185,28,28,0.06)_54%,transparent_72%)] blur-xl dark:bg-[radial-gradient(circle,rgba(220,38,38,0.28),transparent_72%)]" />

        {/* Undistorted SVG orbit rings + brand-red synced signal beams */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          {/* Outer dashed orbit ring */}
          <circle
            cx={FO_CENTER_X}
            cy={FO_CENTER_Y}
            r={FO_RADIUS}
            stroke="rgb(185 28 28 / 0.32)"
            strokeWidth="1.25"
            strokeDasharray="3.5 4"
            vectorEffect="non-scaling-stroke"
          />
          {/* Mid & inner contrast rings */}
          <circle
            cx={FO_CENTER_X}
            cy={FO_CENTER_Y}
            r="22"
            fill="rgb(185 28 28 / 0.08)"
            stroke="rgb(185 28 28 / 0.22)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx={FO_CENTER_X}
            cy={FO_CENTER_Y}
            r="14"
            fill="rgb(185 28 28 / 0.14)"
            stroke="rgb(185 28 28 / 0.28)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />

          {nodes.map(({ label, x, y, delay }) => {
            const d = `M ${FO_CENTER_X} ${FO_CENTER_Y} L ${x.toFixed(2)} ${y.toFixed(2)}`
            return (
              <g key={label}>
                <path
                  d={d}
                  stroke="rgb(185 28 28 / 0.34)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={d}
                  pathLength={1}
                  stroke="rgb(220 38 38)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  className="animate-fo-beam"
                  style={{ '--fo-delay': delay } as CSSProperties}
                />
              </g>
            )
          })}
        </svg>

        {/* Central Callacy AI Hub Orb — higher contrast ring & deeper shadow */}
        <div
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${FO_CENTER_X}%`, top: `${FO_CENTER_Y}%` }}
        >
          <span className="animate-halo absolute inset-0 rounded-full border-2 border-viz/55" />
          <div className="relative grid h-14 w-14 place-items-center rounded-full bg-white shadow-[0_18px_42px_-10px_rgba(185,28,28,0.65)] ring-2 ring-viz/30 sm:h-[4.5rem] sm:w-[4.5rem] dark:bg-zinc-950 dark:ring-viz/45">
            <img src="/logo-64.webp" alt="Callacy" width="44" height="44" className="h-8 w-8 rounded-full sm:h-11 sm:w-11" />
          </div>
          <span className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-viz to-deep px-2.5 py-0.5 text-[0.5rem] font-black uppercase tracking-wider text-white shadow-md">
            Auto-Reply
          </span>
        </div>

        {/* 5 Unified Brand-Red & White Channel Orbs */}
        {nodes.map(({ Icon, label, x, y, delay }) => (
          <div
            key={label}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <div
              className="animate-fo-orb-lift relative grid h-10 w-10 place-items-center sm:h-12 sm:w-12"
              style={{ '--fo-delay': delay } as CSSProperties}
            >
              <span
                aria-hidden="true"
                className="animate-fo-ring pointer-events-none absolute inset-0 rounded-full ring-4 ring-viz/45"
                style={{ '--fo-delay': delay } as CSSProperties}
              />
              <span className="relative grid h-full w-full place-items-center rounded-full bg-white text-viz shadow-[0_12px_28px_-10px_rgba(185,28,28,0.45)] ring-2 ring-viz/25 dark:bg-zinc-950 dark:ring-viz/35">
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </span>
            </div>
            <span className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-[0.5625rem] font-black text-ink shadow-sm ring-1 ring-zinc-200/90 sm:text-[0.6875rem] dark:bg-zinc-900 dark:text-white dark:ring-white/15">
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Synced Live Auto-Reply Card — unified brand-red badge & non-truncating copy */}
      <div className="grid w-full">
        {nodes.map(({ Icon, label, from, incoming, reply, status, delay }) => (
          <div
            key={label}
            className="animate-fo-cycle col-start-1 row-start-1 flex w-full min-w-0 items-center gap-3 rounded-2xl border border-zinc-200/80 bg-white px-3.5 py-2.5 shadow-[0_16px_36px_-18px_rgba(15,23,42,0.4)] dark:border-white/10 dark:bg-zinc-950"
            style={{ '--fo-delay': delay } as CSSProperties}
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-viz to-deep text-white shadow-glow">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs font-black text-ink dark:text-white">{from}</span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[0.5625rem] font-black text-emerald-600 dark:text-emerald-400">
                  <CheckCheck className="h-3 w-3" />
                  {status}
                </span>
              </div>
              <p className="truncate text-[0.6875rem] font-semibold text-ink/60 dark:text-white/60">{incoming}</p>
              <p className="truncate text-[0.6875rem] font-bold text-viz">{reply}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 2 (LEFT) — WEBSITE & SEO: 3-NODE CURVED JOURNEY ARC
   Exact aspect-[16/10] stage matching viewBox 320x200 1:1. Each medallion's
   coordinate is anchored strictly to the circle center so the curved SVG
   highway enters/exits dead-center at every screen width, paced smoothly on a
   9s sequential loop (01 Buy Domain -> 02 Build Website -> 03 Go Live).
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
    ring: string
    halo: string
    x: number
    y: number
    delay: string
  }[] = [
    {
      step: '01',
      title: 'Buy Domain',
      sub: 'rapidfix.com · SSL',
      statusTitle: 'Step 1 · Domain Claimed',
      statusDetail: 'rapidfix.com registered & SSL auto-configured',
      statusTag: 'Connected',
      Icon: Lock,
      ring: 'from-viz to-rose-600',
      halo: 'ring-viz/40',
      x: 18,
      y: 62,
      delay: '0s',
    },
    {
      step: '02',
      title: 'Build Website',
      sub: 'AI layout & copy',
      statusTitle: 'Step 2 · Website Assembled',
      statusDetail: 'Mobile-first layout, copy & AI chat built in 5 min',
      statusTag: 'Built',
      Icon: Sparkles,
      ring: 'from-viz to-deep',
      halo: 'ring-viz/40',
      x: 50,
      y: 26,
      delay: '3s',
    },
    {
      step: '03',
      title: 'Go Live',
      sub: '99/100 · Mobile ready',
      statusTitle: 'Step 3 · Live & Indexing',
      statusDetail: 'Published at 99/100 speed — ready for Google #1',
      statusTag: 'Live',
      Icon: Globe,
      ring: 'from-emerald-500 to-teal-500',
      halo: 'ring-emerald-500/40',
      x: 82,
      y: 62,
      delay: '6s',
    },
  ]

  return (
    <div className="relative mx-auto flex w-full max-w-[25rem] flex-col items-center gap-4 px-1 py-1">
      {/* Top domain pill — balances the Google search pill on the right card */}
      <div className="flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-4 py-2 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-zinc-950">
        <Lock className="h-3.5 w-3.5 text-emerald-500" />
        <span className="text-xs font-black text-ink dark:text-white">https://rapidfix.com</span>
        <span className="rounded-full bg-viz/10 px-2 py-0.5 text-[0.5625rem] font-black text-viz">5 min launch</span>
      </div>

      {/* Exact 16:10 stage matching viewBox 320x200 so curve & medallions align 1:1 */}
      <div className="relative aspect-[16/10] w-full">
        {/* Soft crimson glow behind arc */}
        <div className="pointer-events-none absolute inset-x-10 top-4 h-36 rounded-full bg-viz/15 blur-3xl" />

        {/* Sweeping Curved SVG Journey Path split into Segment 1 (01->02) & Segment 2 (02->03) */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 320 200"
          fill="none"
          aria-hidden="true"
        >
          {/* Base dashed guide path passing dead-center through (57.6,124) -> (160,52) -> (262.4,124) */}
          <path
            d="M 57.6 124 C 86 52, 126 52, 160 52 C 194 52, 234 52, 262.4 124"
            stroke="rgb(185 28 28 / 0.25)"
            strokeWidth="2.5"
            strokeDasharray="5 5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Segment 1: Buy Domain -> Build Website */}
          <path
            d="M 57.6 124 C 86 52, 126 52, 160 52"
            pathLength={1}
            stroke="rgb(220 38 38)"
            strokeWidth="3.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="animate-journey-arc-1"
          />

          {/* Segment 2: Build Website -> Go Live */}
          <path
            d="M 160 52 C 194 52, 234 52, 262.4 124"
            pathLength={1}
            stroke="rgb(16 185 129)"
            strokeWidth="3.2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="animate-journey-arc-2"
          />
        </svg>

        {/* 3 Circular Milestone Medallions — anchored to exact circle centers */}
        {milestones.map(({ step, title, sub, Icon, ring, halo, x, y, delay }) => (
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
                className={`animate-journey-ring pointer-events-none absolute inset-0 rounded-full ring-4 ${halo}`}
                style={{ '--j-delay': delay } as CSSProperties}
              />
              <div className="relative grid h-full w-full place-items-center rounded-full bg-white p-1.5 shadow-[0_18px_38px_-12px_rgba(15,23,42,0.45)] ring-1 ring-zinc-200/80 dark:bg-zinc-950 dark:ring-white/15">
                <span className={`grid h-full w-full place-items-center rounded-full bg-gradient-to-br ${ring} text-white`}>
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
              </div>
              <span className="absolute -right-1.5 -top-1 rounded-full bg-zinc-900 px-1.5 py-0.5 text-[0.5rem] font-black text-white shadow-sm dark:bg-white dark:text-zinc-900">
                {step}
              </span>
            </div>

            {/* Label hung below circle center so SVG arc stays pixel-aligned */}
            <div className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-center">
              <span className="block text-xs font-black text-ink sm:text-[0.8125rem] dark:text-white">{title}</span>
              <span className="block text-[0.5625rem] font-bold text-ink/55 sm:text-[0.625rem] dark:text-white/55">
                {sub}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Synced Sequential Step Card (cycles cleanly 01 -> 02 -> 03) */}
      <div className="mt-4 grid w-full">
        {milestones.map(({ step, statusTitle, statusDetail, statusTag, Icon, ring, delay }) => (
          <div
            key={step}
            className="animate-journey-step col-start-1 row-start-1 flex w-full min-w-0 items-center gap-3 rounded-2xl border border-zinc-200/80 bg-white px-3.5 py-2.5 shadow-[0_16px_36px_-18px_rgba(15,23,42,0.38)] dark:border-white/10 dark:bg-zinc-950"
            style={{ '--j-delay': delay } as CSSProperties}
          >
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-sm ${ring}`}>
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs font-black text-ink dark:text-white">{statusTitle}</span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[0.5625rem] font-black text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3 w-3" />
                  {statusTag}
                </span>
              </div>
              <p className="truncate text-[0.6875rem] font-semibold text-ink/60 dark:text-white/60">{statusDetail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
   TAB 2 (RIGHT) — WEBSITE & SEO: RISING CURVE & #1 TROPHY ORBIT
   Open-canvas animated SVG growth curve with a glowing #1 circular badge
   climbing above #8 and #3 milestones + clean Google search pill.
   ============================================================================ */

export function SeoRankingVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col items-center py-2">
      {/* Floating Google Search Pill */}
      <div className="flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-zinc-950">
        <Search className="h-3.5 w-3.5 text-viz" />
        <span className="text-xs font-black text-ink dark:text-white">“emergency plumber near me”</span>
      </div>

      {/* Open Growth Trajectory Canvas (zero boxes!) */}
      <div className="relative mt-2 h-[15.5rem] w-full">
        <svg className="h-full w-full overflow-visible" viewBox="0 0 320 200" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="seoCurveFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(220 38 38)" stopOpacity="0.24" />
              <stop offset="100%" stopColor="rgb(220 38 38)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal elevation guides */}
          {[55, 110, 165].map((y) => (
            <line key={y} x1="16" y1={y} x2="304" y2={y} stroke="currentColor" className="text-ink/[0.06] dark:text-white/[0.07]" strokeDasharray="4 6" />
          ))}

          {/* Area fill under growth spline */}
          <path
            d="M 24 172 C 88 168, 128 134, 178 96 C 222 62, 250 46, 286 38 L 286 184 L 24 184 Z"
            fill="url(#seoCurveFill)"
          />

          {/* Animated Rising Growth Spline */}
          <path
            d="M 24 172 C 88 168, 128 134, 178 96 C 222 62, 250 46, 286 38"
            pathLength={1}
            className="seoscene-spark stroke-viz"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>

        {/* Past rank dots (#8 and #3) */}
        <span className="absolute bottom-[14%] left-[10%] grid h-8 w-8 place-items-center rounded-full bg-white text-[0.625rem] font-black text-ink/45 shadow-md ring-1 ring-zinc-200 dark:bg-zinc-900 dark:text-white/45 dark:ring-white/10">
          #8
        </span>
        <span className="absolute bottom-[43%] left-[51%] grid h-9 w-9 place-items-center rounded-full bg-white text-[0.625rem] font-black text-viz/75 shadow-md ring-1 ring-viz/25 dark:bg-zinc-900">
          #3
        </span>

        {/* Hero #1 Circular Trophy Node at peak */}
        <div className="animate-float-gentle absolute right-[4%] top-[8%] flex flex-col items-center">
          <div className="relative">
            <span className="animate-halo absolute inset-0 rounded-full border-2 border-viz/50" />
            <div className="relative grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-viz to-deep text-white shadow-glow ring-4 ring-white dark:ring-zinc-950">
              <span className="font-display text-xl font-black">#1</span>
            </div>
          </div>
          <span className="mt-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[0.5625rem] font-black text-emerald-600 dark:text-emerald-400">
            +312% calls
          </span>
        </div>

        {/* Floating SEO Proof Pills */}
        <span className="absolute left-[6%] top-[24%] rounded-full border border-zinc-100 bg-white px-3 py-1 text-[0.5625rem] font-black text-ink shadow-md dark:border-white/10 dark:bg-zinc-950 dark:text-white">
          24 Local Pages Indexed
        </span>
        <span className="absolute left-[22%] top-[44%] rounded-full border border-zinc-100 bg-white px-3 py-1 text-[0.5625rem] font-black text-viz shadow-md dark:border-white/10 dark:bg-zinc-950">
          Weekly Auto-Blogs
        </span>
      </div>

      <div className="mt-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-zinc-950">
        <TrendingUp className="h-4 w-4 text-viz" />
        <span className="text-xs font-black text-ink dark:text-white">Ranking #1 on Google &amp; AI Search</span>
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
        <span className="text-xs font-black text-ink dark:text-white">Booked &amp; synced — zero double-bookings</span>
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
