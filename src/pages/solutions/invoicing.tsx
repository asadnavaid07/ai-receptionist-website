import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, Calendar, Clock, PhoneForwarded,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown, Phone, ShieldCheck, Zap,
  BarChart3, Users, Headphones, Star,
  CircleDot,
  Droplets,
  Wrench,
  Brain,
  RefreshCw,
  Link2,
  MessageSquare,
  LayoutDashboard,
  Lock,
  HeadphonesIcon,
  HardHat,
  Home,
  Heart,
  Briefcase,
} from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import PublicFooter from "@/components/layout/public-footer";
import { useParams } from "wouter";
import ProcessSteps from "@/components/Solution/ProcessSteps";
import IndustryCards from "@/components/Solution/IndustryCards";
import { fadeInUp, staggerContainer } from "@/components/landing/animations";

/* ─── Pain Point Card ─── */
function PainCard({ title, description, color, delay }: { title: string; description: string; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="group p-8 rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm hover:shadow-lg transition-all"
    >
      <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-6`}>
        <span className="text-2xl font-black text-white">✕</span>
      </div>
      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm">{description}</p>
    </motion.div>
  );
}

/* ─── Feature Card ─── */
function FeatureCard({ title, description, icon: Icon, gradient, delay }: { title: string; description: string; icon: any; gradient: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="p-8 rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm hover:shadow-lg transition-all group"
    >
      <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
        <Icon size={22} className="text-white" />
      </div>
      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}

/* ─── FAQ Item ─── */
function FAQItem({ question, answer, isOpen, onToggle }: { question: string; answer: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-white dark:bg-black overflow-hidden shadow-sm">
      <button
        onClick={onToggle}
        className="w-full p-6 text-left flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
      >
        <span className="font-bold text-foreground">{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0 ml-4">
          <ChevronDown className="text-primary" size={20} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Main Page ─── */
export default function AutomatedInvoicingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { slug } = useParams();
  useSEO({
    title: `Automated Invoicing for Australian Service Businesses | Callacy`,
    description: "Invoices out the door the moment a job wraps. Get paid faster and stop chasing payments. Built for Australian service businesses.",
    canonical: `https://callacy.com/au/solutions/automated-invoicing`,
  });
 
  const painPoints = [
    { title: "Manual Invoice Errors", description: "Typos, wrong ABNs, and missed GST fields cause disputes that delay payment for weeks or months.", color: "bg-gradient-to-br from-rose-500 to-pink-600" },
    { title: "After-Hours Billing Delays", description: "Invoices sent late or outside business hours sit unopened, pushing payment cycles out even further.", color: "bg-gradient-to-br from-violet-500 to-purple-600" },
    { title: "Admin Team Burnout", description: "Your staff spend hours every week on repetitive billing tasks instead of focusing on revenue-generating work.", color: "bg-gradient-to-br from-orange-500 to-amber-600" },
    { title: "Cash Flow Gaps", description: "Waiting 30 to 60 days for payments creates unnecessary stress and limits your ability to grow and reinvest.", color: "bg-gradient-to-br from-blue-500 to-indigo-600" },
  ];

  const steps = [
    { num: "01", title: "Invoice Generated Instantly", desc: "The moment a job is completed or a milestone is hit, the system creates and sends a compliant invoice automatically.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Smart Follow-Ups Sent", desc: "Automated reminders go out at the right time, politely chasing payment without you lifting a finger.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Payment Matched & Reconciled", desc: "Payments are matched to invoices in real time and synced directly to your accounting software.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Reports & Insights Delivered", desc: "Live dashboards show outstanding invoices, payment trends, and cash flow forecasts at a glance.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "AI-Powered Invoice Creation", description: "Smart templates learn from your past invoices and generate accurate documents in seconds, every time.", icon: Brain, gradient: "from-rose-500 to-pink-600" },
    { title: "Recurring Billing Schedules", description: "Set up weekly, fortnightly, or monthly billing cycles once — the platform handles everything from there.", icon: RefreshCw, gradient: "from-violet-500 to-purple-600" },
    { title: "ATO & GST Compliance", description: "Every invoice is automatically formatted to meet Australian tax requirements, including GST and ABN fields.", icon: ShieldCheck, gradient: "from-blue-500 to-indigo-600" },
    { title: "Xero & MYOB Integration", description: "Syncs seamlessly with the accounting tools Australian businesses already use, with zero double-entry.", icon: Link2, gradient: "from-emerald-500 to-teal-600" },
    { title: "SMS & Email Payment Links", description: "Clients receive a direct payment link the moment the invoice lands, making it effortless to pay on the spot.", icon: MessageSquare, gradient: "from-cyan-500 to-blue-600" },
    { title: "Live Cash Flow Dashboard", description: "See exactly what's owed, what's overdue, and what's been paid — all in one real-time view.", icon: LayoutDashboard, gradient: "from-orange-500 to-amber-600" },
    { title: "Bank-Level Security", description: "All data is encrypted and stored on Australian servers, fully compliant with the Privacy Act 1988.", icon: Lock, gradient: "from-fuchsia-500 to-pink-600" },
    { title: "Dedicated AU Support", description: "Local support team available during AEST business hours — no overseas call centres, no bots.", icon: HeadphonesIcon, gradient: "from-indigo-500 to-violet-600" },
  ];

  const useCases = [
    {
      title: "Trades & Construction",
      slug: "/au/industries/trades-construction",
      description:
        "Progress claims, retention amounts, and variation invoices handled automatically across all your projects. Tradespeople and construction businesses deal with complex billing structures that change job to job. Callacy's automated invoicing adapts to every scenario, ensuring every dollar is captured and every invoice goes out on time without anyone on your team having to think about it.",
      gradient: "from-rose-500 to-pink-600",
      icon: HardHat,
    },
    {
      title: "Real Estate & Property",
      slug: "/au/industries/real-estate",
      description:
        "Property management fees, landlord statements, and maintenance billing all on autopilot. Real estate agencies and property managers deal with high invoice volumes across dozens of properties and clients. Automated invoicing eliminates the manual work, keeps landlords informed, and ensures every fee is billed accurately and on time, every single cycle.",
      gradient: "from-blue-500 to-indigo-600",
      icon: Home,
    },
    {
      title: "Healthcare & Allied Health",
      slug: "/au/industries/healthcare",
      description:
        "Medicare-compliant invoices and private billing with automatic gap payment calculations. Healthcare providers and allied health practitioners face strict compliance requirements around billing. Callacy handles the complexity automatically, generating correct invoices for both Medicare and private patients, calculating gap amounts, and keeping records audit-ready at all times.",
      gradient: "from-emerald-500 to-teal-600",
      icon: Heart,
    },
    {
      title: "Professional Services",
      slug: "/au/industries/professional-services",
      description:
        "Hourly billing, fixed-fee projects, and retainer invoices all managed from a single dashboard. Consultants, accountants, lawyers and other professional services firms often juggle multiple billing models across multiple clients. Automated invoicing brings it all into one place, sends invoices the moment work is complete, and chases payment so your team never has to.",
      gradient: "from-violet-500 to-purple-600",
      icon: Briefcase,
    },
  ];

  const comparisonRows = [
    { feature: "Invoice Creation Time", ai: "Under 30 seconds", human: "20 to 45 minutes each" },
    { feature: "Human Error Rate", ai: "Near zero, AI-verified", human: "High, typos and omissions" },
    { feature: "GST Compliance", ai: "Auto-applied every time", human: "Manual checks required" },
    { feature: "Payment Follow-Ups", ai: "Automatic at set intervals", human: "Relies on staff memory" },
    { feature: "Accounting Sync", ai: "Real-time, zero entry", human: "Manual data entry" },
    { feature: "Cash Flow Visibility", ai: "Live dashboard 24/7", human: "End of month reports" },
    { feature: "Cost per Invoice", ai: "Cents per invoice", human: "$15 to $25 in staff time" },
  ];

  const faqs = [
    { question: "What is automated invoicing in Australia?", answer: "Automated invoicing is a system that creates, sends, and follows up on invoices without any manual input from your team. In Australia, a good platform will also ensure that every invoice meets ATO requirements, including correct GST calculations, ABN display, and compliant tax invoice formatting. It connects directly to your accounting software so reconciliation happens automatically." },
    { question: "Is automated invoicing ATO compliant?", answer: "Yes — any reputable automated invoicing platform designed for the Australian market will produce invoices that fully comply with ATO tax invoice requirements. This includes displaying your ABN, correctly calculating GST, and including all mandatory fields required for invoices over A$1,000." },
    { question: "How much does automated invoicing cost for Australian small businesses?", answer: "Pricing varies by platform and volume, but most Australian automated invoicing solutions start at around A$100–$129 per month for small businesses. When you factor in the hours saved on manual billing and the faster payment cycles, the ROI is typically positive within the first month." },
    { question: "Can it integrate with Xero or MYOB?", answer: "Absolutely. Most leading automated invoicing platforms in Australia offer native integrations with Xero and MYOB, as well as QuickBooks and other popular tools. Once connected, invoices sync automatically so there's no double-entry and your books stay up to date in real time." },
    { question: "How quickly can I get started?", answer: "Most businesses are up and running within a single business day. You connect your existing accounting software, import your client list, set your invoice templates, and the platform takes it from there. Our Australian support team is available to walk you through setup at no extra charge." },
  ];

  const integrations = ["Xero", "MYOB", "QuickBooks", "Stripe", "Square", "Zapier"];

  return (
    <>
      <div className="min-h-screen bg-background text-foreground">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <PublicHeader />

        <main className="relative pt-20">
          {/* Breadcrumb */}
          <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <ol className="flex items-center space-x-2 text-xs font-medium text-muted-foreground uppercase tracking-widest">
              <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
              <ChevronRight size={12} />
              <li><a href="/au/solutions" className="hover:text-foreground transition-colors">Solutions</a></li>
              <ChevronRight size={12} />
              <li className="text-foreground">Automated Invoicing</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Phone size={14} />
                  Invoicing Platform
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                  Never Miss a Payment with{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Automated Invoicing Australia
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Send invoices instantly, get paid faster, and grow your business without the admin headache. Our AI-powered platform handles billing automatically, so you can focus on what you actually love doing.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                 
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> ATO-Compliant</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> GST-Ready</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> No Lock-In Contracts</div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ─── PAIN POINTS ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm font-medium mb-4">
                  The Problem
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Every Delayed Invoice Is a Lost{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Revenue Opportunity
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Australian businesses lose billions every year chasing late payments — manual invoicing is the culprit.</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {painPoints.map((p, i) => (
                  <PainCard key={i} title={p.title} description={p.description} color={p.color} delay={i * 0.1} />
                ))}
              </div>
            </div>
          </section>

          {/* ─── HOW IT WORKS ─── */}
          <section id="how-it-works" className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-24">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4">
                  How It Works
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  A Smarter Standard for{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Invoice Automation
                  </span>
                </h2>
                <p className="text-muted-foreground">Four simple steps that transform the way your business handles billing — forever.</p>
              </div>
              <ProcessSteps steps={steps} />
            </div>
          </section>

          {/* ─── FEATURES ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-sm font-medium mb-4">
                  Features
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Enterprise-Grade{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Invoicing Automation
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to run a clean, compliant, and stress-free billing operation — built for Australian businesses of all sizes.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((f, i) => (
                  <FeatureCard key={i} title={f.title} description={f.description} icon={f.icon} gradient={f.gradient} delay={i * 0.1} />
                ))}
              </div>
            </div>
          </section>

          {/* ─── USE CASES ─── */}
          <section className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-20">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
                  Industries
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Tailored for{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Your Industry
                  </span>
                </h2>
                <p className="text-muted-foreground">Our automated invoicing solution adapts to how your specific industry works — not the other way around.</p>
              </div>
              <IndustryCards
                items={useCases}
                fadeInUp={fadeInUp}
                staggerContainer={staggerContainer}
              />
            </div>
          </section>

          {/* ─── COMPARISON ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-sm font-medium mb-4">
                  Comparison
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Automated Invoicing vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Manual Billing
                  </span>
                </h2>
                <p className="text-muted-foreground">See how automated invoicing in Australia stacks up against the old way of doing things.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Automated Invoicing</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Manual Invoicing</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      {comparisonRows.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                          <td className="p-6 text-foreground font-medium">{row.feature}</td>
                          <td className="p-6 text-foreground font-semibold">
                            <span className="flex items-center gap-2">
                              <CheckCircle className="text-emerald-500 flex-shrink-0" size={16} />
                              {row.ai}
                            </span>
                          </td>
                          <td className="p-6 text-muted-foreground">{row.human}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* ─── INTEGRATIONS ─── */}
          <section className="py-20 px-4 sm:px-6 lg:px-8 border-y border-border/50">
            <div className="mx-auto max-w-7xl text-center">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-10">Works with the tools your business already uses</p>
              <div className="flex flex-wrap justify-center gap-10 md:gap-16 opacity-50 hover:opacity-80 transition-opacity">
                {integrations.map((brand) => (
                  <div key={brand} className="text-xl font-black text-foreground italic">{brand}</div>
                ))}
              </div>
            </div>
          </section>

          {/* ─── SOCIAL PROOF ─── */}
          <section className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
                  Results
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Real Impact for Australian Businesses{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Using Callacy
                  </span>
                </h2>
                <p className="text-muted-foreground">The numbers speak for themselves: businesses that use automated invoicing grow faster and experience less stress.</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                {[
                  { stat: "80%", label: "Reduction in Invoice Processing Time", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "2x", label: "Faster Payment Collection on Average", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "99%", label: "Invoice Accuracy Rate with Automation", color: "text-emerald-500", bg: "bg-emerald-500/10" },
                ].map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`p-8 rounded-3xl border border-border/60 ${s.bg} text-center`}
                  >
                    <div className={`text-4xl font-black mb-2 ${s.color}`}>{s.stat}</div>
                    <div className="text-sm font-medium text-muted-foreground">{s.label}</div>
                  </motion.div>
                ))}
              </div>
              <p className="text-center text-sm text-muted-foreground mt-8">Trusted by over 3,500 Australian businesses across trades, healthcare, real estate, and professional services.</p>
            </div>
          </section>

          {/* ─── FAQ ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-600 dark:text-fuchsia-400 text-sm font-medium mb-4">
                  FAQ
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-fuchsia-500 to-pink-600 bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
              </div>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <FAQItem
                    key={i}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openFaq === i}
                    onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ─── INTERNAL LINKS ─── */}
          <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <h3 className="text-xl font-bold text-foreground mb-8 text-center">Explore More AI Voice Solutions</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "AI Phone Answering", href: "/au/solution/ai-phone-answering", color: "text-violet-600" },
                  { title: "AI Lead Qualification", href: "/au/solution/ai-lead-qualification", color: "text-blue-600" },
                  { title: "Customer CRM", href: "/au/solution/customer-crm", color: "text-emerald-600" },
                  { title: "Train Your Agent", href: "/au/solution/train-your-agent", color: "text-orange-600" },
                ].map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    className="p-6 rounded-2xl border border-border/60 bg-white dark:bg-black hover:shadow-md transition-all flex items-center justify-between group"
                  >
                    <span className={`font-bold text-sm ${link.color}`}>{link.title}</span>
                    <ArrowRight className={`${link.color} group-hover:translate-x-1 transition-transform`} size={16} />
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* ─── FINAL CTA ─── */}
          <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-rose-600 via-primary to-orange-500 px-6 py-24 text-center sm:px-12 sm:py-32">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "40px 40px" }} />
              <div className="relative z-10 mx-auto max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">
                  Start Automating Your Invoices Today
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join over 3,500 Australian businesses that have cut invoice time by 80%, eliminated billing errors, and started getting paid faster — without hiring extra staff. Setup takes less than a business day, and there are no lock-in contracts.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Start Your Free Trial
                  </a>
                </div>
              </div>
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            </div>
          </section>
        </main>

        <PublicFooter />
      </div>
    </>
  );
}