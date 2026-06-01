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
import PublicFooter from "@/components/layout/public-footer";
import { useParams } from "wouter";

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
export default function AICallCenterPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { slug } = useParams();
  useSEO({
    title: `AI Call Center — Run Your Inbound Line Without the Headcount | Callacy AI`,
    description: "Callacy gives you an AI call center that talks to callers like a real person, qualifies them on the spot, and books appointments straight into your calendar. Awake when you're not, and it never has a bad day.",
    canonical: `https://callacy.com/au/solutions/ai-call-center`,
  });

  const painPoints = [
    { title: "Hold Times Are Quietly Killing Deals", description: "Nobody waits in line anymore. After about sixty seconds, callers hang up and try the next name on the list. That's a sale you already paid to attract, walking out the door.", color: "bg-gradient-to-br from-rose-500 to-pink-600" },
    { title: "The Phone Doesn't Sleep, Your Team Does", description: "Calls come in at 9 PM on Sundays and during public holidays. While your office sits dark, an AI call assistant on a competitor's line is busy locking in the business that should have been yours.", color: "bg-gradient-to-br from-violet-500 to-purple-600" },
    { title: "You Can't Hire Your Way Out of This", description: "Scaling a phone team is slow and painful. Recruiting, training, rosters, sick days, churn. The moment volume spikes, the model breaks, and customers feel it.", color: "bg-gradient-to-br from-orange-500 to-amber-600" },
  ];

  const steps = [
    { num: "01", title: "Someone Calls Your Business", desc: "The AI picks up on the first ring with the greeting you wrote. No menu trees, no 'press 2 for support', no awkward silence.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "A Real Conversation Happens", desc: "Your AI call assistant listens properly, replies the way a good staff member would, and works through the qualifying questions you'd ask if you had the time.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "The Right Thing Gets Done", desc: "Booking, transfer, follow-up note, urgent escalation. Whatever the caller needs, the AI does it based on the rules you set during setup.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Your CRM Stays in Sync", desc: "Names, numbers, transcripts, next steps. Everything lands in your CRM the moment the call ends, ready for your team to pick up without missing a beat.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Voices That Actually Sound Right", description: "Low-latency, naturally toned speech that matches your brand. Callers relax into the conversation rather than asking for a human within the first 10 seconds.", icon: Mic2, gradient: "from-rose-500 to-pink-600" },
    { title: "Booking That Just Works", description: "The AI checks your live calendar mid-conversation, holds the slot, confirms it on the call, and sends the email or SMS before the caller hangs up.", icon: Calendar, gradient: "from-violet-500 to-purple-600" },
    { title: "Open When You're Closed", description: "Late nights, lunch hours, long weekends. The line keeps moving while your team rests, eats, or focuses on the work that actually needs them.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Hand Off Without the Awkward Bit", description: "When a caller needs a person, the AI passes them along with a clean summary already attached. Your team starts the conversation already informed.", icon: PhoneForwarded, gradient: "from-emerald-500 to-teal-600" },
  ];

  const useCases = [
    {
      title: "Real Estate",
      slug: '/au/industries/real-estate',
      description: "Buyer inquiries, inspection bookings, rental questions. The AI qualifies callers, books inspections, and forwards hot leads to the right agent the moment they come in.",
      gradient: "from-rose-500 to-pink-600",
      icon: "🏠"
    },
    {
      title: "Healthcare",
      slug: '/au/industries/healthcare',
      description: "Appointment bookings, repeat script requests, general clinic questions. The AI handles the routine stuff so reception can stay focused on the patients standing in front of them.",
      gradient: "from-blue-500 to-indigo-600",
      icon: "🏥"
    },
    {
      title: "Tradies",
      slug: '/au/industries/tradies',
      description: "Job requests, quote inquiries, callback bookings. The AI takes down the details while you're up a ladder or under a sink, so no job gets missed during a flat-out day.",
      gradient: "from-emerald-500 to-teal-600",
      icon: "🔧"
    },
  ];

  const comparisonRows = [
    { feature: "Response Time", ai: "Instant (first ring)", human: "30 to 90 seconds on average" },
    { feature: "Cost Per Call", ai: "About $0.50", human: "$4 to $8" },
    { feature: "Availability", ai: "24/7/365", human: "Business hours plus overtime" },
    { feature: "Simultaneous Calls", ai: "1,000+ at once", human: "Limited by headcount" },
    { feature: "Brand Consistency", ai: "Same standard, every call", human: "Depends on agent and mood" },
    { feature: "CRM Sync", ai: "Real-time, automatic", human: "Manual, often days late" },
  ];

  const faqs = [
    { question: "What is an AI call center?", answer: "An AI call center is a voice automation system that picks up and runs your inbound calls in natural conversation, the way a well-trained support team would. It greets each caller, determines what they need, answers common questions, qualifies leads, books appointments, and passes the rest to your team. Every call is automatically logged in your CRM, so nothing slips through, and you can actually see what's happening across your phone line." },
    { question: "How much does an AI call center cost?", answer: "Most businesses pay about fifty cents per handled call. No setup fees, no annual contracts, no surprises on the invoice. Compared to a traditional call center charging $4 to $8 per call, the savings start showing up in the first month. Pricing scales with usage, so a solo operator pays solo-operator prices, and a high-volume business pays only for the calls actually handled." },
    { question: "How is this different from other AI call center software companies?", answer: "Most AI call center software companies sell you a platform and leave you to figure out the rest. Callacy is fully managed. The team builds your call flows, plugs your CRM in, tunes the voice to your brand, and gets you live in days. You also get an AI call assistant that holds a real conversation, not a chatbot dressed up as a phone agent." },
    { question: "Can the AI hand calls back to my team?", answer: "Yes, and you stay in control of when. You choose which call types always reach a human, which team member handles each topic, and what counts as urgent. When a handover occurs, the AI passes along a clean summary so your staff doesn't have to ask the caller to repeat themselves. Time-of-day routing, availability rules, and escalation paths are all built in." },
    { question: "How fast can I get this running?", answer: "Most businesses are live within twenty-four to forty-eight hours. You hand over your scripts, your common scenarios, and the integrations you want connected, and the team takes care of the build. No hardware to install, no engineering work on your side. You can port your existing number across or run the AI on a fresh line while you test it alongside your current setup." },
  ];

  const integrations = ["HubSpot", "Salesforce", "Zapier", "GoHighLevel", "Calendly", "Segment"];

  return (
    <>
      <title>AI Call Center — Run Your Inbound Line Without the Headcount | Callacy AI</title>
      <meta name="description" content="Callacy gives you an AI call center that talks to callers like a real person, qualifies them on the spot, and books appointments straight into your calendar. Awake when you're not, and it never has a bad day." />
      <link rel="canonical" href="https://callacy.com/au/solutions/ai-call-center" />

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
              <li><a href="/au/solutions" className="hover:text-foreground transition-colors">Solutions</a></li>
              <ChevronRight size={12} />
              <li className="text-foreground">AI Call Center</li>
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
                  Run Your Inbound Line Like a Full AI Call Center, Without the Headcount
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Picking up every call shouldn't mean blowing out your wages bill. Callacy gives you an AI call center that talks to callers like a real person, qualifies them on the spot, and books appointments straight into your calendar. It's awake when you're not, and it never has a bad day.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                  <a href="#how-it-works" className="rounded-full border border-border px-8 py-4 text-sm font-bold text-foreground transition-all hover:bg-slate-50 dark:hover:bg-slate-800 text-center">
                    See How It Works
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
                  The Real Cost of a Phone Line{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    That Can't Keep Up
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Most businesses don't lose customers because of bad service. They lose them in the quiet moments between rings, voicemails, and "we'll call you back" that never quite happens.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {painPoints.map((p, i) => (
                  <PainCard key={i} title={p.title} description={p.description} color={p.color} delay={i * 0.1} />
                ))}
              </div>
            </div>
          </section>

          {/* ─── HOW IT WORKS ─── */}
          <section id="how-it-works" className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-24">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4">
                  How It Works
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Up and Running in an Afternoon,{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Not a Quarter
                  </span>
                </h2>
                <p className="text-muted-foreground">You don't need a new phone system or an IT project. Callacy slots into the line you already use and starts handling calls the same day.</p>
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
                  Built to Solve the Problems{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Most Tools Ignore
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Plenty of AI call center software companies hand you a dashboard and wish you luck. Callacy ships the whole answer.</p>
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
                  Tuned for the Industries Where{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Phones Pay the Bills
                  </span>
                </h2>
                <p className="text-muted-foreground">Different sectors, different conversations. Callacy adapts to the calls your business actually gets.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {useCases.map((uc, i) => (
                  <Link href={uc.slug} key={i}>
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
                  AI Call Center vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    The Traditional Setup
                  </span>
                </h2>
                <p className="text-muted-foreground">Same job, very different numbers. Here's how an always-on automated line stacks up against running a full phone team.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-slate-800 shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-slate-900/50">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Callacy AI Call Center</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Traditional Call Center</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-10">Plugs straight into the tools your team already uses</p>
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
                  The Difference Shows Up{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Where It Matters
                  </span>
                </h2>
                <p className="text-muted-foreground">Real numbers from businesses already using Callacy as their main inbound line.</p>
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
                  { title: "AI Outbound Calling", href: "/au/solutions/ai-outbound-calling", color: "text-violet-600" },
                  { title: "AI Lead Qualification", href: "/au/solutions/ai-lead-qualification", color: "text-blue-600" },
                  { title: "AI Appointment Scheduling", href: "/au/solutions/ai-appointment-booking", color: "text-emerald-600" },
                  { title: "AI Phone Answering", href: "/au/solutions/ai-phone-answering", color: "text-orange-600" },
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
                  Start Letting Your Phone Line Earn Its Keep
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join more than 1,500 businesses across Australia and beyond using Callacy to answer every call, capture every lead, and book more appointments without adding a single seat to the roster.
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