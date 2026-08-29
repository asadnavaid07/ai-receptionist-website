import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, Calendar, Clock, PhoneForwarded,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown, Phone, Stethoscope, Wrench, ShoppingBag,
  Building2,
  House,
  MessageSquare,
  Bell,
  AlertTriangle,
  Zap,
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { FaTooth } from "react-icons/fa";

import { useSEO } from "@/lib/seo";
import ProcessSteps from "@/components/Solution/ProcessSteps";
import IndustryCards from "@/components/Solution/IndustryCards";
import { fadeInUp, staggerContainer } from "@/components/landing/animations";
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
      stat: "90% won't text again",
      title: "Ignored Inbound Texts",
      description: "When someone texts and gets silence, they move on. AI text messaging closes that gap with an instant, relevant reply every single time.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      icon: Clock,
      stat: "After 5 PM you go completely dark",
      title: "After-Hours Missed Leads",
      description: "Your team logs off. Your customers keep texting. An AI texting service keeps every conversation alive through nights, weekends, and holidays.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      icon: Phone,
      stat: "High manual reply costs",
      title: "Team Bandwidth Overload",
      description: "High message volumes slow your team down. AI-powered text messaging handles routine threads so your staff can focus on what actually needs a human.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
  ];

  const steps = [
  {
    num: "01",
    title: "Describe in Plain English",
    desc: "Write your workflow like you are explaining it to a new team member. No code, no flowcharts, no technical setup. Just say what you want to happen and when.",
    color: "text-rose-600",
    border: "border-rose-200 dark:border-rose-900",
    bg: "bg-rose-50 dark:bg-rose-950/30",
  },
  {
    num: "02",
    title: "Callacy Compiles the Plan",
    desc: "The system reads your instructions, identifies every task, timing, condition, and contact involved, and builds a fully structured automation in seconds.",
    color: "text-violet-600",
    border: "border-violet-200 dark:border-violet-900",
    bg: "bg-violet-50 dark:bg-violet-950/30",
  },
  {
    num: "03",
    title: "Auto-Schedules and Runs",
    desc: "One-time or recurring. Daily, weekly, or triggered by specific actions. It runs on whatever schedule your business needs, adjusted automatically for your timezone.",
    color: "text-blue-600",
    border: "border-blue-200 dark:border-blue-900",
    bg: "bg-blue-50 dark:bg-blue-950/30",
  },
  {
    num: "04",
    title: "Real Texts, Real Actions",
    desc: "Your AI sends actual two-way SMS, locks in appointments, sends follow-ups, and keeps your CRM current. No manual work. No dropped threads.",
    color: "text-emerald-600",
    border: "border-emerald-200 dark:border-emerald-900",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
  },
];

 const features = [
  {
    title: "Churn Prevention Alert",
    description: "A ticket opens and the right person on your team gets a heads-up before the customer is gone.",
    icon: AlertTriangle,
    gradient: "from-rose-500 to-pink-600",
  },
  {
    title: "Instant Sales Notification",
    description: "Your sales team gets an immediate alert so they can step in at exactly the right moment.",
    icon: Bell,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    title: "Live Escalation",
    description: "The conversation escalates instantly. A human takes over with full context no awkward handoff.",
    icon: PhoneForwarded,
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    title: "Automatic Booking",
    description: "The appointment is added straight to your calendar. Confirmed, locked in, done.",
    icon: Calendar,
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    title: "Always-On Coverage",
    description: "Callacy steps in seamlessly. A human can always jump in. It is just never required.",
    icon: Clock,
    gradient: "from-orange-500 to-amber-600",
  },
  {
    title: "Automatic Follow-Up",
    description: "The details are logged and a follow-up is sent automatically through the right channel.",
    icon: MessageSquare,
    gradient: "from-cyan-500 to-sky-600",
  },
];
const 

