import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  PhoneIncoming, MessageSquare, CalendarCheck2, RefreshCcw,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown,
  Car,
  ShieldCheck,
  Wrench,
  Phone,
  Headphones,
  Target,
  PhoneOutgoing,
  CalendarClock,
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
export default function AIJobsManagerPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Jobs Manager: Answer Every Call, Book Every Job | Callacy",
    description: "Customers don't email when something breaks, they call. Jobs Manager answers instantly, figures out what they need, and gets the job booked before they ever consider dialing a competitor.",
    canonical: "https://callacy.com/uk/solutions/jobs-manager",
  });

  const painPoints = [
    {
      title: "Calls That Hit During Your Busiest Hours",
      description: "The phone tends to ring loudest exactly when your team has the least time to answer it.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "After Hours Calls That Go Nowhere",
      description: "A good share of your leads call outside business hours and never get a callback in time to matter.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      title: "Your Best People Pulled Off the Job to Answer Phones",
      description: "Every minute spent on the phone is a minute not spent finishing the job already in front of them.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
    {
      title: "A Different Experience With Every Call",
      description: "Whoever happens to pick up gives a different answer, in a different tone, with different information.",
      color: "bg-gradient-to-br from-blue-500 to-cyan-600",
    },
  ];

  const steps = [
    { num: "01", title: "The Call Connects Right Away", desc: "Every inbound call is answered on the first ring. No hold music, no waiting, no chance for the caller to hang up and try somewhere else.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "A Real Conversation, Not a Script", desc: "Jobs Manager asks the right questions and works out exactly what the caller needs, whether that's a brake inspection, a claims inquiry, or an emergency plumbing call.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "The Job Gets Booked", desc: "Once the details are confirmed, the appointment goes straight into your calendar, or the lead is logged with full notes so your team can follow up.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Everything Updates Automatically", desc: "The call summary, the booking, and every detail collected sync to your CRM the moment the call ends, so your team never has to ask what happened.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Sounds Like Someone Who Works There", description: "The voice is natural and conversational, not scripted. Most callers never realize they're talking to an AI. What they notice is that someone answered, listened, and helped them right away.", icon: MessageSquare, gradient: "from-rose-500 to-pink-600" },
    { title: "Books Jobs While Your Team Stays Hands-On", description: "Whether a technician is under a hood or out on a service call, Jobs Manager checks live availability and locks in bookings that fit straight into the existing schedule.", icon: CalendarCheck2, gradient: "from-violet-500 to-purple-600" },
    { title: "On the Clock Around the Clock", description: "Nights, weekends, holidays. Jobs Manager answers every time the phone rings, capturing the calls that used to go straight to voicemail.", icon: PhoneIncoming, gradient: "from-blue-500 to-indigo-600" },
    { title: "Hands Off Calls to a Real Person When It Matters", description: "If a caller needs something only a human can handle, the call routes over instantly, along with full context, so nobody has to repeat themselves.", icon: RefreshCcw, gradient: "from-emerald-500 to-teal-600" },
  ];

  const useCases = [
  {
    title: "Automotive Repair",
    description:
      "A car won't start, a check engine light comes on, a customer wants a quote on brake work. Jobs Manager answers the call, works out what the vehicle needs, and books the appointment around your bay availability, while your techs stay focused on the cars already on the lift.",
    gradient: "from-rose-500 to-pink-600",
    icon: Car,
    slug: "/industries/automotive",
  },
  {
    title: "Insurance",
    description:
      "A customer calling about a claim doesn't want to wait. Jobs Manager answers immediately, gathers the details of the incident, and either schedules the inspection or routes the call to the right adjuster, so a claim never sits untouched just because the line was busy.",
    gradient: "from-blue-500 to-indigo-600",
    icon: ShieldCheck,
    slug: "/industries/insurance",
  },
  {
    title: "Plumbing",
    description:
      "Burst pipes and backed-up drains don't wait for business hours. Jobs Manager answers every emergency call, captures the address and the issue, and gets the job on the schedule, even at two in the morning when nobody's at the office to pick up.",
    gradient: "from-emerald-500 to-teal-600",
    icon: Wrench,
    slug: "/industries/plumbing",
  },
];

  const comparisonRows = [
    { feature: "Call Response", ai: "Picked up within one ring", human: "20 to 40 seconds on average" },
    { feature: "Cost Per Call", ai: "A fraction of a dollar", human: "$15 to $25 an hour, regardless of volume" },
    { feature: "Hours Covered", ai: "24 hours a day, every day", human: "Business hours only" },
    { feature: "Calls at Once", ai: "Handles hundreds simultaneously", human: "One call at a time" },
    { feature: "Consistency", ai: "Same quality on every call", human: "Varies by person and mood" },
    { feature: "CRM Updates", ai: "Logged instantly", human: "Entered manually, often after the fact" },
  ];

  const faqs = [
    { question: "What does Jobs Manager actually do?", answer: "It answers every inbound call for your business, has a real conversation with the caller to understand what they need, and either books the job directly or logs the lead with full details for your team to follow up on. Think of it as a front desk person who's always available and never misses a call." },
    { question: "How is this different from a regular answering service?", answer: "A typical answering service takes a message and passes it along. Jobs Manager actually qualifies the caller, checks your real schedule, and books the appointment on the spot, so the job is already on your calendar by the time the call ends." },
    { question: "Will this work for an auto shop, an insurance office, or a plumbing company?", answer: "Yes. Jobs Manager is built around the kinds of calls these businesses get most: service inquiries, claims questions, and emergency dispatch requests. It's already set up to handle the conversations your team has every day." },
    { question: "Does it only handle scheduling, or can it answer questions too?", answer: "Both. It can answer common questions about your services, pricing, and availability, and it can book the appointment directly once the caller is ready." },
    { question: "What happens if someone needs to talk to a real person?", answer: "The call transfers over immediately, along with a summary of everything discussed, so your team has full context, and the caller never has to repeat themselves." },
    { question: "How long does it take to get set up?", answer: "Most businesses live within a couple of days. Setup involves connecting your calendar and CRM, after which Jobs Manager starts answering calls right away." },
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
              <li className="text-foreground">Jobs Manager</li>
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
                  Never Lose a Job to an{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Unanswered Call
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Customers don't email when something breaks; they call. Jobs Manager answers instantly, figures out what they need, and gets the job booked before they ever consider dialing a competitor.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Answers Every Call</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Syncs With Your CRM</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> No Setup Fees</div>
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
                  A Missed Call Is a Job{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    You'll Never Get Back
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">A missed call doesn't mean a customer waits. It means they call the next business on the list. For plumbers, auto shops, and insurance teams already stretched thin, that's a job lost over something as small as a busy signal.</p>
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
                  How Jobs Manager Handles{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Every Call
                  </span>
                </h2>
                <p className="text-muted-foreground">It isn't a call center, and it isn't voicemail. It's built to do what a great front desk person would do, just faster and without ever needing a day off.</p>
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
                  What Jobs Manager Brings to{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Your Front Desk
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Built for the way service businesses actually operate: fast-moving, hands-on, and rarely sitting still long enough to answer a phone.</p>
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
                  Built for Businesses That Run{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    on the Phone Ringing
                  </span>
                </h2>
                <p className="text-muted-foreground">Jobs Manager is already handling calls for businesses across these three industries. Here's how it fits each one.</p>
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
                  Jobs Manager vs. a{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Traditional Front Desk
                  </span>
                </h2>
                <p className="text-muted-foreground">Here's how an always-on AI Jobs Manager stacks up against staffing the phones the traditional way.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Jobs Manager</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Traditional Receptionist</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4">Plug Directly Into the Tools Your Team Already Uses</p>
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
                  What Businesses See After{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Switching
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">These numbers come from real businesses tracking their results in the first few months after bringing on Jobs Manager.</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { stat: "98.4%", label: "Call Answer Rate", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "Under 3s", label: "Average Pickup Time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "60%", label: "Less Time Spent on the Phone by Staff", color: "text-blue-500", bg: "bg-blue-500/10" },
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
                  Questions Worth Asking{" "}
                  <span className="bg-gradient-to-r from-fuchsia-500 to-pink-600 bg-clip-text text-transparent">
                    Before You Start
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
      title: "AI Customer Support",
      href: "/solutions/ai-customer-support",
      color: "from-rose-500 to-pink-600",
      icon: Headphones,
    },
    {
      title: "AI Lead Qualification",
      href: "/solutions/ai-lead-qualification",
      color: "from-violet-500 to-purple-600",
      icon: Target,
    },
    {
      title: "Customer CRM",
      href: "/solutions/customer-crm",
      color: "from-blue-500 to-cyan-600",
      icon: PhoneOutgoing,
    },
    {
      title: "AI Appointment Booking",
      href: "/solutions/ai-appointment-booking",
      color: "from-emerald-500 to-teal-600",
      icon: CalendarClock,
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
                  Answer Every Call. Book Every Job. Without Hiring More Staff.
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Businesses across automotive repair, insurance, and plumbing are already using Jobs Manager to capture leads they used to lose, fill their schedules faster, and take pressure off their teams. Setup takes a couple of days, and there's no long-term contract.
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