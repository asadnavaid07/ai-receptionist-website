/* ---------------------------------------------------------------------------
   The animated service visuals, in one place. Each is a self-contained scene
   with no props, so a section can drop one in and get the whole animation.

   Every scene comes in a pair — what the AI does, and what happens without it
   (PhoneAnsweringVisual / MissedCallVisual, ReplyDeskVisual /
   StalledInboxVisual, ThreadStreamVisual / MissedThreadVisual,
   SiteWidgetVisual / AbandonedChatVisual) — so the two can be shown side by
   side and only the behaviour differs.

   Only PhoneAnsweringVisual is currently on a page (the Features section of
   the landing page), and only its keyframes have been ported: they live at the
   bottom of index.css. The rest need their own keyframes before they will
   animate.
--------------------------------------------------------------------------- */
import type { CSSProperties, ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import type { IconType } from 'react-icons'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp, FaXTwitter } from 'react-icons/fa6'
import {
  ArrowLeftRight,
  AtSign,
  BadgeCheck,
  Bot,
  CalendarCheck,
  Clapperboard,
  CheckCheck,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  Hand,
  Headphones,
  Heart,
  Inbox,
  MailCheck,
  MailWarning,
  MessageSquareText,
  MousePointer2,
  PhoneCall,
  Play,
  PhoneMissed,
  PhoneOff,
  ReceiptText,
  Reply,
  Send,
  Share2,
  Sparkles,
  TriangleAlert,
  User,
  UserX,
  Voicemail,
  Wrench,
} from 'lucide-react'

/* ------------------------------------------------------- AI Phone Answering */

/* Concentric halo rings behind a headset orb, with icon bubbles drifting
   around the edge, each tethered back to the orb. Used by the phone hero and
   its "Friendly Greetings" row.

   A bubble's `top`/`left` are its *centre*, not its top-left corner: the
   tether lines have to end somewhere exact, and deriving a centre from a
   corner would mean knowing the bubble's rem size as a percentage of a
   container that changes width. */
type HaloBubble = {
  icon: LucideIcon
  label?: string
  /* Class tying the bubble to a slot in the caller's storyline. */
  scene?: string
  /* Percentages, and the bubble's centre rather than its top-left — see below. */
  top: string
  left: string
  size?: string
  delay?: string
  shift?: string
}

export function HaloOrb({
  bubbles = [],
  caption,
  dots = false,
  orbSize = 'h-24 w-24',
  className = '',
  // Opt-in extras for the hero: a staged activation, a turning orbit, and
  // pulses travelling out along the tethers. Off by default so the smaller
  // "Friendly Greetings" orb stays calm.
  live = false,
}: {
  bubbles?: HaloBubble[]
  caption?: ReactNode
  dots?: boolean
  orbSize?: string
  className?: string
  live?: boolean
}) {
  // Where the orb sits, and so where every tether starts.
  const hub = { x: 50, y: 46 }

  return (
    <div className={`relative aspect-square w-full ${className}`}>
      {/* Ambient wash — keeps the composition from reading as flat circles. */}
      <div className={`absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(220,38,38,0.20),rgba(220,38,38,0.06)_52%,transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_45%,rgba(240,90,90,0.24),rgba(240,90,90,0.07)_52%,transparent_70%)] ${live ? 'halo-sequence-ambient' : ''}`} />

      {/* Three static discs, each smaller and a shade stronger, give depth
          before the ripples animate over the top. */}
      {[
        ['h-[74%] w-[74%]', 'bg-viz/[0.07] ring-viz/10'],
        ['h-[54%] w-[54%]', 'bg-viz/[0.11] ring-viz/15'],
        ['h-[36%] w-[36%]', 'bg-viz/[0.16] ring-viz/20'],
      ].map(([size, tone], i) => (
        <span
          key={size}
          className={`absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full ring-1 ${size} ${tone} ${live ? `halo-sequence-disc-${i + 1}` : ''}`}
        />
      ))}

      {/* Ripples leaving the orb. */}
      <span className={live ? 'halo-sequence-ripples absolute inset-0' : 'absolute inset-0'}>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="animate-halo absolute left-1/2 top-[46%] h-[28%] w-[28%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-viz/40"
            style={{ '--halo-delay': `${i * 1.45}s` } as CSSProperties}
          />
        ))}
      </span>

      {live && (
        <>
          {/* Dashed ring turning outside the halo. Two elements again: the
              outer centres it, the inner does the turning, because the spin
              would otherwise replace the centring translate. */}
          <span className="halo-sequence-orbit pointer-events-none absolute left-1/2 top-[46%] h-[66%] w-[66%] -translate-x-1/2 -translate-y-1/2">
            <span className="halo-orbit block h-full w-full rounded-full border border-dashed border-viz/25" />
          </span>

          {/* Voice level ringing the orb. Each bar needs three transforms —
              rotate into place, push out to the radius, then scale with the
              voice — and an animation only owns one, so they are nested. */}
        </>
      )}

      {/* Tethers out to the bubbles. Drawn before the orb so the solid disc
          covers where they all meet, and stretched to the box with
          preserveAspectRatio="none" — safe here because the box is square, and
          non-scaling-stroke keeps the line a crisp hairline either way. */}
      {bubbles.length > 0 && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {bubbles.map(({ top, left }, i) => (
            <g key={i} className={live ? `animate-callscene-link-${i + 1}` : ''} style={{ '--link-delay': `${i * 0.55}s` } as CSSProperties}>
              <line
                x1={hub.x}
                y1={hub.y}
                x2={parseFloat(left)}
                y2={parseFloat(top)}
                className="halo-link stroke-viz/35"
                strokeWidth="1.5"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              {live && (
                <line
                  x1={hub.x}
                  y1={hub.y}
                  x2={parseFloat(left)}
                  y2={parseFloat(top)}
                  className="halo-packet stroke-viz"
                  strokeWidth="3"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </g>
          ))}
        </svg>
      )}

      {/* Orb: breathing glow behind a solid white disc. */}
      <span className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2">
        <span className={`animate-orb-breathe absolute inset-0 rounded-full bg-viz/40 blur-2xl ${live ? 'halo-sequence-core-glow' : ''}`} />
        <span
          className={`relative grid ${orbSize} place-items-center rounded-full bg-white shadow-[0_18px_44px_-14px_rgba(220,38,38,0.55)] ring-1 ring-viz/10 dark:bg-zinc-950 dark:ring-white/10`}
        >
          <span className="halo-logo-wrap relative grid h-14 w-14 place-items-center rounded-full">
            <img
              src="/logo.webp"
              alt="Callacy"
              className="halo-logo h-14 w-14 rounded-full object-cover"
            />
            {live && (
              <>
                <span className="halo-auto-click absolute inset-0 rounded-full border-2 border-viz" aria-hidden="true" />
                <MousePointer2 className="halo-auto-pointer pointer-events-none absolute h-5 w-5 fill-white text-viz drop-shadow-[0_3px_4px_rgba(15,23,42,.5)]" aria-hidden="true" />
              </>
            )}
          </span>
        </span>
      </span>

      {live && (
        <span className="halo-live-state absolute left-1/2 top-[63%] z-20 grid -translate-x-1/2 place-items-center" aria-hidden="true">
          {[
            ['animate-callscene-state-answer', 'Answering instantly'],
            ['animate-callscene-state-listen', 'Listening'],
            ['animate-callscene-state-understand', 'Understanding request'],
            ['animate-callscene-state-book', 'Booking the job'],
            ['animate-callscene-state-done', 'Call handled'],
          ].map(([scene, label]) => (
            <span key={label} className={`${scene} col-start-1 row-start-1 flex w-max items-center gap-1.5 rounded-full border border-viz/15 bg-white/95 px-2.5 py-1 text-[0.5625rem] font-black uppercase tracking-[0.12em] text-viz shadow-sm backdrop-blur dark:border-white/10 dark:bg-zinc-950/95`}>
              <i className="h-1.5 w-1.5 rounded-full bg-current" />
              {label}
            </span>
          ))}
        </span>
      )}

      {caption && (
        <div className="animate-pop-loop absolute left-1/2 top-[72%] z-20 w-max max-w-[min(22rem,92%)] -translate-x-1/2">
          {/* Tail, pointing back up at the orb. */}
          <span className="absolute -top-[5px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 rounded-[3px] border-l border-t border-zinc-100 bg-white dark:border-white/10 dark:bg-zinc-950" />
          <p className="relative flex items-center justify-center gap-2 rounded-2xl border border-zinc-100 bg-white px-5 py-3.5 text-center text-sm font-bold text-ink shadow-[0_18px_40px_-18px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-zinc-950 dark:text-white">
            {caption}
            {dots && (
              <span className="flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="call-dot h-1.5 w-1.5 rounded-full bg-viz"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </span>
            )}
          </p>
        </div>
      )}

      {/* Outer span centres the bubble on its coordinate, inner span drifts:
          the drift animates `transform`, which would otherwise replace the
          centring translate and pull every bubble off its tether. */}
      {bubbles.map(({ icon: Icon, label, scene = '', top, left, size = 'h-14 w-14', delay = '0s', shift = '0px' }, i) => (
        <span key={i} className={`absolute -translate-x-1/2 -translate-y-1/2 ${scene}`} style={{ top, left }}>
          <span
            className={`animate-drift flex ${size} items-center justify-center gap-1.5 rounded-full bg-white text-viz shadow-[0_14px_30px_-12px_rgba(15,23,42,0.35)] ring-1 ring-viz/10 dark:bg-zinc-950 dark:ring-white/10`}
            style={{ '--drift-delay': delay, '--drift-x': shift } as CSSProperties}
          >
            <Icon className="h-5 w-5 shrink-0" />
            {label && <span className="whitespace-nowrap text-[0.625rem] font-black text-ink dark:text-white">{label}</span>}
          </span>
        </span>
      ))}
    </div>
  )
}

/* The phone when there is nobody free to pick it up. Deliberately concrete
   where the orb beside it is abstract — a real handset with a real recents
   list — because the argument here is the tally, not the idea. The call at the
   top rings for the whole loop and is never answered, while the missed calls
   stack up underneath on the shared `pile-*` slots (index.css). */
