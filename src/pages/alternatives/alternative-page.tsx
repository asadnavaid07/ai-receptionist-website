import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Calendar,
  GitMerge,
  Database,
  FileText,
  ShieldAlert,
  TrendingUp,
  Clock,
  Zap,
  ArrowRight,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Sparkles,
  CheckCircle2,
  Lock,
  ArrowUpRight,
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useSEO } from "@/lib/seo";
import { getAlternative, ALTERNATIVES } from "./data/landingData";
import { comparisonCards } from "@/components/comparison/data";
import InteractiveSimulator from "./components/InteractiveSimulator";

const SIGNUP_URL = "https://app.callacy.com/login";

// Mapping icons for choice features
const getFeatureIcon = (iconName: string) => {
  switch (iconName) {
    case "Bot": return <Bot className="w-6 h-6 text-red-500" />;
    case "Calendar": return <Calendar className="w-6 h-6 text-red-500" />;
    case "GitMerge": return <GitMerge className="w-6 h-6 text-red-500" />;
    case "Database": return <Database className="w-6 h-6 text-red-500" />;
    case "FileText": return <FileText className="w-6 h-6 text-red-500" />;
    case "ShieldAlert": return <ShieldAlert className="w-6 h-6 text-red-500" />;
    default: return <Sparkles className="w-6 h-6 text-red-500" />;
  }
};

// Mapping icons for reasons to switch
const getSwitchReasonIcon = (iconName: string) => {
  switch (iconName) {
    case "TrendingUp": return <TrendingUp className="w-6 h-6" />;
    case "Clock": return <Clock className="w-6 h-6" />;
    case "Zap": return <Zap className="w-6 h-6" />;
    default: return <Sparkles className="w-6 h-6" />;
  }
};

