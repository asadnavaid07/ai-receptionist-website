import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, Calendar, Clock, PhoneForwarded,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown, Phone, BarChart2, Database,
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import PublicFooter from "@/components/layout/public-footer";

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
export default function AICustomerSupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Custom Agent | Build Your Own AI Agent | Callacy",
    description: "Build your own AI custom agent and never miss a business opportunity again. Put your phones on autopilot with a purpose-built AI agent that picks up every call, qualifies leads, and fills your calendar 24/7.",
    canonical: "https://callacy.com/solutions/ai-customer-support",
  });

  const painPoints = [
    {
      title: "Unanswered Inbound Calls",
      description: "Each unanswered call is a customer who moves on to the next option, your competitors' answer. You lose the deal.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "Leads That Disappear After Hours",
      description: "Your business closes at 5 PM, but customers keep calling. Without a custom AI agent running overnight for business, those leads are gone by morning.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      title: "Overwhelmed Front Desk Staff",
      description: "Repetitive, high-volume calls burn out your reception team and divert them from the quality work they should be focused on.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
  ];

  const steps = [
    { num: "01", title: "Instant Call Pickup", desc: "Your AI custom agent answers on the very first ring—no hold music. No voicemail. Every caller gets a real-time response.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Conversational Intelligence", desc: "The agent understands caller intent, handles common questions, and qualifies each lead based on the rules you set when you create your own AI agent.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Automated Next Steps", desc: "Appointments get booked, calls get routed, and follow-ups get triggered without any manual input from your team.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Live CRM Sync", desc: "Every interaction is logged and pushed to your CRM and team dashboard in real time, keeping your pipeline fully up to date.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Natural Voice Quality", description: "Ultra-low-latency responses that are virtually indistinguishable from those of a live human agent.", icon: Mic2, gradient: "from-rose-500 to-pink-600" },
    { title: "Appointment Booking", description: "Direct integration with Calendly, HubSpot, and your existing scheduling setup.", icon: Calendar, gradient: "from-violet-500 to-purple-600" },
    { title: "Around-the-Clock Coverage", description: "Full service on nights, weekends, and holidays at no additional cost.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Live Call Handoff", description: "Urgent or complex calls transfer seamlessly to a human team member when needed.", icon: PhoneForwarded, gradient: "from-emerald-500 to-teal-600" },
  ];

  const useCases = [
    {
      title: "Plumbing Businesses",
      description: "Emergency calls do not wait for business hours. Your AI custom agent picks up every after-hours plumbing call, collects job details, confirms urgency, and dispatches the right technician automatically. No missed jobs. No on-call stress.",
      gradient: "from-blue-500 to-indigo-600",
      icon: "🔧",
      slug: "/industries/plumbing",
    },
    {
      title: "Education Providers",
      description: "Whether you run a tutoring center, a vocational school, or an online course platform, a custom AI agent for business handles enrollment inquiries, answers course questions, and books consultation calls around the clock so your admissions team focuses on converting, not answering.",
      gradient: "from-orange-500 to-amber-600",
      icon: "🎓",
      slug: "/industries/education",
    },
    {
      title: "Law Firms",
      description: "Potential clients call when they need help most, which is rarely during office hours. Your AI agent gathers case details, screens for practice area fit, and schedules intake consultations without a paralegal lifting a finger. Every qualified lead gets a response within seconds.",
      gradient: "from-emerald-500 to-teal-600",
      icon: "⚖️",
      slug: "/industries/law-firms",
    },
  ];

  const comparisonRows = [
    { feature: "Response Time", ai: "Instant (1st ring)", human: "20 to 45 seconds" },
    { feature: "Cost Per Call", ai: "$0.50", human: "$15 to $25 per hour" },
    { feature: "Availability", ai: "24/7, 365 days", human: "Business hours only" },
    { feature: "Simultaneous Calls", ai: "1,000+ at once", human: "One at a time" },
    { feature: "Consistency", ai: "100% brand-aligned", human: "Varies by mood" },
    { feature: "CRM Logging", ai: "Automatic, real time", human: "Manual entry" },
  ];

  const faqs = [
    { question: "What exactly is an AI custom agent for phone handling?", answer: "An AI custom agent is a voice-powered system that uses natural language processing to manage inbound calls the way a trained receptionist would. It responds immediately, understands what the caller needs, and takes the right action, whether that is booking an appointment, answering a question, or transferring the call." },
    { question: "Can I create my own AI agent for free before committing?", answer: "Yes. You can start building and testing your custom AI agent at no cost during the free trial period. No credit card is needed to get started, and there is no setup fee at any stage." },
    { question: "Does the agent sound natural on calls?", answer: "The voices used are engineered for near-zero latency and natural phrasing, making it genuinely difficult for callers to distinguish the AI from a human representative." },
    { question: "Which CRMs do custom AI agents for business connect with?", answer: "The agent integrates with HubSpot, Salesforce, GoHighLevel, Zapier, Calendly, and Segment out of the box. Custom integrations are also available for enterprise setups." },
    { question: "How long does it take to go live?", answer: "Most businesses are fully operational within a few minutes of setup. The onboarding process is designed to be straightforward, with no technical background required." },
  ];

  const integrations = ["HubSpot", "Salesforce", "Zapier", "GoHighLevel", "Calendly", "Segment"];

  return (
    <>
      <title>AI Custom Agent | Build Your Own AI Agent | Callacy</title>
      <meta name="description" content="Build your own AI custom agent and never miss a business opportunity again. Put your phones on autopilot with a purpose-built AI agent that picks up every call, qualifies leads, and fills your calendar 24/7." />
      <link rel="canonical" href="https://callacy.com/solutions/ai-customer-support" />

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
              <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
              <ChevronRight size={12} />
              <li><a href="/solutions" className="hover:text-foreground transition-colors">Solutions</a></li>
              <ChevronRight size={12} />
              <li className="text-foreground">AI Custom Agent</li>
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
               Build Your Own AI Custom Agent and Never Miss a Business Opportunity Again
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                 Put your phones on autopilot with a purpose-built AI custom agent that picks up every call, qualifies your leads, and fills your calendar around the clock. No setup fee. No staff overheads. Just results from day one.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Your Free Trial
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Available 24/7</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Connects to Your CRM</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Zero Setup Cost</div>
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
                  Why Businesses Are Losing Revenue Right Now
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Every coverage gap quietly costs you customers. Here are the three most common ways businesses leave money on the table.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {painPoints.map((p, i) => (
                  <PainCard key={i} title={p.title} description={p.description} color={p.color} delay={i * 0.1} />
                ))}
              </div>
            </div>
          </section>

          {/* ─── HOW IT WORKS ─── */}
          <section className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-24">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4">
                  How It Works
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  A Smarter Standard for Handling Calls
                </h2>
                <p className="text-muted-foreground">From first ring to CRM entry, your AI custom agent handles every step automatically.</p>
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
                  Enterprise-Grade Capabilities Built for Every Business
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to automate inbound call handling with consistency and reliability.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  Tailored for Your Industry
                </h2>
                <p className="text-muted-foreground">Custom-fit AI phone answering for specialized business needs.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {useCases.map((uc, i) => (
                  <Link href={uc.slug} key={i} className="no-underline">
                    <motion.div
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
                  AI Custom Agent vs. Human Receptionist
                </h2>
                <p className="text-muted-foreground">A side-by-side look at what changes when you automate your front line.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-slate-800 shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-slate-900/50">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Callacy AI Agent</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-10">Connects with Your Existing Stack</p>
              <div className="flex flex-wrap justify-center gap-10 md:gap-16 opacity-50 hover:opacity-80 transition-opacity">
                {integrations.map((brand) => (
                  <div key={brand} className="text-xl font-black text-foreground italic">{brand}</div>
                ))}
              </div>
            </div>
          </section>

          {/* ─── RESULTS ─── */}
          <section className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
                  Results
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Numbers That Speak for Themselves
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { stat: "99.9%", label: "Call Answer Rate", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "< 1s", label: "Average Response Time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "42%", label: "More Leads Captured", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "78%", label: "Cost Reduction vs. Staffing", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
                  Frequently Asked Questions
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
              <h3 className="text-xl font-bold text-foreground mb-8 text-center">More AI Voice Solutions</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "AI Outbound Calling", href: "/solutions/ai-outbound-calling", color: "text-rose-600" },
                  { title: "AI Lead Qualification", href: "/solutions/ai-lead-qualification", color: "text-blue-600" },
                  { title: "AI Call Center", href: "/solutions/ai-call-center", color: "text-emerald-600" },
                  { title: "AI Appointment Scheduling", href: "/solutions/ai-appointment-booking", color: "text-orange-600" },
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
                  Ready to Build Your AI Custom Agent?
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join thousands of businesses using custom AI agents to capture every lead, every hour of the day.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Start Free, No Card Required
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <PublicFooter />
      </div>
    </>
  );
}