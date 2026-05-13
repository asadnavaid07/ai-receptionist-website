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
export default function AIPhoneAnsweringPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Phone Answering — Never Miss a Business Call | Callacy AI",
    description: "Turn your phones into clinical-grade efficiency machines. Our AI answers every call instantly, qualifies leads, and schedules appointments—24/7.",
    canonical: "https://callacy.com/solutions/ai-phone-answering",
  });

  const painPoints = [
    { title: "Missed Inbound Calls", description: "Every missed call is a lost revenue opportunity. Don't let your customers go to competitors.", color: "bg-gradient-to-br from-rose-500 to-pink-600" },
    { title: "After-Hours Lost Leads", description: "Business stops at 5 PM, but your customers don't. Capture leads while you sleep.", color: "bg-gradient-to-br from-violet-500 to-purple-600" },
    { title: "Receptionist Burnout", description: "Eliminate the stress of high call volumes on your front-desk staff with automated relief.", color: "bg-gradient-to-br from-orange-500 to-amber-600" },
  ];

  const steps = [
    { num: "01", title: "Inbound Call Received", desc: "The AI answers within the first ring, ensuring no caller ever waits.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Intelligent Interaction", desc: "Conversational AI understands intent, answers FAQs, and qualifies the caller.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Smart Action", desc: "The agent schedules appointments or routes the call to the right department.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Real-time Sync", desc: "Call data and outcomes are instantly pushed to your CRM and team dashboard.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Human-like Voice", description: "Ultra-low latency voices that sound indistinguishable from humans.", icon: Mic2, gradient: "from-rose-500 to-pink-600" },
    { title: "Appointment Booking", description: "Direct integration with Calendly, HubSpot, and custom scheduling tools.", icon: Calendar, gradient: "from-violet-500 to-purple-600" },
    { title: "24/7 Availability", description: "Round-the-clock service without overtime costs or shift changes.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Live Handoff", description: "Seamlessly transfer urgent calls to your human team when needed.", icon: PhoneForwarded, gradient: "from-emerald-500 to-teal-600" },
  ];

  const useCases = [
    { title: "Medical Practices", description: "Automating patient intake and appointment screening after hours with full HIPAA awareness.", gradient: "from-rose-500 to-pink-600", icon: "🏥" },
    { title: "Service Businesses", description: "Emergency plumbing or HVAC services needing instant triage and dispatch at any hour.", gradient: "from-blue-500 to-indigo-600", icon: "🔧" },
    { title: "Retail & Dining", description: "Handling reservation requests, menu queries, and basic information around the clock.", gradient: "from-emerald-500 to-teal-600", icon: "🍽️" },
  ];

  const comparisonRows = [
    { feature: "Response Time", ai: "Instant (1st Ring)", human: "Variable (20–45s avg)" },
    { feature: "Operational Cost", ai: "$0.50 per call", human: "$15–$25 per hour" },
    { feature: "Availability", ai: "24/7/365", human: "8/5 Business Hours" },
    { feature: "Simultaneous Calls", ai: "1,000+ Concurrent", human: "1 Call at a time" },
    { feature: "Consistency", ai: "100% Brand-Aligned", human: "Varies by Mood" },
    { feature: "CRM Sync", ai: "Real-time Automatic", human: "Manual Entry" },
  ];

  const faqs = [
    { question: "What is AI phone answering?", answer: "It is a sophisticated voice-AI system that uses natural language processing to answer, interact with, and process inbound phone calls just like a human receptionist would — 24/7, with zero wait time." },
    { question: "Can AI answer calls naturally?", answer: "Yes, Callacy uses advanced low-latency models that ensure the conversation flows naturally with realistic pauses, tone, and contextual awareness — callers often cannot tell they're speaking to AI." },
    { question: "Can it transfer calls back to me?", answer: "Absolutely. You can define specific triggers for when the AI should hand off a live caller to your human staff, complete with a full context brief so they're never left scrambling." },
    { question: "What CRMs does it integrate with?", answer: "We natively integrate with HubSpot, Salesforce, GoHighLevel, Calendly, and Zapier, with custom API connections available for any other platform." },
    { question: "How quickly can I get started?", answer: "Most businesses have their first AI agent live and taking calls within 15 minutes using our Prompt-to-Agent builder — no technical knowledge required." },
  ];

  const integrations = ["HubSpot", "Salesforce", "Zapier", "GoHighLevel", "Calendly", "Segment"];

  return (
    <>
      <title>AI Phone Answering — Never Miss a Business Call | Callacy AI</title>
      <meta name="description" content="Turn your phones into clinical-grade efficiency machines. Our AI answers every call instantly, qualifies leads, and schedules appointments—24/7." />
      <link rel="canonical" href="https://callacy.com/solutions/ai-phone-answering" />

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
              <li><a href="/industries" className="hover:text-foreground transition-colors">Solutions</a></li>
              <ChevronRight size={12} />
              <li className="text-foreground">AI Phone Answering</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Phone size={14} />
                  AI Voice Solution
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:leading-[1.1] mb-6 text-foreground">
                  Never Miss a{" "}
                  <span className="bg-gradient-to-r from-rose-500 via-primary to-orange-500 bg-clip-text text-transparent">
                    Business Call
                  </span>{" "}
                  Again
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-lg">
                  Turn your phones into clinical-grade efficiency machines. Our AI answers every call instantly, qualifies leads, and schedules appointments — 24/7, at a fraction of the cost.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                  <a href="/Book-Demo" className="rounded-full border border-border px-8 py-4 text-sm font-bold text-foreground transition-all hover:bg-slate-50 dark:hover:bg-slate-800 text-center">
                    Book Demo
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground font-medium">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> 24/7 Availability</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> CRM Integrations</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> No Setup Fee</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-border/60 bg-white dark:bg-slate-800">
                  <div className="bg-slate-100 dark:bg-slate-900 p-4 border-b border-border/50 flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    </div>
                    <div className="mx-auto text-[10px] text-muted-foreground font-mono bg-slate-200 dark:bg-slate-700 px-3 py-1 rounded-full uppercase tracking-wider">
                      Live Call Dashboard
                    </div>
                  </div>
                  <div className="p-8 space-y-5 bg-slate-50 dark:bg-slate-800/50">
                    {/* Active call indicator */}
                    <div className="p-4 rounded-2xl border border-rose-200 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/30">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">Live Call</span>
                        </div>
                        <span className="text-xs text-muted-foreground font-mono">02:14</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-rose-500 to-primary flex items-center justify-center flex-shrink-0">
                          <Mic2 size={14} className="text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-foreground">Inbound — Healthcare Inquiry</div>
                          <div className="text-xs text-muted-foreground">Appointment booking in progress</div>
                        </div>
                      </div>
                      <div className="mt-3 flex items-end gap-0.5 h-8">
                        {[...Array(28)].map((_, i) => (
                          <motion.div
                            key={i}
                            animate={{ height: [4, Math.random() * 24 + 6, 4] }}
                            transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.05, ease: "easeInOut" }}
                            className="flex-1 bg-rose-400 rounded-full opacity-70"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Stats row */}
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Calls Today", value: "847", color: "text-violet-600" },
                        { label: "Avg Handle", value: "1m 42s", color: "text-blue-600" },
                        { label: "Booked", value: "93%", color: "text-emerald-600" },
                      ].map((s, i) => (
                        <div key={i} className="p-3 rounded-xl border border-border/50 bg-white dark:bg-slate-700 text-center">
                          <div className={`text-lg font-bold ${s.color}`}>{s.value}</div>
                          <div className="text-[10px] text-muted-foreground font-medium">{s.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Recent calls */}
                    <div className="space-y-2">
                      {[
                        { name: "Sarah M.", action: "Appointment Booked", time: "2m ago", color: "text-emerald-500" },
                        { name: "James T.", action: "Lead Qualified", time: "5m ago", color: "text-blue-500" },
                        { name: "Anna K.", action: "Transferred to Team", time: "8m ago", color: "text-violet-500" },
                      ].map((call, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-border/40 bg-white dark:bg-slate-700">
                          <div className="flex items-center gap-2">
                            <div className="h-7 w-7 rounded-full bg-slate-200 dark:bg-slate-600 flex items-center justify-center text-xs font-bold text-foreground">
                              {call.name[0]}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-foreground">{call.name}</div>
                              <div className={`text-[10px] font-medium ${call.color}`}>{call.action}</div>
                            </div>
                          </div>
                          <span className="text-[10px] text-muted-foreground">{call.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-6 top-1/4 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-border/60 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <BarChart3 className="text-emerald-500" size={18} />
                    <span className="text-xs font-bold text-foreground">ROI UP 42%</span>
                  </div>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -left-8 bottom-1/4 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-border/60 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="text-violet-500" size={18} />
                    <span className="text-xs font-bold text-foreground">Enterprise Ready</span>
                  </div>
                </motion.div>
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
                  The{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Cost of Missed Calls
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Traditional phone operations are failing modern customer expectations — and costing you revenue every single day.</p>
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
                  A New Standard for{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Call Handling
                  </span>
                </h2>
                <p className="text-muted-foreground">Deploying AI that understands your business rules in minutes.</p>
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
                    Capability
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to automate your inbound call operations with precision and reliability.</p>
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
                <p className="text-muted-foreground">Custom-fit AI phone answering for specialized business needs.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {useCases.map((uc, i) => (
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
                <p className="text-muted-foreground">See exactly why businesses are switching to AI-powered phone answering.</p>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-10">Connects with your existing stack</p>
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
                  { title: "AI Outbound Calling", href: "/solutions/ai-outbound-calling", color: "text-violet-600" },
                  { title: "AI Lead Qualification", href: "/solutions/ai-lead-qualification", color: "text-blue-600" },
                  { title: "AI Call Center", href: "/solutions/ai-call-center", color: "text-emerald-600" },
                  { title: "AI Appointment Scheduling", href: "/solutions/ai-appointment-scheduling", color: "text-orange-600" },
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
                  Start Automating Inbound Calls Today
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join over 1,500 businesses using Callacy to answer every call, capture every lead, and book more appointments — on autopilot.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Start Free Trial
                  </a>
                  <a href="/Book-Demo" className="rounded-full border border-white/20 bg-white/10 px-10 py-5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20">
                    Book Private Demo
                  </a>
                </div>
              </div>
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            </div>
          </section>
        </main>

        {/* ─── FOOTER ─── */}
        <footer className="py-16 border-t border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <img src="/logo.png" alt="Callacy AI" className="w-9 h-9 rounded-xl object-cover" />
                  <span className="text-xl font-bold bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Callacy AI</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">AI-powered voice agents that transform your business communications.</p>
                <div className="flex gap-4">
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><FaTwitter className="w-5 h-5" /></a>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><FaLinkedin className="w-5 h-5" /></a>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><FaGithub className="w-5 h-5" /></a>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-4">Solutions</h4>
                <ul className="space-y-2">
                  <li><a href="/solutions/ai-phone-answering" className="text-sm text-muted-foreground hover:text-foreground transition-colors">AI Phone Answering</a></li>
                  <li><a href="/solutions/ai-outbound-calling" className="text-sm text-muted-foreground hover:text-foreground transition-colors">AI Outbound Calling</a></li>
                  <li><a href="/solutions/ai-lead-qualification" className="text-sm text-muted-foreground hover:text-foreground transition-colors">AI Lead Qualification</a></li>
                  <li><a href="/solutions/ai-call-center" className="text-sm text-muted-foreground hover:text-foreground transition-colors">AI Call Center</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-4">Company</h4>
                <ul className="space-y-2">
                  <li><Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link></li>
                  <li><Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Blog</Link></li>
                  <li><Link href="/careers" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Careers</Link></li>
                  <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-4">Legal</h4>
                <ul className="space-y-2">
                  <li><Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link></li>
                  <li><Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link></li>
                  <li><Link href="/security" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Security</Link></li>
                  <li><Link href="/gdpr" className="text-sm text-muted-foreground hover:text-foreground transition-colors">GDPR</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-border/50 pt-8 text-center">
              <p className="text-sm text-muted-foreground">© 2026 Callacy AI. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
