import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, Calendar, Clock, PhoneForwarded,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown, Phone, Stethoscope, Wrench, ShoppingBag,
  Building2,
  House,
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { FaTooth } from "react-icons/fa";

function PainCard({ icon: Icon, stat, title, description, color }: { icon: any; stat: string; title: string; description: string; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group p-8 rounded-3xl border border-border/60 bg-white dark:bg-slate-800 shadow-sm hover:shadow-lg transition-all"
    >
      <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-4`}>
        <Icon size={22} className="text-white" />
      </div>
      <p className="text-xs font-bold text-rose-600 uppercase tracking-wide mb-1">{stat}</p>
      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm">{description}</p>
    </motion.div>
  );
}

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

export default function AIPhoneAnsweringPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const painPoints = [
    {
      icon: Phone,
      stat: "85% won't call back",
      title: "Missed Inbound Calls",
      description: "Every call your team misses is a potential customer heading to a competitor. With automated call handling, that gap closes completely.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      icon: Clock,
      stat: "After 5 PM, you're dark",
      title: "After-Hours Lost Leads",
      description: "Your business closes at 5 PM. Your customers do not. An AI answering service keeps working through nights, weekends, and holidays so no lead goes cold.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      icon: Phone,
      stat: "High turnover costs",
      title: "Receptionist Burnout",
      description: "High call volumes create stress, errors, and high turnover at the front desk. AI-powered call automation takes the pressure off your team without replacing the human touch where it matters.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
  ];

  const steps = [
    { num: "01", title: "Inbound Call Received", desc: "Your AI answering service picks up on the first ring, every time. No hold music. No missed opportunities.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Intelligent Conversation", desc: "The virtual receptionist understands caller intent, answers frequently asked questions, and qualifies the lead using your exact business rules.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Smart Routing and Booking", desc: "The AI either schedules the appointment directly into your calendar or routes the call to the right team member based on context and urgency.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Real-Time CRM Sync", desc: "Every call outcome, caller detail, and action taken is pushed instantly to your CRM and team dashboard. Nothing falls through the cracks.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Human-Like Voice Quality", description: "Ultra-low latency voice technology that sounds natural, warm, and professional on every call.", icon: Mic2, gradient: "from-rose-500 to-pink-600" },
    { title: "Appointment Booking Automation", description: "Direct integration with Calendly, HubSpot, and custom scheduling tools so every qualified caller gets booked without human involvement.", icon: Calendar, gradient: "from-violet-500 to-purple-600" },
    { title: "24/7 Availability", description: "Round-the-clock AI phone answering means no overtime costs, no shift gaps, and no calls sent to voicemail after hours.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Live Call Handoff", description: "When a call requires human judgment, Callacy transfers it seamlessly to your team with full context already shared.", icon: PhoneForwarded, gradient: "from-emerald-500 to-teal-600" },
  ];

const useCases = [
  {
    icon: Building2,
    title: "Real Estate Agencies",
    description:
      "A serious buyer does not leave a voicemail and wait. They call the next agent on their list. Callacy's AI phone answering picks up every call instantly, asks the right qualifying questions, and books the showing before your competitor even calls back.",
    gradient: "from-rose-500 to-pink-600",
    slug:"/us/industries/real-estate"
  },
  {
    icon: FaTooth,
    title: "Dental Practices",
    description:
      "Most patients call during their lunch break, the same time your front desk is overwhelmed. Callacy handles new patient intake, appointment requests, and basic insurance questions simultaneously, so no one gets put on hold and no call goes to voicemail.",
    gradient: "from-blue-500 to-indigo-600",
    slug:"/us/industry/dental"
  },
  {
    icon: House ,
    title: "Roofing Companies",
    description:
      "When a homeowner's roof is leaking, they are not filling out a contact form. They are calling, and they want an answer right away. Callacy captures that urgency, qualifies the job on the spot, and notifies the right person before the lead goes cold.",
    gradient: "from-emerald-500 to-teal-600",
    slug:"/us/industry/roofing"
  },
];

  const comparisonRows = [
    { feature: "Response Time",       ai: "Instant (1st Ring)",      human: "Variable (20 to 45 seconds)" },
    { feature: "Cost Per Call",        ai: "$0.50 per call",           human: "$15 to $25 per hour" },
    { feature: "Availability",         ai: "24/7/365",                 human: "Business hours only" },
    { feature: "Simultaneous Calls",   ai: "1,000+ concurrent",        human: "One at a time" },
    { feature: "Consistency",          ai: "100% brand-aligned",       human: "Varies by mood or shift" },
    { feature: "CRM Sync",             ai: "Real-time, automatic",     human: "Manual entry" },
  ];

  const faqs = [
    {
      question: "What exactly is AI phone answering?",
      answer: "AI phone answering is a voice AI system that uses natural language processing to answer inbound calls, interact with callers naturally, handle common requests, and take action, all without a human receptionist. Callacy's system operates 24 hours a day, picks up on the first ring, and processes calls simultaneously at any volume.",
    },
    {
      question: "Does the AI sound natural enough to represent my brand?",
      answer: "Yes. Callacy uses ultra-low latency voice models trained to sound warm and professional. Most callers cannot distinguish it from a human receptionist. You can also configure the tone, terminology, and responses to match your brand voice exactly.",
    },
    {
      question: "Can the AI transfer calls to my team when needed?",
      answer: "Absolutely. Callacy includes live call handoff functionality. When a situation requires human judgment, the system transfers the call to the right person on your team, along with a full summary of the conversation so far.",
    },
    {
      question: "Which CRM platforms does Callacy integrate with?",
      answer: "Callacy integrates directly with HubSpot, Salesforce, GoHighLevel, Zapier, Calendly, and Segment. Custom integrations are also available for enterprise accounts.",
    },
    {
      question: "How quickly can I get started?",
      answer: "Most businesses are live within one business day. There is no setup fee, and the onboarding process is fully guided. You configure your business rules, connect your CRM, and Callacy handles the rest.",
    },
  ];

  const integrations = ["HubSpot", "Salesforce", "Zapier", "GoHighLevel", "Calendly", "Segment"];

  const results = [
    { stat: "99.9%",    label: "Call Answer Rate",              color: "text-rose-500",    bg: "bg-rose-500/10" },
    { stat: "Under 1s", label: "Average Response Time",         color: "text-violet-500",  bg: "bg-violet-500/10" },
    { stat: "42%",      label: "More Leads Captured",           color: "text-blue-500",    bg: "bg-blue-500/10" },
    { stat: "78%",      label: "Cost Reduction vs. Staffing",   color: "text-emerald-500", bg: "bg-emerald-500/10" },
  ];

  return (
    <>
      <title>AI Phone Answering for Businesses | Callacy</title>
      <meta name="description" content="Callacy's AI phone answering service answers every inbound call instantly, qualifies leads, and books appointments 24/7. No missed calls. No setup fee. Start free." />
      <link rel="canonical" href="https://callacy.com/us/solutions/ai-phone-answering" />

      <div className="min-h-screen bg-background text-foreground">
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
              <li><Link href="/us" className="hover:text-foreground transition-colors">Home</Link></li>
              <ChevronRight size={12} />
              <li><Link href="/us/solutions" className="hover:text-foreground transition-colors">Solutions</Link></li>
              <ChevronRight size={12} />
              <li className="text-foreground">AI Phone Answering</li>
            </ol>
          </nav>

          {/* Hero */}
          <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Phone size={14} />
                  AI Voice Solution
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:leading-[1.1] mb-6 text-foreground">
                  AI Phone Answering That{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Never Misses a Call
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Turn every inbound call into a booked appointment. Callacy's AI answering service handles your phones around the clock, qualifies leads in real time, and automatically syncs everything to your CRM.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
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

          {/* The Problem */}
          <section className="py-24 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm font-medium mb-4">
                  The Problem
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Missed Calls Are Costing You{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    More Than You Think
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Traditional phone operations were not built for today's customer. Every unanswered call, every voicemail left on hold, and every after-hours inquiry that slips through is direct revenue walking out the door.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {painPoints.map((p, i) => (
                  <PainCard key={i} icon={p.icon} stat={p.stat} title={p.title} description={p.description} color={p.color} />
                ))}
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-24">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4">
                  How It Works
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  A New Standard for{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Inbound Call Automation
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Getting started with AI phone answering takes minutes, not months. Here is how Callacy handles every call from the first ring to the final follow-up.
                </p>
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
                    <div className={`mb-8 flex h-16 w-16 items-center justify-center rounded-full ${s.bg} border ${s.border} shadow-md group-hover:shadow-lg transition-all`}>
                      <span className={`text-sm font-mono font-bold ${s.color}`}>{s.num}</span>
                    </div>
                    <h3 className={`text-lg font-bold mb-3 ${s.color}`}>{s.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed px-2">{s.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Features */}
          <section className="py-24 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-sm font-medium mb-4">
                  Features
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Enterprise-Grade AI Voice Features{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Built for Reliability
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Callacy combines conversational AI with deep integrations to give you a complete automated call handling solution that scales with your business.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((f, i) => (
                  <FeatureCard key={i} title={f.title} description={f.description} icon={f.icon} gradient={f.gradient} delay={i * 0.1} />
                ))}
              </div>
            </div>
          </section>

          {/* Use Cases */}
          <section className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-20">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
                  Use Cases
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  AI Phone Answering Tailored{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    to Your Industry
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Every business has different call handling needs. Callacy's AI answering service is configurable to your workflows, terminology, and customer expectations.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {useCases.map((uc, i) => (
                  <Link href={uc.slug} key={i} >
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="group p-10 rounded-3xl border border-border/60 bg-white dark:bg-slate-800 shadow-sm hover:shadow-lg transition-all"
                  >
                    <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${uc.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                      <uc.icon size={26} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-3">{uc.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">{uc.description}</p>
                  </motion.div></Link>
                ))}
              </div>
            </div>
          </section>

          {/* Comparison */}
          <section className="py-24 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-sm font-medium mb-4">
                  Comparison
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  AI Phone Answering vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Human Receptionists
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  The numbers tell a clear story. Here is how Callacy's AI answering service compares to traditional front-desk staffing on every metric that matters.
                </p>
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

          {/* Integrations */}
          <section className="py-20 px-4 sm:px-6 lg:px-8 border-y border-border/50">
            <div className="mx-auto max-w-7xl text-center">
              <h2 className="text-2xl font-bold text-foreground mb-3">Connects With Your Existing Tech Stack</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
                Callacy's AI phone answering integrates natively with the tools your team already uses: no disruption, no data silos, and no manual copying between systems.
              </p>
              <div className="flex flex-wrap justify-center gap-10 md:gap-16 opacity-50 hover:opacity-80 transition-opacity">
                {integrations.map((brand) => (
                  <div key={brand} className="text-xl font-black text-foreground italic">{brand}</div>
                ))}
              </div>
            </div>
          </section>

          {/* Results */}
          <section className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
                  Results
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Results Businesses See After{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Switching to AI Phone Answering
                  </span>
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {results.map((s, i) => (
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

          {/* FAQ */}
          <section className="py-24 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-600 dark:text-fuchsia-400 text-sm font-medium mb-4">
                  FAQ
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Frequently Asked Questions About{" "}
                  <span className="bg-gradient-to-r from-fuchsia-500 to-pink-600 bg-clip-text text-transparent">
                    AI Phone Answering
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

          {/* Footer CTA */}
          <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-rose-600 via-red-700 to-orange-500 px-6 py-24 text-center sm:px-12 sm:py-32">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "40px 40px" }} />
              <div className="relative z-10 mx-auto max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">
                  Start Automating Your Inbound Calls Today
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Over 1,500 businesses already use Callacy's AI phone answering to capture every lead, answer every call, and fill their calendars without adding headcount. You are one step away from doing the same.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-red-700 shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Start Free Trial
                  </a>
                  <a href="https://app.callacy.com/demo" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 bg-white/10 px-10 py-5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20">
                    Book a Private Demo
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
