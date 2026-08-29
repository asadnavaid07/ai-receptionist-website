import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  ListChecks, RefreshCw,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown,
  Smile,
  Tag,
  Activity,
  Wind,
  PhoneIncoming,
  Database,
  FileText,
  PhoneCall,
  UserCheck,
  Bot,
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import PublicFooter from "@/components/layout/public-footer";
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
export default function CustomerCRMPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Customer CRM Software | Automate Lead Capture | Callacy AI",
    description: "Callacy AI's customer CRM captures every call, builds contact records automatically, and keeps your pipeline current, follow-up ready, free of manual entry.",
    canonical: "https://callacy.com/uk/solutions/customer-crm",
  });

  const painPoints = [
    {
      title: "The Note You Meant to Write",
      description: "You hang up planning to log the call in five minutes. Then the next call comes in, then a customer walks through the door, and that note never gets written.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "The Detail Only One Person Remembers",
      description: "A customer mentions something important mid-call, a callback time, a specific complaint, a referral source, and it lives in one person's head instead of the CRM. The day they're off, that context is gone.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      title: "The Lead That Cools Off Waiting",
      description: "A contact logged a day late is already a day behind. Whoever follows up is working with outdated information, and the customer has usually moved on to the first caller.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
  ];

  const steps = [
    { num: "01", title: "The Call Comes In", desc: "Whether it's a new lead or a returning customer, Callacy AI is on the line, capturing names, numbers, and context as the conversation unfolds naturally.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "The Conversation Gets Understood", desc: "Intent, urgency, and any specific requests are pulled out as they're said, the same way a sharp receptionist would catch them, just without the risk of forgetting.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "The Contact Card Writes Itself", desc: "By the time you hang up, a complete profile is already sitting in your CRM. No copy-pasting, no re-typing what was just said five minutes ago.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "The Follow-Up Is Already Set", desc: "Tasks, reminders, and pipeline stages move on their own, so the next step is waiting for your team rather than something they have to remember to create.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Live Contact Capture", description: "Records are created the moment a call occurs, while the details are still accurate rather than reconstructed from memory a few hours later.", icon: PhoneIncoming, gradient: "from-rose-500 to-pink-600" },
    { title: "Automatic Lead Tagging", description: "Every contact is sorted by intent and urgency as soon as it comes in, so your team can see at a glance who needs a callback today and who can wait.", icon: Tag, gradient: "from-violet-500 to-purple-600" },
    { title: "Profiles That Stay Current", description: "Each new interaction adds to the same record instead of creating duplicates or scattered notes, so anyone on your team can pick up a conversation with full context.", icon: RefreshCw, gradient: "from-blue-500 to-indigo-600" },
    { title: "Follow-Up That Happens Without Reminders", description: "Tasks and next steps are created and assigned automatically the moment a call ends, so deals keep moving even on your team's busiest days.", icon: ListChecks, gradient: "from-emerald-500 to-teal-600" },
];

  const useCases = [
  {
    title: "Chiropractor",
    description:
      "New patient calls, insurance questions, and appointment requests get logged the moment they come in, so your front desk can stay focused on the patients already in the waiting room.",
    gradient: "from-rose-500 to-pink-600",
    icon: Activity,
    slug: "/industries/chiropractor",
  },
  {
    title: "Dental",
    description:
      "From routine cleaning bookings to an after-hours call about a cracked tooth, every patient inquiry becomes a complete record, so nobody has to ask the same questions twice the next morning.",
    gradient: "from-blue-500 to-indigo-600",
    icon: Smile,
    slug: "/industries/dental",
  },
  {
    title: "HVAC",
    description:
      "A no-heat call at 9pm gets captured the same way a quote request at noon does, so dispatch always knows who's waiting, what the issue is, and how urgent it really is.",
    gradient: "from-emerald-500 to-teal-600",
    icon: Wind,
    slug: "/industries/hvac",
  },
];

  const comparisonRows = [
    { feature: "Record Created", ai: "The moment the call ends", human: "Hours later, if at all" },
    { feature: "Detail Accuracy", ai: "Pulled straight from the conversation", human: "Depends on memory and notes" },
    { feature: "After-Hours Calls", ai: "Logged the same as business hours", human: "Often missed entirely" },
    { feature: "Lead Prioritization", ai: "Tagged automatically by urgency", human: "Sorted manually, when there's time" },
    { feature: "Follow-Up Tasks", ai: "Created and assigned instantly", human: "Set manually, easy to forget" },
    { feature: "Cost Per Contact", ai: "Roughly $0.10 per call", human: "$20 to $35 per hour of staff time" },
  ];

  const faqs = [
    { question: "What does a customer CRM actually do?", answer: "A customer CRM keeps track of every conversation your business has with leads and customers, things like contact details, what was discussed, and where that person sits in your pipeline. Callacy AI builds these records directly from your calls, so the CRM reflects what's actually happening rather than what someone managed to type up later." },
    { question: "Will this work with the CRM I already use?", answer: "Yes. Callacy AI integrates with most major platforms, including HubSpot, Salesforce, and GoHighLevel, and writes contact records directly into your existing pipeline rather than requiring you to switch to a new system." },
    { question: "Is this only worth it for larger businesses?", answer: "Usually the opposite. Smaller teams rarely have someone whose job is just data entry, so they're the ones who feel the gap most when records fall behind. Callacy AI closes that gap automatically, no extra hire needed." },
    { question: "What information does Callacy AI actually capture from a call?", answer: "Names, numbers, the reason for the call, how urgent it is, and any specific requests the caller brings up. All of it is organized into a contact record, so no one needs to take notes during the conversation." },
    { question: "How long does it take to get set up?", answer: "Most businesses are running within a day. Connecting your phone line to your existing CRM is really the only setup involved, and Callacy AI begins building contact records with your very first call." },
  ];

  const integrations = ["HubSpot", "Salesforce", "Zapier", "GoHighLevel", "Calendly", "Segment"];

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
              <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
              <ChevronRight size={12} />
              <li><a href="/solutions" className="hover:text-foreground transition-colors">Solutions</a></li>
              <ChevronRight size={12} />
              <li className="text-foreground">Customer CRM</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Database size={14} />
                  AI-Powered CRM
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                  A Customer CRM That{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Builds Itself From Every Call
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  You talk, Callacy AI listens, and the contact record writes itself. No pausing mid-call to jot down a name, no piecing together details the next morning, no lead sitting half-entered because someone got busy.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> 24/7 Availability</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> CRM Integrations</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> No Setup Fee</div>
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
                  Your CRM Isn't the Problem.{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Getting Information Into It Is.
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Most CRMs are perfectly capable. What lets businesses down is everything that has to happen between a phone call and a finished contact card, and how often that step gets skipped.</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                  How a Phone Call Turns Into a{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Ready-to-Use Contact
                  </span>
                </h2>
                <p className="text-muted-foreground">Nothing about this requires your team to change how they talk to customers. Callacy AI just listens and handles the paperwork in the background.</p>
              </div>
              <ProcessSteps steps={steps}/>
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
                  Everything You Need for a CRM That{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Never Falls Behind
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Each feature here is built around one idea: your CRM should reflect what's actually happening with your customers, not what someone had time to type up.</p>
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
                  Made for the Conversations Your Industry Has{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Every Day
                  </span>
                </h2>
                <p className="text-muted-foreground">A dental front desk and an HVAC dispatcher don't take the same kind of calls. Callacy AI adjusts its questions and tone to match what your business actually needs to capture.</p>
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
                  Callacy AI vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Typing It In Yourself
                  </span>
                </h2>
                <p className="text-muted-foreground">Here's the practical difference between a CRM that builds itself and one that depends on someone finding the time.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Callacy AI</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Typing It In Yourself</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4">Works With the Tools Your Team Already Has Open</p>
              <p className="text-muted-foreground mb-10">Connect directly with the platforms your team already relies on.</p>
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
                  The Numbers{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Speak for Themselves
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">This is what changes for businesses once their CRM stops waiting on someone to find five spare minutes.</p>
              </div>
              <div className="grid sm:grid-cols-4 gap-6">
                {[
                  { stat: "98%", label: "Call Capture Rate", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "<2s", label: "Average Response Time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "38%", label: "More Leads Captured", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "65%", label: "Less Time Spent on Data Entry", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
              <p className="text-center text-sm text-muted-foreground mt-12">
                Trusted by thousands of growing businesses, from legal practices to retailers to trade services.
              </p>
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
          <section className="mx-auto max-w-7xl py-20 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Explore More AI Voice Solutions</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {[
    {
      title: "AI Outbound Calling",
      href: "/solutions/ai-outbound-calling",
      color: "from-rose-500 to-pink-600",
      icon: PhoneCall,
    },
    {
      title: "AI Receptionist",
      href: "/solutions/ai-receptionist",
      color: "from-violet-500 to-purple-600",
      icon: UserCheck,
    },
    {
      title: "Automated Invoicing",
      href: "/solutions/automated-invoicing",
      color: "from-blue-500 to-cyan-600",
      icon: FileText,
    },
    {
      title: "AI Custom Agents",
      href: "/solutions/ai-custom-agents",
      color: "from-emerald-500 to-teal-600",
      icon: Bot,
    },
  ].map((link, i) => {
    const Icon = link.icon;

    return (
      <a
        key={i}
        href={link.href}
        className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-5 shadow-sm hover:shadow-md hover:scale-[1.02] hover:-translate-y-0.5 transition-all duration-300"
      >
        <div
          className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${link.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        />

        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
        />

        <div className="relative flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${link.color} shadow-lg`}
            >
              <Icon className="w-5 h-5 text-white" />
            </div>

            <span className="font-semibold text-slate-900 dark:text-white leading-snug">
              {link.title}
            </span>
          </div>

          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
        </div>
      </a>
    );
  })}
</div>
          </section>

          {/* ─── FINAL CTA ─── */}
          <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-zinc-950 via-black to-zinc-800 px-6 py-24 text-center sm:px-12 sm:py-32">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "40px 40px" }} />
              <div className="relative z-10 mx-auto max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">
                  Let Your Next Call Build the Record For You
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join the businesses using Callacy AI to turn every conversation into a clean, accurate contact, without anyone touching a keyboard.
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
        </div></main>

        <PublicFooter />
      </div>
    </>
  );
}