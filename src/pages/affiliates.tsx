import { useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
  Link2,
  UserPlus,
  DollarSign,
  Clock,
  Globe,
  ShieldCheck,
  Headset,
  Megaphone,
  Briefcase,
  Users,
  PenSquare,
  ArrowRight,
  PhoneCall,
  PhoneOutgoing,
  Mail,
  MessageSquareText,
  CalendarCheck2,
  FileText,
  Database,
  Share2,
  Building2,
  Sparkles,
  Upload,
  FileCheck2,
  Wrench,
} from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";
import "./affiliates.css";

const RATE = 0.28;

const PLANS = [
  { name: "Starter", price: 149 },
  { name: "Professional", price: 349 },
  { name: "Enterprise", price: null },
] as const;

const PACKAGES = [
  {
    name: "Starter",
    price: "$149",
    suffix: "/mo",
    blurb: "For solo operators who need every call answered.",
    earn: "$41.72",
    earnSuffix: "/mo per referral",
    features: [
      { icon: PhoneCall, text: "24/7 AI call answering" },
      { icon: MessageSquareText, text: "Text & email responses" },
      { icon: CalendarCheck2, text: "Smart bookings" },
    ],
  },
  {
    name: "Professional",
    price: "$349",
    suffix: "/mo",
    blurb: "The full front desk — our most referred plan.",
    earn: "$97.72",
    earnSuffix: "/mo per referral",
    featured: true,
    features: [
      { icon: Check, text: "Everything in Starter" },
      { icon: FileText, text: "Quotes & invoices" },
      { icon: Database, text: "Built-in Callacy CRM" },
      { icon: Share2, text: "Social posting" },
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    suffix: "",
    blurb: "For multi-location teams and franchises.",
    earn: "28%",
    earnSuffix: "of every custom deal",
    features: [
      { icon: Check, text: "Everything in Professional" },
      { icon: Building2, text: "Multi-location support" },
      { icon: Headset, text: "Priority onboarding" },
    ],
  },
];

const INDUSTRIES = [
  "Trades",
  "HVAC",
  "Locksmith",
  "Real Estate",
  "Legal",
  "Dental",
  "Healthcare",
  "Plumbing",
  "Education",
  "Electricians",
  "Roofing",
  "Automotive",
  "Insurance",
  "Salons & Spa",
  "Restaurants",
];

const OUTREACH_CHANNELS = [
  {
    id: "dialer",
    label: "Cold calling",
    desc: "Phone outreach to local businesses",
    icon: PhoneOutgoing,
  },
  {
    id: "email",
    label: "Email outreach",
    desc: "Cold email & newsletters",
    icon: Mail,
  },
  {
    id: "social",
    label: "Social media",
    desc: "LinkedIn, Instagram, TikTok, X",
    icon: Share2,
  },
  {
    id: "ads",
    label: "Paid ads",
    desc: "Search & social ads",
    icon: Megaphone,
  },
  {
    id: "content",
    label: "Content & SEO",
    desc: "Blog, YouTube or podcast",
    icon: PenSquare,
  },
  {
    id: "community",
    label: "Communities & events",
    desc: "Groups, forums, meetups",
    icon: Users,
  },
];

const PROVIDED_TOOLS = [
  { icon: PhoneOutgoing, text: "Power dialer with local caller-ID numbers" },
  { icon: Mail, text: "Cold-email platform with warmed-up domains" },
  { icon: Database, text: "Verified lead lists of businesses in your niche" },
  { icon: Share2, text: "Social templates and a posting scheduler" },
];

const FAQS = [
  {
    q: "Who is the affiliate program for?",
    a: "Creators, agencies, consultants, and industry voices with an audience of small-business owners — trades, clinics, legal, real estate, salons, and more. If your audience misses calls, you can earn with Callacy.",
  },
  {
    q: "How does the commission work?",
    a: "You earn up to 28% on every package — Starter, Professional, and Enterprise — plus recurring commission for as long as your referral stays on a paid plan. The rate is the same for every affiliate: no tiers, no negotiations.",
  },
  {
    q: "How do I get paid?",
    a: "Payouts are sent via PayPal or bank transfer. There's no cap on what you can earn — every referral stacks on top of the last.",
  },
  {
    q: "What if I don't have outreach tools?",
    a: "No problem — approved affiliates get a full outreach stack from Callacy at no cost: a power dialer with local numbers, a cold-email platform with warmed-up domains, verified lead lists of businesses in your niche, and social templates with a scheduler. Just choose 'Callacy provides tools' in the application.",
  },
  {
    q: "What does Callacy do for my referrals?",
    a: "Callacy answers their calls, texts, emails and socials 24/7, books jobs, and sends quotes and invoices. Setup takes about 60 seconds, and every referral starts with a 1-month free trial — which makes it easy to recommend.",
  },
];

type Plan = (typeof PLANS)[number];

function AffiliatePageContent() {
  const [refs, setRefs] = useState(14);
  const [plan, setPlan] = useState<Plan>(PLANS[1]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [toolsMode, setToolsMode] = useState<"own" | "callacy">("own");
  const [ownTools, setOwnTools] = useState<string[]>(["dialer"]);
  const [cvName, setCvName] = useState<string | null>(null);

  const calc = useMemo(() => {
    if (plan.price == null) return null;
    const monthly = Math.round(refs * plan.price * RATE);
    return { monthly, yearly: monthly * 12 };
  }, [refs, plan]);

  const sliderFill = `${((refs - 1) / 199) * 100}%`;

  const toggleTool = (id: string) =>
    setOwnTools((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));

  const inputCls =
    "cx-input w-full rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-[#1b1815] placeholder:text-[#a39d93]";
  const labelCls =
    "cx-display mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#6f6a62]";

  const formBody = submitted ? (
    <div className="py-14 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#d21323]/[0.08] ring-1 ring-[#d21323]/20">
        <Check className="h-8 w-8 text-[#d21323]" strokeWidth={2.5} />
      </div>
      <h3 className="cx-display mt-6 text-[24px] font-bold">Application received</h3>
      <p className="mx-auto mt-3 max-w-xs text-[14px] leading-relaxed text-[#6f6a62]">
        Thanks for applying. Our partnerships team will review your application and CV, and get back
        to you within 48 hours.
      </p>
    </div>
  ) : (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <div>
        <label className={labelCls}>First name *</label>
        <input required placeholder="Sarah" className={inputCls} />
      </div>
      <div>
        <label className={labelCls}>Last name *</label>
        <input required placeholder="Mitchell" className={inputCls} />
      </div>
      <div>
        <label className={labelCls}>Email *</label>
        <input required type="email" placeholder="sarah@example.com" className={inputCls} />
      </div>
      <div>
        <label className={labelCls}>Phone</label>
        <input type="tel" placeholder="+1 555 000 1234" className={inputCls} />
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls}>Website or main social profile *</label>
        <input required placeholder="https://" className={inputCls} />
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls}>How many clients can you onboard within 1 month?</label>
        <select className={inputCls} defaultValue="10-30">
          <option value="lt10">Under 10</option>
          <option value="10-30">10 to 30</option>
          <option value="30-100">30 to 100</option>
          <option value="gt100">Over 100</option>
        </select>
      </div>

      {/* Tools access */}
      <div className="sm:col-span-2">
        <label className={labelCls}>Outreach tools</label>
        <p className="-mt-1 mb-2.5 text-[12px] leading-snug text-[#a39d93]">
          How will you reach business owners? Use your own stack, or let us equip you.
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setToolsMode("own")}
            className={
              toolsMode === "own"
                ? "rounded-xl border border-[#d21323] bg-[#d21323]/[0.05] px-4 py-3.5 text-left ring-1 ring-[#d21323]/25 transition"
                : "rounded-xl border border-[#1b1815]/12 bg-[#fdfcf9] px-4 py-3.5 text-left transition hover:border-[#1b1815]/30"
            }
          >
            <span className="flex items-center gap-2.5">
              <Wrench
                className={`h-4 w-4 ${toolsMode === "own" ? "text-[#d21323]" : "text-[#a39d93]"}`}
              />
              <span
                className={`text-[13.5px] font-bold ${
                  toolsMode === "own" ? "text-[#d21323]" : "text-[#1b1815]"
                }`}
              >
                I have my own tools
              </span>
            </span>
            <span className="mt-1 block pl-[26px] text-[12px] leading-snug text-[#a39d93]">
              Cold calling, email, socials, ads &amp; more
            </span>
          </button>
          <button
            type="button"
            onClick={() => setToolsMode("callacy")}
            className={
              toolsMode === "callacy"
                ? "rounded-xl border border-[#d21323] bg-[#d21323]/[0.05] px-4 py-3.5 text-left ring-1 ring-[#d21323]/25 transition"
                : "rounded-xl border border-[#1b1815]/12 bg-[#fdfcf9] px-4 py-3.5 text-left transition hover:border-[#1b1815]/30"
            }
          >
            <span className="flex items-center gap-2.5">
              <Sparkles
                className={`h-4 w-4 ${toolsMode === "callacy" ? "text-[#d21323]" : "text-[#a39d93]"}`}
              />
              <span
                className={`text-[13.5px] font-bold ${
                  toolsMode === "callacy" ? "text-[#d21323]" : "text-[#1b1815]"
                }`}
              >
                Callacy provides tools
              </span>
            </span>
            <span className="mt-1 block pl-[26px] text-[12px] leading-snug text-[#a39d93]">
              Dialer, email platform &amp; lead lists included
            </span>
          </button>
        </div>

        {toolsMode === "own" && (
          <div className="mt-3">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a39d93]">
              Select the channels you use
            </p>
            <div className="grid grid-cols-2 gap-2">
              {OUTREACH_CHANNELS.map((c) => {
                const active = ownTools.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleTool(c.id)}
                    className={
                      active
                        ? "flex items-center gap-2.5 rounded-xl border border-[#d21323]/40 bg-[#d21323]/[0.05] px-3 py-2.5 text-left transition"
                        : "flex items-center gap-2.5 rounded-xl border border-[#1b1815]/12 bg-white px-3 py-2.5 text-left transition hover:border-[#1b1815]/30"
                    }
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${
                        active
                          ? "bg-[#d21323] text-white"
                          : "bg-[#1b1815]/[0.05] text-[#6f6a62]"
                      }`}
                    >
                      <c.icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block truncate text-[12.5px] font-bold ${
                          active ? "text-[#d21323]" : "text-[#1b1815]"
                        }`}
                      >
                        {c.label}
                      </span>
                      <span className="block truncate text-[11px] leading-snug text-[#a39d93]">
                        {c.desc}
                      </span>
                    </span>
                    <span
                      className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border transition ${
                        active
                          ? "border-[#d21323] bg-[#d21323] text-white"
                          : "border-[#1b1815]/20 bg-white text-transparent"
                      }`}
                    >
                      <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {toolsMode === "callacy" && (
          <div className="mt-3 rounded-xl border border-[#d21323]/20 bg-[#d21323]/[0.03] p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#d21323]">
              Included free for approved affiliates
            </p>
            <ul className="mt-2.5 space-y-2">
              {PROVIDED_TOOLS.map((t) => (
                <li key={t.text} className="flex items-center gap-2.5 text-[12.5px] font-medium text-[#4a453e]">
                  <t.icon className="h-3.5 w-3.5 shrink-0 text-[#d21323]" />
                  {t.text}
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-[#d21323]/10 pt-2.5 text-[11.5px] leading-snug text-[#a39d93]">
              No tool costs, no setup — we activate everything when your application is approved.
            </p>
          </div>
        )}
      </div>

      {/* CV upload */}
      <div className="sm:col-span-2">
        <label className={labelCls}>Your CV *</label>
        <label
          className={`group flex cursor-pointer items-center gap-4 rounded-xl border border-dashed px-4 py-4 transition ${
            cvName
              ? "border-[#d21323]/40 bg-[#d21323]/[0.04]"
              : "border-[#1b1815]/20 bg-[#fdfcf9] hover:border-[#d21323]/50 hover:bg-[#d21323]/[0.03]"
          }`}
        >
          <input
            required
            type="file"
            accept=".pdf,.doc,.docx"
            className="sr-only"
            onChange={(e) => setCvName(e.target.files?.[0]?.name ?? null)}
          />
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition ${
              cvName
                ? "bg-[#d21323] text-white"
                : "bg-[#1b1815]/[0.05] text-[#6f6a62] group-hover:bg-[#d21323]/10 group-hover:text-[#d21323]"
            }`}
          >
            {cvName ? <FileCheck2 className="h-4.5 w-4.5" /> : <Upload className="h-4.5 w-4.5" />}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[13.5px] font-bold text-[#1b1815]">
              {cvName ?? "Upload your CV"}
            </span>
            <span className="mt-0.5 block text-[12px] text-[#a39d93]">
              {cvName ? "Looks good — click to replace" : "PDF, DOC or DOCX, up to 10 MB"}
            </span>
          </span>
        </label>
      </div>

      <label className="flex items-start gap-3 text-[12.5px] leading-relaxed text-[#6f6a62] sm:col-span-2">
        <input
          required
          type="checkbox"
          className="mt-0.5 h-4 w-4 rounded"
          style={{ accentColor: "#d21323" }}
        />
        I agree to the affiliate terms and to be contacted about my application.
      </label>
      <button
        type="submit"
        className="cx-btn-primary cx-display mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-[14.5px] font-bold text-white sm:col-span-2"
      >
        Submit application
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );

  return (
    <div className="cx-root cx-body relative min-h-screen antialiased">
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
      />

      {/* ============ HERO + APPLICATION FORM ============ */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(900px 460px at 22% -14%, rgba(210,19,35,0.1), transparent 62%), radial-gradient(600px 320px at 95% 12%, rgba(210,19,35,0.07), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-16 lg:pt-20">
          <div className="grid items-start gap-12 lg:grid-cols-[1fr_470px]">
            {/* Left: pitch */}
            <div className="pt-2 lg:pt-6">
              <span className="cx-rise cx-rise-1 inline-flex items-center gap-2.5 rounded-full border border-[#d21323]/20 bg-white/70 px-4 py-2 text-[12px] font-bold tracking-[0.08em] text-[#d21323] shadow-[0_2px_12px_-4px_rgba(210,19,35,0.25)] backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d21323] opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d21323]" />
                </span>
                CALLACY AFFILIATE PROGRAM
              </span>

              <h1 className="cx-rise cx-rise-2 cx-display mt-7 text-[44px] font-bold leading-[1.05] md:text-[58px]">
                Earn up to <span className="cx-red-grad">28% commission</span> on every referral
              </h1>

              <p className="cx-rise cx-rise-3 mt-6 max-w-lg text-[16.5px] leading-relaxed text-[#6f6a62]">
                Callacy gives small businesses an AI front desk that answers every call, text, and
                email. You recommend it — they sign up — you earn recurring commission for as long
                as they stay.
              </p>

              <div className="cx-rise cx-rise-4 mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
                {["No cap on earnings", "Same 28% on every package", "48-hour approval"].map(
                  (t) => (
                    <span
                      key={t}
                      className="flex items-center gap-2 text-[13px] font-semibold text-[#6f6a62]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#d21323]" strokeWidth={3} />
                      {t}
                    </span>
                  ),
                )}
              </div>

              <div className="cx-rise cx-rise-5 cx-card cx-halo mt-10 grid max-w-xl grid-cols-1 divide-y divide-[#1b1815]/8 rounded-2xl sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {[
                  { top: "Up to 28%", bottom: "plus recurring commission" },
                  { top: "Lifetime", bottom: "earn for as long as they stay" },
                  { top: "No cap", bottom: "on total earnings" },
                ].map((s) => (
                  <div key={s.top} className="px-6 py-5">
                    <div className="cx-display text-[24px] font-bold text-[#1b1815]">{s.top}</div>
                    <div className="mt-1 text-[12px] font-medium text-[#a39d93]">{s.bottom}</div>
                  </div>
                ))}
              </div>

              <a
                href="#how"
                className="cx-rise cx-rise-5 cx-display mt-8 inline-flex items-center gap-2 text-[14.5px] font-bold text-[#d21323] transition hover:gap-3"
              >
                See how it works
                <ArrowRight className="h-4 w-4" />
              </a>

              {/* How you'll land clients */}
              <div className="cx-card mt-10 max-w-xl rounded-2xl p-7">
                <p className="cx-eyebrow">How you'll land clients</p>
                <ul className="mt-5 space-y-4">
                  {[
                    {
                      icon: Users,
                      title: "Start with who you know",
                      text: "Clients, colleagues and business groups you're already in — a warm intro converts best.",
                    },
                    {
                      icon: PenSquare,
                      title: "Share content that shows the product",
                      text: "Reviews, demos and before/after stories — referrals start with a 1-month free trial.",
                    },
                    {
                      icon: PhoneOutgoing,
                      title: "Call local businesses",
                      text: "Outbound calling is the fastest way to close. Use your own stack — or we'll equip you with a power dialer, cold-email platform and lead lists.",
                    },
                    {
                      icon: Megaphone,
                      title: "Promote your link anywhere",
                      text: "Socials, newsletters, ads or events — every paid signup through your link earns 28%.",
                    },
                  ].map((w) => (
                    <li key={w.title} className="flex items-start gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#d21323]/[0.07] text-[#d21323] ring-1 ring-[#d21323]/15">
                        <w.icon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="cx-display block text-[14px] font-bold text-[#1b1815]">
                          {w.title}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] leading-relaxed text-[#6f6a62]">
                          {w.text}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: application form sidebar */}
            <div
              id="apply"
              className="cx-rise cx-rise-3 cx-card scroll-mt-6 rounded-2xl p-7 md:p-8"
            >
              <p className="cx-eyebrow">Apply now</p>
              <h2 className="cx-display mt-2.5 text-[24px] font-bold leading-tight">
                Become a Callacy affiliate
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#6f6a62]">
                Two minutes to apply. Most applications are reviewed within 48 hours.
              </p>
              <div className="mt-6 border-t border-[#1b1815]/8 pt-6">{formBody}</div>
            </div>
          </div>
        </div>

        {/* Industries marquee */}
        <div className="cx-marquee border-y border-[#1b1815]/8 bg-white/50 py-4 backdrop-blur">
          <div className="cx-marquee-track">
            {[...INDUSTRIES, ...INDUSTRIES].map((ind, i) => (
              <span
                key={`${ind}-${i}`}
                className="cx-display mx-6 flex items-center gap-6 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#a39d93]"
              >
                {ind}
                <span className="h-1 w-1 rounded-full bg-[#d21323]/40" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how" className="cx-rule bg-[#f5f2ec]/60">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="cx-eyebrow">How it works</p>
            <h2 className="cx-display mt-4 text-[40px] font-bold leading-[1.1]">
              Three steps to your first commission
            </h2>
          </div>
          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: UserPlus,
                step: "01",
                title: "Apply in 2 minutes",
                text: "Fill in the form above with your details and CV. Most applications are approved within 48 hours.",
              },
              {
                icon: Link2,
                step: "02",
                title: "Promote Callacy",
                text: "Call leads, send emails, or promote Callacy however you reach business owners — every company you bring in is tracked to you.",
              },
              {
                icon: DollarSign,
                step: "03",
                title: "Earn recurring income",
                text: "Every paid signup through your link earns you 28% commission — recurring, for the life of the customer.",
              },
            ].map((s) => (
              <div key={s.step} className="cx-card cx-card-hover group rounded-2xl p-9">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d21323]/[0.07] text-[#d21323] ring-1 ring-[#d21323]/15">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className="cx-display text-[15px] font-bold text-[#d8d2c8] transition-colors duration-300 group-hover:text-[#d21323]">
                    {s.step}
                  </span>
                </div>
                <h3 className="cx-display mt-6 text-[20px] font-bold">{s.title}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#6f6a62]">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ COMMISSION / PACKAGES ============ */}
      <section className="cx-rule">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="cx-eyebrow">Commission structure</p>
            <h2 className="cx-display mt-4 text-[40px] font-bold leading-[1.1]">
              One flat rate. <span className="cx-red-grad">Every package.</span>
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-[#6f6a62]">
              No tiers, no thresholds, no negotiations. Every affiliate earns the same 28% — on
              Starter, Professional, and Enterprise alike.
            </p>
          </div>

          <div className="mt-16 grid items-stretch gap-5 md:grid-cols-3">
            {PACKAGES.map((p) => (
              <div
                key={p.name}
                className={
                  p.featured
                    ? "cx-card cx-tier-featured relative flex flex-col rounded-2xl p-9 md:-my-3 md:py-12"
                    : "cx-card cx-card-hover flex flex-col rounded-2xl p-9"
                }
              >
                {p.featured && (
                  <span className="cx-display absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#d21323] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_6px_16px_-4px_rgba(210,19,35,0.5)]">
                    Most referred
                  </span>
                )}
                <div className="flex items-baseline justify-between">
                  <h3 className="cx-display text-[17px] font-bold">{p.name}</h3>
                  <span className="cx-display cx-num text-[15px] font-bold text-[#6f6a62]">
                    {p.price}
                    <span className="text-[12px] font-medium text-[#a39d93]">{p.suffix}</span>
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[#a39d93]">{p.blurb}</p>

                <div className="mt-6 rounded-xl bg-[#d21323]/[0.05] px-5 py-4 ring-1 ring-[#d21323]/12">
                  <div className="cx-display text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#6f6a62]">
                    You earn
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-2">
                    <span className="cx-display cx-num text-[34px] font-bold leading-none text-[#d21323]">
                      {p.earn}
                    </span>
                    <span className="text-[12.5px] font-medium text-[#6f6a62]">{p.earnSuffix}</span>
                  </div>
                </div>

                <ul className="mt-7 space-y-3 border-t border-[#1b1815]/8 pt-7">
                  {p.features.map((f) => (
                    <li key={f.text} className="flex items-center gap-3 text-[14px] text-[#4a463f]">
                      <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md bg-[#d21323]/[0.07] text-[#d21323]">
                        <f.icon className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                      {f.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="cx-display mx-auto mt-12 flex max-w-xl items-center justify-center gap-2.5 text-center text-[13px] font-semibold text-[#6f6a62]">
            <Sparkles className="h-4 w-4 text-[#d21323]" />
            Commission is recurring — you earn on every payment your referral makes, for as long as
            they stay.
          </p>
        </div>
      </section>

      {/* ============ EARNINGS CALCULATOR ============ */}
      <section className="cx-rule bg-[#f5f2ec]/60">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="cx-card rounded-2xl p-6 md:p-8">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
              <div>
                <p className="cx-eyebrow">Earnings estimator</p>
                <h2 className="cx-display mt-2 text-[26px] font-bold leading-tight">
                  See what your audience is worth
                </h2>
              </div>
              <p className="max-w-xs text-[13px] leading-snug text-[#6f6a62]">
                Flat <span className="font-bold text-[#d21323]">28%</span> on every package —
                recurring, for as long as your referral stays.
              </p>
            </div>

            <div className="mt-7 grid items-center gap-8 lg:grid-cols-[1fr_360px]">
              {/* Controls */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="cx-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6f6a62]">
                    Referrals per month
                  </span>
                  <span className="cx-display cx-num rounded-full bg-[#d21323]/[0.08] px-3 py-1 text-[14px] font-bold text-[#d21323] ring-1 ring-[#d21323]/15">
                    {refs}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={200}
                  value={refs}
                  onChange={(e) => setRefs(Number(e.target.value))}
                  className="cx-slider mt-3 w-full"
                  style={{ ["--fill" as string]: sliderFill }}
                  aria-label="Referrals per month"
                />
                <div className="mt-1 flex justify-between text-[10.5px] font-medium text-[#a39d93]">
                  <span>1</span>
                  <span>200</span>
                </div>

                <div className="mt-5">
                  <span className="cx-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6f6a62]">
                    Package they choose
                  </span>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {PLANS.map((p) => (
                      <button
                        key={p.name}
                        onClick={() => setPlan(p)}
                        className={
                          plan.name === p.name
                            ? "rounded-lg border border-[#d21323] bg-[#d21323]/[0.06] px-3 py-2 text-[13px] font-bold text-[#d21323] ring-1 ring-[#d21323]/30 transition"
                            : "rounded-lg border border-[#1b1815]/12 bg-white px-3 py-2 text-[13px] font-semibold text-[#6f6a62] transition hover:border-[#1b1815]/30"
                        }
                      >
                        {p.name}
                        <span className="cx-num mt-0.5 block text-[11px] font-medium text-[#a39d93]">
                          {p.price == null ? "Custom" : `$${p.price}/mo`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5">
                  {[
                    "1-month free trial for your referrals",
                    "60-second setup — fewer drop-offs",
                  ].map((t) => (
                    <span
                      key={t}
                      className="flex items-center gap-1.5 text-[12px] font-medium text-[#6f6a62]"
                    >
                      <Check className="h-3 w-3 text-[#d21323]" strokeWidth={3} />
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Result */}
              <div className="cx-dark-panel rounded-xl p-5 text-white">
                <div className="flex items-center justify-between text-[11px] font-medium text-white/50">
                  <span>
                    Flat <span className="font-bold text-white">28%</span> · recurring
                  </span>
                  <span className="uppercase tracking-[0.12em]">illustrative</span>
                </div>
                {calc ? (
                  <div className="mt-3 flex items-end justify-between gap-4">
                    <div>
                      <div className="cx-display cx-num text-[34px] font-bold leading-none">
                        ${calc.monthly.toLocaleString()}
                        <span className="text-[14px] font-medium text-white/45">/mo</span>
                      </div>
                      <div className="cx-num mt-1.5 text-[12px] font-medium text-white/55">
                        ${calc.yearly.toLocaleString()} per year
                      </div>
                    </div>
                    <div className="cx-num text-right text-[11.5px] leading-relaxed text-white/45">
                      {refs} × ${plan.price} × 28%
                    </div>
                  </div>
                ) : (
                  <div className="mt-3">
                    <div className="cx-display text-[28px] font-bold leading-tight">
                      28%
                      <span className="text-[14px] font-medium text-white/45">
                        {" "}
                        of every custom deal
                      </span>
                    </div>
                    <div className="mt-1.5 text-[12px] font-medium leading-relaxed text-white/55">
                      Enterprise pricing is tailored per business — your commission scales with the
                      deal.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHY CALLACY ============ */}
      <section className="cx-rule">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="cx-eyebrow">Why it converts</p>
            <h2 className="cx-display mt-4 text-[40px] font-bold leading-[1.1]">
              A product that's easy to recommend
            </h2>
          </div>
          <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Clock,
                title: "60-second setup",
                text: "Referrals paste their website and get a working AI agent instantly — no sales calls, no friction.",
              },
              {
                icon: Globe,
                title: "15 industries",
                text: "Trades, dental, legal, real estate, salons and more — whatever your niche, Callacy speaks its language.",
              },
              {
                icon: ShieldCheck,
                title: "Proven and trusted",
                text: "4.9/5 across verified reviews, SOC 2 and GDPR compliant — your reputation stays safe.",
              },
              {
                icon: Headset,
                title: "Partner support",
                text: "Dedicated onboarding, ready-made creative, and a real human when you need one.",
              },
            ].map((f) => (
              <div key={f.title} className="group">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#d21323]/[0.07] text-[#d21323] ring-1 ring-[#d21323]/15 transition-transform duration-300 group-hover:-translate-y-1">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="cx-display mt-5 text-[17px] font-bold">{f.title}</h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-[#6f6a62]">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHO IT'S FOR ============ */}
      <section className="cx-rule bg-[#f5f2ec]/60">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <p className="cx-eyebrow">Who it's for</p>
              <h2 className="cx-display mt-4 text-[40px] font-bold leading-[1.1]">
                If you know business owners, you can earn
              </h2>
              <p className="mt-5 max-w-md text-[16px] leading-relaxed text-[#6f6a62]">
                You don't need a huge audience — you need the right one. Our top affiliates are
                people who already talk to small-business owners every week.
              </p>
              <a
                href="#apply"
                className="cx-display mt-8 inline-flex items-center gap-2 text-[15px] font-bold text-[#d21323] transition hover:gap-3"
              >
                Start earning
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: Megaphone, title: "Creators & influencers", text: "Business, side-hustle and industry channels" },
                { icon: Briefcase, title: "Agencies & consultants", text: "Marketing, web and business advisors" },
                { icon: PenSquare, title: "Bloggers & publishers", text: "Review sites, newsletters, communities" },
                { icon: Users, title: "Industry voices", text: "Trainers, coaches, association leaders" },
              ].map((w) => (
                <div key={w.title} className="cx-card cx-card-hover rounded-xl p-6">
                  <w.icon className="h-5 w-5 text-[#d21323]" />
                  <h3 className="cx-display mt-4 text-[15px] font-bold">{w.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#6f6a62]">{w.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="cx-rule">
        <div className="mx-auto max-w-3xl px-6 py-28">
          <div className="text-center">
            <p className="cx-eyebrow">FAQ</p>
            <h2 className="cx-display mt-4 text-[40px] font-bold leading-[1.1]">
              Questions, answered
            </h2>
          </div>
          <div className="cx-card mt-14 divide-y divide-[#1b1815]/8 rounded-2xl">
            {FAQS.map((f, i) => (
              <div key={f.q}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-7 py-6 text-left"
                >
                  <span className="cx-display text-[15.5px] font-bold">{f.q}</span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      openFaq === i
                        ? "bg-[#d21323] text-white"
                        : "bg-[#1b1815]/[0.05] text-[#6f6a62]"
                    }`}
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        openFaq === i ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>
                {openFaq === i && (
                  <p className="cx-faq-open px-7 pb-7 text-[14px] leading-relaxed text-[#6f6a62]">
                    {f.a}
                  </p>
                )}
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-[15px] text-[#6f6a62]">
            Still have questions?{" "}
            <a href="#apply" className="font-bold text-[#d21323] underline-offset-4 hover:underline">
              Apply and ask us directly
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}

export default function Affiliates() {
  return (
    <PublicPageLayout
      title="Affiliate Program – Earn 28% Recurring Commission"
      description="Join the Callacy affiliate program. Earn up to 28% recurring commission on every referral — no cap, 48-hour approval, outreach tools included."
    >
      <AffiliatePageContent />
    </PublicPageLayout>
  );
}