export function MissedCallVisual() {
  const recents: { icon: LucideIcon; name: string; detail: string; time: string; lost?: boolean; scene: string }[] = [
    { icon: PhoneMissed, name: 'Mia Thompson', detail: 'Burst pipe · rang out', time: '8:12 AM', scene: 'animate-pile-1' },
    { icon: Voicemail, name: 'Unknown caller', detail: 'Voicemail · 0:04, hung up', time: '11:03 AM', scene: 'animate-pile-2' },
    { icon: PhoneMissed, name: 'Dan R.', detail: 'No voicemail left', time: '1:47 PM', scene: 'animate-pile-3' },
    { icon: UserX, name: 'Priya K.', detail: 'Called someone else', time: '4:20 PM', lost: true, scene: 'animate-pile-4' },
  ]

  return (
    <div className="relative mx-auto w-full max-w-[15rem] py-6">
      <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-rose-500/10 blur-3xl" />

      <div className="relative -rotate-2 rounded-[2.25rem] border-[7px] border-zinc-200 bg-white shadow-[0_40px_80px_-36px_rgba(15,23,42,0.65)] dark:border-zinc-800 dark:bg-zinc-950">
        <span className="absolute left-1/2 top-2 h-1.5 w-14 -translate-x-1/2 rounded-full bg-zinc-200 dark:bg-zinc-800" />

        <div className="px-3.5 pb-4 pt-7">
          {/* The call currently ringing out. The ring never stops, because
              nobody ever gets to it. */}
          <div className="relative flex items-center gap-2.5 rounded-xl bg-rose-500/[0.08] px-2.5 py-2.5 ring-1 ring-rose-500/25">
            <span className="relative grid h-9 w-9 shrink-0 place-items-center">
              <span className="animate-launcher-ping absolute inset-0 rounded-full bg-rose-500/35" />
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-rose-500/15 text-rose-500">
                <PhoneCall className="ring-shake h-4 w-4" />
              </span>
            </span>
            <div className="min-w-0">
              <p className="truncate text-[0.6875rem] font-black text-ink dark:text-white">Incoming · mobile</p>
              <p className="truncate text-[0.5625rem] font-bold text-rose-500">Ringing · 24 seconds</p>
            </div>
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-[0.5625rem] font-black uppercase tracking-[0.14em] text-ink/35 dark:text-white/35">
            Recents
            <span className="rounded-full bg-rose-500/15 px-1.5 py-0.5 text-rose-500">4 missed</span>
          </p>

          <ul className="mt-1.5 space-y-1.5">
            {recents.map(({ icon: Icon, name, detail, time, lost, scene }) => (
              <li
                key={name}
                className={`${scene} flex items-center gap-2 rounded-lg border border-zinc-100 px-2 py-1.5 dark:border-white/10`}
              >
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${
                    lost ? 'bg-rose-500/15 text-rose-500' : 'bg-zinc-100 text-ink/40 dark:bg-white/10 dark:text-white/40'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.625rem] font-black text-ink dark:text-white">{name}</span>
                  <span
                    className={`block truncate text-[0.5625rem] font-bold ${
                      lost ? 'text-rose-500' : 'text-ink/40 dark:text-white/40'
                    }`}
                  >
                    {detail}
                  </span>
                </span>
                <span className="shrink-0 text-[0.5625rem] font-bold text-ink/35 dark:text-white/35">{time}</span>
              </li>
            ))}
          </ul>

          {/* Where the AI card has a greeting, this has an apology. */}
          <p className="mt-3 rounded-xl bg-zinc-50 px-2.5 py-2 text-center text-[0.5625rem] font-bold text-ink/40 dark:bg-white/[0.05] dark:text-white/40">
            “Sorry we missed you — leave a message after the tone.”
          </p>
        </div>
      </div>

      {/* The person the phone is ringing for. The tally underneath only means
          something if you can see there is someone on the other end of it who
          would answer if they could — so they flinch on the same beat as the
          ring and still cannot get to it. */}
      <div className="ring-nudge absolute -right-7 top-12 flex items-center gap-2.5 rounded-2xl border border-zinc-100 bg-white px-3 py-2 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-zinc-100 text-ink/45 dark:bg-white/10 dark:text-white/45">
          <User className="h-4 w-4" />
          <span className="absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full border-2 border-white bg-rose-500 text-white dark:border-zinc-950">
            <PhoneOff className="h-2 w-2" />
          </span>
        </span>
        <span className="grid">
          <b className="text-[0.6875rem] font-black leading-tight text-ink dark:text-white">You</b>
          <small className="text-[0.5625rem] font-bold text-ink/45 dark:text-white/45">Hands full on a job</small>
        </span>
      </div>

      <div className="animate-pile-badge absolute -bottom-2 -left-6 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-3.5 py-2 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <PhoneMissed className="h-4 w-4 text-rose-500" />
        <span className="text-xs font-black text-ink dark:text-white">4 missed today</span>
      </div>
    </div>
  )
}

/* The call being taken, built around the halo orb rather than replacing it —
   the orb reads as a voice, which is right; what it lacked was any sign that a
   *call* was being handled. So the orb keeps the centre and the call wraps it:
   who is on the line above, what is being said below, and what the AI pulled
   out of the conversation beside it.

   The order carries the claim. The spoken lines run first and the captured
   details appear behind them, because the point is that the details come out of
   the conversation rather than being typed in. One 7s storyline on a loop
   (`callscene-*` in index.css), so it replays for whoever scrolls to it. */
export function PhoneAnsweringVisual() {
  // Stacked in one spot under the orb, so these play one at a time.
  const spoken = [
    { from: 'ai', text: 'Thanks for calling RapidFix Plumbing — how can I help?', scene: 'animate-callscene-line-1' },
    { from: 'caller', text: 'A pipe has burst under my kitchen sink.', scene: 'animate-callscene-line-2' },
    { from: 'ai', text: 'I have a plumber near you — I can book them within the hour.', scene: 'animate-callscene-line-3' },
  ]

  const captured = [
    { label: 'Name', value: 'Mia Thompson', scene: 'animate-callscene-field-1' },
    { label: 'Email', value: 'mia@email.com', scene: 'animate-callscene-field-2' },
    { label: 'Intent', value: 'Emergency repair', scene: 'animate-callscene-field-3' },
    { label: 'Address', value: '42 Pacific Hwy', scene: 'animate-callscene-field-4' },
  ]

  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Who is on the line, and the fact it was picked up straight away. */}
      <div className="animate-callscene-callbar mx-auto flex w-fit items-center gap-3 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-20px_rgba(15,23,42,0.4)] dark:border-white/10 dark:bg-zinc-950">
        <span className="relative grid h-9 w-9 shrink-0 place-items-center">
          <span className="animate-launcher-ping absolute inset-0 rounded-full bg-viz/30" />
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-viz/12 text-viz">
            <PhoneCall className="h-4 w-4" />
          </span>
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-black text-ink dark:text-white">Mia Thompson</span>
          <span className="block truncate text-[0.6875rem] font-bold text-viz">
            Answered on the first ring · 00:32
          </span>
        </span>
        {/* Voice level, so the orb reads as someone actually talking. */}
        <span className="flex h-6 shrink-0 items-center gap-[3px]">
          {[10, 18, 12, 22, 14].map((h, i) => (
            <span
              key={i}
              className="callscene-bar w-[3px] rounded-full bg-viz"
              style={{ height: `${h}px`, '--bar-delay': `${i * 0.12}s` } as CSSProperties}
            />
          ))}
        </span>
      </div>

      {/* The orb, unchanged apart from losing its fixed caption — the lines
          below say more than a single frozen greeting could. */}
      <div className="relative">
        <HaloOrb
          live
          className="mx-auto -mt-2 max-w-[19rem]"
          bubbles={[
            { icon: PhoneCall, label: 'Answers', scene: 'animate-callscene-capability-1', top: '14%', left: '20%', size: 'h-10 px-3', delay: '0s', shift: '-5px' },
            { icon: Sparkles, label: 'Understands', scene: 'animate-callscene-capability-2', top: '24%', left: '84%', size: 'h-10 px-3', delay: '.8s', shift: '5px' },
            { icon: FileText, label: 'Captures', scene: 'animate-callscene-capability-3', top: '52%', left: '76%', size: 'h-10 px-3', delay: '1.6s', shift: '5px' },
            { icon: CalendarCheck, label: 'Books', scene: 'animate-callscene-capability-4', top: '79%', left: '82%', size: 'h-10 px-3', delay: '2.4s', shift: '4px' },
            { icon: ReceiptText, label: 'Quote', scene: 'animate-callscene-capability-5', top: '83%', left: '22%', size: 'h-10 px-3', delay: '3.2s', shift: '-4px' },
            { icon: User, label: 'Transfer to human', scene: 'animate-callscene-capability-6', top: '49%', left: '14%', size: 'h-10 px-3', delay: '4s', shift: '-5px' },
          ]}
        />

        <aside
          className="animate-callscene-lead-panel absolute left-1/2 top-[88%] z-20 w-[23rem] max-w-full rounded-xl border border-zinc-100 bg-white/95 p-2 shadow-[0_16px_32px_-18px_rgba(15,23,42,.5)] backdrop-blur dark:border-white/10 dark:bg-zinc-950/95"
          aria-label="Captured lead details"
        >
          <p className="mb-1.5 flex items-center gap-1.5 px-1 text-[0.5625rem] font-black uppercase tracking-[0.14em] text-viz">
            <FileText className="h-3 w-3" /> Captured lead
          </p>
          <div className="grid grid-cols-4 gap-1">
            {captured.map(({ label, value, scene }) => (
              <span key={label} className={`${scene} min-w-0 rounded-md bg-zinc-50 px-2 py-1.5 dark:bg-white/5`}>
                <span className="block text-[0.5rem] font-black uppercase tracking-wider text-ink/35 dark:text-white/35">{label}</span>
                <span className="mt-0.5 block truncate text-[0.5625rem] font-black text-ink dark:text-white">{value}</span>
              </span>
            ))}
          </div>
        </aside>
      </div>

      {/* The conversation itself, in the spot the caption used to hold. The
          lines share one box so the composition never shifts under them. */}
      <div className="relative -mt-6 grid min-h-[5.5rem] place-items-start">
        {spoken.map(({ from, text, scene }) => (
          <p
            key={text}
            className={`${scene} col-start-1 row-start-1 w-full max-w-[24rem] justify-self-center rounded-2xl border border-zinc-100 bg-white px-5 py-3.5 text-center text-sm font-bold shadow-[0_18px_40px_-18px_rgba(15,23,42,0.35)] dark:border-white/10 dark:bg-zinc-950 ${
              from === 'ai' ? 'text-ink dark:text-white' : 'text-ink/60 dark:text-white/60'
            }`}
          >
            {/* Says who is speaking, so the alternation is legible. */}
            <span
              className={`mb-1 block text-[0.5625rem] font-black uppercase tracking-[0.16em] ${
                from === 'ai' ? 'text-viz' : 'text-ink/35 dark:text-white/35'
              }`}
            >
              {from === 'ai' ? 'AI receptionist' : 'Caller'}
            </span>
            {text}
          </p>
        ))}
      </div>

      <div className="animate-callscene-booked mx-auto mt-3 flex w-fit items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
        <span className="text-sm font-black text-ink dark:text-white">Job booked · plumber on the way</span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------- AI Email Responder */

/* A tilted "reply desk" — a stacked inbox panel where enquiries land row by
   row, the assistant drafts underneath, and the reply leaves as a paper plane.
   Every part runs off one 12s storyline (`mailscene-*` in index.css) so the
   order always reads: enquiry in, draft written, reply sent. */
