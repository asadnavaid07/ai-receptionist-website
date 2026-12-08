import { useEffect, useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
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
} from "lucide-react";
import PublicPageLayout from "@/components/public-page-layout";
import "./affiliates.css";

const RATE = 0.28;

// Calling codes and national prefixes follow libphonenumber metadata.
const countryCallingCodes = (
  "AC:247 AD:376 AE:971 AF:93 AG:1 AI:1 AL:355 AM:374 AO:244 AR:54 AS:1 AT:43 AU:61 AW:297 AX:358 AZ:994 " +
  "BA:387 BB:1 BD:880 BE:32 BF:226 BG:359 BH:973 BI:257 BJ:229 BL:590 BM:1 BN:673 BO:591 BQ:599 BR:55 BS:1 BT:975 BW:267 BY:375 BZ:501 " +
  "CA:1 CC:61 CD:243 CF:236 CG:242 CH:41 CI:225 CK:682 CL:56 CM:237 CN:86 CO:57 CR:506 CU:53 CV:238 CW:599 CX:61 CY:357 CZ:420 " +
  "DE:49 DJ:253 DK:45 DM:1 DO:1 DZ:213 EC:593 EE:372 EG:20 EH:212 ER:291 ES:34 ET:251 FI:358 FJ:679 FK:500 FM:691 FO:298 FR:33 " +
  "GA:241 GB:44 GD:1 GE:995 GF:594 GG:44 GH:233 GI:350 GL:299 GM:220 GN:224 GP:590 GQ:240 GR:30 GT:502 GU:1 GW:245 GY:592 " +
  "HK:852 HN:504 HR:385 HT:509 HU:36 ID:62 IE:353 IL:972 IM:44 IN:91 IO:246 IQ:964 IR:98 IS:354 IT:39 JE:44 JM:1 JO:962 JP:81 " +
  "KE:254 KG:996 KH:855 KI:686 KM:269 KN:1 KP:850 KR:82 KW:965 KY:1 KZ:7 LA:856 LB:961 LC:1 LI:423 LK:94 LR:231 LS:266 LT:370 LU:352 LV:371 LY:218 " +
  "MA:212 MC:377 MD:373 ME:382 MF:590 MG:261 MH:692 MK:389 ML:223 MM:95 MN:976 MO:853 MP:1 MQ:596 MR:222 MS:1 MT:356 MU:230 MV:960 MW:265 MX:52 MY:60 MZ:258 " +
  "NA:264 NC:687 NE:227 NF:672 NG:234 NI:505 NL:31 NO:47 NP:977 NR:674 NU:683 NZ:64 OM:968 PA:507 PE:51 PF:689 PG:675 PH:63 PK:92 PL:48 PM:508 PR:1 PS:970 PT:351 PW:680 PY:595 " +
  "QA:974 RE:262 RO:40 RS:381 RU:7 RW:250 SA:966 SB:677 SC:248 SD:249 SE:46 SG:65 SH:290 SI:386 SJ:47 SK:421 SL:232 SM:378 SN:221 SO:252 SR:597 SS:211 ST:239 SV:503 SX:1 SY:963 SZ:268 " +
  "TA:290 TC:1 TD:235 TG:228 TH:66 TJ:992 TK:690 TL:670 TM:993 TN:216 TO:676 TR:90 TT:1 TV:688 TW:886 TZ:255 UA:380 UG:256 US:1 UY:598 UZ:998 " +
  "VA:39 VC:1 VE:58 VG:1 VI:1 VN:84 VU:678 WF:681 WS:685 XK:383 YE:967 YT:262 ZA:27 ZM:260 ZW:263"
).split(" ").map((entry) => {
  const [country, code] = entry.split(":");
  return { country, code };
});

const domesticZeroPrefixes = new Set(
  "AE AF AL AM AR AT AU AX AZ BA BD BE BG BL BO BR CC CD CH CN CO CU CX DE DZ EC EG EH ER ET FI FR GB GE GF GG GH GP HR ID IE IL IM IN IQ IR JE JO JP KE KG KH KI KP KR LA LB LI LK LR LT LY MA MC MD ME MF MG MK MM MN MQ MW MY NA NG NL NP NZ PE PH PK PM PS PY RE RO RS RW SA SD SE SI SK SL SO SS SY TH TR TW TZ UA UG UY VE VN XK YE YT ZA ZM ZW".split(" "),
);

