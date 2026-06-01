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
import { FaTooth,FaPlug } from "react-icons/fa";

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
      title: "Missed calls rarely get a second chance",
      description: "People who reach voicemail simply hang up and call the next business on their list. That is not a missed call. That is a missed sale that went straight to a competitor.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      icon: Clock,
      stat: "After 5 PM, you're dark",
      title: "Your best leads call at inconvenient times: ",
      description: "A homeowner with a burst pipe at 10 PM is not going to wait until morning. Whoever picks up that call gets the job. An ai workflow automation specialist handles that call the moment it comes in.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      icon: Phone,
      stat: "High turnover costs",
      title: "Good staff should not spend their day on repeat questions",
      description: "When your team fields the same calls hour after hour, productivity drops and frustration builds. An ai workflow automation tool handles the routine so your people can focus on the work that actually needs them.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
  ];

  const steps = [
    { num: "01", title: "Call comes in, AI is ready", desc: "No rings ignored, no awkward pause. The caller hears a clear and natural voice within a second of dialing.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "A real conversation takes place", desc: "Callacy listens to what the caller actually says, picks up on context clues, and responds the way a knowledgeable team member would.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "The right thing happens next", desc: "Depending on your setup, Callacy books a slot, takes a message, or transfers the call to the right person with the full context already attached.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Your team wakes up to completed work", desc: "Appointments, lead notes, and call summaries are already in your dashboard. No morning scramble to figure out what came in overnight.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "A voice that sounds like your team", description: "Ultra-low latency responses that feel natural. Callers stay engaged because the conversation flows like a real one.", icon: Mic2, gradient: "from-rose-500 to-pink-600" },
    { title: "Books into calendars you already use", description: "Calendly, HubSpot, GoHighLevel, and more. Callacy schedules directly into your existing setup without any extra steps on your side.", icon: Calendar, gradient: "from-violet-500 to-purple-600" },
    { title: "No shift gaps, no coverage holes", description: "The same quality at 11 PM on a public holiday as at 10 AM on a Monday. Consistent, reliable, and never calling in sick.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Transfers when it needs to", description: "Callacy knows when a call needs a human. It hands over cleanly, with a full summary attached, so your team has everything they need from the first word.", icon: PhoneForwarded, gradient: "from-emerald-500 to-teal-600" },
  ];

const useCases = [
  {
    icon: Building2,
    title: "Roofing companies",
    description:
      "Storm damage rarely happens at a convenient time. When a homeowner needs an inspection after bad weather, Callacy takes the call, gathers the job details, and gets your crew scheduled before you have even seen the inquiry.",
    gradient: "from-rose-500 to-pink-600",
    slug:"/industries/roofing"
  },
  {
    icon: FaPlug,
    title: "Electricians",
    description:
      "Electrical faults do not wait for a convenient time to show up. Callacy fields the call, figures out the urgency, and either dispatches your team or books the next available slot, without pulling you away from a job you are already on.",
    gradient: "from-blue-500 to-indigo-600",
    slug:"/industries/electricians"
  },
  {
    icon: House ,
    title: "Insurance agencies",
    description:
      "Policy questions, quote requests, and claim follow-ups pile up fast. Callacy handles the first conversation, qualifies the caller, and routes them to the right agent so your team spends time closing, not just picking up the phone.",
    gradient: "from-emerald-500 to-teal-600",
    slug:"/industry/insurance"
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
      question: "What does Callacy actually do when a customer calls?",
      answer: "It answers straight away and has a proper conversation with the caller. It works out what they need, gives them accurate information, and either books them in or passes the call to your team. Everything gets logged and sent to your CRM before the call ends.",
    },
    {
      question: "Is there a free AI workflow automation option to try first?",
      answer: "Yes. You can run a free trial against your real call volume with no credit card and no setup fee required. See how it performs on actual calls before you decide anything",
    },
    {
      question: "How is this different from a phone tree or IVR?",
      answer: "Phone trees frustrate people because they are rigid. Callacy holds a two-way conversation, responds to what the caller actually says, and reaches a useful outcome rather than dumping them in a queue.",
    },
    {
      question: "What happens when a call needs a real person?",
      answer: "Callacy recognizes when it is not the right tool for the situation and transfers immediately. Your team gets a full rundown of the conversation so they are up to speed from the first sentence.",
    },
    {
      question: "Which systems does it integrate with?",
      answer: "HubSpot, Salesforce, GoHighLevel, Zapier, Calendly, and Segment are all supported. If something in your stack is not on that list, the team will check it before you go live.",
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
      <title>AI Workflow Automation for Businesses | Callacy</title>
      <meta name="description" content="Ai workflow automation platform that keeps your phones covered when your team is not around. Real conversations, real outcomes, real leads added to your calendar before the morning shift starts." />
      <link rel="canonical" href="https://callacy.com/solutions/ai-workflow-automation" />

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
              <li className="text-foreground">AI Workflow Automation</li>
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
                  Never Miss a Call Your 
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    AI Workflow Automation Platform, Running 24/7
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                 Ai workflow automation platform that keeps your phones covered when your team is not around. Real conversations, real outcomes, real leads added to your calendar before the morning shift starts.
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
                  What Missed Calls Are Actually Costing You{" "}
                  
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Businesses rarely lose customers because of bad service. They lose them because nobody picked up the phone at the right moment.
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
                 What Happens on Every Call from the Moment It Comes In
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                 Setting up our ai workflow automation platform is straightforward. Teams are typically live by the end of the day. Here is what every caller experiences after that.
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
                 Built Around How Your Industry Actually Takes Calls
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Our ai workflow automation platform is configured to match the way your business operates, not retrofitted to a template designed for someone else.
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
               Built Around How Your Industry Actually Takes Calls
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Our ai workflow automation platform is configured to match the way your business operates, not retrofitted to a template designed for someone else.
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
                  AI Workflow Automation vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Human Receptionists
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                 A good receptionist brings real value. But their hours, capacity, and consistency have natural limits. Callacy's ai workflow automation runs without those constraints, day or night, busy or quiet.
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
                Callacy's AI Workflow Automation integrates natively with the tools your team already uses: no disruption, no data silos, and no manual copying between systems.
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
                    Switching to AI Workflow Automation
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
                    AI Workflow Automation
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
                  Your Phones Should Work as Hard as You Do.
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  HubSpot, Salesforce, GoHighLevel, Zapier, Calendly, and Segment are all supported. If something in your stack is not on that list, the team will check it before you go live.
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
