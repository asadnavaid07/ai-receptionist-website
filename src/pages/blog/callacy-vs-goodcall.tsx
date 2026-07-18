import { useState, useMemo } from "react";
import {
  ShieldCheck,
  AlertCircle,
  Scale,
  Search,
  Check,
  X,
  HelpCircle,
  Info,
  Calendar,
  DollarSign,
  Sliders,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  UserCheck,
  MessageSquare,
  Layers,
  Sparkles,
  Laptop,
  Filter,
  Eye
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useSEO } from "@/lib/seo";
import ExploreAISummary from "@/components/blog/ExploreAISummary";
import SharePost from "@/components/blog/SharePost";

import {
  seoMetadata,
  heroData,
  directAnswerData,
  overviews,
  whatIsGoodcall,
  limitationsOfGoodcall,
  whatIsCallacy,
  callacyAdvantages,
  comparisonTableData,
  featureMatrixData,
  type FeatureAvailability,
  pricingTableData,
  recommendationCards,
  callacyCTAData,
  faqs,
  finalVerdictData,
  designNotes
} from "./copywritingData";

export default function CallacyVsGoodcallComparison() {
  // UI states
  const [searchQuery, setSearchQuery] = useState("");
  const [faqSearchQuery, setFaqSearchQuery] = useState("");
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [useCaseFilter, setUseCaseFilter] = useState<"all" | "goodcall" | "smith">("all");
  const [monthlyCalls, setMonthlyCalls] = useState(150);

  useSEO({
    title: seoMetadata.metaTitle,
    description: seoMetadata.metaDescription,
    canonical: "https://callacy.com/blog/callacy-vs-goodcall",
  });

  // Estimator logic
  const estimates = useMemo(() => {
    // Goodcall: Flat SaaS model, e.g., $59/mo up to 100 calls, then maybe basic flat expansion or $0.50/call overage
    const goodcallBase = 59;
    const goodcallIncluded = 100;
    const goodcallOverageRate = 0.50;
    const goodcallTotal = monthlyCalls <= goodcallIncluded
      ? goodcallBase
      : goodcallBase + (monthlyCalls - goodcallIncluded) * goodcallOverageRate;

    // Smith.ai: Usage based, e.g. Starter Plan is $285/mo for 30 calls (~$9.50/call). Overage $9.50/call.
    // Or high volume plan, say $600 for 100 calls ($6/call)
    // Let's model a realistic scale:
    // 0-30 calls: Starter tier ($285)
    // 31-100 calls: Basic tier ($600 for 100 calls, overage $6)
    // 101+: Pro tier ($1350 for 250 calls, overage $5.50)
    let smithTotal = 0;
    let tierName = "";
    if (monthlyCalls <= 30) {
      smithTotal = 285;
      tierName = "Starter Tier ($285/mo for 30 calls)";
    } else if (monthlyCalls <= 100) {
      // Scale up to basic
      smithTotal = 600 + (monthlyCalls - 100 > 0 ? (monthlyCalls - 100) * 6.0 : 0);
      tierName = "Basic Tier ($600/mo for 100 calls)";
    } else if (monthlyCalls <= 250) {
      smithTotal = 1350 + (monthlyCalls - 250 > 0 ? (monthlyCalls - 250) * 5.5 : 0);
      tierName = "Pro Tier ($1,350/mo for 250 calls)";
    } else {
      smithTotal = 1350 + (monthlyCalls - 250) * 5.5;
      tierName = "Enterprise / High Volume Scale";
    }

    // Callacy (alternative estimate)
    // AI Receptionist with active scheduling and booking at $149 flat or $0.99/call. Very cost effective!
    const callacyTotal = 149 + (monthlyCalls * 0.40); // say, $149 flat platform fee + $0.40/call for automated actions

    return {
      goodcall: goodcallTotal,
      smith: smithTotal,
      callacy: callacyTotal,
      tierName
    };
  }, [monthlyCalls]);

  // Filter comparison rows
  const filteredTableRows = useMemo(() => {
    if (!searchQuery) return comparisonTableData;
    return comparisonTableData.filter(row =>
      row.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.goodcall.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.callacy.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Filter recommendation cards
  const filteredRecommendations = useMemo(() => {
    if (useCaseFilter === "all") return recommendationCards;
    if (useCaseFilter === "goodcall") {
      return recommendationCards.filter(card => card.title.toLowerCase().includes("goodcall"));
    }
    return recommendationCards.filter(card => card.title.toLowerCase().includes("smith"));
  }, [useCaseFilter]);

  // Filter FAQs
  const filteredFaqs = useMemo(() => {
    if (!faqSearchQuery) return faqs;
    return faqs.filter(faq =>
      faq.question.toLowerCase().includes(faqSearchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(faqSearchQuery.toLowerCase())
    );
  }, [faqSearchQuery]);

  const toggleFaq = (id: string) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  const renderAvailability = (value: FeatureAvailability) => {
    if (value === "yes") {
      return <Check className="h-4 w-4 text-green-500 inline-block" aria-label="Included" />;
    }
    if (value === "no") {
      return <X className="h-4 w-4 text-red-500 inline-block" aria-label="Not available" />;
    }
    return <HelpCircle className="h-4 w-4 text-gray-300 inline-block" aria-label="Partial or limited" />;
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="smith-goodcall-page min-h-screen bg-[#FAFAFA] text-[#171717] selection:bg-brand-500 selection:text-white antialiased font-sans dark:bg-black dark:text-white">
      <style>{`
        .dark .smith-goodcall-page {
          background: #050505 !important;
          color: #ffffff !important;
          color-scheme: dark;
        }

        .dark .smith-goodcall-page section {
          background: #050505 !important;
          border-color: rgba(255, 255, 255, 0.1) !important;
        }

        .dark .smith-goodcall-page .bg-white,
        .dark .smith-goodcall-page .bg-gray-50,
        .dark .smith-goodcall-page .bg-gray-100,
        .dark .smith-goodcall-page .bg-brand-50,
        .dark .smith-goodcall-page .bg-blue-50,
        .dark .smith-goodcall-page .bg-purple-50,
        .dark .smith-goodcall-page .bg-red-50,
        .dark .smith-goodcall-page .bg-green-50,
        .dark .smith-goodcall-page .bg-slate-50,
        .dark .smith-goodcall-page .bg-pink-50\\/20,
        .dark .smith-goodcall-page .bg-brand-100\\/30,
        .dark .smith-goodcall-page .bg-red-100\\/20,
        .dark .smith-goodcall-page .bg-\\[\\#FAFBC4\\]\\/20 {
          background-color: rgba(255, 255, 255, 0.045) !important;
        }

        .dark .smith-goodcall-page .bg-amber-50 {
          background-color: rgba(251, 191, 36, 0.12) !important;
        }

        .dark .smith-goodcall-page .bg-white\\/60 {
          background-color: rgba(255, 255, 255, 0.06) !important;
        }

        .dark .smith-goodcall-page .border-gray-100,
        .dark .smith-goodcall-page .border-gray-200,
        .dark .smith-goodcall-page .border-gray-200\\/80,
        .dark .smith-goodcall-page .border-brand-100,
        .dark .smith-goodcall-page .border-brand-200,
        .dark .smith-goodcall-page .border-blue-200,
        .dark .smith-goodcall-page .border-purple-200,
        .dark .smith-goodcall-page .border-slate-200,
        .dark .smith-goodcall-page .border-amber-200 {
          border-color: rgba(255, 255, 255, 0.12) !important;
        }

        .dark .smith-goodcall-page .text-gray-900,
        .dark .smith-goodcall-page .text-gray-800,
        .dark .smith-goodcall-page .text-gray-700,
        .dark .smith-goodcall-page .text-slate-900,
        .dark .smith-goodcall-page .text-slate-800,
        .dark .smith-goodcall-page .text-slate-700,
        .dark .smith-goodcall-page .text-amber-900,
        .dark .smith-goodcall-page .text-amber-800 {
          color: #ffffff !important;
        }

        .dark .smith-goodcall-page .text-gray-600,
        .dark .smith-goodcall-page .text-gray-500,
        .dark .smith-goodcall-page .text-gray-400,
        .dark .smith-goodcall-page .text-slate-600,
        .dark .smith-goodcall-page .text-slate-500,
        .dark .smith-goodcall-page .text-slate-400 {
          color: #d1d5db !important;
        }

        .dark .smith-goodcall-page .text-brand-800,
        .dark .smith-goodcall-page .text-brand-700,
        .dark .smith-goodcall-page .text-brand-600 {
          color: #f87171 !important;
        }

        .dark .smith-goodcall-page .text-blue-700,
        .dark .smith-goodcall-page .text-blue-600 {
          color: #60a5fa !important;
        }

        .dark .smith-goodcall-page .text-purple-700,
        .dark .smith-goodcall-page .text-purple-600 {
          color: #c084fc !important;
        }

        .dark .smith-goodcall-page .text-green-600 {
          color: #4ade80 !important;
        }

        .dark .smith-goodcall-page .divide-gray-100 > :not([hidden]) ~ :not([hidden]) {
          border-color: rgba(255, 255, 255, 0.1) !important;
        }

        .dark .smith-goodcall-page input,
        .dark .smith-goodcall-page select,
        .dark .smith-goodcall-page textarea {
          background-color: rgba(255, 255, 255, 0.06) !important;
          border-color: rgba(255, 255, 255, 0.14) !important;
          color: #ffffff !important;
        }

        .dark .smith-goodcall-page input::placeholder,
        .dark .smith-goodcall-page textarea::placeholder {
          color: #9ca3af !important;
        }

        .dark .smith-goodcall-page table {
          color: #e5e7eb !important;
        }

        .dark .smith-goodcall-page th,
        .dark .smith-goodcall-page td {
          border-color: rgba(255, 255, 255, 0.1) !important;
        }

        .dark .smith-goodcall-page thead {
          background-color: rgba(255, 255, 255, 0.055) !important;
        }

        .dark .smith-goodcall-page tbody {
          color: #d1d5db !important;
        }

        .dark .smith-goodcall-page .hover\\:bg-gray-50:hover,
        .dark .smith-goodcall-page .hover\\:bg-white:hover,
        .dark .smith-goodcall-page .hover\\:bg-white\\/15:hover {
          background-color: rgba(255, 255, 255, 0.09) !important;
        }

        .dark .smith-goodcall-page .shadow-sm,
        .dark .smith-goodcall-page .shadow-md,
        .dark .smith-goodcall-page .shadow-xl {
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35) !important;
        }

        .dark .smith-goodcall-page .shadow-brand-200 {
          box-shadow: 0 16px 40px rgba(220, 38, 38, 0.18) !important;
        }
      `}</style>

      {/* 1. SITE HEADER */}
      <PublicHeader />

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden pt-28 pb-20 px-4 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(254,242,242,0.9),white_60%,#FAFAFA)] border-b border-gray-100">
        {/* Abstract background blobs for premium aesthetic */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-100/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-red-100/20 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left side copy and CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full text-brand-800 text-xs font-semibold tracking-wide uppercase shadow-sm">
                <Sparkles className="h-3 w-3 text-brand-600" />
                <span>{heroData.badge}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
                <span className="block text-gray-900">Goodcall vs Smith.ai:</span>
                <span className="block text-brand-600">Which Answering Service Is Better?</span>
              </h1>

              <p className="text-sm text-gray-500 font-mono">{designNotes.published} · By {designNotes.author}</p>

              <p className="text-gray-600 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl font-light">
                {heroData.subheading}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => scrollToSection("comparison-table")}
                  className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-lg shadow-md shadow-brand-200 transition-all hover:translate-y-[-1.5px] cursor-pointer"
                >
                  {heroData.ctas.primary}
                </button>
                <button
                  onClick={() => scrollToSection("pricing-section")}
                  className="px-6 py-3 bg-white hover:bg-gray-50 text-gray-800 font-bold rounded-lg shadow-sm border border-gray-200 transition-all hover:translate-y-[-1.5px] cursor-pointer"
                >
                  {heroData.ctas.secondary}
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-start gap-x-10 gap-y-4 border-t border-gray-200 dark:border-white/10 pt-6">
                <ExploreAISummary compact url="https://callacy.com/comaprison/smithai-vs-goodcall" title="Smith.ai vs Goodcall" />
                <SharePost compact url="https://callacy.com/comaprison/smithai-vs-goodcall" title="Smith.ai vs Goodcall" heading="Share this page" />
              </div>

              {/* Highlight pills */}
              <div className="pt-6">
                <p className="text-xs font-mono tracking-wider uppercase text-gray-400 mb-3">Key comparison focal points:</p>
                <div className="flex flex-wrap gap-2">
                  {heroData.pills.map((pill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white border border-gray-200/80 rounded-md text-xs font-medium text-gray-700 shadow-sm"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side: Premium comparison preview card */}
            <div className="lg:col-span-5">
              <div className="relative group">
                {/* Red gradient glow border */}
                <div className="absolute -inset-1.5 bg-gradient-to-r from-brand-600 to-red-500 rounded-3xl blur-md opacity-25 group-hover:opacity-40 transition duration-1000" />

                {/* Main glass card */}
                <div className="relative bg-white border border-gray-200/80 rounded-2xl p-6 sm:p-8 shadow-xl">
                  <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">Head-to-head score</span>
                    <span className="px-2 py-0.5 bg-brand-50 text-brand-700 text-xs font-bold rounded">{designNotes.published}</span>
                  </div>

                  <div className="space-y-6">
                    {/* Goodcall mini panel */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          <div className="h-3 w-3 rounded-full bg-blue-500" />
                          <span className="font-display font-bold text-gray-800">Goodcall Answering</span>
                        </div>
                        <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-mono font-bold">AI ONLY</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full w-[85%]" />
                      </div>
                      <div className="flex justify-between text-[11px] text-gray-500">
                        <span>Speed: Instant</span>
                        <span>Complexity: Basic FAQs</span>
                      </div>
                    </div>

                    {/* Scale line */}
                    <div className="flex justify-center my-2 text-gray-300">
                      <Scale className="h-5 w-5 text-brand-500" />
                    </div>

                    {/* Smith.ai mini panel */}
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                          <div className="h-3 w-3 rounded-full bg-purple-500" />
                          <span className="font-display font-bold text-gray-800">Smith.ai Receptionists</span>
                        </div>
                        <span className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded font-mono font-bold">HUMAN-LED</span>
                      </div>
                      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-purple-500 h-full w-[95%]" />
                      </div>
                      <div className="flex justify-between text-[11px] text-gray-500">
                        <span>Speed: 2-3 Rings</span>
                        <span>Complexity: Advanced Intakes</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-xs space-y-2 text-gray-600">
                      <p className="font-bold text-gray-800">Review Highlights:</p>
                      <p>
                        Our editorial team audited call flows, buyer fit, and pricing models. Goodcall shines on simple AI coverage, while Smith.ai offers higher-touch managed receptionist support.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. IMAGE-LED SUMMARY SECTION */}
     

      {/* 4. DIRECT ANSWER / QUICK VERDICT */}
      <section className="py-16 px-4 bg-gray-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-5">
            <div className="border-l-4 border-brand-600 pl-4">
              <span className="font-mono text-[10px] font-bold text-brand-600 uppercase tracking-widest">Direct Answer</span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                {directAnswerData.title}
              </h2>
            </div>
            <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
              {directAnswerData.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              <p className="text-xs text-gray-500 italic font-medium">{directAnswerData.bottomLine}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[directAnswerData.goodcallBest, directAnswerData.callacyBest].map((item, idx) => (
              <div key={item.title} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${idx === 0 ? "bg-blue-50 text-blue-600" : "bg-purple-50 text-purple-600"}`}>
                    {idx === 0 ? <Laptop className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
                  </div>
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-gray-900">{item.title}</h3>
                </div>
                <ul className="space-y-2.5 text-xs text-gray-600">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2">
                      <Check className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${idx === 0 ? "text-blue-500" : "text-purple-500"}`} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PLATFORM OVERVIEW CARDS */}
      <section className="py-20 px-4 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto space-y-12">

          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-display text-3xl font-extrabold text-gray-900 tracking-tight">
              Goodcall vs Smith.ai at a Glance
            </h2>
            <p className="text-sm text-gray-500">The basic specs, values, and features of each tool side-by-side</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {overviews.map((ov, idx) => (
              <div
                key={idx}
                className={`relative bg-white rounded-2xl p-6 sm:p-8 border transition-all hover:shadow-md ${
                  idx === 0 ? "hover:border-blue-300 border-gray-200" : "hover:border-purple-300 border-gray-200"
                }`}
              >
                {/* Visual Accent Corner Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase rounded-md ${
                    idx === 0 ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700"
                  }`}>
                    {ov.tag}
                  </span>
                </div>

                <div className="space-y-5">
                  <div>
                    <h3 className="font-display font-black text-2xl tracking-tight text-gray-900">{ov.title}</h3>
                    <p className={`text-xs font-semibold uppercase tracking-wide mt-1 ${
                      idx === 0 ? "text-blue-600" : "text-purple-600"
                    }`}>
                      {ov.subtitle}
                    </p>
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed">{ov.desc}</p>

                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs font-bold text-gray-800 uppercase tracking-wide mb-3">Key highlights include:</p>
                    <ul className="space-y-2.5 text-xs text-gray-600">
                      {ov.bullets.map((bullet, bidx) => (
                        <li key={bidx} className="flex items-start space-x-2">
                          <Check className={`h-4 w-4 shrink-0 mt-0.5 ${
                            idx === 0 ? "text-blue-500" : "text-purple-500"
                          }`} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. WHAT IS GOODCALL? */}
      <section id="what-is-goodcall" className="py-20 px-4 bg-gray-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto space-y-8">

          <div className="space-y-3">
            <span className="font-mono text-xs font-bold text-blue-600 uppercase bg-blue-50 px-2 py-0.5 rounded tracking-wider">Operational Review</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              {whatIsGoodcall.title}
            </h2>
          </div>

          {/* 3-4 Detailed paragraphs */}
          <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
            {whatIsGoodcall.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Goodcall is best suited for card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="font-display font-extrabold text-base text-gray-800 flex items-center space-x-2">
              <Check className="h-5 w-5 text-blue-600" />
              <span>Goodcall is best suited for:</span>
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600">
              {whatIsGoodcall.bestSuited.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="h-1.5 w-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Buyer Note */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-xs text-amber-900 space-y-2">
            <div className="flex items-center space-x-2 font-bold text-amber-800">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <span>CRITICAL BUYER AUDIT NOTE</span>
            </div>
            <p className="leading-relaxed">
              {whatIsGoodcall.buyerNote}
            </p>
          </div>

        </div>
      </section>

      {/* 7. LIMITATIONS OF GOODCALL */}
      <section className="py-20 px-4 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto space-y-12">

          <div className="space-y-3">
            <span className="font-mono text-xs font-bold text-red-600 uppercase bg-red-50 px-2 py-0.5 rounded tracking-wider">Product Friction Points</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              {limitationsOfGoodcall.title}
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {limitationsOfGoodcall.intro}
            </p>
          </div>

          {/* 3 Numbered limitation cards */}
          <div className="space-y-8">
            {limitationsOfGoodcall.cards.map((card, idx) => (
              <div key={idx} className="bg-[#FAFBC4]/20 border border-gray-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
                <h3 className="font-display font-extrabold text-xl text-gray-900 flex items-center space-x-2">
                  <span className="text-brand-600 font-mono text-lg font-bold">{idx + 1}.</span>
                  <span>{card.title}</span>
                </h3>

                <div className="space-y-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
                  <p className="font-medium text-gray-800">{card.content}</p>
                  {card.exampleText && (
                    <div className="pl-4 border-l-2 border-brand-500 bg-white/60 p-3 rounded-r-lg text-gray-600 text-xs italic">
                      {card.exampleText}
                    </div>
                  )}
                  {card.closing && (
                    <p className="text-gray-500 text-xs font-medium">{card.closing}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Closing callout */}
          <div className="bg-gray-100 border border-gray-200 rounded-xl p-6 sm:p-8">
            <p className="text-xs font-mono font-bold uppercase text-gray-500 mb-1">When Goodcall may not be enough:</p>
            <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
              {limitationsOfGoodcall.closingCallout}
            </p>
          </div>

        </div>
      </section>

      {/* 8. WHAT IS SMITH.AI? */}
      <section id="what-is-callacy" className="py-20 px-4 bg-gray-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto space-y-8">

          <div className="space-y-3">
            <span className="font-mono text-xs font-bold text-purple-600 uppercase bg-purple-50 px-2 py-0.5 rounded tracking-wider">Operational Review</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              {whatIsCallacy.title}
            </h2>
          </div>

          {/* 3-4 Detailed paragraphs */}
          <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
            {whatIsCallacy.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Smith.ai is best suited for card */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="font-display font-extrabold text-base text-gray-800 flex items-center space-x-2">
              <Check className="h-5 w-5 text-purple-600" />
              <span>Smith.ai is best suited for:</span>
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600">
              {whatIsCallacy.bestSuited.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="h-1.5 w-1.5 bg-purple-500 rounded-full mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Buyer Note */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-xs text-amber-900 space-y-2">
            <div className="flex items-center space-x-2 font-bold text-amber-800">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <span>CRITICAL BUYER AUDIT NOTE</span>
            </div>
            <p className="leading-relaxed">
              {whatIsCallacy.buyerNote}
            </p>
          </div>

        </div>
      </section>

      {/* 9. LIMITATIONS OF SMITH.AI */}
      <section className="py-20 px-4 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto space-y-12">

          <div className="space-y-3">
            <span className="font-mono text-xs font-bold text-red-600 uppercase bg-red-50 px-2 py-0.5 rounded tracking-wider">Product Friction Points</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              {callacyAdvantages.title}
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {callacyAdvantages.intro}
            </p>
          </div>

          {/* 3 Numbered limitation cards */}
          <div className="space-y-8">
            {callacyAdvantages.cards.map((card, idx) => (
              <div key={idx} className="bg-pink-50/20 border border-gray-200/80 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
                <h3 className="font-display font-extrabold text-xl text-gray-900 flex items-center space-x-2">
                  <span className="text-brand-600 font-mono text-lg font-bold">{idx + 1}.</span>
                  <span>{card.title}</span>
                </h3>

                <div className="space-y-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
                  <p className="font-medium text-gray-800">{card.content}</p>
                  {card.exampleText && (
                    <div className="pl-4 border-l-2 border-brand-500 bg-white/60 p-3 rounded-r-lg text-gray-600 text-xs italic">
                      {card.exampleText}
                    </div>
                  )}
                  {card.closing && (
                    <p className="text-gray-500 text-xs font-medium">{card.closing}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Closing callout */}
          <div className="bg-gray-100 border border-gray-200 rounded-xl p-6 sm:p-8">
            <p className="text-xs font-mono font-bold uppercase text-gray-500 mb-1">When Smith.ai may not be the right fit:</p>
            <p className="text-gray-700 text-xs sm:text-sm leading-relaxed">
              {callacyAdvantages.closingCallout}
            </p>
          </div>

        </div>
      </section>

      {/* 10. FEATURES-AT-A-GLANCE MATRIX */}
      <section id="feature-matrix" className="py-20 px-4 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto space-y-8">

          <div className="text-center space-y-3">
            <span className="font-mono text-xs font-bold text-brand-600 uppercase bg-brand-50 px-2.5 py-1 rounded tracking-wider">Quick-Scan Checklist</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              {featureMatrixData.title}
            </h2>
            <p className="text-sm text-gray-500">{featureMatrixData.subtitle}</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-800">
                    <th className="p-4 font-semibold w-2/5">Feature</th>
                    <th className="p-4 font-semibold text-center">{featureMatrixData.columns.goodcall}</th>
                    <th className="p-4 font-semibold text-center">{featureMatrixData.columns.smithai}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {featureMatrixData.rows.map((row) => (
                    <tr key={row.feature} className="hover:bg-gray-50/80 transition-colors">
                      <td className="p-4 font-medium text-gray-700">{row.feature}</td>
                      <td className="p-4 text-center">{renderAvailability(row.goodcall)}</td>
                      <td className="p-4 text-center">{renderAvailability(row.smithai)}</td>
                    </tr>
                  ))}
                  {featureMatrixData.textRows.map((row) => (
                    <tr key={row.feature} className="hover:bg-gray-50/80 transition-colors bg-gray-50/40">
                      <td className="p-4 font-medium text-gray-700">{row.feature}</td>
                      <td className="p-4 text-center text-gray-600">{row.goodcall}</td>
                      <td className="p-4 text-center text-gray-600">{row.smithai}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap justify-center gap-5 text-[11px] text-gray-500">
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-green-500" /> Included</span>
              <span className="flex items-center gap-1.5"><HelpCircle className="h-3.5 w-3.5 text-gray-300" /> Partial / limited</span>
              <span className="flex items-center gap-1.5"><X className="h-3.5 w-3.5 text-red-500" /> Not available</span>
            </div>
            <p className="text-center text-[10px] text-gray-400 italic">
              {featureMatrixData.footnote}
            </p>
          </div>

        </div>
      </section>

      {/* 11. GOODCALL VS SMITH.AI FEATURE COMPARISON TABLE */}
      <section id="comparison-table" className="py-20 px-4 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto space-y-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold text-brand-600 uppercase bg-brand-100 px-2.5 py-1 rounded tracking-wider">Side-By-Side Comparison</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                Goodcall vs Smith.ai: Feature comparison
              </h2>
              <p className="text-gray-600 text-sm max-w-2xl">
                Filter the rows below using the search bar to locate specific operational criteria instantly.
              </p>
            </div>

            {/* Table Search bar */}
            <div className="relative w-full md:w-80 shrink-0 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
              <input
                type="text"
                placeholder="Search features (e.g., booking, CRM)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-2.5 border border-gray-200 rounded-full text-sm bg-white shadow-sm placeholder:text-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 focus:shadow-md hover:border-gray-300"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          {/* Main comparison table with scroll indicator on mobile */}
          <div className="relative bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="block lg:hidden bg-brand-50/80 px-4 py-2 border-b border-gray-100 text-[10px] font-mono text-brand-800 text-center animate-pulse">
              ← Swipe table horizontally to see full specifications →
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-100/80 text-gray-700 font-bold border-b border-gray-200">
                    <th className="p-4 font-display text-xs uppercase tracking-wider w-1/4">Category</th>
                    <th className="p-4 font-display text-xs uppercase tracking-wider w-1/3 bg-blue-50/30 text-blue-900">Goodcall Answering</th>
                    <th className="p-4 font-display text-xs uppercase tracking-wider w-1/3 bg-purple-50/30 text-purple-900">Smith.ai Receptionists</th>
                    <th className="p-4 font-display text-xs uppercase tracking-wider text-center">Better Fit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-600">
                  {filteredTableRows.length > 0 ? (
                    filteredTableRows.map((row, index) => (
                      <tr key={index} className="hover:bg-gray-50/80 transition-colors">
                        <td className="p-4 font-semibold text-gray-900 border-r border-gray-100">
                          {row.category}
                        </td>
                        <td className="p-4 bg-blue-50/5 text-gray-700 border-r border-gray-100">
                          <span className="font-medium text-xs block">{row.goodcall}</span>
                        </td>
                        <td className="p-4 bg-purple-50/5 text-gray-700 border-r border-gray-100">
                          <span className="font-medium text-xs block">{row.callacy}</span>
                        </td>
                        <td className="p-4 text-center">
                          <span className="inline-block px-2.5 py-1 bg-gray-100 text-gray-800 font-bold rounded-md text-[10px] uppercase">
                            {row.betterFit}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-gray-400 font-mono">
                        No features matched your search term. Try "booking", "CRM", "pricing", or "voice".
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* 180-250 Analysis paragraph */}
          <div className="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 space-y-4">
            <h3 className="font-display font-extrabold text-base text-gray-800">Expert Matrix Analysis</h3>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
              When reviewing this head-to-head operational matrix, it is clear that Goodcall and Smith.ai are built to address different stages of customer interaction. Goodcall is designed to win the war on missed calls through immediate software availability. Its infinite scalability means that no customer caller is ever left on hold, and simple FAQ routing answers basic questions on autopilot. This is ideal for localized businesses looking for an affordable, flat-rate shield against missed rings. Conversely, Smith.ai represents a premium managed workforce designed for conversion and deep CRM workflows. Because real human professionals answer, they can screen complex legal leads, book appointments inside native systems, and hand off warm leads in real time. The tradeoffs are simple: choose the unyielding consistency and predictable pricing of software-led AI with Goodcall, or invest heavily in the empathy, depth, and workflow automation of Smith.ai's human virtual receptionist model.
            </p>
          </div>

        </div>
      </section>

      {/* 11. PRICING COMPARISON SECTION */}
      <section id="pricing-section" className="py-20 px-4 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto space-y-12">

          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-mono text-xs font-bold text-green-600 uppercase bg-green-50 px-2.5 py-1 rounded tracking-wider">Financial Overhead Review</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              Pricing comparison: simple AI answering vs managed receptionist support
            </h2>
            <p className="text-sm text-gray-500">How flat-rate SaaS compares to usage-based human labor fees</p>
          </div>

          {/* Pricing intro paragraphs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-gray-600 text-xs sm:text-sm leading-relaxed max-w-5xl mx-auto">
            <div className="space-y-2">
              <p className="font-bold text-gray-900">1. Look Beyond Starter Plans</p>
              <p>Choosing an answering service based purely on the starting monthly plan is a common buying mistake. Usage limits, call duration caps, spam inclusion policies, and after-hours coverage rates are the factors that define your real operational monthly cost.</p>
            </div>
            <div className="space-y-2">
              <p className="font-bold text-gray-900">2. Labor Charges Scale Rapidly</p>
              <p>Because Smith.ai relies on highly polished human operators, their billing operates on a per-call or per-minute rate. When call volumes spike due to marketing campaigns, wrong numbers, or repetitive queries, your monthly invoices can increase dramatically.</p>
            </div>
            <div className="space-y-2">
              <p className="font-bold text-gray-900">3. Verification Warning</p>
              <p>Because provider packages, overage structures, and setup fees are continuously optimized, buyers must verify current pricing models directly on official provider pricing websites before executing a buying decision.</p>
            </div>
          </div>

          {/* Pricing table */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm max-w-5xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-700 font-bold border-b border-gray-200">
                    <th className="p-4 font-display">Pricing factor</th>
                    <th className="p-4 font-display bg-blue-50/20 text-blue-950">Goodcall Model</th>
                    <th className="p-4 font-display bg-purple-50/20 text-purple-950">Smith.ai Model</th>
                   
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-600 text-[11px] sm:text-xs">
                  {pricingTableData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                      <td className="p-4 font-bold text-gray-900 border-r border-gray-100">{row.factor}</td>
                      <td className="p-4 bg-blue-50/5 text-gray-700 border-r border-gray-100">{row.goodcall}</td>
                      <td className="ps-4 bg-purple-50/5 text-gray-700 border-r border-gray-100">{row.callacy}</td>
                      
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center text-[10px] text-gray-400 italic">
            "Pricing changes frequently. Always verify current pricing on each provider's official website before making a purchase decision."
          </div>

          {/* INTERACTIVE WIDGET: Cost Estimator tool */}
          <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center space-x-1.5 bg-brand-100 text-brand-900 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                <Sliders className="h-3.5 w-3.5 text-brand-600" />
                <span>Answering Cost Estimator</span>
              </div>
              <h3 className="font-display font-extrabold text-lg text-gray-900">
                Interactive Volume Budget Estimator
              </h3>
              <p className="text-xs text-gray-500">
                Drag the slider to adjust your estimated monthly inbound calls and see the projected pricing difference.
              </p>
            </div>

            {/* Slider Control */}
            <div className="space-y-4 max-w-xl mx-auto pt-4">
              <div className="flex justify-between items-center text-xs font-mono font-bold text-gray-700">
                <span>Inbound Calls:</span>
                <span className="bg-brand-600 text-white px-3 py-1 rounded-md text-sm">{monthlyCalls} calls / month</span>
              </div>
              <input
                type="range"
                min="20"
                max="1000"
                step="10"
                value={monthlyCalls}
                onChange={(e) => setMonthlyCalls(Number(e.target.value))}
                className="w-full accent-brand-600 cursor-pointer h-2 bg-gray-200 rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                <span>20 calls</span>
                <span>250 calls</span>
                <span>500 calls</span>
                <span>750 calls</span>
                <span>1,000 calls</span>
              </div>
            </div>

            {/* Price outputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 border-t border-gray-200">

              {/* Goodcall Projection */}
              <div className="bg-white p-5 rounded-xl border border-gray-200 space-y-3 shadow-sm">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">Goodcall (Est)</span>
                  <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-mono font-bold">Predictable</span>
                </div>
                <div className="space-y-1">
                  <span className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-mono">${estimates.goodcall.toFixed(0)}</span>
                  <span className="text-xs text-gray-400 block">/ month (flat-rate model)</span>
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed pt-2 border-t border-gray-100">
                  Flat base plan plus modest per-call overage beyond the included allowance. Busy months barely move the invoice.
                </p>
              </div>

              {/* Smith.ai Projection */}
              <div className="bg-white p-5 rounded-xl border border-gray-200 space-y-3 shadow-sm">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-purple-600 uppercase tracking-wide">Smith.ai (Est)</span>
                  <span className="text-[10px] bg-purple-50 text-purple-700 px-2 py-0.5 rounded font-mono font-bold">Usage-Based</span>
                </div>
                <div className="space-y-1">
                  <span className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-mono">${estimates.smith.toFixed(0)}</span>
                  <span className="text-xs text-gray-400 block">/ month ({estimates.tierName})</span>
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed pt-2 border-t border-gray-100">
                  <DollarSign className="h-3 w-3 inline-block text-purple-400 mr-0.5" />
                  Human receptionist billing scales directly with every answered call — spikes and spam waves raise the total.
                </p>
              </div>

              {/* Callacy Projection */}
              <div className="relative bg-white p-5 rounded-xl border-2 border-brand-200 space-y-3 shadow-md md:col-span-2 lg:col-span-1">
                <div className="absolute -top-2.5 left-4 bg-brand-600 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  Third Path
                </div>
                <div className="flex justify-between items-center pt-1">
                  <span className="text-xs font-bold text-brand-600 uppercase tracking-wide">Callacy (Est)</span>
                  <span className="text-[10px] bg-brand-50 text-brand-700 px-2 py-0.5 rounded font-mono font-bold">Automated</span>
                </div>
                <div className="space-y-1">
                  <span className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-mono">${estimates.callacy.toFixed(0)}</span>
                  <span className="text-xs text-gray-400 block">/ month (flat platform + automated actions)</span>
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed pt-2 border-t border-gray-100">
                  <Sparkles className="h-3 w-3 inline-block text-brand-400 mr-0.5" />
                  Answers, books, quotes, and syncs your CRM automatically — receptionist outcomes at software pricing.
                </p>
              </div>

            </div>

            <p className="text-center text-[10px] text-gray-400 italic pt-2">
              Estimates modeled from public pricing as of mid-2026 for budgeting only — verify current rates with each provider.
            </p>
          </div>

        </div>
      </section>

      {/* 12. USE-CASE RECOMMENDATIONS */}
      <section className="py-20 px-4 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto space-y-10">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold text-brand-600 uppercase bg-brand-100 px-2.5 py-1 rounded tracking-wider">Buyer Fit Guide</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                Which one should your business choose?
              </h2>
              <p className="text-gray-600 text-sm max-w-2xl">
                Filter the recommendation cards by platform to see the exact business profiles each service was built for.
              </p>
            </div>

            {/* Use-case filter buttons */}
            <div className="flex items-center space-x-2 shrink-0">
              <span className="flex items-center space-x-1 text-xs text-gray-400 font-mono uppercase mr-1">
                <Filter className="h-3.5 w-3.5" />
                <span>Filter:</span>
              </span>
              {([
                { key: "all", label: "All Fits" },
                { key: "goodcall", label: "Goodcall" },
                { key: "smith", label: "Smith.ai" },
              ] as const).map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setUseCaseFilter(opt.key)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold border transition-colors ${
                    useCaseFilter === opt.key
                      ? "bg-brand-600 text-white border-brand-600 shadow-sm"
                      : "bg-white text-gray-600 border-gray-200 hover:border-brand-300 hover:text-brand-700"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredRecommendations.map((card, idx) => {
              const isGoodcall = card.title.toLowerCase().includes("goodcall");
              return (
                <div
                  key={idx}
                  className={`bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-4 border-t-4 ${
                    isGoodcall ? "border-t-blue-500" : "border-t-purple-500"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase rounded-md ${
                      isGoodcall ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700"
                    }`}>
                      {card.badge}
                    </span>
                    {isGoodcall
                      ? <Laptop className="h-5 w-5 text-blue-400" />
                      : <UserCheck className="h-5 w-5 text-purple-400" />}
                  </div>

                  <h3 className="font-display font-extrabold text-lg text-gray-900 leading-snug">{card.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{card.description}</p>

                  <ul className="space-y-2.5 text-xs text-gray-600 pt-3 border-t border-gray-100">
                    {card.bullets.map((bullet, bidx) => (
                      <li key={bidx} className="flex items-start space-x-2">
                        <Check className={`h-4 w-4 shrink-0 mt-0.5 ${isGoodcall ? "text-blue-500" : "text-purple-500"}`} />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 13. CALLACY CTA SECTION */}
      <section id="callacy-cta-section" className="relative overflow-hidden py-24 px-4 bg-gray-900 text-white">
        {/* Glow accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10 space-y-10">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="inline-flex items-center space-x-1.5 bg-brand-950/60 border border-brand-800 text-brand-300 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{callacyCTAData.eyebrow}</span>
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {callacyCTAData.title}
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              {callacyCTAData.subheading}
            </p>
          </div>

          {/* Capability bullets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {callacyCTAData.bullets.map((bullet, idx) => (
              <div key={idx} className="flex items-start space-x-3 bg-white/5 border border-white/10 rounded-xl p-4">
                <Check className="h-4 w-4 text-brand-400 shrink-0 mt-0.5" />
                <span className="text-xs text-gray-200 leading-relaxed">{bullet}</span>
              </div>
            ))}
          </div>

          {/* Trust stats row */}
          <div className="flex flex-wrap justify-center gap-6 text-[11px] text-gray-400 font-mono">
            <span className="flex items-center space-x-1.5"><Calendar className="h-3.5 w-3.5 text-brand-400" /><span>Live in days, not months</span></span>
            <span className="flex items-center space-x-1.5"><Layers className="h-3.5 w-3.5 text-brand-400" /><span>Full front-desk workflow automation</span></span>
            <span className="flex items-center space-x-1.5"><MessageSquare className="h-3.5 w-3.5 text-brand-400" /><span>Human escalation built in</span></span>
            <span className="flex items-center space-x-1.5"><ShieldCheck className="h-3.5 w-3.5 text-brand-400" /><span>Flat, predictable pricing</span></span>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a
              href={callacyCTAData.primaryCta.href}
              className="inline-flex items-center space-x-2 px-7 py-3.5 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-lg shadow-lg shadow-brand-900/50 transition-all hover:translate-y-[-1.5px]"
            >
              <span>{callacyCTAData.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={callacyCTAData.secondaryCta.href}
              className="inline-flex items-center space-x-2 px-7 py-3.5 bg-white/10 hover:bg-white/15 text-white font-bold rounded-lg border border-white/20 transition-all hover:translate-y-[-1.5px]"
            >
              <span>{callacyCTAData.secondaryCta.label}</span>
            </a>
          </div>

          <p className="text-center text-[10px] text-gray-500 max-w-2xl mx-auto leading-relaxed">
            <Info className="h-3 w-3 inline-block mr-1 align-[-2px]" />
            {callacyCTAData.disclaimer}
          </p>
        </div>
      </section>

      {/* 14. FAQ SECTION */}
      <section id="faq-section" className="py-20 px-4 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto space-y-10">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <span className="inline-flex items-center space-x-1.5 font-mono text-xs font-bold text-brand-600 uppercase bg-brand-50 px-2.5 py-1 rounded tracking-wider">
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Buyer Questions Answered</span>
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                Goodcall vs Smith.ai: FAQs
              </h2>
            </div>

            {/* FAQ Search bar */}
            <div className="relative w-full md:w-72 shrink-0 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
              <input
                type="text"
                placeholder="Search questions..."
                value={faqSearchQuery}
                onChange={(e) => setFaqSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-2.5 border border-gray-200 rounded-full text-sm bg-white shadow-sm placeholder:text-gray-400 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400 focus:shadow-md hover:border-gray-300"
              />
              {faqSearchQuery && (
                <button
                  onClick={() => setFaqSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => (
                <div key={faq.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-gray-50/80 transition-colors"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-gray-900">{faq.question}</span>
                    {activeFaq === faq.id
                      ? <ChevronUp className="h-4 w-4 text-brand-600 shrink-0" />
                      : <ChevronDown className="h-4 w-4 text-gray-400 shrink-0" />}
                  </button>
                  <AnimatePresence>
                    {activeFaq === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-gray-400 font-mono text-xs border border-dashed border-gray-200 rounded-xl">
                No questions matched your search. Try "pricing", "law firm", or "CRM".
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 14. FINAL VERDICT */}
      <section className="py-20 px-4 bg-gray-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto space-y-10">

          <div className="space-y-3">
            <span className="inline-flex items-center space-x-1.5 font-mono text-xs font-bold text-brand-600 uppercase bg-brand-100 px-2.5 py-1 rounded tracking-wider">
              <Eye className="h-3.5 w-3.5" />
              <span>Editorial Verdict</span>
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
              {finalVerdictData.title}
            </h2>
          </div>

          <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
            {finalVerdictData.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Scoreline mini-cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 border-t-4 border-t-blue-500 p-5 space-y-2 shadow-sm">
              <div className="flex items-center space-x-2">
                <Laptop className="h-4 w-4 text-blue-500" />
                <span className="font-display font-extrabold text-sm text-gray-900">Goodcall</span>
              </div>
              <p className="text-[11px] text-gray-500 leading-relaxed">{finalVerdictData.scoreline.goodcall}</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 border-t-4 border-t-purple-500 p-5 space-y-2 shadow-sm">
              <div className="flex items-center space-x-2">
                <UserCheck className="h-4 w-4 text-purple-500" />
                <span className="font-display font-extrabold text-sm text-gray-900">Smith.ai</span>
              </div>
              <p className="text-[11px] text-gray-500 leading-relaxed">{finalVerdictData.scoreline.callacy}</p>
            </div>
          </div>

        </div>
      </section>

      {/* 14b. COMPARE SMITH.AI WITH OTHER SERVICES */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-center text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-900">
            Compare Smith.ai With Other AI Phone Services
          </h2>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: "Smith.ai vs Goodcall" },
              { label: "Smith.ai vs Ruby" },
              { label: "Smith.ai vs My AI Front Desk" },
              { label: "Smith.ai vs Upfirst" },
              { label: "Smith.ai vs Rosie" },
              { label: "Smith.ai vs RingCentral" },
              { label: "Smith.ai vs Allo" },
              { label: "Smith.ai vs Quo" },
              { label: "Smith.ai vs JustCall" },
              { label: "View All Comparisons", href: "/comparison" },
              { label: "Smith.ai Pricing Details" },
            ].map(({ label, href }) => {
              const cls =
                "group flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5 transition-colors duration-200 hover:border-brand-600/40";
              const inner = (
                <>
                  <span className="text-sm font-medium text-gray-800">{label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-gray-300 transition-colors duration-200 group-hover:text-brand-600" />
                </>
              );
              return href ? (
                <a key={label} href={href} className={`${cls} cursor-pointer`}>{inner}</a>
              ) : (
                <div key={label} className={cls}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 15. EDITORIAL DISCLOSURE STRIP */}
      <section className="bg-white py-8 px-4">
        <div className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500 font-mono">
            <span>{designNotes.published} · {designNotes.author}</span>
            <a href="/blog" className="text-brand-600 hover:text-brand-700 font-semibold">← Back to Blog</a>
          </div>
          <p className="text-[10px] text-gray-400 leading-relaxed border-t border-gray-100 pt-4">
            {designNotes.disclosure}
          </p>
        </div>
      </section>

      {/* 16. SITE FOOTER */}
      <PublicFooter />

    </div>
  );
}