const regionNames = typeof (Intl as any).DisplayNames === "function"
  ? new (Intl as any).DisplayNames(["en"], { type: "region" })
  : null;
countryCallingCodes.sort((a, b) =>
  (regionNames?.of(a.country) ?? a.country).localeCompare(regionNames?.of(b.country) ?? b.country),
);

const MARKETS = [
  { id: "us", flag: "\u{1F1FA}\u{1F1F8}", label: "USA", symbol: "$", prices: { Starter: 99, Professional: 249 } },
  { id: "au", flag: "\u{1F1E6}\u{1F1FA}", label: "AU", symbol: "A$", prices: { Starter: 149, Professional: 349 } },
  { id: "nz", flag: "\u{1F1F3}\u{1F1FF}", label: "NZ", symbol: "NZ$", prices: { Starter: 149, Professional: 349 } },
  { id: "ca", flag: "\u{1F1E8}\u{1F1E6}", label: "CA", symbol: "C$", prices: { Starter: 149, Professional: 349 } },
  { id: "uk", flag: "\u{1F1EC}\u{1F1E7}", label: "UK", symbol: "\u00A3", prices: { Starter: 99, Professional: 249 } },
] as const;

const PLANS = [
  { key: "Starter", name: "Starter" },
  { key: "Professional", name: "Professional" },
  { key: "Enterprise", name: "Enterprise" },
] as const;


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
    id: "community",
    label: "Communities & events",
    desc: "Groups, forums, meetups",
    icon: Users,
  },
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
    a: "Callacy answers their calls, texts, emails and socials 24/7, books jobs, and sends quotes and invoices. Setup takes about 60 seconds, and every referral starts with a 7-day free trial — which makes it easy to recommend.",
  },
];

type Plan = (typeof PLANS)[number];

// Set to true to re-enable the commission structure + earnings estimator section.
const SHOW_COMMISSION = true;

