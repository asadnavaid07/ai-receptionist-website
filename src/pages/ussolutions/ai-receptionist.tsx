import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, Calendar, Clock, PhoneForwarded,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown, Phone, Stethoscope, Wrench, ShoppingBag,
  Building2,
  House,
  Mic,
  Scale,
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { FaTooth } from "react-icons/fa";

import { useSEO } from "@/lib/seo";
import ProcessSteps from "@/components/Solution/ProcessSteps";
function PainCard({ icon: Icon, stat, title, description, color }: { icon: any; stat: string; title: string; description: string; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group p-8 rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm hover:shadow-lg transition-all"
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
      className="p-8 rounded-3xl border border-border/60 flex justify-center items-center flex-col bg-white dark:bg-black shadow-sm hover:shadow-lg transition-all group"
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
    { num: "01", title: "Describe in Plain English", desc: "Write your workflow like you are explaining it to someone on your team. No code, no diagrams, no technical knowledge needed. Just say what you want to happen and when.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Callacy Compiles the Plan", desc: "The system reads your instruction, extracts every task, timing, condition, and contact involved, and stitches it all into a structured automation in seconds.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Auto-Schedules and Runs", desc: "One-time or recurring. Daily, weekly, or on a specific date. It runs on whatever schedule your business needs, adjusted automatically for your timezone.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Real Calls, Real Actions", desc: "Your agent places actual outbound calls, locks in appointments, sends follow-ups, and keeps your records current. Hands stay off the wheel the entire time.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Hints at canceling", description: "A ticket opens, and the right person on your team gets a heads-up before the call even ends.", icon: Mic2, gradient: "from-rose-500 to-pink-600" },
    { title: "Sounds like a high-value lead", description: "Your sales team gets an instant alert so they can step in at exactly the right moment.", icon: Calendar, gradient: "from-violet-500 to-purple-600" },
    { title: "Gets frustrated or urgent", description: "The call escalates live. A human takes over with full context, no awkward handoff.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Wants to book something", description: "The appointment is added straight to your calendar. Confirmed, locked in, done.", icon: PhoneForwarded, gradient: "from-emerald-500 to-teal-600" },
    { title: "Calls when no one is around", description: "Callacy steps in seamlessly. A human can always jump in. It is just never required.", icon: Phone, gradient: "from-emerald-500 to-teal-600" },
    { title: "Reports a problem", description: "The details are logged, and a follow-up is automatically sent through the appropriate channel.", icon: Mic, gradient: "from-emerald-500 to-teal-600" },
  ];

const useCases = [
  {
    icon: Building2,
    title: "Real Estate ",
    description:
      "Qualifies every buyer and seller lead from the first ring, books showings automatically, dispatches maintenance, and syncs across all your properties. No lead sits unanswered while your agents are on the road.",
    gradient: "from-rose-500 to-pink-600",
    slug:"/industries/real-estate"
  },
  {
    icon: Stethoscope,
    title: "Healthcare",
    description:
      "Patient scheduling, intake triage, prescription refill routing, after-hours coverage, and full HIPAA-compliant logging. Your front desk focuses on patients standing right in front of them while Callacy handles the rest.",
    gradient: "from-blue-500 to-indigo-600",
    slug:"/industry/dental"
  },
  {
    icon: Scale  ,
    title: "Legal",
    description:
      "Captures every potential client call, runs structured intake, books consultations, runs conflict checks, and routes urgent matters to the right attorney with a complete record of every conversation.",
    gradient: "from-emerald-500 to-teal-600",
    slug:"/industry/roofing"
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
            question: "How does Callacy handle incoming calls?",
            answer: "The moment your line rings, Callacy picks up. It greets the caller in a natural voice, listens carefully, works out what they actually need, and takes the right action, booking, answering, routing, or escalating. There is no hold music, no press-one-for-this, no maze. Just a conversation that goes somewhere useful.",
          },
          {
            question: "How natural does the voice actually sound?",
            answer: "Natural enough that most callers never think to ask. Callacy voices are built on real human speech patterns. The tone adjusts based on context. It responds the way a sharp, experienced receptionist would, not the way a recorded script reads. The fastest way to know is to use the live demo at the top of this page. You will hear it in under 30 seconds.",
          },
          {
            question: "What happens if the AI cannot handle something?",
            answer: "It recognizes the limit and escalates cleanly. The call transfers to a live person on your team, with full context already shared, so nobody starts cold. The caller never experiences a jarring handoff or a moment of silence.",
          },
          {
            question: "Can a human jump into a live call?",
            answer: " Yes, at any point. Your team can monitor active calls and step in whenever they want. The caller does not notice a thing. Callacy holds its position until someone takes over.",
          },
          {
            question: "Can I keep my existing phone number?",
            answer: "Yes. Port your current business number across in a few minutes, or use the free number that comes with every plan. Either way, you are live and answering fast.",
          },
          {
            question: "Is this only for large businesses? ",
            answer: "Not at all. Callacy works just as well for a solo operator running a handful of calls a day as it does for an enterprise team fielding thousands. The setup is the same. The price scales with your actual usage",
          },
       
  ];

  const integrations = ["HubSpot", "Salesforce", "Zapier", "GoHighLevel", "Calendly", "Segment"];

  const results = [
    { stat: "99.9%",    label: "Call Answer Rate",              color: "text-rose-500",    bg: "bg-rose-500/10" },
    { stat: "Under 1s", label: "Average Response Time",         color: "text-violet-500",  bg: "bg-violet-500/10" },
    { stat: "42%",      label: "More Leads Captured",           color: "text-blue-500",    bg: "bg-blue-500/10" },
    { stat: "78%",      label: "Cost Reduction vs. Staffing",   color: "text-emerald-500", bg: "bg-emerald-500/10" },
  ];
  useSEO({ title: "AI Receptionist for Businesses | Callacy", description: "Callacy", canonical: "https://callacy.com/solutions/ai-receptionist" });

  return (
    <>
      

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
              <li><Link href="/solutions" className="hover:text-foreground transition-colors">Solutions</Link></li>
              <ChevronRight size={12} />
              <li className="text-foreground">AI Receptionist</li>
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
                The AI Receptionist That Answers {""} 
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                   Every Call Like a Human
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Callacy is an affordable AI receptionist and virtual answering service that picks up every business call in a natural human voice, books appointments, and runs on autopilot.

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
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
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
              <ProcessSteps steps={steps}/>
            </div>
          </section>

          {/* Features */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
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
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    className="group p-10 rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm hover:shadow-lg transition-all"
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
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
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
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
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
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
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
                Ready to Stop Missing Calls?
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                Every call your business misses today is a customer who made a quiet decision to try someone else. Callacy makes sure that does not happen tomorrow or any day after that. Set up your AI receptionist in the time it takes to make a coffee, hear the voice before you commit to anything, and go live the same day.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-red-700 shadow-2xl transition-all hover:scale-105 active:scale-95">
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
