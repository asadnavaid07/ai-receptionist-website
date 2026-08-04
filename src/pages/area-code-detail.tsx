import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useSEO } from "@/lib/seo";
import { getAreaCode, getAreaCodePath } from "@/data/areaCodes";
import ExploreAISummary from "@/components/blog/ExploreAISummary";
import SharePost from "@/components/blog/SharePost";
import {
  ArrowUpRight,
  MapPin,
  Clock,
  Layers,
  Hash,
  PhoneCall,
  Sparkles,
  ShieldCheck,
  Zap,
  ChevronDown,
  Search,
  Check,
  Calendar,
  Building2,
} from "lucide-react";

const STEPS = [
  {
    label: "Choose Number",
    title: "Claim Your Core Identity",
    desc: "Search your area's local database for available high-value numbers. Choose standard or memorable sequences to align with your campaigns.",
  },
  {
    label: "Train Your AI",
    title: "Instruct Your AI on Business Details",
    desc: "Customize how Callacy answers your local calls. Add your business name, select a voice personality, and configure a custom welcome greeting.",
  },
  {
    label: "Go Live Instantly",
    title: "Your Calling Node Is Fully Configured",
    desc: "Your line is now active inside Callacy's cloud servers. Any customer dial routes instantly, logging everything to your CRM dashboard.",
  },
  {
    label: "Capture Leads",
    title: "Watch Qualified Leads Roll Into Your Dashboard",
    desc: "As soon as your line starts ringing, Callacy qualifies your prospects, schedules consultations, and drafts follow-up summaries.",
  },
];

// Bar colors applied by row index when answer-rate data is supplied per code.
const SPAM_RATE_COLORS = [
  "from-emerald-500 to-teal-400",
  "from-amber-500 to-amber-400",
  "from-rose-500 to-rose-400",
  "from-rose-600 to-rose-500",
];

const WHY_FEATURES = [
  { icon: MapPin, title: "Local Trust Signal", desc: "A local number is answered far more often than an out-of-state one — a steady lift from a recognizable code." },
  { icon: PhoneCall, title: "AI-Powered Calls", desc: "AI answers around the clock, qualifies, books, and follows up, so no lead ever sits on hold." },
  { icon: Zap, title: "Setup in 2 Minutes", desc: "Pick a number, add a few sentences about your business, and you are live on local calls in minutes." },
];