function AffiliatePageContent() {
  const [refs, setRefs] = useState(20);
  const [plan, setPlan] = useState<Plan>(PLANS[1]);
  const [market, setMarket] = useState<(typeof MARKETS)[number]>(MARKETS[1]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [ownTools, setOwnTools] = useState<string[]>(["dialer"]);
  const [strengthsLen, setStrengthsLen] = useState(0);
  const [phoneCountry, setPhoneCountry] = useState("");
  const selectedCallingCode = countryCallingCodes.find((item) => item.country === phoneCountry)?.code;

  useEffect(() => {
    const controller = new AbortController();
    fetch("/cdn-cgi/trace", { cache: "no-store", signal: controller.signal })
      .then((response) => response.ok ? response.text() : "")
      .then((text) => {
        const country = text.match(/^loc=([A-Z]{2})$/m)?.[1];
        if (country && countryCallingCodes.some((item) => item.country === country)) {
          setPhoneCountry((current) => current || country);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const planPrice =
    plan.key === "Enterprise" ? null : market.prices[plan.key as "Starter" | "Professional"];

  const calc = useMemo(() => {
    if (planPrice == null) return null;
    const monthly = Math.round(refs * planPrice * RATE);
    return { monthly, yearly: monthly * 12 };
  }, [refs, planPrice]);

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
        Thanks for applying. Our partnerships team personally reviews every application and will get
        back to you by email.
      </p>
    </div>
  ) : (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitError(null);
        setSubmitting(true);
        try {
          const fd = new FormData(e.currentTarget);
          const country = String(fd.get("phoneCountry"));
          const callingCode = countryCallingCodes.find((item) => item.country === country)!.code;
          let phone = String(fd.get("phoneNumber")).replace(/\D/g, "");
          if (domesticZeroPrefixes.has(country) && phone.startsWith("0")) phone = phone.slice(1);
          fd.set("phone", `+${callingCode}${phone}`);
          fd.delete("phoneCountry");
          fd.delete("phoneNumber");
          fd.set("channels", JSON.stringify(ownTools));
          const res = await fetch("/api/affiliate-apply", { method: "POST", body: fd });
          if (res.status === 201) {
            setSubmitted(true);
          } else if (res.status === 409) {
            setSubmitError("You already have an application under review.");
          } else {
            const data = await res.json().catch(
              () => ({} as { error?: string; details?: Record<string, { _errors?: string[] }> }),
            );
            const fieldLabels: Record<string, string> = {
              fullName: "Name",
              email: "Email",
              phone: "Phone",
              website: "Website or social profile",
              audienceSize: "Clients per month",
              promoteHow: "Your strengths",
              channels: "Channels",
            };
            let detail: string | null = null;
            if (data.details) {
              const entries = Object.entries(data.details) as [string, { _errors?: string[] }][];
              for (const [field, info] of entries) {
                const msg = info?._errors?.[0];
                if (field !== "_errors" && msg) {
                  detail = `${fieldLabels[field] ?? field}: ${msg}`;
                  break;
                }
              }
            }
            setSubmitError(
              detail ??
                (typeof data.error === "string" && data.error && data.error !== "Invalid input"
                  ? data.error
                  : "Something went wrong submitting your application. Please try again."),
            );
          }
        } catch {
          setSubmitError("Could not send your application. Check your connection and try again.");
        } finally {
          setSubmitting(false);
        }
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <div>
        <label className={labelCls}>First name *</label>
        <input required name="firstName" autoComplete="given-name" placeholder="Sarah" className={inputCls} />
      </div>
      <div>
        <label className={labelCls}>Last name *</label>
        <input required name="lastName" autoComplete="family-name" placeholder="Mitchell" className={inputCls} />
      </div>
      <div>
        <label className={labelCls}>Email *</label>
        <input required name="email" type="email" autoComplete="email" placeholder="sarah@example.com" className={inputCls} />
      </div>
      <div>
        <label htmlFor="affiliate-phone" className={labelCls}>Phone *</label>
        <div className="cx-input flex w-full rounded-xl focus-within:border-[#d21323] focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(210,19,35,0.12)]">
          <div className="relative flex w-[74px] shrink-0 items-center justify-between border-r border-[rgba(27,24,21,0.14)] px-2">
            <span aria-hidden="true" className="text-[13px] font-medium text-[#1b1815]">
              {selectedCallingCode ? `+${selectedCallingCode}` : "Code"}
            </span>
            <ChevronDown aria-hidden="true" className="h-3.5 w-3.5 text-[#6f6a62]" />
            <select
              required
              name="phoneCountry"
              value={phoneCountry}
              onChange={(e) => setPhoneCountry(e.target.value)}
              aria-label="Phone country code"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            >
              <option value="" disabled>Choose country code</option>
              {countryCallingCodes.map(({ country, code }) => (
                <option key={country} value={country}>{regionNames?.of(country) ?? country} (+{code})</option>
              ))}
            </select>
          </div>
          <input
            id="affiliate-phone"
            required
            name="phoneNumber"
            type="tel"
            autoComplete="tel-national"
            pattern="[ ().-]*(?:[0-9][ ().-]*){5,15}"
            title="Enter at least five digits without the country code."
            placeholder="Phone number"
            className="min-w-0 flex-1 bg-transparent px-2.5 py-2.5 text-[13.5px] font-medium text-[#1b1815] placeholder:text-[#a39d93] focus:outline-none"
          />
        </div>
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls}>Website or main social profile *</label>
        <input required name="website" type="url" placeholder="https://" className={inputCls} />
      </div>
      <div className="sm:col-span-2">
        <label className={labelCls}>How many clients can you onboard within 1 month?</label>
        <select name="audienceSize" className={inputCls} defaultValue="10-30">
          <option value="lt10">Under 10</option>
          <option value="10-30">10 to 30</option>
          <option value="30-100">30 to 100</option>
          <option value="gt100">Over 100</option>
        </select>
      </div>

      {/* Channels */}
      <div className="sm:col-span-2">
        <label className={labelCls}>Which channels do you use?</label>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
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


      {/* Strengths */}
      <div className="sm:col-span-2">
        <div className="flex items-baseline justify-between gap-3">
          <label className={labelCls}>Your strengths *</label>
          <span
            className={`text-[11px] font-semibold tabular-nums ${
              strengthsLen >= 1000 ? "text-[#d21323]" : "text-[#a39d93]"
            }`}
          >
            {strengthsLen}/1000
          </span>
        </div>
        <textarea
          required
          name="strengths"
          rows={4}
          maxLength={1000}
          onChange={(e) => setStrengthsLen(e.target.value.length)}
          placeholder="In 1–2 sentences: how will you bring Callacy to new clients?"
          className={`${inputCls} resize-y`}
        />
        <p className="mt-1.5 text-[11.5px] leading-snug text-[#a39d93]">
          Maximum 1,000 characters — keep it short and specific.
        </p>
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
      {submitError && (
        <p className="rounded-xl border border-[#d21323]/30 bg-[#d21323]/[0.05] px-4 py-3 text-[13px] font-medium text-[#d21323] sm:col-span-2">
          {submitError}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="cx-btn-primary cx-display mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-[14.5px] font-bold text-white disabled:opacity-60 sm:col-span-2"
      >
        {submitting ? "Submitting…" : "Submit application"}
        {!submitting && <ArrowRight className="h-4 w-4" />}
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
                {["No cap on earnings", "Same 28% on every package", "Free to join"].map(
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
                      text: "Reviews, demos and before/after stories — referrals start with a 7-day free trial.",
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
                Two minutes to apply. Every application is reviewed by our partnerships team.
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

      {/* ============ COMMISSION (hidden — flip SHOW_COMMISSION to restore) ============ */}
      {SHOW_COMMISSION && (
      <section className="cx-rule">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="cx-eyebrow">Commission structure</p>
            <h2 className="cx-display mt-4 text-[40px] font-bold leading-[1.1]">
              One flat rate. <span className="cx-red-grad">Every package.</span>
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-[#6f6a62]">
              No tiers, no thresholds, no negotiations. Every affiliate earns the same 28% — on
              Starter, Professional, and Enterprise alike — in whichever market you sell: the USA,
              Australia, Canada, New Zealand or the UK, priced locally for your referrals.
            </p>
          </div>

          <div className="cx-card mt-14 rounded-2xl p-6 md:p-8">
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

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="cx-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6f6a62]">
                Your market
              </span>
              <div className="flex flex-wrap gap-1.5">
                {MARKETS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMarket(m)}
                    className={
                      market.id === m.id
                        ? "flex items-center gap-1.5 rounded-full border border-[#d21323] bg-[#d21323]/[0.06] px-3 py-1.5 text-[12px] font-bold text-[#d21323] ring-1 ring-[#d21323]/30 transition"
                        : "flex items-center gap-1.5 rounded-full border border-[#1b1815]/12 bg-white px-3 py-1.5 text-[12px] font-semibold text-[#6f6a62] transition hover:border-[#1b1815]/30"
                    }
                  >
                    <span className="text-[13px] leading-none">{m.flag}</span>
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 grid items-stretch gap-8 lg:grid-cols-[1fr_360px]">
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
                          {p.key === "Enterprise"
                            ? "Custom"
                            : `${market.symbol}${market.prices[p.key as "Starter" | "Professional"]}/mo`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5">
                  {[
                    "7-day free trial for your referrals",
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
              <div className="cx-dark-panel flex flex-col justify-center rounded-xl p-5 text-white">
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
                        {market.symbol}{calc.monthly.toLocaleString()}
                        <span className="text-[14px] font-medium text-white/45">/mo</span>
                      </div>
                      <div className="cx-num mt-1.5 text-[12px] font-medium text-white/55">
                        {market.symbol}{calc.yearly.toLocaleString()} per year
                      </div>
                    </div>
                    <div className="cx-num text-right text-[11.5px] leading-relaxed text-white/45">
                      {refs} × {market.symbol}{planPrice} × 28%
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


          <p className="cx-display mx-auto mt-12 flex max-w-xl items-center justify-center gap-2.5 text-center text-[13px] font-semibold text-[#6f6a62]">
            <Sparkles className="h-4 w-4 text-[#d21323]" />
            Commission is recurring — you earn on every payment your referral makes, for as long as
            they stay.
          </p>
        </div>
      </section>
      )}

      {/* ============ WHY CALLACY ============ */}
      <section className="cx-rule">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <div className="mx-auto max-w-2xl text-center">
            <p className="cx-eyebrow">Why it converts</p>
            <h2 className="cx-display mt-4 text-[30px] font-bold leading-[1.1] sm:text-[40px]">
              A product that's easy to recommend
            </h2>
          </div>
          <div className="mt-10 grid gap-8 sm:mt-16 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-4">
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
              <div key={f.title} className="group flex gap-4 sm:block">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#d21323]/[0.07] text-[#d21323] ring-1 ring-[#d21323]/15 transition-transform duration-300 group-hover:-translate-y-1 sm:h-12 sm:w-12">
                  <f.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="cx-display mt-1 text-[16px] font-bold sm:mt-5 sm:text-[17px]">{f.title}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#6f6a62] sm:mt-2.5">{f.text}</p>
                </div>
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
      description="Join the Callacy affiliate program. Earn up to 28% recurring commission on every referral — free to join, no cap on earnings."
    >
      <AffiliatePageContent />
    </PublicPageLayout>
  );
}