export default function AlternativePage({ slug }: { slug: string }) {
  const data = getAlternative(slug);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);

  useSEO({
    title: data ? data.seoTitle : "Callacy Alternatives | AI Receptionist",
    description: data
      ? data.seoDescription
      : "Compare Callacy against other AI receptionist and answering services.",
    canonical: `https://callacy.com/alternative/${slug}`,
  });

  const toggleFaq = (index: number) => {
    setActiveFaqIndex(activeFaqIndex === index ? null : index);
  };

  if (!data) {
    return (
      <>
        <PublicHeader />
        <main className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-white dark:bg-black text-black dark:text-white">
          <h1 className="text-4xl font-bold mb-3">Alternative page not found</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            We don't have an alternative page for "{slug}" yet.
          </p>
          <Link
            href="/comparison"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-700 px-7 py-3 text-sm font-bold text-white"
          >
            Browse all comparisons →
          </Link>
        </main>
        <PublicFooter />
      </>
    );
  }

  const { competitor, competitorShort, hero, competitorCard, callacyCard, finalCta } = data;

  // Related links shown under the CTA. A per-slug offset rotates the selection
  // so each alternative page surfaces a different set of cards, and the current
  // competitor's own comparison/alternative is excluded to avoid near-duplicates.
  const rotation = slug.split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const pick = <T,>(pool: T[], count: number, offset: number): T[] =>
    pool.length === 0
      ? []
      : Array.from({ length: Math.min(count, pool.length) }, (_, i) => pool[(offset + i) % pool.length]);

  const relatedComparisons = pick(
    comparisonCards.filter((c) => !c.href.includes(slug)),
    3,
    rotation,
  );
  const relatedAlternatives = pick(
    Object.values(ALTERNATIVES).filter((a) => a.slug !== slug),
    3,
    rotation,
  );

  return (
    <div className="min-h-screen bg-white dark:bg-black font-sans selection:bg-red-100 selection:text-red-900 scroll-smooth">

      <PublicHeader />

      {/* -------------------- 1. HERO SECTION -------------------- */}
      <section className="relative flex items-center snap-start pt-40 pb-20 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white dark:from-gray-950 dark:via-black dark:to-black">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-red-100/30 dark:bg-red-500/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-blue-50/50 dark:bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 dark:bg-red-950/40 border border-red-100/50 dark:border-red-900/40 text-red-700 dark:text-red-400 text-xs font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
              {hero.badge}
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display mb-4 leading-tight">
              {hero.headlineFull ?? <>The Best <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-500">{hero.headlineHighlight}</span> Alternative</>}
            </h1>

            {hero.savingsLine && (
              <p className="text-lg sm:text-xl md:text-2xl font-bold font-display text-slate-800 dark:text-gray-100 tracking-tight mb-6">
                {hero.savingsLine}
              </p>
            )}

            <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-gray-400 font-normal leading-relaxed max-w-3xl mx-auto mb-8">
              {hero.description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <a
                href={SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-red-500 hover:bg-red-600 hover:scale-[1.02] text-white font-bold px-8 py-4 rounded-xl text-sm transition-all duration-150 shadow-lg shadow-red-500/10 flex items-center justify-center gap-2 group cursor-pointer"
              >
                {hero.ctaText ?? "Start Free Trial"}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm sm:text-base md:text-lg font-semibold text-slate-500 dark:text-gray-400">
              {hero.trustBadges.map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-red-500 shrink-0" />
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------- 1b. PRICING HEAD-TO-HEAD -------------------- */}
      <section className="relative flex items-center snap-start pt-4 pb-20 bg-white dark:bg-black" id="pricing-head-to-head">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">

              {/* Legacy Provider Card */}
              <div className="bg-white dark:bg-gray-950 border-2 border-slate-100 dark:border-gray-800 rounded-2xl p-6 lg:p-8 relative overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-sm font-bold text-slate-400 dark:text-gray-500 tracking-wider uppercase">{competitorCard.eyebrow}</h4>
                      <h3 className="text-2xl font-extrabold text-slate-700 dark:text-gray-200 font-display mt-0.5">{competitor}</h3>
                    </div>
                    <span className="bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/40 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {competitorCard.badge}
                    </span>
                  </div>

                  <div className="text-4xl font-extrabold text-slate-800 dark:text-gray-100 font-mono tracking-tight my-4">
                    {competitorCard.price}
                    <span className="text-xs font-normal text-slate-400 dark:text-gray-500 block mt-1">{competitorCard.priceSuffix}</span>
                  </div>

                  <ul className="space-y-3.5 text-xs text-slate-500 dark:text-gray-400 mb-8 border-t border-slate-100 dark:border-gray-800 pt-6">
                    {competitorCard.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-center p-3 bg-slate-50 dark:bg-gray-900 rounded-xl text-xs font-medium text-slate-500 dark:text-gray-400">
                  {competitorCard.footnote}
                </div>
              </div>

              {/* Callacy Card */}
              <div className="bg-white dark:bg-gray-950 border-2 border-red-500 rounded-2xl p-6 lg:p-8 relative overflow-hidden flex flex-col justify-between shadow-xl shadow-red-500/5">
                <div className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-xl shadow-sm">
                  {callacyCard.ribbon}
                </div>

                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-sm font-bold text-red-600 dark:text-red-400 tracking-wider uppercase">{callacyCard.eyebrow}</h4>
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white font-display mt-0.5">Callacy AI</h3>
                    </div>
                  </div>

                  <div className="text-4xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight my-4 flex items-baseline gap-1">
                    {callacyCard.price}
                    <span className="text-xs font-normal text-slate-400 dark:text-gray-500">{callacyCard.priceSuffix}</span>
                  </div>

                  <ul className="space-y-3.5 text-xs text-slate-600 dark:text-gray-400 mb-8 border-t border-red-100/50 dark:border-red-900/30 pt-6">
                    {callacyCard.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={SIGNUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3.5 px-4 rounded-xl text-center text-sm shadow-md transition-colors cursor-pointer block"
                >
                  Start Saving Today
                </a>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* -------------------- 1c. DYNAMIC ROI SIMULATOR -------------------- */}
      <section className="relative min-h-screen flex items-center snap-start py-20 bg-slate-50 dark:bg-gray-950 border-y border-slate-100 dark:border-gray-900" id="roi-simulator">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">
              See Your Savings Instantly
            </h3>
            <p className="text-slate-500 dark:text-gray-400 text-xs sm:text-sm mt-1">
              Move the slider to match how many calls your business handles, and watch the difference add up.
            </p>
          </div>
          <InteractiveSimulator competitorName={competitor} pricing={data.simulator} />
        </div>
      </section>

      {/* -------------------- 2. FEATURE COMPARISON MATRIX -------------------- */}
      <section className="min-h-screen flex items-center snap-start py-20 bg-white dark:bg-black border-t border-slate-100 dark:border-gray-900" id="comparison">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-1 rounded-full">
              Feature Comparison
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
              Callacy vs. {competitor}
            </h2>
            <p className="text-slate-500 dark:text-gray-400 text-sm sm:text-base leading-relaxed">
              Before you sign a long-term contract, see how the two actually stack up feature by feature.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-gray-800 shadow-xl shadow-slate-100/50 dark:shadow-none">
            <table className="w-full min-w-[760px] text-left border-collapse bg-white dark:bg-gray-950">
              <thead>
                <tr className="bg-slate-50 dark:bg-gray-900 border-b border-slate-100 dark:border-gray-800 text-slate-800 dark:text-gray-200 text-xs font-bold font-mono tracking-wider">
                  <th className="p-5 w-[30%]">CAPABILITY</th>
                  <th className="p-5 w-[35%]">DESCRIPTION</th>
                  <th className="p-5 w-[15%] text-center bg-red-50/50 dark:bg-red-950/30 text-red-900 dark:text-red-300">CALLACY AI</th>
                  <th className="p-5 w-[15%] text-center text-slate-600 dark:text-gray-400 uppercase">{competitorShort}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-gray-800/60 text-sm">
                {data.comparisonFeatures.map((feat, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/40 dark:hover:bg-gray-900/40 transition-colors">
                    <td className="p-5 font-bold text-slate-900 dark:text-white font-display">
                      {feat.name}
                    </td>
                    <td className="p-5 text-slate-500 dark:text-gray-400 leading-relaxed text-xs">
                      {feat.description}
                      <span className="block text-[11px] font-medium text-red-600/80 dark:text-red-400/80 mt-1">
                        💡 {feat.notes}
                      </span>
                    </td>
                    <td className="p-5 text-center bg-red-50/20 dark:bg-red-950/10">
                      <div className="flex justify-center">
                        {feat.callacyHas ? (
                          <div className="w-7 h-7 rounded-full bg-red-100/60 dark:bg-red-500/20 flex items-center justify-center text-red-600 dark:text-red-400">
                            <Check className="w-4 h-4 stroke-[3]" />
                          </div>
                        ) : (
                          <div className="w-7 h-7 rounded-full bg-rose-50 dark:bg-rose-950/40 flex items-center justify-center text-rose-500">
                            <X className="w-4 h-4 stroke-[2.5]" />
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-5 text-center">
                      <div className="flex justify-center">
                        {feat.rubyHas ? (
                          <div className="w-7 h-7 rounded-full bg-slate-100 dark:bg-gray-800 flex items-center justify-center text-slate-500 dark:text-gray-400">
                            <Check className="w-4 h-4" />
                          </div>
                        ) : (
                          <div className="w-7 h-7 rounded-full bg-rose-50 dark:bg-rose-950/40 flex items-center justify-center text-rose-500">
                            <X className="w-4 h-4 stroke-[2.5]" />
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 text-center text-slate-400 dark:text-gray-500 text-xs">
            Comparison based on publicly listed pricing and plan details as of 2026.
          </div>
        </div>
      </section>

      {/* -------------------- 3. WHY BUSINESSES SWITCH -------------------- */}
      <section className="min-h-screen flex items-center snap-start py-20 bg-slate-50 dark:bg-gray-950 border-y border-slate-100 dark:border-gray-900" id="switch-reasons">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-red-600 dark:text-red-400 bg-red-100/50 dark:bg-red-950/40 px-3 py-1 rounded-full">
              Common Pain Points, Solved
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
              {data.sectionCopy?.switchHeading ?? `Why Teams Are Leaving ${competitor} Behind`}
            </h2>
            <p className="text-slate-500 dark:text-gray-400 text-sm sm:text-base leading-relaxed">
              {data.sectionCopy?.switchDescription ?? "Traditional answering services come with the same recurring problems. Here's how Callacy fixes each one."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {data.switchReasons.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-black border border-slate-200/50 dark:border-gray-800 p-6 lg:p-8 rounded-2xl shadow-md dark:shadow-none hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 relative group"
              >
                <div className="absolute top-6 right-6 font-mono text-xs font-bold text-slate-400 dark:text-gray-500">
                  {item.id === "costs" && <span className="text-red-500 font-extrabold font-sans">#1 REASON</span>}
                </div>

                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border ${item.highlightColor} dark:bg-white/5 dark:border-white/10`}>
                  {getSwitchReasonIcon(item.iconName)}
                </div>

                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white tracking-tight mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {item.description}
                </p>

                <div className="border-t border-slate-50 dark:border-gray-800 pt-4 flex items-center gap-3 mt-auto">
                  <div className="text-2xl font-black text-slate-900 dark:text-white font-mono tracking-tight">
                    {item.metric}
                  </div>
                  <div className="text-[10px] text-slate-400 dark:text-gray-500 font-semibold tracking-wide uppercase leading-tight">
                    {item.metricLabel}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* -------------------- 4. WHY CHOOSE CALLACY -------------------- */}
      <section className="min-h-screen flex items-center snap-start py-20 bg-white dark:bg-black" id="why-choose-callacy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-1 rounded-full">
              Built for Real Business, Not a Demo
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
              Every Feature You Need. Nothing You Don't.
            </h2>
            <p className="text-slate-500 dark:text-gray-400 text-sm sm:text-base leading-relaxed">
              {data.sectionCopy?.featureDescription ?? "We didn't strip down the essentials to hit a low price. Callacy handles complex routing, keeps full call history, and works with the tools you already run your business on."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {data.chooseCallacyFeatures.map((feature) => (
              <div
                key={feature.id}
                className="bg-white dark:bg-gray-950 border border-slate-100 dark:border-gray-800 p-6 lg:p-8 rounded-2xl shadow-sm dark:shadow-none hover:shadow-lg hover:border-red-500/20 transition-all duration-300 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-50/0 via-red-50/0 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                {feature.badge && (
                  <span className="absolute top-6 right-6 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-400 text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md">
                    {feature.badge}
                  </span>
                )}

                <div className="w-11 h-11 rounded-xl bg-red-50 dark:bg-red-950/40 flex items-center justify-center mb-6">
                  {getFeatureIcon(feature.iconName)}
                </div>

                <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white tracking-tight mb-2.5">
                  {feature.title}
                </h3>

                <p className="text-slate-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* -------------------- 5. GET STARTED IN 3 STEPS -------------------- */}
      <section className="min-h-screen flex items-center snap-start py-20 bg-slate-50 dark:bg-gray-950 border-t border-b border-slate-100 dark:border-gray-900" id="how-it-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-red-600 dark:text-red-400 bg-red-100/50 dark:bg-red-950/40 px-3 py-1 rounded-full">
              Zero Friction Setup
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
              Live in Three Simple Steps
            </h2>
            <p className="text-slate-500 dark:text-gray-400 text-sm sm:text-base leading-relaxed">
              {data.sectionCopy?.stepsDescription ?? "No developers, no long contracts. Most businesses have Callacy answering calls the same day they sign up."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
            <div className="hidden lg:block absolute top-[5.5rem] left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-red-100 via-red-200 to-red-100 dark:from-red-900/30 dark:via-red-800/40 dark:to-red-900/30 -z-10"></div>

            {data.steps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-black border border-slate-200/50 dark:border-gray-800 p-6 lg:p-8 rounded-2xl shadow-sm dark:shadow-none hover:shadow-md transition-shadow relative"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-slate-900 dark:bg-gray-800 text-red-400 font-mono font-black text-lg flex items-center justify-center shadow-md">
                    {step.number}
                  </div>
                  <span className="text-[10px] font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {step.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-display text-slate-900 dark:text-white tracking-tight mb-3">
                  {step.title}
                </h3>

                <p className="text-slate-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed mb-4">
                  {step.description}
                </p>

                <div className="border-t border-slate-50 dark:border-gray-800 pt-3 text-[11px] text-slate-400 dark:text-gray-500 font-medium">
                  💡 {step.details}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center bg-white dark:bg-black border border-slate-100 dark:border-gray-800 max-w-lg mx-auto p-4 rounded-xl shadow-sm dark:shadow-none text-xs font-semibold text-slate-500 dark:text-gray-400 flex items-center justify-center gap-2">
            <Lock className="w-4 h-4 text-red-500" />
            <span>Full setup usually takes less than a day.</span>
          </div>

        </div>
      </section>

      {/* -------------------- 6. FAQ SECTION -------------------- */}
      <section className="min-h-screen flex items-center snap-start py-20 bg-white dark:bg-black" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 w-full">

          <div className="text-center mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-3 py-1 rounded-full">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight mt-4 mb-4">
              Everything You Need to Know
            </h2>
            <p className="text-slate-500 dark:text-gray-400 text-sm sm:text-base">
              Got questions about switching from {competitorShort} to Callacy? We have compiled the answers to our most common questions here.
            </p>
          </div>

          <div className="space-y-4">
            {data.faqs.map((faq, idx) => {
              const isOpen = activeFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-950 border border-slate-100 dark:border-gray-800 rounded-xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-semibold text-slate-900 dark:text-white hover:bg-slate-50/50 dark:hover:bg-gray-900/50 transition-colors cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base">{faq.question}</span>
                    <span className="shrink-0 text-slate-400 dark:text-gray-500">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-5 pb-5 pt-0 text-slate-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed border-t border-slate-50/50 dark:border-gray-800/60">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* -------------------- 7. FINAL CALL TO ACTION -------------------- */}
      <section className="min-h-screen flex items-center snap-start py-10 bg-white dark:bg-black" id="trial-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

          <div className="bg-slate-900 dark:bg-gray-950 dark:border dark:border-gray-800 rounded-3xl p-8 md:p-12 lg:p-16 text-center relative overflow-hidden shadow-2xl shadow-slate-900/35 dark:shadow-none">
            <div className="absolute top-0 right-0 w-80 h-80 bg-red-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-500/5 rounded-full blur-3xl"></div>

            <div className="max-w-3xl mx-auto relative z-10">

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 dark:bg-gray-900 border border-slate-700 dark:border-gray-800 text-red-400 text-xs font-semibold mb-6">
                <Sparkles className="w-4 h-4 text-red-400 animate-pulse" />
                {finalCta.badge}
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-display tracking-tight mb-4 leading-tight">
                {finalCta.heading}
              </h2>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-8">
                {finalCta.description}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={SIGNUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-red-500 hover:bg-red-400 text-white font-extrabold px-8 py-4 rounded-xl text-sm transition-all duration-150 shadow-lg shadow-red-500/20 cursor-pointer inline-flex items-center justify-center"
                >
                  {finalCta.ctaText ?? "Start Free Trial"}
                </a>
              </div>

              <div className="flex flex-wrap justify-center gap-6 mt-8 text-xs font-semibold text-slate-500">
                {finalCta.trustPoints.map((p) => (
                  <div key={p} className="flex items-center gap-1.5">
                    <span>✓ {p}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>

          <p className="mt-8 text-center text-[11px] text-slate-400 dark:text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {competitor} is a registered trademark of its respective owner. Callacy is an independent AI receptionist
            service. Comparison details reflect publicly available information and may change — verify current pricing
            with each provider.
          </p>

        </div>
      </section>

      {/* -------------------- 8. RELATED COMPARISONS & ALTERNATIVES -------------------- */}
      <section className="py-16 sm:pt-6 pb-20  border-t border-slate-100 dark:border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight mb-2">
            Compare Callacy with Other Services
          </h2>
          <p className="text-slate-500 dark:text-gray-400 text-sm mb-8">
            See how Callacy stacks up head-to-head, or explore other providers it replaces.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedComparisons.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-black p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md dark:hover:border-red-900"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                    Callacy vs {c.competitor}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-600" />
                </div>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  See comparison →
                </p>
              </Link>
            ))}

            {relatedAlternatives.map((a) => (
              <Link
                key={a.slug}
                href={`/alternative/${a.slug}`}
                className="group rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-black p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md dark:hover:border-red-900"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                    {a.competitor} Alternative
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-600" />
                </div>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                  See alternative →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />

    </div>
  );
}