useCases = [
  {
    icon: Wrench,
    title: "Plumbing",
    description:
      "Captures every emergency and routine service request the moment a customer texts in, books job appointments automatically, sends technician arrival updates, and follows up after every visit. No lead sits unanswered while your crew is out on a job.",
    gradient: "from-rose-500 to-pink-600",
    slug:"/industries/plumbing"
  },
  {
    icon: Zap,
    title: "Electricians",
    description:
      "Handles incoming service inquiries, qualifies job type and urgency, automatically schedules inspections and estimates, and sends reminders before every appointment. Your electricians stay focused on the work while Callacy manages every conversation in the queue.",
    gradient: "from-blue-500 to-indigo-600",
    slug:"/industries/electrician"
  },
  {
    icon: House ,
    title: "Roofing Companies",
    description:
      "Responds instantly to storm damage inquiries, books free inspection appointments, follows up on open estimates, and keeps homeowners updated throughout the job. No potential contract slips through while your team is up on a roof.",
    gradient: "from-emerald-500 to-teal-600",
    slug:"/industries/roofing"
  },
];

  const comparisonRows = [
    { feature: "Response Time",       ai: "Instant (under 5 seconds)",      human: "30 minutes to hours" },
    { feature: "Cost Per Call",        ai: "$0.10 to $0.30",           human: "$8 to $18 per hour" },
    { feature: "Availability",         ai: "24/7/365",                 human: "Business hours only" },
    { feature: "Simultaneous Calls",   ai: "10,000 concurrent",        human: "A handful at a time" },
    { feature: "Consistency",          ai: "100% on-brand, every time",       human: "Varies by rep or shif" },
    { feature: "CRM Sync",             ai: "Real-time, automatic",     human: "Manual entry required" },
  ];

  const faqs = [
    {
      question: "How does Callacy handle incoming texts?",
      answer: "The moment a message arrives, Callacy reads it, figures out what the customer actually needs, and takes the right action: booking an appointment, answering a question, routing to the right person, or escalating to your team. No hold music. No dead ends. Just a conversation that goes somewhere useful.",
    },
    {
      question: "How natural does the texting sound?",
      answer: "Very natural. The AI writes the way real people text: short sentences, conversational tone, proper timing between replies. Most customers have no idea they are not talking to a human.",
    },
    {
      question: "What if the AI cannot handle something?",
      answer: "Any message the AI is unsure about gets instantly handed off to a live team member with the full conversation history attached. No awkward gaps. No asking the customer to start over.",
    },
    {
      question: "Can a human take over a live conversation?",
      answer: "Yes, at any point. Your team can step into any active thread in real time. The AI steps aside immediately, and the switch is completely seamless from the customer's side.",
    },
    {
      question: "Can I keep my existing phone number?",
      answer: "Yes. Callacy works with your current business number so customers keep texting the same contact they already know.",
    },{
      question: "Is this only for large businesses?",
      answer: "Not at all. Callacy is built to be affordable and easy to set up for businesses of any size, from solo operators to growing teams.",
    },
  ];

  const integrations = ["HubSpot", "Salesforce", "Zapier", "GoHighLevel", "Calendly", "Segment"];

  const results = [
    { stat: "98.5%",    label: "Call Answer Rate",              color: "text-rose-500",    bg: "bg-rose-500/10" },
    { stat: "5s", label: "Average reply time",         color: "text-violet-500",  bg: "bg-violet-500/10" },
    { stat: "51%",      label: "More Leads Captured",           color: "text-blue-500",    bg: "bg-blue-500/10" },
    { stat: "73%",      label: "Cost reduction vs. staffing",   color: "text-emerald-500", bg: "bg-emerald-500/10" },
  ];
  useSEO({ title: "AI Text Messaging for Businesses | Callacy", description: "Answer every text instantly across SMS, WhatsApp, and webchat. Callacy's AI replies in seconds, books appointments, and follows up automatically, 24/7.", canonical: "https://callacy.com/uk/solutions/ai-text-messaging" });

  return (
    <>
      

      <div className="min-h-screen bg-background text-foreground">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <PublicHeader />

        <main className="relative pt-20"><div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">
          {/* Breadcrumb */}
          <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <ol className="flex items-center space-x-2 text-xs font-medium text-muted-foreground uppercase tracking-widest">
              <li><Link href="/us" className="hover:text-foreground transition-colors">Home</Link></li>
              <ChevronRight size={12} />
              <li><Link href="/solutions" className="hover:text-foreground transition-colors">Solutions</Link></li>
              <ChevronRight size={12} />
              <li className="text-foreground">AI Text Messaging</li>
            </ol>
          </nav>

          {/* Hero */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Phone size={14} />
                  AI Voice Solution
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                AI Text Messaging{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    That Never Misses a Customer
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Callacy AI text messaging responds to every message within seconds, keeps the conversation going, and converts leads into confirmed appointments on autopilot.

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
                  Missed Texts Are Costing You{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    More Than You Think
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Customers today text before they call. Every unanswered message, every after-hours inquiry left sitting, and every follow-up that never goes out is a warm lead going cold and heading straight to a competitor.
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
                  Inbound Text Automation
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Getting started takes minutes, not months. Here is how every conversation gets handled from the first text to the final follow-up.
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
                  Enterprise-Grade AI Text Messaging {" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Built for Reliability
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Callacy combines conversational AI with deep integrations to give you a complete automated text messaging solution that scales with your business.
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
                 AI Text Messaging Tailored{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    to Your Industry
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Every trade business has different needs. Callacy is fully configurable to your workflows, your terminology, and your customers' expectations.
                </p>
              </div>
              <IndustryCards
                items={useCases}
                fadeInUp={fadeInUp}
                staggerContainer={staggerContainer}
              />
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
                AI Text Messaging vs{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Manual SMS Handling
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  The numbers tell a clear story. Here is how Callacy's AI text messaging compares to traditional manual handling on every metric that matters.
                </p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">AI Text Messaging
</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Manual Team SMS
</th>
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
                Callacy integrates natively with the tools your team already uses. No disruption, no data silos, and no manual copying between systems.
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
                   RSwitching to AI Text Messagingg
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
                    AI Text Messaging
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
                  Ready to Stop Missing Texts?
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Every unanswered message is a customer quietly deciding to try someone else. Callacy makes sure that does not happen tonight, this weekend, or any time your team is away from their phones. Set it up in minutes, preview every response before going live, and start capturing leads the same day.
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
        </div></main>

        <PublicFooter />
      </div>
    </>
  );
}
