import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  RefreshCw,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown,
  GraduationCap,
  ScrollText,
  DollarSign,
  ShieldQuestion,
  Scale,
  Car,
  Shield,
  Phone,
  MessageSquare,
  Bot,
  Plug,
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
export default function TrainYourAgentPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Train Your AI Agent on Your Business | Callacy",
    description: "Teach your AI agent your services, FAQs, pricing, and tone. A fully customized front desk that handles every conversation the way you would.",
    canonical: "https://callacy.com/uk/solutions/train-your-agent",
  });

  const painPoints = [
    {
      title: "Generic Scripts, Specific Customers",
      description: "Your business isn't the one down the street, so a generic script was never going to work for both of you. When an agent recites the same lines no matter who's calling, customers notice, and they hang up.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "Stale Answers, Real Consequences",
      description: "Hours change. Prices change. Policies change. An agent still running on information from three months ago doesn't just sound out of touch, it actively misleads the people you're trying to win over.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      title: "No Memory of What Makes You, You",
      description: "The way you greet a caller, the questions you always ask first, how you explain pricing, that's part of your brand. An untrained agent skips all of it and sounds exactly like everyone else's chatbot.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
  ];

  const steps = [
    { num: "01", title: "Tell It About Your Business", desc: "Upload your FAQs, pricing sheets, and service lists, or just talk through how you normally handle calls. The agent picks up on the details that actually matter to your customers.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "It Learns Your Tone", desc: "Formal or casual, brief or detailed, your agent adopts the way your team really talks instead of sounding like a script being read out loud.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "You Test It Like a Customer Would", desc: "Call it. Text it. Throw a few curveballs at it. Catch anything that needs fixing before a real customer ever does.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "It Keeps Getting Sharper", desc: "Every real conversation is a chance to refine an answer, fill a gap, or tighten a response. Your agent gets better the more it works, not worse.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Scripts and Tone of Voice", description: "Give your agent the exact phrases you want it using, and the ones you don't. It greets callers, asks qualifying questions, and wraps up conversations the way your team already does.", icon: ScrollText, gradient: "from-rose-500 to-pink-600" },
    { title: "Services, Pricing, and Availability", description: "Keep your agent current on what you offer, what it costs, and when you're open, so it never quotes the wrong number or books a slot you can't actually honor.", icon: DollarSign, gradient: "from-violet-500 to-purple-600" },
    { title: "Objection Handling", description: "Train it on the pushback and tricky questions your team hears most often, so it has a confident, accurate answer ready instead of stumbling or guessing.", icon: ShieldQuestion, gradient: "from-blue-500 to-indigo-600" },
    { title: "Ongoing Learning From Real Conversations", description: "Review past calls and texts, flag any gaps, and update your agent's knowledge in minutes. No rebuilding from scratch, no waiting on a developer.", icon: RefreshCw, gradient: "from-emerald-500 to-teal-600" },
  ];

  const useCases = [
  {
    title: "Law Firm",
    description:
      "Potential clients calling a law firm are often anxious and just want to be heard, not handled. Train your agent on your practice areas, intake questions, and consultation process, so every caller leaves with a clear next step instead of a vague hold message.",
    gradient: "from-rose-500 to-pink-600",
    icon: Scale,
    slug: "/industries/law-firm",
  },
  {
    title: "Automotive Repair",
    description:
      "A driver calling about a strange noise their car is making wants a straight answer, not a chatbot reading from a manual. Train your agent on your services, typical turnaround times, and the questions customers always ask, so it can book the job instead of just taking a message.",
    gradient: "from-blue-500 to-indigo-600",
    icon: Car,
    slug: "/industries/automotive",
  },
  {
    title: "Insurance",
    description:
      "Insurance callers usually want one of two things, a quote or help with a claim, and they want it without repeating themselves three times. Train your agent on your policies, coverage details, and claims process so it can actually move the conversation forward.",
    gradient: "from-emerald-500 to-teal-600",
    icon: Shield,
    slug: "/industries/insurance",
  },
];

  const comparisonRows = [
    { feature: "Knowledge of Your Business", ai: "Learns your services, pricing, and policies", human: "Relies on pre-built, one-size-fits-all responses" },
    { feature: "Tone of Voice", ai: "Matches how your team actually talks", human: "Sounds the same for every business that uses it" },
    { feature: "Accuracy", ai: "Updated the moment your business changes", human: "Often outdated within weeks" },
    { feature: "Handling Curveballs", ai: "Trained on your real objections and edge cases", human: "Defaults to vague, scripted replies" },
    { feature: "Improvement Over Time", ai: "Gets sharper with every real conversation", human: "Stays static unless manually rebuilt" },
  ];

  const faqs = [
    { question: "How long does it take to train an agent?", answer: "Most businesses have a working agent within a few hours. You can launch with the basics and keep refining it as you go, there's no need to have everything perfect before it goes live." },
    { question: "Do I need any technical skills to train it?", answer: "No. Training happens through plain conversation and simple uploads, not code. If you can explain your business to a new hire, you can train your agent." },
    { question: "Can I update the training after it's live?", answer: "Yes, anytime. Prices change, hours change, and your agent's knowledge should keep up. Updates take effect immediately, with no downtime and no waiting on a developer." },
    { question: "What happens if it doesn't know an answer?", answer: "It tells the caller honestly and either takes a message or transfers to your team, instead of guessing or making something up." },
    { question: "Does training work the same way for calls and texts?", answer: "Yes. Whatever you teach your agent applies across every channel it handles, so answers stay consistent whether a customer calls in or texts in." },
  ];

  const integrations = ["HubSpot", "Salesforce", "Calendly", "Zapier", "GoHighLevel", "Segment"];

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
              <li className="text-foreground">Train Your Agent</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <GraduationCap size={14} />
                  AI Agent Training
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                  Train Your Agent Once. It Sounds Like Your{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Business Every Time
                  </span>{" "}
                  After.
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Most AI agents sound like AI agents. Yours doesn't have to. Feed it your scripts, your pricing, your tone, and the questions your customers actually ask, and it handles every call and text the way your best employee would, minus the coffee breaks.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Live in Under a Day</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> No Code Required</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Edit Anytime</div>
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
                  An AI Agent That Doesn't Know Your Business Is Just a{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Fancy Voicemail
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Off-the-shelf AI sounds confident even when it's wrong, and that's a dangerous combination when a real customer is on the line.</p>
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
                  Four Steps From Blank Agent to{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Brand Voice
                  </span>
                </h2>
                <p className="text-muted-foreground">You don't need a developer or a training manual. Most businesses have their agent fully trained before lunch.</p>
              </div>
              <ProcessSteps steps={steps}/>
            </div>
          </section>

          {/* ─── FEATURES ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-sm font-medium mb-4">
                  What It Learns
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Train Your Agent on the Details That{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Actually Matter
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Not generic small talk. The specifics that decide whether a caller trusts you or hangs up.</p>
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
                  Built for Industries Where Getting It Wrong{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Isn't an Option
                  </span>
                </h2>
                <p className="text-muted-foreground">Some businesses can't afford a vague answer or a misquoted detail. Here's where training your agent pays off the most.</p>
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
                  Trained Agent vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Generic AI
                  </span>
                </h2>
                <p className="text-muted-foreground">The difference shows up the moment a customer asks something specific.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Trained Agent</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Generic AI</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4">Works Alongside the Tools You're Already Using</p>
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
                  What a Trained Agent{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Actually Delivers
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Numbers from businesses that stopped settling for generic AI.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { stat: "96%", label: "Accuracy on Business-Specific Questions", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "< 2 Hours", label: "Average Time to Fully Train an Agent", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "35%", label: "Fewer Calls Escalated to Staff", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "24/7", label: "Consistent Brand Voice, No Exceptions", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-600 dark:text-fuchsia-400 text-sm font-medium mb-4">
                  FAQ
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Common Questions About{" "}
                  <span className="bg-gradient-to-r from-fuchsia-500 to-pink-600 bg-clip-text text-transparent">
                    Training Your Agent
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
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Pair Your Trained Agent With More Callacy Solutions</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {[
    {
      title: "AI Phone Answering",
      href: "/solutions/ai-phone-answering",
      color: "from-rose-500 to-pink-600",
      icon: Phone,
    },
    {
      title: "AI Text Messaging",
      href: "/solutions/ai-text-messaging",
      color: "from-violet-500 to-purple-600",
      icon: MessageSquare,
    },
    {
      title: "AI Custom Agents",
      href: "/solutions/ai-custom-agents",
      color: "from-blue-500 to-cyan-600",
      icon: Bot,
    },
    {
      title: "API Integrations",
      href: "/solutions/api-integrations",
      color: "from-emerald-500 to-teal-600",
      icon: Plug,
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
                  Stop Settling for an Agent That Sounds Like Everyone Else's
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Train your agent on what makes your business different, and let it take the conversation from there.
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
      </div>  </main>

        <PublicFooter />
      </div>
    </>
  );
}