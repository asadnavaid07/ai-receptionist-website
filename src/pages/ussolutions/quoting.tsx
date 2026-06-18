import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Zap, MessageSquare, Send, RefreshCw,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown,
  Stethoscope,
  Wrench,
  Home,
  Clock,
  Phone,
  Bot,
  BarChart3,
  PhoneCall,
  PhoneOutgoing,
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
export default function AIAutomatedQuotingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Automated Quoting Software | Send Instant Quotes with Callacy",
    description: "Automated quoting that replies to every inquiry in seconds, qualifies the job, and sends an accurate quote without anyone lifting a finger. Win more work, faster.",
    canonical: "https://callacy.com/solutions/automated-quoting",
  });

  const painPoints = [
    {
      title: "The Reply That Comes Too Late",
      description: "A customer messages, hears nothing for a few hours, and books with whoever answered first. Nobody on your team even realizes a job slipped away.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "Nights and Weekends Go Cold",
      description: "People look for quotes outside business hours just as often as during them. If your process only runs nine to five, those leads find somebody else by morning.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      title: "Good Staff Stuck Typing Quotes",
      description: "Every hour spent drafting a quote that might not convert is an hour not spent on paying work. That adds up to real money over a year.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
    {
      title: "A Slow Quote Is the Same as No Quote",
      description: "Most businesses do not lose jobs because their pricing is wrong. They lose them because somebody else got back to the customer first.",
      color: "bg-gradient-to-br from-blue-500 to-cyan-600",
    },
  ];

  const steps = [
    { num: "01", title: "The Request Comes In", desc: "Whether it lands by phone, web form, or chat, the system picks it up the second it arrives. Nothing sits in an inbox waiting to be noticed.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "The Right Questions Get Asked", desc: "The AI works through the details with the customer, the same way an experienced estimator would, so the scope is clear before a price goes anywhere.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "A Quote Goes Out Instantly", desc: "A clear, accurate quote reaches the customer within moments of the inquiry, built on your real pricing rather than a rough guess.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Your CRM Updates Itself", desc: "Customer details, job scope, and outcome automatically populate your CRM, so your team has the full picture without typing a thing.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Quotes in Seconds, Not Hours", description: "Automated quoting responds to every inquiry almost instantly, so customers get an answer while you're still busy with the job in front of you.", icon: Zap, gradient: "from-rose-500 to-pink-600" },
    { title: "Proper Scoping Before Pricing", description: "The system gathers the details that directly affect cost before it quotes anything, so the number your customer sees is one your team can actually deliver.", icon: MessageSquare, gradient: "from-violet-500 to-purple-600" },
    { title: "Coverage That Never Clocks Off", description: "Quotes go out around the clock, weekends and public holidays included, with no overtime, no shift gaps, and no missed coverage during your busiest weeks.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "A Clean Handoff to Your Team", description: "When a job needs a real person, it gets routed to the right team member with full context attached, so nothing has to be repeated or re-explained.", icon: RefreshCw, gradient: "from-emerald-500 to-teal-600" },
    { title: "Instant Quote Delivery", description: "A clear, accurate quote reaches the customer within moments of the inquiry, built on your real pricing rather than a rough guess.", icon: Send, gradient: "from-amber-500 to-orange-600" },
    { title: "CRM Sync, Automatically", description: "Customer details, job scope, and outcome populate your CRM the moment a quote goes out, so nothing needs entering twice.", icon: RefreshCw, gradient: "from-cyan-500 to-blue-600" },
    { title: "Custom Pricing Rules", description: "Trained on your actual pricing, packages, and any rules around minimums, callout fees, or discounts, so every quote reflects how you really price work.", icon: CheckCircle, gradient: "from-fuchsia-500 to-pink-600" },
    { title: "A Real Support Team", description: "When something needs a human touch, you're talking to a real person who actually knows your account.", icon: PhoneCall, gradient: "from-slate-500 to-slate-700" },
  ];

  const useCases = [
  {
    title: "Medical Clinic",
    description:
      "Patients ask about procedure costs and package pricing all day. Automated quoting handles those routine questions instantly, freeing your front desk to focus on the people sitting in front of them.",
    gradient: "from-rose-500 to-pink-600",
    icon: Stethoscope,
    slug: "/industries/medical-clinic",
  },
  {
    title: "Tradies",
    description:
      "Plumbers, electricians, and other tradespeople miss calls because they're elbow-deep in a job. Automated quoting takes the inquiry, gathers the details, and gets a price out before the van even leaves the driveway.",
    gradient: "from-blue-500 to-indigo-600",
    icon: Wrench,
    slug: "/industries/tradies",
  },
  {
    title: "Roofing",
    description:
      "Roofing leads are won by speed, especially after a storm when several crews are chasing the same homeowner. Automated quoting gets pricing in front of the customer while competitors are still listening to voicemail.",
    gradient: "from-emerald-500 to-teal-600",
    icon: Home,
    slug: "/industries/roofing",
  },
];

  const comparisonRows = [
    { feature: "Response Time", ai: "Under 60 seconds", human: "Several hours, sometimes a full day" },
    { feature: "Operating Cost", ai: "A few cents per quote", human: "$20+ per staff hour" },
    { feature: "Availability", ai: "24 hours, every day of the year", human: "Business hours only" },
    { feature: "Volume Capacity", ai: "Hundreds of quotes at once", human: "One quote at a time" },
    { feature: "Quote Consistency", ai: "The same accuracy every time", human: "Depends on who picks it up" },
    { feature: "CRM Sync", ai: "Automatic and instant", human: "Manual entry, prone to gaps" },
  ];

  const faqs = [
    { question: "What exactly is automated quoting?", answer: "It's a system that captures a customer inquiry, works through the job details with them, and sends an accurate quote without anyone on your team touching it. Businesses use it to respond faster than the competition and free up hours of admin time every week." },
    { question: "How much does it cost to run?", answer: "Pricing is based on quote volume, so a small business and a high-volume operation pay very differently. Most teams find the cost is a fraction of what they were spending on staff time and missed jobs." },
    { question: "Will this work for a small or growing business?", answer: "Yes. It's built to scale with you, whether you're sending five quotes a week or five hundred. There's no minimum volume and no long-term contract required to get started." },
    { question: "Can I set my own pricing rules?", answer: "Absolutely. The system is trained on your actual pricing, your packages, and any rules around minimums, callout fees, or discounts, so every quote reflects how you really price work." },
    { question: "How long does setup take?", answer: "Most businesses are live within a day. We load in your pricing structure and common job types, test it against real scenarios, and then switch it on." },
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

        <main className="relative pt-20">
          {/* Breadcrumb */}
          <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <ol className="flex items-center space-x-2 text-xs font-medium text-muted-foreground uppercase tracking-widest">
              <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
              <ChevronRight size={12} />
              <li><a href="/solutions" className="hover:text-foreground transition-colors">Solutions</a></li>
              <ChevronRight size={12} />
              <li className="text-foreground">Automated Quoting</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Phone size={14} />
                  AI Quoting Solution
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                  Win the Job Before Anyone Else Replies, with{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Automated Quoting
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Most jobs go to whoever answers first, not whoever does the best work. Callacy picks up every quote request the moment it lands, asks the questions that actually matter, and sends a price your customer can say yes to, all before your team has even seen the message.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Instant Quote Delivery</div>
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
                  A Slow Quote Is the{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Same as No Quote
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Most businesses do not lose jobs because their pricing is wrong. They lose them because somebody else got back to the customer first.</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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
                  From Inquiry to Quote{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Without a Single Phone Call
                  </span>
                </h2>
                <p className="text-muted-foreground">Get automated quoting live in your business in under a day, trained on your pricing and ready to handle real requests from the start.</p>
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
                  Quoting That Works Whether{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    You're Watching or Not
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Built to run reliably in the background, without needing a technical team to babysit it.</p>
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
                  Built for the Industries{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Where the First Quote Wins
                  </span>
                </h2>
                <p className="text-muted-foreground">Automated quoting adapts to how your industry actually prices and books work.</p>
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
                  Automated Quoting vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Doing It By Hand
                  </span>
                </h2>
                <p className="text-muted-foreground">The practical difference between letting AI handle quoting and relying on a team to get to it eventually.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Automated Quoting</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Manual Process</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4">Works With the Tools Your Team Already Relies On</p>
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
                  What Changes Once{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Quoting Runs Itself
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">These are the kinds of numbers businesses see after handing quoting over to automation.</p>
              </div>
              <div className="grid sm:grid-cols-4 gap-6">
                {[
                  { stat: "97%", label: "Quote Response Rate", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "<60s", label: "Average Quote Delivery Time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "35%", label: "More Jobs Won After Switching", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "60%", label: "Less Time Spent on Quote Admin", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
          <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {[
    {
      title: "AI CRM Platform",
      href: "/solutions/ai-crm-platform",
      color: "from-rose-500 to-pink-600",
      icon: Bot,
    },
    {
      title: "AI Receptionist",
      href: "/solutions/ai-receptionist",
      color: "from-violet-500 to-purple-600",
      icon: BarChart3,
    },
    {
      title: "AI Phone Answering",
      href: "/solutions/ai-phone-answering",
      color: "from-blue-500 to-cyan-600",
      icon: PhoneCall,
    },
    {
      title: "AI Workflow Automation",
      href: "/solutions/ai-workflow-automation",
      color: "from-emerald-500 to-teal-600",
      icon: PhoneOutgoing,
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
            <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-rose-600 via-primary to-orange-500 px-6 py-24 text-center sm:px-12 sm:py-32">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "40px 40px" }} />
              <div className="relative z-10 mx-auto max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">
                  Start Quoting Faster Than the Competition
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join the businesses already using Callacy to answer every inquiry on the spot and win more jobs without adding headcount.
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