import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, Calendar, Clock, PhoneForwarded,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown,
  Car,
  Scissors,
  UtensilsCrossed,Phone,
PhoneOutgoing,
UserCheck,
Headphones,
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
export default function AICallTransferPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Smart Live Call Transfers for Business | Callacy",
    description: "Important calls routed to the right person instantly. Callacy transfers live calls based on caller intent so your team only handles what matters.",
    canonical: "https://callacy.com/uk/solutions/live-call-transfers",
  });

  const painPoints = [
    {
      title: "Callers Who Do Not Call Back",
      description: "Research consistently shows that most people who reach voicemail simply hang up and try a competitor. There is no second chance once that moment passes. Every unanswered ring is a closed door.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "Revenue That Disappears After 5 PM",
      description: "The majority of purchase decisions happen outside standard working hours. If your phones go dark when your office closes, you are handing a significant slice of your potential revenue to whoever does pick up.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      title: "Teams Stretched Too Thin",
      description: "Asking your staff to field every inbound call alongside their actual responsibilities is not sustainable. It slows response times, creates errors, and leads to the kind of burnout that drives good people out the door.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
  ];

  const steps = [
    { num: "01", title: "The Call Comes In", desc: "Callacy answers before the second ring. The caller hears a natural, professional voice within seconds. There is no automated menu maze, no wait time, and no impression that they have reached an unmanned line.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "The Conversation Takes Shape", desc: "The AI listens actively, identifies what the caller needs, and responds in a way that fits your business. It handles objections, answers product or service questions, and moves the conversation toward a clear outcome.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "The Right Action Happens", desc: "Based on what the caller needs, the AI either locks in a booking, collects the inquiry details for follow-up, or passes the call through to the right person on your team, complete with context already in hand.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Your CRM Updates Automatically", desc: "The moment the call wraps, everything syncs. Caller details, conversation notes, and booked appointments flow directly into your CRM without anyone lifting a finger.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Natural-Sounding Voice", description: "Callacy uses ultra-low-latency voice technology that callers consistently mistake for a human receptionist. Conversations feel normal, not scripted, and callers stay engaged from start to finish.", icon: Mic2, gradient: "from-rose-500 to-pink-600" },
    { title: "Seamless Appointment Booking", description: "The AI connects directly with your scheduling tools, including Calendly, HubSpot, and custom platforms, to lock in bookings in real time. No confirmation emails, no double-bookings, no gaps in your calendar.", icon: Calendar, gradient: "from-violet-500 to-purple-600" },
    { title: "Always-On Coverage", description: "Full operational capacity every hour of every day. Weekends, holidays, late nights. The system handles the same volume without overtime costs or staffing complications.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Intelligent Call Routing", description: "When a caller needs a real conversation with someone on your team, the AI hands off the call cleanly and in real time, passing along everything it already gathered so your team member steps in with full context, not a cold start.", icon: PhoneForwarded, gradient: "from-emerald-500 to-teal-600" },
  ];

  const useCases = [
  {
    title: "Automotive Repair",
    description:
      "When a vehicle breaks down, customers want help fast. Callacy answers every service call on the first ring, captures the repair details, checks technician availability, and books the appointment right away. Your service writers stay focused on the floor instead of getting pulled away by a ringing phone.",
    gradient: "from-rose-500 to-pink-600",
    icon: Car,
    slug: "/industries/automotive",
  },
  {
    title: "Salons and Spas",
    description:
      "Booking calls come in all day, often when your stylists are mid-appointment. Callacy handles every inquiry, checks your availability in real time, and locks in the booking without interrupting your team. Clients get the responsive experience they expect, and your front desk stops feeling like a bottleneck.",
    gradient: "from-blue-500 to-indigo-600",
    icon: Scissors,
    slug: "/industries/salon-and-spa",
  },
  {
    title: "Restaurants",
    description:
      "Reservations, event inquiries, catering requests, and general questions pile up fast in the hospitality business. Callacy manages that incoming volume, answers common questions about hours and menus, and takes reservations automatically so your staff can stay focused on the guests already in front of them.",
    gradient: "from-emerald-500 to-teal-600",
    icon: UtensilsCrossed,
    slug: "/industries/resturant",
  },
];

  const comparisonRows = [
    { feature: "Response Time", ai: "Instant (1st Ring)", human: "20 to 45 seconds average" },
    { feature: "Operational Cost", ai: "$0.50 per call", human: "$15 to $25 per hour" },
    { feature: "Availability", ai: "24/7/365", human: "Standard business hours only" },
    { feature: "Simultaneous Calls", ai: "1,000+ Concurrent", human: "One call at a time" },
    { feature: "Brand Consistency", ai: "100% Aligned Every Call", human: "Varies by mood and training" },
    { feature: "Call Routing", ai: "Seamless with Full Context", human: "Manual, context often lost" },
    { feature: "CRM Sync", ai: "Real-Time and Automatic", human: "Manual entry, prone to delays" },
  ];

  const faqs = [
    { question: "What exactly happens during a live call transfer?", answer: "When Callacy determines a caller needs to speak with a real person, it does not put them on hold or ask them to call a different number. It connects them directly, in the same call, while simultaneously passing to your team member everything gathered in the conversation so far. No introductions need repeating. No context gets lost." },
    { question: "What does this service typically cost?", answer: "Pricing scales with your call volume so you only pay for what you actually use. Most businesses find the monthly cost comes in well below a single part-time hire, with none of the HR overhead attached. There are no setup fees and no long-term contracts required to get started." },
    { question: "Can this work for a business that only takes a moderate number of calls?", answer: "Yes. The system performs just as well at lower volumes as it does at scale. Whether you are fielding thirty calls a week or three hundred a day, the experience your callers receive stays consistent. Small operations often see the biggest return simply because they stop losing calls they previously had no way to catch." },
    { question: "Will my customers know they are speaking with an AI?", answer: "The voice quality and response style are built to feel conversational rather than mechanical. That said, Callacy can be configured to identify itself as an AI assistant if that aligns with your brand or compliance requirements." },
    { question: "How soon can we have this running?", answer: "Most businesses complete setup and go live the same day they sign up. There is no hardware involved, no technical team required, and the onboarding process is straightforward enough that your first call can be handled by Callacy before the end of your first session." },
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
              <li className="text-foreground">Live Call Transfers</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Phone size={14} />
                  AI Voice Solution
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                  Never Miss an{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Live Call Transfers
                  </span>{" "}
                  Opportunity
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Live call transfers start the moment your phone rings, no delays, no dead ends. Callacy picks up instantly, handles the conversation, and moves every caller toward the right outcome, whether that is a confirmed booking, a quick answer, or a direct connection to your team.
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
                  Every Missed Call Is a Missed{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Revenue Opportunity
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Most businesses do not lose customers through bad service. They lose them because nobody picked them up. Here is what that silence is actually costing you.</p>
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
                <p className="text-muted-foreground">Four steps from the first ring to the finished outcome. No manual effort, no dropped balls.</p>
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
                  Enterprise-Grade{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Call Automation
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">The tools your business needs to handle every call correctly, built to scale without adding headcount.</p>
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
                <p className="text-muted-foreground">Callacy works hardest in the industries where a ringing phone means real money on the table.</p>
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
                  AI Answering vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Human Receptionists
                  </span>
                </h2>
                <p className="text-muted-foreground">A side-by-side look at what you get with Callacy versus a traditional front-desk model.</p>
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

          {/* ─── INTEGRATIONS ─── */}
          <section className="py-20 px-4 sm:px-6 lg:px-8 border-y border-border/50">
            <div className="mx-auto max-w-7xl text-center">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4">Works With Your Existing Stack</p>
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
                  Proven Business Impact Across{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    1,500+ Businesses
                  </span>
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { stat: "99.9%", label: "Call Answer Rate", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "Under 1s", label: "Average Response Time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "42%", label: "Increase in Leads Captured", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "78%", label: "Reduction in Call-Handling Costs", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
      title: "AI Outbound Calling",
      href: "/solutions/ai-outbound-calling",
      color: "from-rose-500 to-pink-600",
      icon: PhoneOutgoing,
    },
    {
      title: "AI Lead Qualification",
      href: "/solutions/ai-lead-qualification",
      color: "from-violet-500 to-purple-600",
      icon: UserCheck,
    },
    {
      title: "AI Call Center",
      href: "/solutions/ai-call-center",
      color: "from-blue-500 to-cyan-600",
      icon: Headphones,
    },
    {
      title: "AI Appointment Scheduling",
      href: "/solutions/ai-appointment-booking",
      color: "from-emerald-500 to-teal-600",
      icon: Calendar,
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
                  Start Handling Every Call the Right Way
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Over 1,500 businesses trust Callacy to answer every inbound call, capture every lead, and fill their calendars without adding a single person to their payroll.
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
       </div> </main>

        <PublicFooter />
      </div>
    </>
  );
}