export function ReplyDeskVisual() {
  const incoming = [
    { icon: FileText, tag: 'Quote', name: 'Sarah M.', subject: 'Price for a new install?', scene: 'animate-mailscene-row-1' },
    { icon: CalendarCheck, tag: 'Booking', name: 'Dan R.', subject: 'Free Tuesday morning?', scene: 'animate-mailscene-row-2' },
    { icon: TriangleAlert, tag: 'Urgent', name: 'Priya K.', subject: 'Leak under the sink', scene: 'animate-mailscene-row-3' },
  ]

  return (
    <div className="relative w-full px-2 py-6 sm:px-4">
      {/* Ghost panels behind the main one — the stack reads as a full inbox
          rather than a single floating card. */}
      <div className="absolute inset-x-6 top-10 bottom-2 -rotate-3 rounded-[1.75rem] border border-viz/15 bg-viz/[0.06] dark:border-white/10 dark:bg-white/[0.03]" />
      <div className="absolute inset-x-3 top-6 bottom-4 rotate-2 rounded-[1.75rem] border border-viz/10 bg-white/60 backdrop-blur dark:border-white/10 dark:bg-white/[0.04]" />

      <div className="relative -rotate-1 rounded-[1.75rem] border border-zinc-100 bg-white p-5 shadow-[0_36px_80px_-40px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-zinc-950">
        {/* Window chrome */}
        <div className="flex items-center gap-3 border-b border-zinc-100 pb-4 dark:border-white/10">
          <span className="flex gap-1.5">
            {['bg-rose-400/70', 'bg-amber-400/70', 'bg-emerald-400/70'].map((tone) => (
              <span key={tone} className={`h-2.5 w-2.5 rounded-full ${tone}`} />
            ))}
          </span>
          <span className="flex items-center gap-2 text-sm font-black text-ink dark:text-white">
            <Inbox className="h-4 w-4 text-viz" />
            Inbox
          </span>
          <span className="ml-auto flex items-center gap-1.5 rounded-full bg-viz/10 px-2.5 py-1 text-xs font-black text-viz">
            <span className="call-dot h-1.5 w-1.5 rounded-full bg-viz" />
            Live
          </span>
        </div>

        {/* Enquiries landing one after another */}
        <div className="mt-4 space-y-2">
          {incoming.map(({ icon: Icon, tag, name, subject, scene }) => (
            <div
              key={name}
              className={`${scene} flex items-center gap-3 rounded-xl bg-zinc-50 px-3 py-2.5 dark:bg-white/[0.04]`}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-viz/10 text-viz">
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-black text-ink dark:text-white">{name}</span>
                <span className="block truncate text-xs font-medium text-ink/50 dark:text-white/50">{subject}</span>
              </span>
              <span className="shrink-0 rounded-full bg-viz/10 px-2 py-0.5 text-[0.625rem] font-black uppercase tracking-wider text-viz">
                {tag}
              </span>
            </div>
          ))}
        </div>

        {/* Hand-off strip between inbox and draft. The chip moves through
            drafting, sending and sent: without a status that visibly changes,
            the card looks identical at every point in the loop and nothing
            says the reply went out on its own. */}
        <div className="animate-mailscene-draft mt-4 flex items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-viz/30" />
          <span className="relative grid">
            {[
              { icon: Sparkles, label: 'Drafting reply', scene: 'animate-mailscene-status-1', tone: 'border-viz/20 bg-viz/5 text-viz' },
              { icon: Send, label: 'Sending', scene: 'animate-mailscene-status-2', tone: 'border-viz/30 bg-viz/10 text-viz' },
              { icon: MailCheck, label: 'Sent', scene: 'animate-mailscene-status-3', tone: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500' },
            ].map(({ icon: Icon, label, scene, tone }) => (
              <span
                key={label}
                className={`${scene} ${tone} col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[0.6875rem] font-black uppercase tracking-wider`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </span>
            ))}
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-viz/30" />
        </div>

        {/* The reply writing itself */}
        <div className="animate-mailscene-draft mt-4 rounded-2xl border border-viz/15 bg-viz/[0.04] p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <p className="flex items-center gap-2 text-xs font-bold text-ink/50 dark:text-white/50">
            <AtSign className="h-3.5 w-3.5 text-viz" />
            To Sarah M.
          </p>
          <p className="mt-2 text-sm font-black text-ink dark:text-white">
            Thanks for your enquiry
            <span className="tw-caret">|</span>
          </p>
          <div className="mt-3 space-y-2">
            {['88%', '100%', '62%'].map((width, i) => (
              <span
                key={width}
                className={`animate-mailscene-line-${i + 1} block h-2.5 rounded-full bg-viz/40`}
                style={{ '--line-w': width } as CSSProperties}
              />
            ))}
          </div>

          {/* Nobody presses this — that is the whole point of the tab. */}
          <div className="relative mt-4">
            <span className="animate-mailscene-button flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-viz to-deep py-2 text-xs font-black text-white shadow-glow">
              <Send className="h-3.5 w-3.5" />
              Send reply
            </span>
            <span className="animate-mailscene-press pointer-events-none absolute left-1/2 top-1/2 h-12 w-12 rounded-full bg-viz/40" />
          </div>
        </div>
      </div>

      {/* Sent confirmation, overlapping the panel edge */}
      <div className="animate-mailscene-sent absolute -bottom-1 right-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <MailCheck className="h-4 w-4 text-emerald-500" />
        <span className="text-sm font-black text-ink dark:text-white">Sent in 38s</span>
      </div>

      {/* Paper plane arcing away from the desk */}
      <span className="animate-mailscene-plane pointer-events-none absolute right-8 top-8 grid h-10 w-10 place-items-center rounded-full bg-viz text-white shadow-glow">
        <Send className="h-4 w-4" />
      </span>
    </div>
  )
}

/* The same desk on a normal week. Deliberately the quieter animation of the
   two: nothing here is being written or sent, so the only movement is the pile
   growing (`pile-*` in index.css). The draft has been open for two days and the
   send button never lights up — the stillness is the argument. */
export function StalledInboxVisual() {
  const waiting = [
    { icon: FileText, name: 'Sarah M.', subject: 'Price for a new install?', age: '2 days ago', scene: 'animate-pile-1' },
    { icon: CalendarCheck, name: 'Dan R.', subject: 'Free Tuesday morning?', age: 'Yesterday', scene: 'animate-pile-2' },
    { icon: TriangleAlert, name: 'Priya K.', subject: 'Leak under the sink', age: '4 hours ago', scene: 'animate-pile-3' },
  ]

  return (
    <div className="relative w-full px-2 py-6 sm:px-4">
      <div className="absolute inset-x-6 top-10 bottom-2 -rotate-3 rounded-[1.75rem] border border-rose-500/15 bg-rose-500/[0.06] dark:border-white/10 dark:bg-white/[0.03]" />
      <div className="absolute inset-x-3 top-6 bottom-4 rotate-2 rounded-[1.75rem] border border-rose-500/10 bg-white/60 backdrop-blur dark:border-white/10 dark:bg-white/[0.04]" />

      <div className="relative -rotate-1 rounded-[1.75rem] border border-zinc-100 bg-white p-5 shadow-[0_36px_80px_-40px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-zinc-950">
        <div className="flex items-center gap-3 border-b border-zinc-100 pb-4 dark:border-white/10">
          <span className="flex gap-1.5">
            {['bg-rose-400/70', 'bg-amber-400/70', 'bg-emerald-400/70'].map((tone) => (
              <span key={tone} className={`h-2.5 w-2.5 rounded-full ${tone}`} />
            ))}
          </span>
          <span className="flex items-center gap-2 text-sm font-black text-ink dark:text-white">
            <Inbox className="h-4 w-4 text-ink/40 dark:text-white/40" />
            Inbox
          </span>
          <span className="ml-auto flex items-center gap-1.5 rounded-full bg-rose-500/10 px-2.5 py-1 text-xs font-black text-rose-500">
            <span className="call-dot h-1.5 w-1.5 rounded-full bg-rose-500" />
            47 unread
          </span>
        </div>

        {/* Enquiries landing and then just sitting there. */}
        <div className="mt-4 space-y-2">
          {waiting.map(({ icon: Icon, name, subject, age, scene }) => (
            <div
              key={name}
              className={`${scene} flex items-center gap-3 rounded-xl bg-zinc-50 px-3 py-2.5 dark:bg-white/[0.04]`}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-zinc-200/70 text-ink/40 dark:bg-white/10 dark:text-white/40">
                <Icon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-black text-ink dark:text-white">{name}</span>
                <span className="block truncate text-xs font-medium text-ink/50 dark:text-white/50">{subject}</span>
              </span>
              <span className="shrink-0 rounded-full bg-rose-500/10 px-2 py-0.5 text-[0.625rem] font-black uppercase tracking-wider text-rose-500">
                {age}
              </span>
            </div>
          ))}
        </div>

        {/* Where the hand-off strip sits on the AI card, nothing is happening. */}
        <div className="mt-4 flex items-center gap-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-zinc-200 dark:to-white/15" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[0.6875rem] font-black uppercase tracking-wider text-ink/40 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/40">
            <Clock className="h-3.5 w-3.5" />
            No reply started
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-zinc-200 dark:to-white/15" />
        </div>

        {/* A draft opened days ago and abandoned mid-sentence. */}
        <div className="mt-4 rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <p className="flex items-center gap-2 text-xs font-bold text-ink/40 dark:text-white/40">
            <AtSign className="h-3.5 w-3.5" />
            Draft · saved 2 days ago
          </p>
          <p className="mt-2 text-sm font-black text-ink/60 dark:text-white/50">
            Hi Sarah, thanks for getting in
            <span className="tw-caret text-ink/40 dark:text-white/40">|</span>
          </p>
          <div className="mt-3 space-y-2">
            {['46%', '22%'].map((width) => (
              <span
                key={width}
                className="block h-2 rounded-full bg-zinc-200 dark:bg-white/10"
                style={{ width }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* The outcome, mirroring "Sent in 38s" on the AI card. */}
      <div className="animate-pile-badge absolute -bottom-1 right-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <MailWarning className="h-4 w-4 text-rose-500" />
        <span className="text-sm font-black text-ink dark:text-white">3 still unanswered</span>
      </div>
    </div>
  )
}

/* --------------------------------------------------------- AI Text Messaging */

const thread = [
  { from: 'them', text: 'Hi, need someone out to Kedron this week.' },
  { from: 'us', text: 'Easy — I’ve got Thursday 9–11am or Friday 1–3pm open.' },
  { from: 'them', text: 'Thursday works 👍' },
  { from: 'us', text: 'Booked ✅ Thursday 9–11am, 42 Gordon St, Kedron.' },
  { from: 'them', text: 'Perfect, thanks!' },
  { from: 'us', text: 'Confirmation sent, job’s in the calendar. Reminder goes out Wednesday 6pm.' },
]

/* The same enquiry, handled by a person with a job on. Each message lands on
   its own slot in one 15s storyline (keyframes in index.css) so they pile up
   unanswered while the clock in the header runs on — the pile is the point, so
   they hold on screen together rather than each fading as the next arrives. */
const missedThread: { time: string; text: string; lost?: boolean; scene: string }[] = [
  { time: '9:02 AM', text: 'Hi, do you cover Northside? Need someone Thursday.', scene: 'animate-pile-1' },
  { time: '11:47 AM', text: 'Just following up — are you free this week?', scene: 'animate-pile-2' },
  { time: '2:15 PM', text: 'Hello? Still waiting to hear back.', scene: 'animate-pile-3' },
  { time: '4:38 PM', text: 'Never mind, went with someone else.', lost: true, scene: 'animate-pile-4' },
]

export function MissedThreadVisual() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* Same wash as the AI thread, in the warning hue — the two cards are
          meant to be read as a pair. */}
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-rose-500/10 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-zinc-100 bg-white shadow-[0_36px_80px_-40px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-zinc-950">
        <div className="flex items-center gap-3 border-b border-zinc-100 px-5 py-4 dark:border-white/10">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-zinc-100 text-ink/40 dark:bg-white/10 dark:text-white/40">
            <User className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-black text-ink dark:text-white">Jess T.</p>
            {/* <p className="truncate text-xs font-semibold text-ink/45 dark:text-white/45">+61 4•• ••• 218</p> */}
          </div>
          <span className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full bg-rose-500/10 px-2.5 py-1 text-xs font-black text-rose-500">
            <span className="call-dot h-1.5 w-1.5 rounded-full bg-rose-500" />
            Unread
          </span>
        </div>

        <div className="relative h-72 space-y-3 overflow-hidden px-4 py-3">
          {missedThread.map(({ time, text, lost, scene }) => (
            <div key={time} className={`${scene} flex flex-col items-start gap-1`}>
              <span
                className={`max-w-[85%] rounded-2xl rounded-bl-md px-4 py-2.5 text-sm font-semibold leading-6 ${
                  lost
                    ? 'bg-rose-500/10 text-rose-600 dark:text-rose-300'
                    : 'bg-zinc-100 text-ink dark:bg-white/10 dark:text-white'
                }`}
              >
                {text}
              </span>
              <span className="flex items-center gap-1 pl-1 text-[0.625rem] font-bold text-ink/35 dark:text-white/35">
                {time}
                {!lost && <span className="text-rose-500">· Delivered, not read</span>}
              </span>
            </div>
          ))}
        </div>

        {/* Composer: nobody is typing. The phone is face down on a workbench. */}
        <div className="flex items-center gap-3 border-t border-zinc-100 px-4 py-3.5 dark:border-white/10">
          <span className="flex flex-1 items-center gap-2 rounded-full bg-zinc-50 px-4 py-2.5 dark:bg-white/[0.06]">
            <span className="text-xs font-bold text-ink/35 dark:text-white/35">You’re on a job — no reply sent</span>
          </span>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-zinc-100 text-ink/25 dark:bg-white/10 dark:text-white/25">
            <Send className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* The outcome pill, mirroring "Replied in 20s" on the AI card. */}
      <div className="animate-pile-badge absolute -bottom-3 -left-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <UserX className="h-4 w-4 text-rose-500" />
        <span className="text-sm font-black text-ink dark:text-white">Lost after 7 hours</span>
      </div>
    </div>
  )
}

/* A customer thread that scrolls itself. The message list is rendered twice and
   the column travels exactly half its height, so the loop never shows a seam,
   while the composer bar underneath stays put. */
export function ThreadStreamVisual() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* Soft wash so the thread card lifts off the background. */}
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-viz/10 blur-3xl" />

      <div className="relative overflow-hidden rounded-[2rem] border border-zinc-100 bg-white shadow-[0_36px_80px_-40px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-zinc-950">
        {/* Thread header */}
        <div className="flex items-center gap-3 border-b border-zinc-100 px-5 py-4 dark:border-white/10">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-viz/10 text-viz">
            <User className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-black text-ink dark:text-white">Jess T.</p>
            {/* <p className="truncate text-xs font-semibold text-ink/45 dark:text-white/45">+61 4•• ••• 218</p> */}
          </div>
          <span className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full bg-viz/10 px-2.5 py-1 text-xs font-black text-viz">
            <span className="call-dot h-1.5 w-1.5 rounded-full bg-viz" />
            Auto-replying
          </span>
        </div>

        {/* The scrolling thread. The mask fades messages out at both ends so
            they appear to flow through the window rather than pop. */}
        <div
          className="relative h-72 overflow-hidden px-4 py-3"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent, black 12%, black 84%, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 12%, black 84%, transparent)',
          }}
        >
          <div className="animate-thread-scroll space-y-3">
            {[...thread, ...thread].map(({ from, text }, i) => (
              <div key={i} className={`flex ${from === 'us' ? 'justify-end' : 'justify-start'}`}>
                <span
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm font-semibold leading-6 ${
                    from === 'us'
                      ? 'rounded-br-md bg-viz text-white'
                      : 'rounded-bl-md bg-zinc-100 text-ink dark:bg-white/10 dark:text-white'
                  }`}
                >
                  {text}
                  {from === 'us' && (
                    <span className="mt-1 flex items-center justify-end gap-1 text-[0.625rem] font-bold text-white/70">
                      <CheckCheck className="h-3 w-3" />
                      Read
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Composer: the assistant is always mid-reply. */}
        <div className="flex items-center gap-3 border-t border-zinc-100 px-4 py-3.5 dark:border-white/10">
          <span className="flex flex-1 items-center gap-2 rounded-full bg-zinc-50 px-4 py-2.5 dark:bg-white/[0.06]">
            <span className="text-xs font-bold text-ink/45 dark:text-white/45">Typing</span>
            <span className="flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="call-dot h-1.5 w-1.5 rounded-full bg-viz"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </span>
          </span>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-viz text-white shadow-glow">
            <Send className="h-4 w-4" />
          </span>
        </div>
      </div>

      {/* Reply-speed pill, breaking the card edge. */}
      <div className="animate-bubble-pop absolute -bottom-3 -left-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <MessageSquareText className="h-4 w-4 text-emerald-500" />
        <span className="text-sm font-black text-ink dark:text-white">Replied in 20s</span>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- AI Chat Bot */

/* The widget as a visitor actually meets it — a browser window with the site
   behind it, the chat panel open in the corner, and a pointer reaching for a
   quick reply. Everything runs on one 14s storyline (see index.css). */
export function SiteWidgetVisual() {
  // Each line owns a slot in the storyline rather than a loose delay, so the
  // question never lands before the greeting.
  const messages = [
    { from: 'bot', text: 'Hi! Anything I can help you find?', scene: 'animate-scene-msg-1' },
    { from: 'them', text: 'Do you service Northside?', scene: 'animate-scene-msg-2' },
    { from: 'bot', text: 'We do — and we have a slot tomorrow.', scene: 'animate-scene-msg-3' },
  ]

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-viz/10 blur-3xl" />

      {/* Browser frame. The page behind the widget is deliberately abstract —
          it is the visitor's site, not ours. */}
      <div className="relative overflow-hidden rounded-[1.75rem] border border-zinc-100 bg-white shadow-[0_36px_80px_-40px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-zinc-950">
        <div className="flex items-center gap-3 border-b border-zinc-100 px-4 py-3 dark:border-white/10">
          <span className="flex gap-1.5">
            {['bg-rose-400/70', 'bg-amber-400/70', 'bg-emerald-400/70'].map((tone) => (
              <span key={tone} className={`h-2.5 w-2.5 rounded-full ${tone}`} />
            ))}
          </span>
          <span className="flex flex-1 items-center gap-2 rounded-full bg-zinc-50 px-3 py-1.5 dark:bg-white/[0.06]">
            <Globe className="h-3 w-3 shrink-0 text-viz" />
            <span className="truncate text-[0.6875rem] font-bold text-ink/45 dark:text-white/45">
              yourbusiness.com.au
            </span>
          </span>
        </div>

        {/* Skeleton page content sitting behind the widget. */}
        <div className="relative h-[19rem] px-5 py-5">
          <div className="space-y-2.5 opacity-70">
            <span className="block h-3 w-2/3 rounded-full bg-viz/15" />
            <span className="block h-3 w-1/2 rounded-full bg-viz/10" />
            <span className="mt-4 block h-2 w-full rounded-full bg-zinc-100 dark:bg-white/10" />
            <span className="block h-2 w-5/6 rounded-full bg-zinc-100 dark:bg-white/10" />
            <span className="block h-2 w-2/3 rounded-full bg-zinc-100 dark:bg-white/10" />
            <span className="mt-4 flex gap-2">
              <span className="h-7 w-24 rounded-full bg-viz/20" />
              <span className="h-7 w-20 rounded-full bg-zinc-100 dark:bg-white/10" />
            </span>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-14 rounded-xl bg-zinc-100 dark:bg-white/[0.07]" />
              ))}
            </div>
          </div>

          {/* The widget itself, anchored bottom-right like the real thing. It
              opens out of the launcher corner, so the scene starts the way a
              visitor's does. */}
          <div className="animate-scene-panel absolute bottom-4 right-4 w-[15rem] origin-bottom-right overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-[0_24px_50px_-20px_rgba(15,23,42,0.5)] dark:border-white/10 dark:bg-zinc-900">
            <div className="flex items-center gap-2 bg-gradient-to-r from-viz to-deep px-3 py-2.5 text-white">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20">
                <Bot className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-black">Chat with us</span>
              <span className="ml-auto flex items-center gap-1 text-[0.625rem] font-bold text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                Online
              </span>
            </div>

            <div className="space-y-2 px-3 py-3">
              {messages.map(({ from, text, scene }) => (
                <div key={text} className={`flex ${from === 'them' ? 'justify-end' : 'justify-start'}`}>
                  <span
                    className={`${scene} max-w-[88%] rounded-xl px-2.5 py-1.5 text-[0.6875rem] font-semibold leading-5 ${
                      from === 'them'
                        ? 'rounded-br-sm bg-viz text-white'
                        : 'rounded-bl-sm bg-zinc-100 text-ink dark:bg-white/10 dark:text-white'
                    }`}
                  >
                    {text}
                  </span>
                </div>
              ))}

              {/* Dots only while the bot is working out the answer. Held in the
                  layout so the panel does not jump when they appear. */}
              <div className="animate-scene-typing flex h-5 w-fit items-center gap-1.5 rounded-xl bg-zinc-100 px-2.5 dark:bg-white/10">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="call-dot h-1.5 w-1.5 rounded-full bg-viz"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>

              {/* Quick replies, then the pointer arrives and presses the first. */}
              <div className="animate-scene-chips relative flex flex-wrap gap-1.5 pt-1">
                <span className="animate-scene-press rounded-full border border-viz/30 px-2.5 py-1 text-[0.625rem] font-black text-viz">
                  Book a time
                </span>
                <span className="rounded-full border border-viz/30 px-2.5 py-1 text-[0.625rem] font-black text-viz">
                  Get a quote
                </span>

                {/* Ripple and pointer share the press frame. */}
                <span className="animate-scene-ripple pointer-events-none absolute left-7 top-2.5 h-8 w-8 rounded-full bg-viz/30" />
                <MousePointer2 className="animate-scene-cursor pointer-events-none absolute left-9 top-4 h-4 w-4 fill-ink text-white drop-shadow dark:fill-white dark:text-zinc-900" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Launcher bubble, pinging outside the frame. */}
      <span className="absolute -bottom-4 -right-3 grid h-14 w-14 place-items-center">
        <span className="animate-launcher-ping absolute inset-0 rounded-full bg-viz/40" />
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-viz text-white shadow-glow">
          <MessageSquareText className="h-6 w-6" />
        </span>
      </span>

      {/* Lead notification — lands only once the visitor has clicked. */}
      <div className="animate-scene-toast absolute -bottom-3 -left-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <BadgeCheck className="h-4 w-4 text-emerald-500" />
        <span className="text-sm font-black text-ink dark:text-white">New lead captured</span>
      </div>
    </div>
  )
}

/* The same widget with a person behind it instead of the bot. Built on the same
   frame so the two sit side by side and only the behaviour differs: the visitor
   asks, nobody is there, and the answer turns up twelve minutes after they have
   already gone. Runs on the shared `pile-*` slots (index.css). */
export function AbandonedChatVisual() {
  // Two shapes share the list: spoken messages, and the grey system notices
  // between them.
  const messages: {
    kind?: 'notice'
    icon?: LucideIcon
    from?: string
    text: string
    time?: string
    late?: boolean
    scene: string
  }[] = [
    { from: 'them', text: 'Do you service Northside?', time: '2:41 PM', scene: 'animate-pile-1' },
    { kind: 'notice', icon: Clock, text: 'No one is available — we’ll reply by email', scene: 'animate-pile-2' },
    { from: 'them', text: 'Anyone there?', time: '2:47 PM', scene: 'animate-pile-3' },
    { kind: 'notice', icon: UserX, text: 'Visitor left the site · 2:49 PM', scene: 'animate-pile-3' },
    { from: 'us', text: 'Hi! Sorry for the delay — yes we do.', time: '2:53 PM', late: true, scene: 'animate-pile-4' },
  ]

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-rose-500/10 blur-3xl" />

      <div className="relative overflow-hidden rounded-[1.75rem] border border-zinc-100 bg-white shadow-[0_36px_80px_-40px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-zinc-950">
        <div className="flex items-center gap-3 border-b border-zinc-100 px-4 py-3 dark:border-white/10">
          <span className="flex gap-1.5">
            {['bg-rose-400/70', 'bg-amber-400/70', 'bg-emerald-400/70'].map((tone) => (
              <span key={tone} className={`h-2.5 w-2.5 rounded-full ${tone}`} />
            ))}
          </span>
          <span className="flex flex-1 items-center gap-2 rounded-full bg-zinc-50 px-3 py-1.5 dark:bg-white/[0.06]">
            <Globe className="h-3 w-3 shrink-0 text-ink/40 dark:text-white/40" />
            <span className="truncate text-[0.6875rem] font-bold text-ink/45 dark:text-white/45">
              yourbusiness.com.au
            </span>
          </span>
        </div>

        <div className="relative h-[19rem] px-5 py-5">
          <div className="space-y-2.5 opacity-70">
            <span className="block h-3 w-2/3 rounded-full bg-zinc-200 dark:bg-white/15" />
            <span className="block h-3 w-1/2 rounded-full bg-zinc-100 dark:bg-white/10" />
            <span className="mt-4 block h-2 w-full rounded-full bg-zinc-100 dark:bg-white/10" />
            <span className="block h-2 w-5/6 rounded-full bg-zinc-100 dark:bg-white/10" />
            <span className="block h-2 w-2/3 rounded-full bg-zinc-100 dark:bg-white/10" />
            <span className="mt-4 flex gap-2">
              <span className="h-7 w-24 rounded-full bg-zinc-200 dark:bg-white/15" />
              <span className="h-7 w-20 rounded-full bg-zinc-100 dark:bg-white/10" />
            </span>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-14 rounded-xl bg-zinc-100 dark:bg-white/[0.07]" />
              ))}
            </div>
          </div>

          <div className="absolute bottom-4 right-4 w-[15rem] overflow-hidden rounded-2xl border border-zinc-100 bg-white shadow-[0_24px_50px_-20px_rgba(15,23,42,0.5)] dark:border-white/10 dark:bg-zinc-900">
            {/* Grey header, and "Away" where the bot says "Online". */}
            <div className="flex items-center gap-2 bg-zinc-200 px-3 py-2.5 text-ink dark:bg-white/10 dark:text-white">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-white/50 dark:bg-white/10">
                <User className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-black">Chat with us</span>
              <span className="ml-auto flex items-center gap-1 text-[0.625rem] font-bold text-ink/50 dark:text-white/50">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                Away
              </span>
            </div>

            <div className="space-y-2 px-3 py-3">
              {messages.map(({ kind, icon: Icon, from, text, time, late, scene }, i) =>
                kind === 'notice' ? (
                  <div key={i} className={`${scene} flex items-center justify-center gap-1.5 py-0.5`}>
                    {Icon && <Icon className="h-3 w-3 shrink-0 text-ink/35 dark:text-white/35" />}
                    <span className="text-[0.625rem] font-bold text-ink/35 dark:text-white/35">{text}</span>
                  </div>
                ) : (
                  <div key={i} className={`${scene} flex flex-col ${from === 'them' ? 'items-end' : 'items-start'}`}>
                    <span
                      className={`max-w-[88%] rounded-xl px-2.5 py-1.5 text-[0.6875rem] font-semibold leading-5 ${
                        from === 'them'
                          ? 'rounded-br-sm bg-zinc-300 text-ink dark:bg-white/20 dark:text-white'
                          : 'rounded-bl-sm bg-zinc-100 text-ink dark:bg-white/10 dark:text-white'
                      }`}
                    >
                      {text}
                    </span>
                    <span className="mt-0.5 text-[0.5625rem] font-bold text-ink/35 dark:text-white/35">
                      {time}
                      {late && <span className="text-rose-500"> · 12 min too late</span>}
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Launcher, sitting there unlit — no ping, because nothing is happening. */}
      <span className="absolute -bottom-4 -right-3 grid h-14 w-14 place-items-center">
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-zinc-200 text-ink/40 dark:bg-white/10 dark:text-white/40">
          <MessageSquareText className="h-6 w-6" />
        </span>
      </span>

      {/* The outcome, mirroring "New lead captured". */}
      <div className="animate-pile-badge absolute -bottom-3 -left-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <UserX className="h-4 w-4 text-rose-500" />
        <span className="text-sm font-black text-ink dark:text-white">Lead clicked away</span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- Dashboard */

/* The product itself. Unlike the other visuals this one is a real screenshot,
   so the motion stays light: a sheen passing over the glass and two figures
   stamping in at the corners. */
export function DashboardVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-viz/10 blur-3xl" />

      <div className="relative overflow-hidden rounded-[1.5rem] border border-zinc-100 bg-white p-2 shadow-[0_36px_80px_-40px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-zinc-950">
        {/* Sheen crossing the screen, so the panel reads as live glass. */}
        <span className="animate-scan pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-transparent via-white/25 to-transparent" />

        <img
          src="/whitedash.jpeg"
          alt="The Callacy dashboard: calls, appointments, and summaries in one view"
          className="w-full rounded-[1.15rem] dark:hidden"
        />
        <img
          src="/darkdash.jpeg"
          alt="The Callacy dashboard: calls, appointments, and summaries in one view"
          className="hidden w-full rounded-[1.15rem] dark:block"
        />
      </div>

      {/* Figures lifting off the screenshot. */}
      <div
        className="animate-stamp absolute -left-3 top-8 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950"
        style={{ '--stamp-delay': '0s' } as CSSProperties}
      >
        <PhoneCall className="h-4 w-4 text-viz" />
        <span className="text-sm font-black text-ink dark:text-white">26 calls today</span>
      </div>

      <div
        className="animate-stamp absolute -bottom-3 right-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950"
        style={{ '--stamp-delay': '0.8s' } as CSSProperties}
      >
        <CalendarCheck className="h-4 w-4 text-emerald-500" />
        <span className="text-sm font-black text-ink dark:text-white">12 jobs booked</span>
      </div>
    </div>
  )
}

/* --------------------------------------------------- Invoicing and Quoting */

/* The half of the job that happens before the invoice: a quote written at the
   kitchen table. Line items go on, the total tallies, Send is pressed, and the
   customer accepts — one 12s storyline (`quotescene-*` in index.css), so the
   press always lands after there is something to send. */
export function QuoteBuilderVisual() {
  const lines = [
    { label: 'Callout', amount: '$90.00', scene: 'animate-quotescene-row-1' },
    { label: 'Labour · 2 hrs', amount: '$240.00', scene: 'animate-quotescene-row-2' },
    { label: 'Parts', amount: '$118.00', scene: 'animate-quotescene-row-3' },
  ]

  return (
    <div className="relative mx-auto w-full max-w-sm px-2 py-6">
      <div className="absolute inset-x-5 top-9 bottom-2 -rotate-3 rounded-[1.5rem] border border-viz/15 bg-viz/[0.06] dark:border-white/10 dark:bg-white/[0.03]" />

      <div className="relative overflow-hidden rounded-[1.5rem] border border-zinc-100 bg-white p-5 shadow-[0_36px_80px_-40px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-zinc-950">
        <span className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-viz/10 to-transparent" />

        <div className="relative flex items-center gap-3 border-b border-zinc-100 pb-4 dark:border-white/10">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-viz/10 text-viz">
            <FileText className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-black text-ink dark:text-white">Quote #Q-208</p>
            <p className="truncate text-xs font-semibold text-ink/45 dark:text-white/45">42 Pacific Hwy · on site</p>
          </div>
          <span className="ml-auto shrink-0 rounded-full bg-viz/10 px-2.5 py-1 text-[0.625rem] font-black uppercase tracking-wider text-viz">
            Drafting
          </span>
        </div>

        {/* Line items going on the quote as the job is walked. */}
        <ul className="relative mt-4 space-y-2">
          {lines.map(({ label, amount, scene }) => (
            <li
              key={label}
              className={`${scene} flex items-center gap-2.5 rounded-xl bg-zinc-50 px-3 py-2.5 dark:bg-white/[0.04]`}
            >
              <Wrench className="h-4 w-4 shrink-0 text-viz" />
              <span className="text-sm font-bold text-ink dark:text-white">{label}</span>
              <span className="ml-auto font-display text-sm font-black text-ink dark:text-white">{amount}</span>
            </li>
          ))}
        </ul>

        <div className="animate-quotescene-total relative mt-4 flex items-center gap-2 border-t border-zinc-100 pt-4 dark:border-white/10">
          <span className="text-xs font-black uppercase tracking-[0.18em] text-viz">Quote total</span>
          <span className="ml-auto font-display text-2xl font-black text-ink dark:text-white">$448.00</span>
        </div>

        {/* Send, pressed on the spot. The ripple shares the press frame. */}
        <div className="relative mt-4">
          <span className="animate-quotescene-send flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-viz to-deep py-2.5 text-sm font-black text-white shadow-glow">
            <Send className="h-4 w-4" />
            Send quote
          </span>
          <span className="animate-quotescene-press pointer-events-none absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-viz/40" />
        </div>
      </div>

      {/* The reply, landing once the quote is out. */}
      <div className="animate-quotescene-accepted absolute -bottom-1 right-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <BadgeCheck className="h-4 w-4 text-emerald-500" />
        <span className="text-sm font-black text-ink dark:text-white">Accepted in 6 min</span>
      </div>
    </div>
  )
}

/* A quote becoming a paid invoice: line items stamp in, the total lands, and a
   PAID mark slams across the document. */
export function InvoiceQuoteVisual() {
  const lines = [
    { label: 'Callout', amount: '$90.00', delay: '0s' },
    { label: 'Labour · 2 hrs', amount: '$240.00', delay: '0.5s' },
    { label: 'Parts', amount: '$118.00', delay: '1s' },
  ]

  return (
    <div className="relative mx-auto w-full max-w-sm px-2 py-6">
      {/* Ghost copy behind the document — a quote and its invoice. */}
      <div className="absolute inset-x-5 top-9 bottom-2 rotate-3 rounded-[1.5rem] border border-viz/15 bg-viz/[0.06] dark:border-white/10 dark:bg-white/[0.03]" />

      <div className="relative overflow-hidden rounded-[1.5rem] border border-zinc-100 bg-white p-5 shadow-[0_36px_80px_-40px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-zinc-950">
        {/* Sheen sweeping the document as it is drawn up. */}
        <span className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-viz/10 to-transparent" />

        <div className="relative flex items-center gap-3 border-b border-zinc-100 pb-4 dark:border-white/10">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-viz/10 text-viz">
            <ReceiptText className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-black text-ink dark:text-white">Invoice #1042</p>
            <p className="truncate text-xs font-semibold text-ink/45 dark:text-white/45">From quote, same day</p>
          </div>
          <span className="ml-auto shrink-0 rounded-full bg-viz/10 px-2.5 py-1 text-[0.625rem] font-black uppercase tracking-wider text-viz">
            Sent
          </span>
        </div>

        {/* Line items landing one at a time. */}
        <ul className="relative mt-4 space-y-2">
          {lines.map(({ label, amount, delay }) => (
            <li
              key={label}
              className="animate-stamp flex items-center gap-2.5 rounded-xl bg-zinc-50 px-3 py-2.5 dark:bg-white/[0.04]"
              style={{ '--stamp-delay': delay } as CSSProperties}
            >
              <Wrench className="h-4 w-4 shrink-0 text-viz" />
              <span className="text-sm font-bold text-ink dark:text-white">{label}</span>
              <span className="ml-auto font-display text-sm font-black text-ink dark:text-white">{amount}</span>
            </li>
          ))}
        </ul>

        <div
          className="animate-stamp relative mt-4 flex items-center gap-2 border-t border-zinc-100 pt-4 dark:border-white/10"
          style={{ '--stamp-delay': '1.5s' } as CSSProperties}
        >
          <span className="text-xs font-black uppercase tracking-[0.18em] text-viz">Total due</span>
          <span className="ml-auto font-display text-2xl font-black text-ink dark:text-white">$448.00</span>
        </div>

        {/* The rubber stamp landing across the document. */}
        <span className="animate-paid-slam pointer-events-none absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-xl border-[3px] border-emerald-500/70 px-3 py-1.5 text-lg font-black uppercase tracking-[0.2em] text-emerald-500/80">
          <CheckCircle2 className="h-5 w-5" />
          Paid
        </span>
      </div>

      {/* Confirmation pill, breaking the card edge. */}
      <div className="animate-reply-send absolute -bottom-1 right-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <BadgeCheck className="h-4 w-4 text-emerald-500" />
        <span className="text-sm font-black text-ink dark:text-white">Invoice accepted</span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------- AI Social */

/* The pair for the Social channel. Left: one clip that never got posted, and
   four accounts going quiet behind it. Right: the same clip, published to all
   four at once.

   Both are keyed off the same asset on purpose — the argument is not "make
   more content", it is "the content you already filmed never made it out". */
/* The accounts side of the same job, told as two screens.

   Screen one wires the channels in. Screen two is what that buys you: Callacy
   answering on Facebook by itself. Screen one leaves completely rather than
   staying behind the second — the point is that the setup is over.

   Runs on the same `socialscene-*` storyline as the publisher beside it, so
   the two desktops move together rather than competing for attention. */
export function SocialConnectedVisual() {
  /* x is the tile's centre in the connector viewBox (0–300), which is also
     what the curve below it is aimed at — one number drives both. `hex` is
     the platform's own colour, used for its connector as well as its chip, so
     the wire and the account it feeds are visibly the same thing. */
  const accounts: {
    Icon: IconType
    name: string
    x: number
    delay: string
    hex: string
    tone: string
    chip: string
  }[] = [
    { Icon: FaInstagram, name: 'Instagram', x: 30, delay: '0s', hex: '#E4405F', tone: 'text-[#E4405F]', chip: 'bg-[#E4405F]/10 ring-[#E4405F]/25' },
    { Icon: FaFacebookF, name: 'Facebook', x: 90, delay: '0.2s', hex: '#1877F2', tone: 'text-[#1877F2]', chip: 'bg-[#1877F2]/10 ring-[#1877F2]/25' },
    { Icon: FaWhatsapp, name: 'WhatsApp', x: 150, delay: '0.4s', hex: '#25D366', tone: 'text-[#25D366]', chip: 'bg-[#25D366]/10 ring-[#25D366]/25' },
    { Icon: FaXTwitter, name: 'X', x: 210, delay: '0.6s', hex: '#71717A', tone: 'text-ink dark:text-white', chip: 'bg-ink/10 ring-ink/20 dark:bg-white/10 dark:ring-white/20' },
    { Icon: FaLinkedinIn, name: 'LinkedIn', x: 270, delay: '0.8s', hex: '#0A66C2', tone: 'text-[#0A66C2]', chip: 'bg-[#0A66C2]/10 ring-[#0A66C2]/25' },
  ]

  /* Screen two: every connected inbox working on its own. Theirs on the left,
     Callacy's on the right in that channel's own colour, then the actions it
     took. `at` is the box's base beat in seconds, and `roll` is how long its
     thread takes to travel — both differ per box so the four cascade in and
     then drift at their own pace rather than moving in lockstep. */
  const inboxes: {
    Icon: IconType
    name: string
    tone: string
    chip: string
    bubble: string
    messages: { from: 'them' | 'ai'; text: string }[]
    actions: { Icon: LucideIcon; label: string }[]
    at: number
    roll: string
  }[] = [
    {
      Icon: FaFacebookF,
      name: 'Facebook',
      tone: 'text-[#1877F2]',
      chip: 'bg-[#1877F2]/10',
      bubble: '#1877F2',
      messages: [
        { from: 'them', text: 'Do you open Saturdays?' },
        { from: 'ai', text: '9am–2pm. Want a slot?' },
        { from: 'them', text: 'Yes please, around 10.' },
        { from: 'ai', text: 'Booked for 10am Saturday.' },
      ],
      actions: [
        { Icon: Reply, label: 'Replied' },
        { Icon: MessageSquareText, label: 'Commented' },
        { Icon: Heart, label: 'Liked' },
      ],
      at: 0,
      roll: '15s',
    },
    {
      Icon: FaInstagram,
      name: 'Instagram',
      tone: 'text-[#E4405F]',
      chip: 'bg-[#E4405F]/10',
      bubble: '#E4405F',
      messages: [
        { from: 'them', text: 'Do you cover Northside?' },
        { from: 'ai', text: 'We do — booking you in.' },
        { from: 'them', text: 'How soon can someone come?' },
        { from: 'ai', text: 'Tomorrow 8am is free.' },
      ],
      actions: [
        { Icon: Reply, label: 'Replied' },
        { Icon: MessageSquareText, label: 'Commented' },
        { Icon: Heart, label: 'Liked' },
      ],
      at: 0.5,
      roll: '17s',
    },
    {
      Icon: FaWhatsapp,
      name: 'WhatsApp',
      tone: 'text-[#25D366]',
      chip: 'bg-[#25D366]/10',
      bubble: '#25D366',
      messages: [
        { from: 'them', text: 'Burst pipe, need someone now' },
        { from: 'ai', text: 'Tech on the way, 25 min.' },
        { from: 'them', text: 'Thank you!' },
        { from: 'ai', text: 'Tracking link just sent.' },
      ],
      /* No likes on WhatsApp, so the third beat is the thing that actually
         happens there: the job lands on the calendar. */
      actions: [
        { Icon: Reply, label: 'Replied' },
        { Icon: CalendarCheck, label: 'Booked' },
        { Icon: CheckCircle2, label: 'Confirmed' },
      ],
      at: 1,
      roll: '16s',
    },
    {
      Icon: FaLinkedinIn,
      name: 'LinkedIn',
      tone: 'text-[#0A66C2]',
      chip: 'bg-[#0A66C2]/10',
      bubble: '#0A66C2',
      messages: [
        { from: 'them', text: 'Do you take commercial work?' },
        { from: 'ai', text: 'We do — sending details.' },
        { from: 'them', text: 'Who do I speak to?' },
        { from: 'ai', text: 'Our ops lead will call today.' },
      ],
      actions: [
        { Icon: Reply, label: 'Replied' },
        { Icon: MessageSquareText, label: 'Commented' },
        { Icon: Heart, label: 'Reacted' },
      ],
      at: 1.5,
      roll: '18s',
    },
  ]

  /* What those inboxes actually produced — the question that came in, and
     what Callacy did about it. */
  const handled: { Icon: IconType; tone: string; chip: string; text: string; outcome: string; delay: string }[] = [
    {
      Icon: FaInstagram,
      tone: 'text-[#E4405F]',
      chip: 'bg-[#E4405F]/10',
      text: '“Do you cover Northside?”',
      outcome: 'answered in 8s',
      delay: '0s',
    },
    {
      Icon: FaWhatsapp,
      tone: 'text-[#25D366]',
      chip: 'bg-[#25D366]/10',
      text: '“Can you come Thursday?”',
      outcome: 'booked',
      delay: '0.2s',
    },
  ]

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-zinc-100 bg-white shadow-[0_36px_80px_-40px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-zinc-950">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-viz/60 to-transparent" />

        <div className="flex items-center gap-3 border-b border-zinc-100 px-4 py-3 dark:border-white/10">
          <span className="flex gap-1.5">
            {['bg-rose-400/70', 'bg-amber-400/70', 'bg-emerald-400/70'].map((tone) => (
              <span key={tone} className={`h-2.5 w-2.5 rounded-full ${tone}`} />
            ))}
          </span>
          <span className="flex flex-1 items-center gap-2 rounded-full bg-zinc-50 px-3 py-1.5 dark:bg-white/[0.06]">
            <Globe className="h-3 w-3 shrink-0 text-viz" />
            <span className="truncate text-[0.6875rem] font-bold text-ink/45 dark:text-white/45">
              callacy.com/social/accounts
            </span>
          </span>
        </div>

        <div className="socialscene-grid relative h-[19rem] px-4 py-3.5">
          {/* ── Screen one: wiring the channels in ─────────────────────── */}
          <div className="acct-screen1 absolute inset-x-4 top-3.5">
            <div className="acct-hub mx-auto flex w-fit items-center gap-2.5 rounded-xl bg-white px-3 py-2 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.6)] ring-1 ring-viz/25 dark:bg-zinc-900">
              <span className="relative grid h-8 w-8 shrink-0 place-items-center">
                <span className="animate-launcher-ping absolute inset-0 rounded-full bg-viz/30" />
                <span
                  className="animate-launcher-ping absolute inset-0 rounded-full bg-viz/20"
                  style={{ animationDelay: '0.7s' }}
                />
                <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white shadow-glow ring-1 ring-viz/20 dark:bg-zinc-900">
                  <img src="/logo-64.webp" alt="" width="20" height="20" className="h-5 w-5" />
                </span>
              </span>
              <div className="min-w-0">
                <p className="truncate text-[0.6875rem] font-black tracking-tight text-ink dark:text-white">
                  Callacy · Social hub
                </p>
                <p className="truncate text-[0.5rem] font-bold text-viz">Connecting your channels</p>
              </div>
              <span className="ml-1 flex shrink-0 items-center gap-1.5 rounded-full bg-viz/10 px-2 py-0.5 text-[0.5rem] font-black text-viz ring-1 ring-inset ring-viz/20">
                <span className="call-dot h-1.5 w-1.5 rounded-full bg-viz" />
                Live
              </span>
            </div>

            {/* Connectors drawing out of the hub, one per account, each in its
                platform's colour. pathLength=1 normalises every curve so they
                share a single keyframe. */}
            <svg viewBox="0 0 300 44" preserveAspectRatio="none" className="mt-1 h-10 w-full" aria-hidden="true">
              {accounts.map(({ name, x, delay, hex }) => {
                const d = `M150 0 C150 23, ${x} 21, ${x} 44`
                return (
                  <g key={name}>
                    <path
                      d={d}
                      pathLength={1}
                      fill="none"
                      stroke={hex}
                      strokeOpacity={0.4}
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      className="acct-draw"
                      style={{ '--row-delay': delay } as CSSProperties}
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke={hex}
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      className="halo-packet"
                      style={{ '--link-delay': delay } as CSSProperties}
                    />
                  </g>
                )
              })}
            </svg>

            <ul className="grid grid-cols-5 gap-1.5">
              {accounts.map(({ Icon, name, delay, tone, chip }) => (
                <li
                  key={name}
                  className="acct-tile flex flex-col items-center gap-1 rounded-xl border border-zinc-100 bg-white px-1 py-1.5 dark:border-white/10 dark:bg-white/[0.04]"
                  style={{ '--row-delay': delay } as CSSProperties}
                >
                  <span className="relative grid h-6 w-6 place-items-center">
                    <span
                      aria-hidden="true"
                      className="acct-burst absolute inset-0 rounded-full bg-viz/40"
                      style={{ '--row-delay': delay } as CSSProperties}
                    />
                    <span className={`relative grid h-6 w-6 place-items-center rounded-full ring-1 ${chip} ${tone}`}>
                      <Icon className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="w-full truncate text-center text-[0.5rem] font-black text-ink dark:text-white">
                    {name}
                  </span>
                  <span
                    className="acct-tick flex items-center gap-0.5 text-[0.4375rem] font-black uppercase tracking-wider text-viz"
                    style={{ '--row-delay': delay } as CSSProperties}
                  >
                    <CheckCircle2 className="h-2 w-2" />
                    On
                  </span>
                </li>
              ))}
            </ul>

            {/* What those accounts have already handled, reported directly
                under the tiles they came in on. */}
            <ul className="mt-1.5 space-y-1">
              {handled.map(({ Icon, tone, chip, text, outcome, delay }) => (
                <li
                  key={text}
                  className="acct-handled flex items-center gap-2 rounded-lg border border-zinc-100 bg-white px-2 py-1.5 dark:border-white/10 dark:bg-white/[0.04]"
                  style={{ '--row-delay': delay } as CSSProperties}
                >
                  <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full ${chip} ${tone}`}>
                    <Icon className="h-2 w-2" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[0.5625rem] font-bold text-ink/85 dark:text-white/85">
                    {text}
                  </span>
                  <span className="flex shrink-0 items-center gap-1 text-[0.5625rem] font-black text-viz">
                    {outcome}
                    <CheckCheck className="h-2.5 w-2.5" />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Screen two: all four inboxes, working on their own ────── */}
          <div className="acct-screen2 absolute inset-x-4 bottom-3.5 top-3.5 flex flex-col">
            <p className="flex items-center gap-1.5 text-[0.5rem] font-black uppercase tracking-[0.14em] text-ink/55 dark:text-white/55">
              Working automatically
              <span className="rounded-full bg-viz/15 px-1.5 py-0.5 text-viz">no staff</span>
            </p>

            {/* One box per channel. The thread inside each keeps travelling —
                the conversation does not stop at one answer — and the strip
                underneath shows what it did besides replying. */}
            <div className="mt-1.5 grid min-h-0 flex-1 grid-cols-2 gap-1.5">
              {inboxes.map(({ Icon, name, tone, chip, bubble, messages, actions, at, roll }) => (
                <div
                  key={name}
                  className="acct-item flex min-h-0 flex-col overflow-hidden rounded-xl border border-zinc-100 bg-white dark:border-white/10 dark:bg-white/[0.04]"
                  style={{ '--row-delay': `${at}s` } as CSSProperties}
                >
                  <div className="flex items-center gap-1 border-b border-zinc-100 px-1.5 py-1 dark:border-white/10">
                    <span className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full ${chip} ${tone}`}>
                      <Icon className="h-1.5 w-1.5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[0.5rem] font-black text-ink dark:text-white">
                      {name}
                    </span>
                    <span className="flex shrink-0 items-center gap-0.5 text-[0.4375rem] font-black uppercase tracking-wider text-viz">
                      <span className="call-dot h-1 w-1 rounded-full bg-viz" />
                      Auto
                    </span>
                  </div>

                  {/* The column is rendered twice and travels exactly half its
                      height, so it loops without a seam and the conversation
                      never visibly ends. */}
                  <div className="socialscene-thread relative min-h-0 flex-1 overflow-hidden px-1.5">
                    <div className="animate-socialscene-roll space-y-1 py-1" style={{ '--roll': roll } as CSSProperties}>
                      {[0, 1].map((copy) => (
                        <div key={copy} className="space-y-1" aria-hidden={copy === 1}>
                          {messages.map(({ from, text }) => (
                            <span
                              key={text}
                              className={
                                from === 'them'
                                  ? 'block w-fit max-w-[92%] rounded-lg rounded-bl-sm bg-zinc-100 px-1.5 py-0.5 text-[0.5rem] font-semibold leading-snug text-ink dark:bg-white/10 dark:text-white'
                                  : 'ml-auto flex w-fit max-w-[94%] items-end gap-0.5 rounded-lg rounded-br-sm px-1.5 py-0.5 text-[0.5rem] font-semibold leading-snug text-white'
                              }
                              style={from === 'ai' ? ({ backgroundColor: bubble } as CSSProperties) : undefined}
                            >
                              {text}
                              {from === 'ai' && <CheckCheck className="mb-px h-1.5 w-1.5 shrink-0 text-white/70" />}
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* What it did besides answering — one beat each, so you
                      watch it reply, then comment, then like. */}
                  <div className="flex items-center gap-1 border-t border-zinc-100 px-1.5 py-1 dark:border-white/10">
                    {actions.map(({ Icon: ActionIcon, label }, i) => (
                      <span
                        key={label}
                        className="acct-item flex items-center gap-0.5 rounded-full bg-viz/10 px-1 py-0.5 text-[0.4375rem] font-black text-viz"
                        style={{ '--row-delay': `${at + 0.5 + i * 0.18}s` } as CSSProperties}
                      >
                        <ActionIcon className="h-1.5 w-1.5" />
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      <div className="animate-socialscene-badge absolute -bottom-3 -left-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <Share2 className="h-4 w-4 text-viz" />
        <span className="text-sm font-black text-ink dark:text-white">Answers on its own</span>
      </div>
    </div>
  )
}

export function SocialAutopostVisual() {
  /* `bar` is the platform's own colour: four identical red bars told you
     nothing about where the clip was going. Instagram takes its gradient. */
  const channels: {
    Icon: IconType
    name: string
    kind: string
    delay: string
    fly: string
    tone: string
    chip: string
    solid: string
    bar: string
    /* What happened on that network after the clip went up. */
    acts: string[]
  }[] = [
    {
      Icon: FaInstagram, name: 'Instagram', kind: 'Reel', delay: '0s', fly: '-6px',
      tone: 'text-[#E4405F]', chip: 'bg-[#E4405F]/10', solid: 'bg-[#E4405F]',
      bar: 'bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
      acts: ['Posted', 'DMs answered'],
    },
    {
      Icon: FaFacebookF, name: 'Facebook', kind: 'Page video', delay: '0.35s', fly: '22px',
      tone: 'text-[#1877F2]', chip: 'bg-[#1877F2]/10', solid: 'bg-[#1877F2]',
      bar: 'bg-[#1877F2]',
      acts: ['Posted', 'Commented', 'Liked'],
    },
    {
      Icon: FaXTwitter, name: 'X (Twitter)', kind: 'Native video', delay: '0.7s', fly: '50px',
      tone: 'text-ink dark:text-white', chip: 'bg-ink/10 dark:bg-white/10', solid: 'bg-ink dark:bg-white dark:text-ink',
      bar: 'bg-ink dark:bg-white',
      acts: ['Posted', 'Replied'],
    },
    {
      Icon: FaLinkedinIn, name: 'LinkedIn', kind: 'Company post', delay: '1.05s', fly: '78px',
      tone: 'text-[#0A66C2]', chip: 'bg-[#0A66C2]/10', solid: 'bg-[#0A66C2]',
      bar: 'bg-[#0A66C2]',
      acts: ['Posted', 'Reacted'],
    },
  ]

  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* Browser frame, matching the chat-bot scene — this is the scheduler as
          the owner actually sees it, not a phone notification about it. */}
      <div className="relative overflow-hidden rounded-[1.75rem] border border-zinc-100 bg-white shadow-[0_36px_80px_-40px_rgba(15,23,42,0.55)] dark:border-white/10 dark:bg-zinc-950">
        {/* Hairline of brand along the very top, so the window has an edge. */}
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-viz/60 to-transparent" />

        <div className="flex items-center gap-3 border-b border-zinc-100 px-4 py-3 dark:border-white/10">
          <span className="flex gap-1.5">
            {['bg-rose-400/70', 'bg-amber-400/70', 'bg-emerald-400/70'].map((tone) => (
              <span key={tone} className={`h-2.5 w-2.5 rounded-full ${tone}`} />
            ))}
          </span>
          <span className="flex flex-1 items-center gap-2 rounded-full bg-zinc-50 px-3 py-1.5 dark:bg-white/[0.06]">
            <Globe className="h-3 w-3 shrink-0 text-viz" />
            <span className="truncate text-[0.6875rem] font-bold text-ink/45 dark:text-white/45">
              callacy.com/social
            </span>
          </span>
        </div>

        <div className="socialscene-grid relative h-[19rem] px-4 py-3.5">
          <div className="relative flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center overflow-hidden rounded-lg bg-white ring-1 ring-viz/20 dark:bg-zinc-900">
              <img src="/logo-64.webp" alt="" width="16" height="16" className="h-4 w-4" />
            </span>
            <span className="text-[0.6875rem] font-black tracking-tight text-ink dark:text-white">Auto-publish</span>
            <span className="ml-auto flex items-center gap-1.5 rounded-full bg-viz/10 px-2 py-0.5 text-[0.5625rem] font-black text-viz ring-1 ring-inset ring-viz/20">
              <span className="call-dot h-1.5 w-1.5 rounded-full bg-viz" />
              Live
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-[1.02fr_1fr] gap-2.5">
            {/* The player. Footage rather than an empty gradient: someone on
                camera in a lit room, drifting under the vignette, wearing the
                furniture of the post it is about to become. */}
            <div className="animate-socialscene-clip relative overflow-hidden rounded-xl border border-zinc-100 shadow-[0_10px_24px_-16px_rgba(15,23,42,0.7)] dark:border-white/10">
              <div className="relative h-[6.75rem] overflow-hidden bg-zinc-900">
                {/* Stage one: the clip, playing while it uploads. Everything in
                    here fades together, because once it is out the clip clears
                    the frame rather than sitting behind the confirmation. */}
                <span className="animate-socialscene-pending absolute inset-0">
                  <span aria-hidden="true" className="animate-socialscene-kenburns absolute inset-0">
                    <span className="absolute -left-7 -top-5 h-20 w-20 rounded-full bg-viz/45 blur-xl" />
                    <span className="absolute -right-5 top-1 h-20 w-20 rounded-full bg-deep/50 blur-xl" />
                    <span className="absolute -bottom-7 left-6 h-16 w-28 rounded-full bg-amber-400/25 blur-2xl" />

                    <span className="absolute inset-x-0 bottom-[1.6rem] h-px bg-white/12" />
                    {/* The pipe being filmed, catching the light. */}
                    <span className="absolute bottom-[2.1rem] right-5 h-[3px] w-10 rounded-full bg-white/25" />
                    <span className="absolute bottom-[1.6rem] right-5 h-6 w-[3px] rounded-full bg-white/20" />
                  </span>

                  <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent,rgba(0,0,0,0.6))]" />
                  <span
                    aria-hidden="true"
                    className="animate-scan pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  />

                  {/* Whose post it is — the frame belongs to an account. */}
                  <span className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded-full bg-black/55 py-0.5 pl-0.5 pr-1.5">
                    <span className="grid h-3 w-3 place-items-center overflow-hidden rounded-full bg-white">
                      <img src="/logo-64.webp" alt="" width="10" height="10" className="h-2.5 w-2.5" />
                    </span>
                    <span className="text-[0.4375rem] font-black text-white/95">rapidfix.plumbing</span>
                  </span>

                  <span className="absolute right-1.5 top-1.5 flex items-center gap-1 rounded-md bg-black/60 px-1.5 py-0.5">
                    <span className="call-dot h-1 w-1 rounded-full bg-rose-400" />
                    <span className="text-[0.4375rem] font-black uppercase tracking-[0.16em] text-white/90">On site</span>
                  </span>

                  <span className="absolute inset-0 grid place-items-center">
                    <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white text-viz shadow-glow">
                      <span className="animate-launcher-ping absolute inset-0 rounded-full bg-white/40" />
                      <Play className="relative ml-0.5 h-3 w-3 fill-current" />
                    </span>
                  </span>

                  {/* Levels, so the clip has audio rather than just pixels. */}
                  <span aria-hidden="true" className="absolute bottom-2 left-1.5 flex h-3 items-end gap-[2px]">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <span
                        key={i}
                        className="animate-socialscene-level w-[2px] rounded-full bg-white/70"
                        style={{ height: '100%', '--level-delay': `${i * 0.12}s` } as CSSProperties}
                      />
                    ))}
                  </span>

                  <span className="absolute bottom-1.5 right-1.5 rounded-md bg-black/65 px-1.5 py-0.5 text-[0.5rem] font-black text-white">
                    0:32
                  </span>
                </span>

                <span className="animate-socialscene-pending absolute inset-x-0 bottom-0 h-[3px] bg-white/20">
                  <span className="animate-socialscene-progress block h-full bg-gradient-to-r from-viz to-deep" />
                </span>
              </div>
              <div className="flex items-center gap-1.5 bg-white px-2 py-1.5 dark:bg-zinc-950">
                <Clapperboard className="h-3 w-3 shrink-0 text-viz" />
                <span className="truncate text-[0.5625rem] font-black text-ink dark:text-white">
                  job-walkthrough.mp4
                </span>
              </div>

              {/* Stage two: the clip has gone and the receipt takes the whole
                  card — where it landed, and what it picked up there. */}
              <span className="animate-socialscene-tick absolute inset-0 grid place-items-center bg-zinc-900">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-viz/30 via-transparent to-deep/30"
                />
                <span className="flex flex-col items-center gap-1.5">
                  <span className="relative grid h-7 w-7 place-items-center rounded-full bg-viz text-white shadow-glow">
                    <span className="animate-launcher-ping absolute inset-0 rounded-full bg-viz/50" />
                    <CheckCircle2 className="relative h-4 w-4" />
                  </span>
                  <span className="text-[0.5rem] font-black uppercase tracking-[0.14em] text-white">
                    Posted to your socials
                  </span>
                  {/* Each mark in its own colour. X has no brand colour, so
                      it keeps the white chip it is normally drawn on. */}
                  <span className="flex items-center gap-1">
                    {[
                      { Mark: FaInstagram, skin: 'bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white' },
                      { Mark: FaFacebookF, skin: 'bg-[#1877F2] text-white' },
                      { Mark: FaXTwitter, skin: 'bg-white text-zinc-900' },
                      { Mark: FaLinkedinIn, skin: 'bg-[#0A66C2] text-white' },
                    ].map(({ Mark, skin }, i) => (
                      <span
                        key={i}
                        className={`grid h-3.5 w-3.5 place-items-center rounded-full ring-1 ring-white/25 ${skin}`}
                      >
                        <Mark className="h-2 w-2" aria-hidden="true" />
                      </span>
                    ))}
                  </span>
                  {/* Engagement lands last: a clip only collects likes once
                      it is actually out there. */}
                  <span className="animate-socialscene-reply flex items-center gap-2.5">
                    {[
                      { Icon: Heart, count: '128' },
                      { Icon: MessageSquareText, count: '24' },
                      { Icon: Share2, count: '9' },
                    ].map(({ Icon, count }) => (
                      <span key={count} className="flex items-center gap-0.5">
                        <Icon className="h-2 w-2 text-white/80" />
                        <span className="text-[0.4375rem] font-black text-white/80">{count}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </span>
            </div>

            {/* Where it is going — each row in its platform's colour, and each
                saying what it is doing before it says it is done. */}
            <ul className="space-y-[7px]">
              {channels.map(({ Icon, name, kind, delay, tone, chip, bar, acts }) => (
                <li
                  key={name}
                  className="animate-socialscene-row rounded-lg border border-zinc-100 px-1.5 py-1.5 dark:border-white/10"
                  style={{ '--row-delay': delay } as CSSProperties}
                >
                  <div className="flex items-center gap-1.5">
                    <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full ${chip} ${tone}`}>
                      <Icon className="h-2 w-2" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[0.5625rem] font-black text-ink dark:text-white">
                      {name}
                    </span>

                    {/* The two states share a slot, so the row never reflows. */}
                    <span className="relative grid h-3 w-[3.1rem] shrink-0 place-items-center">
                      <span
                        className="animate-socialscene-pending absolute inset-0 grid place-items-center text-[0.4375rem] font-black uppercase tracking-wider text-ink/35 dark:text-white/35"
                        style={{ '--row-delay': delay } as CSSProperties}
                      >
                        Uploading
                      </span>
                      <span
                        className="animate-socialscene-tick absolute inset-0 flex items-center justify-end gap-1 text-[0.4375rem] font-black uppercase tracking-wider text-viz"
                        style={{ '--row-delay': delay } as CSSProperties}
                      >
                        Posted
                        <span className="relative grid h-2.5 w-2.5 place-items-center">
                          <span
                            aria-hidden="true"
                            className="animate-socialscene-burst absolute inset-0 rounded-full bg-viz/50"
                            style={{ '--row-delay': delay } as CSSProperties}
                          />
                          <CheckCircle2 className="relative h-2.5 w-2.5" />
                        </span>
                      </span>
                    </span>
                  </div>

                  <span className="relative mt-1 block h-[3px] w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-white/10">
                    <span
                      className={`animate-socialscene-bar block h-full rounded-full ${bar}`}
                      style={{ '--row-delay': delay } as CSSProperties}
                    />
                    <span
                      aria-hidden="true"
                      className="animate-socialscene-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-white/50"
                      style={{ '--row-delay': delay } as CSSProperties}
                    />
                  </span>

                  {/* What it did on that network, after it says Posted. */}
                  <span
                    className="animate-socialscene-reply mt-1 flex items-center gap-1 text-[0.4375rem] font-black uppercase tracking-wider text-viz"
                    style={{ '--row-delay': delay } as CSSProperties}
                  >
                    {acts.map((act, i) => (
                      <span key={act} className="flex items-center gap-1">
                        {i > 0 && <span className="text-viz/40">·</span>}
                        {act}
                      </span>
                    ))}
                  </span>
                  <span className="sr-only">{kind}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* A copy of the clip thrown at each channel, so the distribution is
              something you watch rather than something a tick asserts. Each
              card wears the platform it is headed for. */}
          <div aria-hidden="true" className="pointer-events-none absolute left-[4.5rem] top-[6.25rem]">
            {channels.map(({ Icon, name, delay, fly, solid }) => (
              <span
                key={name}
                className={`animate-socialscene-fly absolute grid h-6 w-6 place-items-center rounded-md text-white shadow-glow ${solid}`}
                style={{ '--row-delay': delay, '--fly-x': '9.5rem', '--fly-y': fly } as CSSProperties}
              >
                <Icon className="h-3 w-3" />
              </span>
            ))}
          </div>

          {/* One slot, two states: what is happening, then what happened.
              Stacked in a single grid cell so the panel never reflows when the
              message changes. */}
          <div className="relative mt-2.5 grid">
            <div className="animate-socialscene-pending col-start-1 row-start-1 flex items-center gap-2 rounded-xl border border-zinc-100 px-2.5 py-2 dark:border-white/10">
              <Send className="h-3 w-3 shrink-0 text-ink/40 dark:text-white/40" />
              <p className="text-[0.5625rem] font-bold text-ink/60 dark:text-white/60">
                Preparing your post…
              </p>
              <span className="ml-auto flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="call-dot h-1 w-1 rounded-full bg-ink/30 dark:bg-white/30"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </span>
            </div>

            <div className="animate-socialscene-tick col-start-1 row-start-1 flex items-center gap-2 rounded-xl border border-viz/25 bg-gradient-to-br from-viz/[0.12] to-transparent px-2.5 py-2">
              <CheckCircle2 className="h-3 w-3 shrink-0 text-viz" />
              <p className="min-w-0 flex-1 truncate text-[0.5625rem] font-bold text-ink/80 dark:text-white/80">
                <span className="font-black text-viz">Video posted</span> to Instagram, Facebook, X &amp; LinkedIn
              </p>
              <span className="shrink-0 text-[0.5rem] font-black text-ink/45 dark:text-white/45">now</span>
            </div>
          </div>

          {/* The outcome, with the channels it actually landed on stacked in. */}
          <div className="animate-socialscene-done mt-2.5 flex items-center gap-2 rounded-xl bg-gradient-to-r from-viz/[0.12] to-viz/[0.04] px-2.5 py-2 ring-1 ring-inset ring-viz/15">
            <span className="flex -space-x-1.5">
              {channels.map(({ Icon, name, solid }) => (
                <span
                  key={name}
                  className={`grid h-4 w-4 place-items-center rounded-full text-white ring-2 ring-white dark:ring-zinc-950 ${solid}`}
                >
                  <Icon className="h-2 w-2" aria-hidden="true" />
                </span>
              ))}
            </span>
            <span className="text-[0.5625rem] font-black text-viz">Posted to 4 channels</span>
            <span className="ml-auto text-[0.5rem] font-bold text-ink/55 dark:text-white/55">12:04 PM</span>
          </div>
        </div>
      </div>

      <div className="animate-socialscene-badge absolute -bottom-3 -right-2 flex items-center gap-2 rounded-full border border-zinc-100 bg-white px-4 py-2.5 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-zinc-950">
        <BadgeCheck className="h-4 w-4 text-viz" />
        <span className="text-sm font-black text-ink dark:text-white">1 clip · 4 channels</span>
      </div>
    </div>
  )
}
