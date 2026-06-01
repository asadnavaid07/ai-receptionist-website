import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, Calendar, Clock, PhoneForwarded,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown, Phone, ShieldCheck, Zap,
  BarChart3, Users, Headphones, Star,
} from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import PublicFooter from "@/components/layout/public-footer";
import { useParams } from "wouter";

/* ─── Pain Point Card ─── */
function PainCard({ title, description, color, delay }: { title: string; description: string; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="group p-8 rounded-3xl border border-border/60 bg-white dark:bg-slate-800 shadow-sm hover:shadow-lg transition-all"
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
      className="p-8 rounded-3xl border border-border/60 bg-white dark:bg-slate-800 shadow-sm hover:shadow-lg transition-all group"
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
    <div className="rounded-2xl border border-border/60 bg-white dark:bg-slate-800 overflow-hidden shadow-sm">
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
export default function AILeadQualificationPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { slug } = useParams();
  useSEO({
    title: `AI Lead Qualification — Never Miss an AI Lead Qualification Opportunity | Callacy AI`,
    description: "Most high-intent leads are lost not through bad marketing but through unanswered phone calls. Callacy qualifies every inbound caller against your criteria, captures the details that matter, and moves serious prospects forward before they dial someone else.",
    canonical: `https://callacy.com/au/solutions/ai-lead-qualification`,
  });

  const painPoints = [
    { title: "Missed Inbound Calls", description: "A caller who reaches voicemail does not leave a message and waits. They move on within seconds. Reliable AI phone answering for small businesses permanently closes that gap by responding on the first ring, without exception.", color: "bg-gradient-to-br from-rose-500 to-pink-600" },
    { title: "After-Hours Lost Leads", description: "High-intent prospects act when the decision is fresh, not when your office reopens. Without an always-on AI lead qualification agent handling calls after hours, those enquiries go straight to whoever picks up first.", color: "bg-gradient-to-br from-violet-500 to-purple-600" },
    { title: "Receptionist Burnout", description: "Manual qualification under high call volume leads to missed details, inconsistent screening, and weak follow-up. Automating routine call handling ensures every caller is assessed against the same standard, regardless of how busy the day gets.", color: "bg-gradient-to-br from-orange-500 to-amber-600" },
  ];

  const steps = [
    { num: "01", title: "Inbound Call Received", desc: "Every call is answered on the first ring with a natural, confident voice. No music, no automated menu, no waiting. The qualification process starts from the very first second.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Intelligent Interaction", desc: "The AI listens carefully, responds to what the caller actually says, answers common questions, and works through your qualification criteria without the caller feeling processed or rushed.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Smart Action Taken", desc: "Qualified leads get routed to the right team member immediately. Lower-priority callers get logged with full details for structured follow-up. Every call ends with a clear outcome recorded.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Real-Time CRM Sync", desc: "Lead scores, caller details, and qualification outcomes push directly into your CRM the moment each call ends. Your sales team starts every day with a clean, prioritised pipeline and no manual data entry.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Human-Like Voice", description: "Callers hear a natural, composed voice that adapts in real time to the conversation's development. It handles follow-up questions, unexpected responses, and shifts in direction without losing pace or sounding scripted.", icon: Mic2, gradient: "from-rose-500 to-pink-600" },
    { title: "Appointment Booking", description: "Integrated directly with Calendly, HubSpot, and custom scheduling tools. Once a caller qualifies, the next step gets confirmed live on the call with no overlap risk and no manual coordination required.", icon: Calendar, gradient: "from-violet-500 to-purple-600" },
    { title: "Round-the-Clock Coverage", description: "Consistent qualification standards at every hour without overtime costs, handover gaps, or the variation that comes with shift-based staffing. Every caller gets the same thorough assessment.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Live Call Handoff", description: "When a qualified lead needs immediate human attention, the AI cleanly transfers the call and carries full conversation context, so your team member steps in without asking the caller to repeat themselves.", icon: PhoneForwarded, gradient: "from-emerald-500 to-teal-600" },
  ];

  const useCases = [
    {
      title: "Financial Services",
      slug: '/au/industries/financial-services',
      description: "A caller enquiring about a loan, investment product, or insurance policy has a narrow window of intent. The AI lead qualification system captures financial enquiry details, assesses product fit, and routes the caller to the right advisor before that window closes. Every interaction meets the consistency required by your compliance standards.",
      gradient: "from-rose-500 to-pink-600",
      icon: "💼"
    },
    {
      title: "Healthcare",
      slug: '/au/industries/healthcare',
      description: "Patients calling a clinic expect a calm, informed response, not a voicemail. The AI gathers the nature of the request, checks appointment availability, and confirms the booking on the spot. Urgent calls get flagged and escalated straight away, freeing your front desk for the in-person work that genuinely needs them.",
      gradient: "from-blue-500 to-indigo-600",
      icon: "🏥"
    },
    {
      title: "Recruitment and HR",
      slug: '/au/industries/recruitment-hr',
      description: "Strong candidates call between shifts, not during them. The AI handles initial inbound contact, collects role interest and availability, runs your AI lead qualification criteria against each caller, and schedules a screening call with your team. No suitable applicant slips through because the phone went unanswered.",
      gradient: "from-emerald-500 to-teal-600",
      icon: "👥"
    },
  ];

  const comparisonRows = [
    { feature: "Response Time", ai: "Instant (1st Ring)", human: "20–45 seconds average" },
    { feature: "Operational Cost", ai: "$0.50 per call", human: "$15–$25 per hour" },
    { feature: "Availability", ai: "24/7/365", human: "Standard business hours only" },
    { feature: "Simultaneous Calls", ai: "1,000+ Concurrent", human: "One call at a time" },
    { feature: "Brand Consistency", ai: "100% Aligned Every Call", human: "Varies by mood and training" },
    { feature: "CRM Sync", ai: "Real-Time and Automatic", human: "Manual entry, prone to delays" },
  ];

  const faqs = [
    { question: "What is an AI lead qualification system?", answer: "It is a voice automation solution that handles inbound calls and assesses each caller against your defined criteria in real time. Rather than sending enquiries to voicemail, it identifies serious prospects, takes action, and logs the outcome before the call ends." },
    { question: "How much does the service cost?", answer: "Callacy charges per call rather than per hour, which means you only pay for actual usage rather than idle time between calls. Most businesses find the total monthly cost sits well below what a part-time receptionist would require." },
    { question: "Is this the right fit for a small business?", answer: "Small businesses typically benefit most because every missed call represents a larger share of potential revenue. The AI lead qualification software scales to your call volume, so you get enterprise-level responsiveness without the overhead." },
    { question: "Can the AI transfer calls to me?", answer: "Yes. When a caller meets your priority criteria, the AI lead qualification system transfers the call directly to the appropriate team member and passes the full conversation context along. No one needs to repeat themselves, and no detail gets lost in the handoff." },
    { question: "How quickly can I get started?", answer: "Most businesses are live within a few minutes of completing setup. You define your qualification criteria, connect your CRM, and the AI lead qualification agent begins handling calls immediately with no training period required." },
  ];

  const integrations = ["HubSpot", "Salesforce", "Zapier", "GoHighLevel", "Calendly", "Segment"];

  return (
    <>
      <title>AI Lead Qualification — Never Miss an AI Lead Qualification Opportunity | Callacy AI</title>
      <meta name="description" content="Most high-intent leads are lost not through bad marketing but through unanswered phone calls. Callacy qualifies every inbound caller against your criteria, captures the details that matter, and moves serious prospects forward before they dial someone else." />
      <link rel="canonical" href="https://callacy.com/au/solutions/ai-lead-qualification" />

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
              <li className="text-foreground">AI Lead Qualification</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Phone size={14} />
                  AI Voice Solution
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:leading-[1.1] mb-6 text-foreground">
                  Never Miss an AI Lead Qualification Opportunity Again
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Most high-intent leads are lost not through bad marketing but through unanswered phone calls. Callacy qualifies every inbound caller against your criteria, captures the details that matter, and moves serious prospects forward before they dial someone else.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                  <a href="#how-it-works" className="rounded-full border border-border px-8 py-4 text-sm font-bold text-foreground transition-all hover:bg-slate-50 dark:hover:bg-slate-800 text-center">
                    See How It Works
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> 24/7 Availability</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> CRM Integrations</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> No Setup Fee</div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ─── PAIN POINTS ─── */}
          <section className="py-24 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm font-medium mb-4">
                  The Problem
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Every Missed Call Is a{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Missed Revenue Opportunity
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Traditional phone setups fail modern customer expectations and quietly drain your bottom line every single day.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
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
                  A New Standard for{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Call Handling
                  </span>
                </h2>
                <p className="text-muted-foreground">Deploy an AI lead qualification system that understands your business rules and caller intent, fully operational within minutes.</p>
              </div>
              <div className="grid gap-8 lg:grid-cols-4">
                {steps.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="flex flex-col items-center text-center group"
                  >
                    <div className={`mb-8 flex h-16 w-16 items-center justify-center rounded-full ${s.bg} border ${s.border} shadow-md group-hover:shadow-lg transition-all duration-300`}>
                      <span className={`text-sm font-mono font-bold ${s.color}`}>{s.num}</span>
                    </div>
                    <h3 className={`text-lg font-bold mb-3 ${s.color}`}>{s.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed px-2">{s.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ─── FEATURES ─── */}
          <section className="py-24 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-sm font-medium mb-4">
                  Features
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Enterprise-Grade{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Call Automation
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to run a reliable, scalable AI lead qualification software built for businesses of any size.</p>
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
                  Use Cases
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Tailored for{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Your Industry
                  </span>
                </h2>
                <p className="text-muted-foreground">Purpose-built AI lead qualification software for the sectors where inbound call quality drives revenue and an unqualified pipeline costs real time and money. Trusted across Australia and beyond.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {useCases.map((uc, i) => (
                  <Link href={uc.slug} key={i}>
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 }}
                      className="group p-10 rounded-3xl border border-border/60 bg-white dark:bg-slate-800 shadow-sm hover:shadow-lg transition-all"
                    >
                      <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${uc.gradient} flex items-center justify-center mb-6 shadow-lg text-2xl group-hover:scale-110 transition-transform`}>
                        {uc.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-3">{uc.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-sm mb-6">{uc.description}</p>
                      <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                        <span>Learn more</span>
                        <ArrowRight size={14} />
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* ─── COMPARISON ─── */}
          <section className="py-24 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-sm font-medium mb-4">
                  Comparison
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  AI Answering vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Human Receptionists
                  </span>
                </h2>
                <p className="text-muted-foreground">A direct look at what changes when you move from manual call handling to an always-on AI lead qualification system.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-slate-800 shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-slate-900/50">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Callacy AI Answering</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Human Receptionist</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-10">Plug directly into the tools your team already uses</p>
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
                  Proven{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Business Impact
                  </span>
                </h2>
                <p className="text-muted-foreground">Real numbers from businesses that made the switch to an automated AI lead qualification system.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { stat: "99.9%", label: "Call Answer Rate", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "< 1s", label: "Average Response Time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "42%", label: "More Leads Captured", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "78%", label: "Cost Reduction vs. Staff", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
            </div>
          </section>

          {/* ─── FAQ ─── */}
          <section className="py-24 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8">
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
                  { title: "AI Phone Answering", href: "/au/solutions/ai-phone-answering", color: "text-violet-600" },
                  { title: "AI Outbound Calling", href: "/au/solutions/ai-outbound-calling", color: "text-blue-600" },
                  { title: "AI Call Center", href: "/au/solutions/ai-call-center", color: "text-emerald-600" },
                  { title: "AI Appointment Booking", href: "/au/solutions/ai-appointment-booking", color: "text-orange-600" },
                ].map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    className="p-6 rounded-2xl border border-border/60 bg-white dark:bg-slate-800 hover:shadow-md transition-all flex items-center justify-between group"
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
                  Start Qualifying Inbound Leads Today
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Over 1,500 businesses use Callacy to answer every call, identify their best prospects, and move serious leads forward without manual effort.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Start Free Trial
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