export default function AreaCodeDetail({ code }: { code: string }) {
  const data = getAreaCode(code);
  const [location] = useLocation();
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const steps = data?.steps ?? STEPS;

  const canonicalPath = getAreaCodePath(code);
  // A code with its own slug (e.g. /area-code/212-manhattan-ny) must not also
  // resolve at the bare /area-code/212 URL — that's duplicate content, so the
  // non-canonical path 404s.
  const nonCanonical = !!data?.canonicalSlug && location !== canonicalPath;

  // Shared by the SEO canonical and the AI-summary / share links so they can't drift.
  const shareUrl = `https://callacy.com${canonicalPath}`;
  const shareTitle = data
    ? `${data.code} Area Code — Local ${data.city}, ${data.stateAbbr} Business Number`
    : "Area Code Directory | Callacy";

  useSEO({
    title: data
      ? data.seoTitle ?? `${data.code} Area Code — Local ${data.city} Business Number | Callacy`
      : "Area Code Directory | Callacy",
    description: data
      ? data.seoDescription ?? `Get a local ${data.code} (${data.city}, ${data.stateAbbr}) business number answered 24/7 by AI. Coverage, time zone, overlay codes, and instant setup.`
      : "Browse local AI-answered business numbers by area code with Callacy.",
    canonical: shareUrl,
  });

  if (!data || nonCanonical) {
    return (
      <>
        <PublicHeader />
        <main className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-white dark:bg-black text-black dark:text-white">
          <h1 className="text-4xl font-bold mb-3">Area code not found</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">We don't have a directory page for "{code}" yet.</p>
          <Link href="/area-code" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-700 px-7 py-3 text-sm font-bold text-white">
            Browse all area codes →
          </Link>
        </main>
        <PublicFooter />
      </>
    );
  }

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`${data.city}, ${data.stateName}`)}&output=embed`;

  const quickFacts = [
    { icon: MapPin, label: "Region Served", value: data.region },
    { icon: Clock, label: "Time Zone", value: data.timeZone },
    { icon: Building2, label: "Major Cities Covered", value: data.majorCities },
    { icon: Layers, label: "Overlay Code", value: data.overlayCode },
    { icon: Hash, label: "Number Pool", value: data.numberPool },
  ];

  return (
    <>
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />

      <main className="bg-white dark:bg-black text-black dark:text-white">
        {/* ===================== HERO ===================== */}
        <section className="relative overflow-hidden border-b border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-black">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_15%_0%,rgba(229,9,20,0.14),transparent_60%)]" />
          <div className="pointer-events-none absolute -top-40 -right-20 h-[26rem] w-[26rem] rounded-full bg-red-600/15 blur-[130px]" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Link href="/area-code" className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-6">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  Active {data.city} {data.code} Numbers Ready
                </Link>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.05]">
                  {data.heroTitle ? (
                    data.heroTitle
                  ) : (
                    <>
                      Get a Local{" "}
                      <span className="bg-gradient-to-r from-red-500 via-rose-500 to-red-600 bg-clip-text text-transparent">
                        {data.code} Business Number
                      </span>{" "}
                      Answered by AI 24/7
                    </>
                  )}
                </h1>
                <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
                  {data.heroSubtitle ??
                    `Establish a trusted ${data.city} presence while Callacy answers every call, captures leads, books appointments, and routes customers automatically. Never miss another local opportunity.`}
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-700 px-7 py-3 text-sm font-bold text-white shadow-lg shadow-red-600/30 transition-transform hover:scale-105">
                    {data.trialCtaLabel ?? "Start 14-Day Free Trial →"}
                  </a>
                </div>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> 4.9/5 rated</span>
                  <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> HIPAA compliant</span>
                  <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-500" /> No setup fees</span>
                </div>

                <div className="mt-8 flex flex-wrap items-start gap-x-10 gap-y-4 border-t border-gray-200 dark:border-white/10 pt-6">
                  <ExploreAISummary compact url={shareUrl} title={shareTitle} />
                  <SharePost compact url={shareUrl} title={shareTitle} heading="Share this page" />
                </div>
              </motion.div>

              {/* Right — quick facts card */}
              <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
                <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.04] shadow-2xl shadow-red-500/10 overflow-hidden">
                  <div className="flex items-center justify-between gap-2 bg-[#0b0b12] px-5 py-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold text-white">
                      <Sparkles className="w-3 h-3" /> {data.code} Quick Facts
                    </span>
                    <span className="text-[11px] text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Live Answering Demo
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3">
                      {data.code} Quick Facts Directory
                    </div>
                    <div className="divide-y divide-gray-100 dark:divide-white/5">
                      {quickFacts.map((f) => (
                        <div key={f.label} className="flex items-start justify-between gap-4 py-3">
                          <span className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                            <f.icon className="w-4 h-4 text-red-500 flex-shrink-0" /> {f.label}
                          </span>
                          <span className="text-sm font-semibold text-right">{f.value}</span>
                        </div>
                      ))}
                    </div>
                    <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 px-5 py-3 text-sm font-bold text-white hover:scale-[1.02] transition-transform">
                      Order a {data.code} Number Now →
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===================== WHAT IS ===================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4">
                Area Code · Feature Answer
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-5">{data.aboutHeading ?? `What is Area Code ${data.code}?`}</h2>
              <div className="rounded-lg border-l-4 border-red-500 bg-red-50 dark:bg-red-950/20 px-5 py-4 mb-5 text-[15.5px] leading-relaxed text-gray-700 dark:text-gray-200">
                {data.about[0]}
              </div>
              {data.aboutTable && (
                <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] mb-5">
                  <table className="w-full min-w-[520px] border-collapse">
                    <thead className="bg-gray-50 dark:bg-white/5">
                      <tr>
                        {data.aboutTable.heads.map((h, i) => (
                          <th key={i} className="text-left p-4 text-[12px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {data.aboutTable.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => (
                            <td key={ci} className={`p-4 align-top text-[14.5px] border-b border-gray-100 dark:border-white/5 ${ci === 0 ? "font-semibold text-black dark:text-white" : "text-gray-700 dark:text-gray-300"}`}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {data.about.slice(1).map((para, i) => (
                <p key={i} className="mb-4 text-[16px] leading-relaxed text-gray-600 dark:text-gray-400">{para}</p>
              ))}
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 dark:border-white/10 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300"><MapPin className="w-3.5 h-3.5 text-red-500" /> {data.city}, {data.stateAbbr}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 dark:border-white/10 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300"><Clock className="w-3.5 h-3.5 text-red-500" /> {data.timeZone.split("(")[1]?.replace(")", "") ?? data.timeZone}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 dark:border-white/10 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300"><Hash className="w-3.5 h-3.5 text-red-500" /> {data.available}</span>
                {data.established !== "—" && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 dark:border-white/10 px-3 py-1 text-xs font-medium text-gray-600 dark:text-gray-300"><Calendar className="w-3.5 h-3.5 text-red-500" /> Est. {data.established}</span>
                )}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-lg h-[340px]">
              <iframe
                title={`${data.city} map`}
                src={mapSrc}
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* ===================== COVERAGE ===================== */}
        <section className="bg-gray-50 dark:bg-white/[0.02] border-y border-gray-100 dark:border-white/10 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-red-500">Regional Boundaries</span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">{data.code} Area Code City &amp; Zip Code Coverage</h2>
                <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-2xl text-[15px]">{data.coverageIntro ?? `Detailed local directory, counties, and estimated enterprise density across the active ${data.code} calling trunk.`}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-3 py-1 text-xs font-medium">
                100% Coverage certified
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03]">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50 dark:bg-white/5">
                  <tr>
                    {(data.coverageColumns ?? ["City", "County", "Zip Codes", "Est. Businesses", "Number Service"]).map((h) => (
                      <th key={h} className="text-left p-4 text-[12px] font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.coverage.map((row) => (
                    <tr key={row.city}>
                      <td className="p-4 text-[14.5px] font-semibold text-black dark:text-white border-b border-gray-100 dark:border-white/5">{row.city}</td>
                      <td className="p-4 text-[14px] text-gray-600 dark:text-gray-400 border-b border-gray-100 dark:border-white/5">{row.county}</td>
                      <td className="p-4 text-[14px] text-red-600 dark:text-red-400 border-b border-gray-100 dark:border-white/5">{row.zips}</td>
                      <td className="p-4 text-[14px] text-gray-600 dark:text-gray-400 border-b border-gray-100 dark:border-white/5">{row.businesses}</td>
                      <td className="p-4 text-[14px] border-b border-gray-100 dark:border-white/5">
                        <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-red-600 dark:text-red-400 font-medium hover:gap-2 transition-all">
                          Set up {row.city} calling →
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {data.coverageNote && (
              <p className="mt-5 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">
                {data.coverageNote}
              </p>
            )}
          </div>
        </section>

        {/* ===================== SPAM / DIAGNOSTIC ===================== */}
        <section className="relative overflow-hidden bg-[#0b0b12] text-white py-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(229,9,20,0.15),transparent_70%)]" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-[11px] font-bold uppercase tracking-widest text-red-400">Reputational Intelligence</span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">Is Area Code {data.code} Associated with Spam?</h2>
              <p className="mt-4 text-gray-400">{data.spamIntro ?? `Our live diagnostic reports compile active threat filters, STIR/SHAKEN regulatory registries, and spam complaints across ${data.stateName} telecom carriers.`}</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Score card */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">Diagnostic Score Card</span>
                  <span className="text-2xl font-extrabold text-emerald-400">LOW</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden mb-1">
                  <div className="h-full w-[18%] rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
                </div>
                <p className="text-xs text-gray-500 mb-5">Spam Risk Index — verified local {data.code} business lines register a far lower threat score than VoIP.</p>
                <div className="space-y-3">
                  {[
                    { label: "Spam Reports This Month", value: data.spamStats?.reports ?? "1,420 total" },
                    { label: "Flagged Prefix Segments", value: data.spamStats?.flaggedPrefixes ?? `${data.code}-201, ${data.code}-555` },
                    { label: "Trend vs Previous Month", value: data.spamStats?.trend ?? "Top 20% of safe codes" },
                    { label: "Carrier Trust Registry", value: "Verified" },
                  ].map((r) => (
                    <div key={r.label} className="flex items-center justify-between text-sm border-b border-white/5 pb-2">
                      <span className="text-gray-400">{r.label}</span>
                      <span className="font-semibold">{r.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Answer rates */}
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-red-400">The Answer Rate Ranking</span>
                <h3 className="text-2xl font-bold mt-2 mb-3">Why Legitimate Businesses Still Get Screened — and How to Fix It</h3>
                <p className="text-gray-400 text-[15px] mb-6">{data.spamFix ?? `Even though the ${data.code} area code is extremely safe, major carriers flag unverified out-of-state or VoIP trunks as "Spam Likely." Pairing a verified local ${data.code} line with Callacy's compliant calling registry drives instant answers.`}</p>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-4">
                  {(data.answerRates
                    ? data.answerRates.map((r, i) => ({ ...r, color: SPAM_RATE_COLORS[i] ?? SPAM_RATE_COLORS[SPAM_RATE_COLORS.length - 1] }))
                    : [
                        { label: `Verified Local ${data.code} Business Line`, pct: 84, color: "from-emerald-500 to-teal-400" },
                        { label: "Toll-Free 1-800 / 888 Trunk", pct: 53, color: "from-amber-500 to-amber-400" },
                        { label: "Out-of-State / Unverified Number", pct: 19, color: "from-rose-500 to-rose-400" },
                        { label: "Unknown Caller ID / Shared VoIP", pct: 5, color: "from-rose-600 to-rose-500" },
                      ]
                  ).map((r) => (
                    <div key={r.label}>
                      <div className="flex items-center justify-between text-[13px] mb-1.5">
                        <span className="text-gray-300">{r.label}</span>
                        <span className="font-bold">{r.pct}% Answer Rate</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                        <div className={`h-full rounded-full bg-gradient-to-r ${r.color}`} style={{ width: `${r.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 4 STEPS ===================== */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold uppercase tracking-widest text-red-500">Simple Onboarding Flow</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2">
              Get Your Local {data.code} Line Configured in{" "}
              <span className="bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent">4 Simple Steps</span>
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400">{data.stepsIntro ?? "No software engineering or complicated telephone routing hardware required. Set up your AI receptionist dynamically inside our interactive builder."}</p>
          </div>

          {/* Step tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8">
            {steps.map((s, i) => (
              <button
                key={s.label}
                onClick={() => setActiveStep(i)}
                className={`rounded-xl border px-4 py-3 text-left transition-all ${
                  activeStep === i
                    ? "border-red-500/50 bg-red-500/5"
                    : "border-gray-200 dark:border-white/10 hover:border-red-500/30"
                }`}
              >
                <div className={`text-[10px] font-bold uppercase tracking-widest ${activeStep === i ? "text-red-500" : "text-gray-400"}`}>Step 0{i + 1}</div>
                <div className="text-sm font-semibold mt-0.5">{s.label}</div>
              </button>
            ))}
          </div>
 
          {/* Step panel */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.03] p-8 grid lg:grid-cols-2 gap-8 items-center"
          >
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-red-500 mb-2">Step 0{activeStep + 1}</div>
              <h3 className="text-2xl font-bold mb-3">{steps[activeStep].title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{steps[activeStep].desc}</p>
            </div>
            <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-black/40 p-6">
              {activeStep === 0 && (
                <div className="grid grid-cols-2 gap-2">
                  {(data.sampleNumbers ?? [`(${data.code}) 584-1829`, `(${data.code}) 367-9041`, `(${data.code}) 429-7766`, `(${data.code}) 805-5912`]).map((n, i) => (
                    <div key={n} className={`rounded-lg border px-3 py-3 text-sm font-semibold text-center ${i === 1 ? "border-red-500/50 bg-red-500/5 text-red-600 dark:text-red-400" : "border-gray-200 dark:border-white/10"}`}>{n}</div>
                  ))}
                  <div className="col-span-2 mt-1 flex items-center gap-2 rounded-lg border border-gray-200 dark:border-white/10 px-3 py-2.5">
                    <Search className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-400">Type keyword or number…</span>
                  </div>
                </div>
              )}
              {activeStep === 1 && (
                <div className="space-y-3">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-gray-400">AI Receptionist · Active Voice Instruction</div>
                  <div className="rounded-lg border border-gray-200 dark:border-white/10 px-3 py-2.5 text-sm">Company: {data.city} Co.</div>
                  <div className="rounded-lg border border-gray-200 dark:border-white/10 px-3 py-3 text-sm text-gray-500">"Thank you for calling. How can our local service team help you today?"</div>
                  <div className="flex gap-2">
                    {["Friendly", "Technical", "Direct"].map((v, i) => (
                      <span key={v} className={`rounded-full px-3 py-1 text-xs font-medium ${i === 1 ? "bg-gradient-to-r from-red-600 to-rose-500 text-white" : "border border-gray-200 dark:border-white/10 text-gray-500"}`}>{v}</span>
                    ))}
                  </div>
                </div>
              )}
              {activeStep === 2 && (
                <div className="rounded-xl bg-[#0b0b12] text-white p-5 text-center">
                  <div className="inline-flex items-center gap-1.5 text-xs text-emerald-400 mb-3"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> System status: Online &amp; ready</div>
                  <div className="text-lg font-bold">Active Callacy Trunk</div>
                  <div className="text-sm text-gray-400 mb-4">({data.code}) 367-9041</div>
                  <div className="rounded-lg bg-gradient-to-r from-red-600 to-rose-700 px-4 py-2.5 text-sm font-bold">Simulate Incoming Customer Call →</div>
                </div>
              )}
              {activeStep === 3 && (
                <div className="space-y-3">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-gray-400">Live Qualified Leads Captured Today</div>
                  {[{ n: "Robert Lindberg", t: "Scheduled · Today 2PM" }, { n: "Sarah Jenkins", t: "Qualified · New" }].map((l) => (
                    <div key={l.n} className="flex items-center justify-between rounded-lg border border-gray-200 dark:border-white/10 px-3 py-2.5">
                      <span className="text-sm font-semibold">{l.n}</span>
                      <span className="text-xs rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5">{l.t}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </section>

        {/* ===================== SURROUNDING ===================== */}
        {data.surrounding.length > 0 && (
          <section className="relative overflow-hidden my-10 bg-[#0b0b12] text-white py-20">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(229,9,20,0.12),transparent_70%)]" />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-[11px] font-bold uppercase tracking-widest text-red-400">Regional Telecom Directory</span>
                <h2 className="text-3xl font-bold tracking-tight mt-2">Explore Surrounding {data.stateName} Area Codes</h2>
                <p className="mt-3 text-gray-400">Callacy provides seamless phone numbers and AI receptionists across all adjacent telephone trunk networks in {data.stateName}.</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {data.surrounding.map((s) => (
                  <Link key={s.code} href={getAreaCodePath(s.code)} className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 hover:border-red-500/40 hover:bg-white/[0.07] transition-all">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-extrabold">{s.code}</span>
                      <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-red-400 transition-colors" />
                    </div>
                    <div className="mt-2 text-xs text-gray-400">{s.region}</div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
        {/* ===================== WHY CHOOSE ===================== */}
        <section className="relative overflow-hidden bg-[#0b0b12] text-white pb-20 border-t border-white/5">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10 grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-gray-300 mb-4">Area Code · Why Go Local</span>
                <h2 className="text-3xl font-bold tracking-tight">Why {data.city} Businesses Choose a {data.code} Number</h2>
                <p className="mt-4 text-gray-400 text-[15px]">{data.whyIntro ?? `${data.numberPool.replace(" ready", "")} of ${data.city} companies already use Callacy to handle their calls with a local ${data.code} number — the same trust as a legacy line, with more available inventory for new lines.`}</p>
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-700 px-6 py-3 text-sm font-bold text-white hover:scale-105 transition-transform">
                  Set Up AI Calling for {data.code} → 2 Min
                </a>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 space-y-3">
                {(data.whyAnswerRates
                  ? data.whyAnswerRates.map((r, i) => ({ ...r, color: SPAM_RATE_COLORS[i] ?? SPAM_RATE_COLORS[SPAM_RATE_COLORS.length - 1] }))
                  : [
                      { label: "Local Number", pct: 87, color: "from-emerald-500 to-teal-400" },
                      { label: `Toll-Free ${data.code} Number`, pct: 23, color: "from-amber-500 to-amber-400" },
                      { label: "Out-of-State Number", pct: 14, color: "from-rose-500 to-rose-400" },
                      { label: "Unknown / VoIP", pct: 5, color: "from-rose-600 to-rose-500" },
                    ]
                ).map((r) => (
                  <div key={r.label}>
                    <div className="flex items-center justify-between text-[13px] mb-1.5">
                      <span className="text-gray-300">{r.label}</span>
                      <span className="font-bold">{r.pct}% answer rate</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className={`h-full rounded-full bg-gradient-to-r ${r.color}`} style={{ width: `${r.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid md:grid-cols-3 gap-4">
              {WHY_FEATURES.map((f, i) => {
                // Per-code copy can override the text; the icon stays positional.
                const card = data.whyCards?.[i] ?? f;
                return (
                  <div key={card.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-500 flex items-center justify-center text-white mb-3">
                      <f.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold mb-1.5">{card.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================== FAQ ===================== */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-10">
            {data.code} Area Code <span className="bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent">FAQs</span>
          </h2>
          <div className="border-t border-gray-200 dark:border-white/10">
            {data.faqs.map((item, i) => (
              <div key={i} className="border-b border-gray-200 dark:border-white/10">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left text-[16px] font-semibold hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  {item.q}
                  <ChevronDown className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <p className="pb-5 text-[15px] leading-relaxed text-gray-600 dark:text-gray-400">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ===================== FINAL CTA ===================== */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#2a0d1a] via-[#3a0f12] to-[#1a0a20] text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgba(229,9,20,0.25),transparent_70%)]" />
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              {data.finalCtaTitle ?? "Never Miss a Customer Call Again. Let AI Close the Loop — 24/7."}
            </h2>
            <p className="mt-5 text-white/70 text-lg max-w-xl mx-auto">
              {data.finalCtaDescription ?? "Join 1,000+ businesses using Callacy to answer, qualify, and convert calls with AI — instantly."}
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3.5 text-[15px] font-bold text-red-600 hover:scale-105 transition-transform">
              <ShieldCheck className="w-4 h-4" /> {data.finalCtaLabel ?? "Book a 15-min call →"}
            </a>
          </div>
        </section>
      </main>

      <PublicFooter />
    </>
  );
}
