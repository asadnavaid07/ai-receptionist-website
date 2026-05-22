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
    title: "AI CRM Platform with Voice AI | Never Miss a Call | Callacy",
    description: "Never miss a call again. Callacy is the AI CRM platform that answers on the first ring, qualifies leads through natural conversation, and books appointments 24/7.",
    canonical: "https://callacy.com/solutions/ai-customer-support",
  });

  const painPoints = [
    {
      title: "Missed Inbound Calls",
      description: "Each unanswered ring represents a warm prospect who will not wait around. A single missed call carries a measurable dollar cost, and across a full week of business, those losses compound in ways that rarely appear on a single report but show up clearly in your quarterly numbers.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "After-Hours Lost Leads",
      description: "Customers research, compare, and make decisions well outside standard office hours. When your phones go quiet at 5 PM, interested buyers do not put themselves on hold until morning. They call the next business on the list and book there instead.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      title: "Receptionist Burnout",
      description: "High call volumes and repetitive queries wear down front-desk staff over time. That fatigue surfaces as slower response times, inconsistent customer experiences, and a revolving door of turnover that costs far more to manage than the calls themselves.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
  ];

  const steps = [
    { num: "01", title: "Inbound Call Received", desc: "The AI answers within the first ring, every single time: no hold music, no automated menus, no waiting. Every caller receives an immediate, natural response, regardless of the time of day or how many lines are active at once.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Intelligent Interaction", desc: "Conversational AI reads caller intent in real time, handles frequently asked questions, and qualifies each lead against your specific business criteria through a dialogue that feels natural and unhurried on both ends of the call.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Smart Action", desc: "Based on the outcome of the conversation, the agent books an appointment, routes the caller to the right team member, or logs a detailed callback request with full context attached so nothing gets lost between the call and the follow-up.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Real-Time Sync", desc: "Call data, lead details, and confirmed appointments push instantly into your AI CRM platform. Every record updates the moment a call ends, with zero manual entry required from anyone on your team.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Human-Like Voice", description: "Ultra-low latency voices that carry natural cadence, appropriate pacing, and context-aware tone. Callers engage with the system the same way they would with a well-trained receptionist, without friction or any of the telltale cues that signal an automated line.", icon: Mic2, gradient: "from-rose-500 to-pink-600" },
    { title: "Appointment Booking", description: "Direct integration with Calendly, HubSpot, and custom scheduling tools. Confirmed appointments land on the right calendar the moment a caller agrees to a slot, with no manual steps between confirmation and entry.", icon: Calendar, gradient: "from-violet-500 to-purple-600" },
    { title: "24/7 Availability", description: "Full call coverage every hour of every day. No overtime, no shift gaps, no coverage failures during public holidays or peak periods. For any growing ai crm startup, this single capability changes the entire economics of lead capture and customer acquisition.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Live Handoff", description: "When a conversation calls for a human touch, the AI transfers the caller seamlessly to your team with full context already attached, so the conversation continues naturally without the caller repeating a single detail.", icon: PhoneForwarded, gradient: "from-emerald-500 to-teal-600" },
    { title: "Real-Time Analytics", description: "Call volumes, lead conversion rates, booking trends, and agent performance are displayed in a single dashboard that refreshes automatically after each call. Know exactly what is working and where callers are dropping off, without manually digging through logs.", icon: BarChart2, gradient: "from-orange-500 to-amber-600" },
    { title: "Deep CRM Integrations", description: "Native connections to HubSpot, Salesforce, GoHighLevel, Zapier, Segment, and more. Call outcomes flow into your existing stack automatically, keeping every contact record clean and your team focused on the work that actually needs human attention.", icon: Database, gradient: "from-cyan-500 to-sky-600" },
  ];

  const useCases = [
    {
      title: "Restaurants",
      description: "Callacy handles reservation requests, menu inquiries, and waitlist calls around the clock so your staff can stay focused on the guests already in the room. Every confirmed booking syncs directly into your scheduling tool the moment the caller agrees to a time.",
      gradient: "from-blue-500 to-indigo-600",
      icon: "🍽️",
      slug: "/industries/restaurants",
    },
    {
      title: "Dental Practices",
      description: "From new patient consultations to recall appointments and billing inquiries, Callacy keeps your schedule full without overloading your front desk. After-hours calls are handled with the same professionalism as clinic-hour calls, and every outcome flows straight into your practice management software.",
      gradient: "from-orange-500 to-amber-600",
      icon: "🦷",
      slug: "/industries/dental",
    },
    {
      title: "Healthcare Providers",
      description: "Callacy manages patient intake, appointment scheduling, and prescription refill routing with the accuracy and sensitivity your patients expect. Your clinical team starts each day with a clean, organized queue and zero manual follow-up required.",
      gradient: "from-emerald-500 to-teal-600",
      icon: "🩺",
      slug: "/industries/healthcare",
    },
  ];

  const comparisonRows = [
    { feature: "Response Time", ai: "Instant (1st Ring)", human: "Variable (20 to 45 sec avg)" },
    { feature: "Operational Cost", ai: "$0.50 per call", human: "$15 to $25 per hour" },
    { feature: "Availability", ai: "24/7/365", human: "8/5 Business Hours" },
    { feature: "Simultaneous Calls", ai: "1,000+ Concurrent", human: "1 Call at a time" },
    { feature: "Consistency", ai: "100% Brand-Aligned", human: "Varies by Mood" },
    { feature: "CRM Sync", ai: "Real-Time Automatic", human: "Manual Entry" },
  ];

  const faqs = [
    { question: "What is an AI phone answering?", answer: "It is a voice-AI system that uses natural language processing to handle inbound calls the way a trained receptionist does, answering questions, qualifying callers, and taking action in real time, available around the clock with no wait time. When paired with an AI CRM platform, every call outcome is automatically recorded in your records with zero manual entry." },
    { question: "Can the AI answer calls naturally?", answer: "Yes. Callacy uses low-latency voice models built for genuine conversational flow, with natural pacing and context-aware replies. The vast majority of callers complete their interaction without realizing they are speaking with an automated system." },
    { question: "Can it transfer calls back to me?", answer: "Absolutely. You define the conditions for a live handoff, whether that is a specific keyword, a particular caller type, or a situation that requires human judgment. The AI passes the full call context to your team, so the conversation continues without the caller repeating anything." },
    { question: "What CRMs does it integrate with?", answer: "Callacy connects natively with HubSpot, Salesforce, GoHighLevel, Zapier, Calendly, and Segment. Custom webhook integrations are also supported for any platform that exposes an open API." },
    { question: "How quickly can I get started?", answer: "Most businesses live within one business day. There is no code to write and no setup fee to pay. A short onboarding session covers your call flow configuration and CRM connection, and you are operational the same day." },
  ];

  const integrations = ["HubSpot", "Salesforce", "Zapier", "GoHighLevel", "Calendly", "Segment"];

  return (
    <>
      <title>AI CRM Platform with Voice AI | Never Miss a Call | Callacy</title>
      <meta name="description" content="Never miss a call again. Callacy is the AI CRM platform that answers on the first ring, qualifies leads through natural conversation, and books appointments 24/7." />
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
              <li className="text-foreground">AI CRM Platform</li>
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
                  Never Miss a Call on Your AI CRM Platform
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Every unanswered call is a lead you will never get back. Callacy is the AI CRM platform built to make sure that never happens. Our voice AI picks up on the first ring, qualifies each caller through natural conversation, and books appointments straight into your calendar, around the clock, at a fraction of the cost of a traditional front-desk operation.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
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

          {/* ─── PAIN POINTS ─── */}
          <section className="py-24 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm font-medium mb-4">
                  The Problem
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  The Cost of Missed Calls
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Traditional phone operations are no longer keeping up with what customers expect today. Every coverage gap quietly drains revenue, and the businesses that fix this problem first are the ones pulling ahead.</p>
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
                  A New Standard for Call Handling
                </h2>
                <p className="text-muted-foreground">Deploying an AI voice agent that understands your business rules takes minutes, not weeks. No code, no complex setup, and no IT team required to go live.</p>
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
                  Enterprise-Grade Capability
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Everything your operation needs to handle inbound calls with precision and reliability, whether you are fielding fifty calls a day or fifty thousand.</p>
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
                <p className="text-muted-foreground">The same AI-powered CRM platform adapts to the specific call flows, compliance requirements, and customer expectations of your industry. Three of the most common fits are below.</p>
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
                  AI Answering vs. Human Receptionists
                </h2>
                <p className="text-muted-foreground">A direct look at why businesses managing high call volumes are switching to an AI CRM platform for their front-line phone operations.</p>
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
                  Proven Business Impact
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { stat: "99.9%", label: "Call Answer Rate", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "< 1s", label: "Avg Response Time", color: "text-violet-500", bg: "bg-violet-500/10" },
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
                  Start Automating Inbound Calls Today
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join over 1,500 businesses using Callacy to answer every call, capture every lead, and book more appointments on autopilot.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Start Free Trial
                  </a>
                  <a href="https://app.callacy.com/demo" className="rounded-full border border-white/40 bg-white/10 px-10 py-5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:scale-105 active:scale-95">
                    Book Private Demo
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