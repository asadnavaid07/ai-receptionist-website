import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Phone,
  ArrowRight,
  Check,
  Shield,
  Clock,
  Calendar,
  HeadphonesIcon,
  FileText,
  User,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Zap,
  CalendarCheck,
  MessageSquare,
  AlertCircle,
  PhoneIncoming,
  ArrowDown,
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

export default function PlumbingPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for Plumbing | Callacy AI",
    description:
      "While you're under a sink or up on a roof, your AI voice receptionist for plumbers picks up every call, books jobs, and handles the routine stuff all on its own.",
    canonical: "https://callacy.com/industries/plumbing",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Missed After-Hours Calls",
      description:
        "Calls that come in after hours go unanswered, and those callers rarely try again. Each missed ring is a booking that went to someone who picked up.",
    },
    {
      icon: Calendar,
      title: "Manual Appointment Booking",
      description:
        "Your team spends hours each week repeating the same scheduling steps. An AI answering service for plumbers handles bookings automatically.",
    },
    {
      icon: Phone,
      title: "Long Hold Times",
      description:
        "Nobody wants to wait on hold. When callers hear silence or hold music for too long, they hang up and often don't come back.",
    },
    {
      icon: FileText,
      title: "Repetitive FAQ Overload",
      description:
        "Your staff answers the same questions all day. Your virtual assistant for plumber contractors handles FAQs automatically, every time.",
    },
    {
      icon: User,
      title: "Reception Overload",
      description:
        "Peak call times flood the front desk. When volume spikes, your one receptionist simply can't keep up — but your AI receptionist scales without limits.",
    },
    {
      icon: AlertTriangle,
      title: "Urgent Calls Missed",
      description:
        "When everything rings the same, emergencies don't get treated differently. Smart AI phone answering for plumbers routes urgent calls instantly.",
    },
  ];

  const howItWorks = [
    {
      id: 1,
      title: "It Answers Every Call",
      description:
        "Your AI voice receptionist for plumbers picks up within 30 seconds, day or night, under your business name.",
    },
    {
      id: 2,
      title: "Understands the Request",
      description:
        "It listens, identifies booking, emergency, FAQ, or human escalation — and responds accordingly.",
    },
    {
      id: 3,
      title: "Books, Routes, or Notifies",
      description:
        "Appointments land in your calendar. Emergencies go to the right tech. Everything else is logged with a full transcript.",
    },
  ];

  const plumbingWorkflows = [
    "Emergency job bookings",
    "Routine service scheduling",
    "Drain and blockage enquiries",
    "Hot water system repairs",
    "Leak detection requests",
    "Quote follow-ups",
    "After-hours emergency routing",
    "Preventative maintenance reminders",
    "Warranty and parts FAQs",
    "Tenant maintenance requests",
  ];

  const integrations = [
    { name: "HubSpot", logo: "📊" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "ServiceM8", logo: "🔧" },
    { name: "Tradify", logo: "📋" },
  ];

  const faqs = [
    {
      question: "Can this book appointments directly into our system?",
      answer:
        "Yes. Your AI answering service for plumbers connects directly with your scheduling platform. Callers can book, reschedule, or cancel in real time, and everything syncs to your calendar automatically with no manual entry needed.",
    },
    {
      question: "How are urgent calls handled?",
      answer:
        "Your AI receptionist for plumbing is trained to recognise urgent language and high-risk situations. When an emergency is detected, it immediately escalates to your on-call technician via call or text rather than taking a message and waiting.",
    },
    {
      question: "Is customer information kept secure?",
      answer:
        "All call data is encrypted in transit and at rest. We comply with relevant data protection standards, and you retain full ownership of every transcript and booking record. No third-party sharing without your consent.",
    },
    {
      question: "How does it handle after-hours calls?",
      answer:
        "After-hours is where an AI voice receptionist for plumbers earns its keep most. It answers, handles bookings and FAQs, and escalates genuine emergencies — so callers always get a response, never a voicemail.",
    },
    {
      question: "Can calls be routed to specific staff members?",
      answer:
        "Yes. You define the routing rules. Calls can go to specific technicians by zone, job type, or time of day. Your virtual assistant for plumber contractors follows your rules, and you can update them anytime.",
    },
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description:
        "Never miss a call — not during a job, not after hours, not on weekends.",
    },
    {
      icon: CalendarCheck,
      title: "Appointment Scheduling",
      description:
        "Callers book, reschedule, or cancel directly. Your calendar updates instantly.",
    },
    {
      icon: MessageSquare,
      title: "Intelligent Triage",
      description:
        "AI identifies urgent calls and routes them to the right person immediately.",
    },
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description:
        "All call data is encrypted and securely stored. Your customers' information stays private.",
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description:
        "No hold music. No voicemail. Every call answered within 30 seconds.",
    },
    {
      icon: AlertCircle,
      title: "Emergency Detection",
      description:
        "Critical situations get flagged and escalated in real time, automatically.",
    },
  ];

  return (
    <>
      

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.3),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Plumbing</li>
          </ol>
        </nav>

        {/* ── HERO ── */}
        <section className="relative py-16 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="pointer-events-none absolute inset-0"  />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                Plumbing
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">
                The AI Receptionist for Plumbing <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                  That Never Drops a Call
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                While you're under a sink or up on a roof, your AI voice
                receptionist for plumbers picks up every call, books jobs, and
                handles the routine stuff all on its own.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a
                  href="https://app.callacy.com/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-rose-500/30 transition-all hover:scale-105 active:scale-95"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Statistics */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-300">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span className="font-medium">HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span className="font-medium">24/7 Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span className="font-medium">Set Up in Minutes</span>
                </div>
              </div>
          </div>
        </section>

        {/* ── PROBLEM ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 dark:text-white text-sm font-medium mb-4">THE REAL PROBLEM</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 dark:text-white mb-8">
                Plumbing Calls Shouldn't Slow Down Your Business
              </h1>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bottleneckCards.map((card, index) => {
                const gradients = [
                  "from-rose-500 to-pink-600",
                  "from-violet-500 to-purple-600",
                  "from-orange-500 to-amber-600",
                  "from-blue-500 to-indigo-600",
                  "from-emerald-500 to-teal-600",
                  "from-red-500 to-rose-600",
                ];
                const grad = gradients[index % gradients.length];
                return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-white dark:bg-white/[0.03] p-7 border border-gray-200 dark:border-white/10 rounded-3xl hover:border-red-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{card.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── DARK FEATURE 1 ── */}
        <section className="bg-black dark:bg-transparent text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative rounded-2xl overflow-hidden"
              >
                <img
                  src="/USIndustriesFeatures/answer-calls-anytime.webp"
                  alt="Answer calls any time of day"
                  className="w-full h-72 object-cover rounded-2xl opacity-70"
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>
                      Caller
                    </p>
                    <p className="text-white text-sm font-medium">
                      I have a burst pipe — is someone available tonight?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Absolutely. I can arrange an emergency call-out for tonight. Can I confirm your address?
                    </p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Answer Calls Any Time of Day
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Build a queue-free call experience for every customer. With
                  your AI voice receptionist for plumbers, you're available
                  24/7 — not just during the hours your office is open.
                  Customers don't wait on hold. Questions get answered on the spot.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── DARK FEATURE 2 ── */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Automate Routine Phone Calls,<br />Capture Critical Information
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Answering the phone is one of the most time-consuming and
                  repetitive tasks your team does. Your AI receptionist for
                  plumbing handles FAQs, appointment confirmations, and common
                  queries automatically so your staff can focus on work that
                  actually needs a human.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative rounded-2xl overflow-hidden"
              >
                <img
                  src="/USIndustriesFeatures/automate-routine-calls.webp"
                  alt="Automate routine phone calls"
                  className="w-full h-72 object-cover rounded-2xl opacity-70"
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>
                      Caller
                    </p>
                    <p className="text-white text-sm font-medium">
                      How much does it cost to clear a blocked drain?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Our standard drain clearing starts at $120. Would you like to book a technician this week?
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── DARK FEATURE 3 ── */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative rounded-2xl overflow-hidden"
              >
                <img
                  src="/USIndustriesFeatures/transcription-accuracy.webp"
                  alt="Take messages with 99.8% transcription accuracy"
                  className="w-full h-72 object-cover rounded-2xl opacity-60"
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>
                      Caller
                    </p>
                    <p className="text-white text-sm font-medium">
                      I need someone to fix my hot water system urgently.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Understood. I'm marking this as urgent and routing it to your nearest available technician right now.
                    </p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Take Messages With 99.8%<br />Transcription Accuracy
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Nobody wants to spend time after a long day listening to voicemails.
                  Our AI receptionist asks the right questions, takes notes, and sends
                  you an easy-to-read summary with a full recording for every call.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── BUSINESS NEEDS ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Everything Your Plumbing Business Needs
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessNeeds.map((need, index) => {
                const gradients = [
                  "from-rose-500 to-pink-600",
                  "from-violet-500 to-purple-600",
                  "from-blue-500 to-indigo-600",
                  "from-emerald-500 to-teal-600",
                  "from-orange-500 to-amber-600",
                  "from-cyan-500 to-blue-600",
                ];
                const grad = gradients[index % gradients.length];
                return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-white dark:bg-white/[0.03] p-7 border border-gray-200 dark:border-white/10 rounded-3xl hover:border-red-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <need.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{need.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{need.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── COMPARISON ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
                  AI Receptionist vs Traditional Reception Team
                </span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-green-50 dark:bg-emerald-950/20 border-2 border-green-500 dark:border-emerald-500/40 rounded-3xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-green-500 dark:hover:border-emerald-400/70"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-700 dark:text-emerald-400">Callacy AI</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Available 24/7 including weekends — always on",
                    "Handles unlimited simultaneous calls — no limit",
                    "Books appointments automatically — instant booking",
                    "Emergency detection and routing — smart triage built in",
                    "Full call transcripts — every call, automatically",
                    "Flat, predictable monthly rate",
                    "No sick days and no-shows — never an issue",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-green-800 dark:text-emerald-300 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-red-50 dark:bg-red-950/20 border-2 border-red-300 dark:border-red-500/40 rounded-3xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-red-400 dark:hover:border-red-400/70"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg shadow-red-500/30">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-red-700 dark:text-red-400">Traditional Reception</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Business hours only",
                    "One call at a time",
                    "Manual entry required",
                    "Depends on the person",
                    "Manual notes (if at all)",
                    "Salary + benefits + cover",
                    "Your problem to solve",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span className="text-red-800 dark:text-red-300 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── CALL HANDLING ── */}
        <section className="py-14 bg-white dark:bg-[#050000] text-black dark:text-white">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-10 items-start">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-7">
          <span className="text-black dark:text-white">
            Your AI Receptionist for Plumbing Handles Calls Like Your Best Staff Member
          </span>
        </h2>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 bg-red-600 dark:bg-red-500/15 dark:border dark:border-red-500/30 rounded-full flex items-center justify-center flex-shrink-0 mt-1 dark:shadow-[0_0_18px_rgba(239,68,68,0.22)]">
              <Check className="w-4 h-4 text-white dark:text-red-300" />
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2 text-red-600 dark:text-red-300">
                Natural conversation flow
              </h3>

              <p className="text-gray-600 dark:text-white/70 leading-relaxed">
                Callers talk naturally, without confusing menus or robotic
                prompts. Your AI voice receptionist for plumbers understands
                plumbing terms, urgency, and context on the spot.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 bg-red-600 dark:bg-red-500/15 dark:border dark:border-red-500/30 rounded-full flex items-center justify-center flex-shrink-0 mt-1 dark:shadow-[0_0_18px_rgba(239,68,68,0.22)]">
              <Check className="w-4 h-4 text-white dark:text-red-300" />
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2 text-red-600 dark:text-red-300">
                Intelligent routing
              </h3>

              <p className="text-gray-600 dark:text-white/70 leading-relaxed">
                Calls are automatically directed to the right technician, job
                type, or department based on what the caller actually needs —
                not just which button they pressed.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 bg-red-600 dark:bg-red-500/15 dark:border dark:border-red-500/30 rounded-full flex items-center justify-center flex-shrink-0 mt-1 dark:shadow-[0_0_18px_rgba(239,68,68,0.22)]">
              <Check className="w-4 h-4 text-white dark:text-red-300" />
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2 text-red-600 dark:text-red-300">
                Seamless integration
              </h3>

              <p className="text-gray-600 dark:text-white/70 leading-relaxed">
                Connects directly with your existing scheduling and job
                management software, so every booking and message lands exactly
                where it should with nothing falling through the cracks.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative rounded-2xl p-5 border border-gray-200 bg-gray-50 dark:border-red-500/15 dark:bg-[#120404] dark:shadow-[0_0_45px_rgba(220,38,38,0.08)] overflow-hidden h-full flex flex-col justify-center"
      >
        <div className="absolute inset-0 hidden dark:block bg-[radial-gradient(circle_at_top,rgba(239,68,68,0.12),transparent_45%)]" />

        <div className="relative z-10">
          <h3 className="text-lg font-bold text-center text-black dark:text-white mb-5">
            Automated Call Flow
          </h3>

          <div className="space-y-3">
            <div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 border border-red-500/20 bg-red-500/10 text-red-300 shadow-[0_0_20px_rgba(239,68,68,0.12)]">
                  <PhoneIncoming className="w-5 h-5" strokeWidth={1.8} />
                </div>

                <h4 className="text-base font-semibold text-black dark:text-white mb-1">
                  Incoming Call
                </h4>

                <p className="text-xs text-gray-600 dark:text-white/65 leading-relaxed max-w-xs mx-auto">
                  Customer dials your plumbing business number.
                </p>
              </div>

              <div className="flex justify-center my-2">
                <div className="w-px h-5 bg-gradient-to-b from-red-500/40 to-transparent" />
              </div>
            </div>

            <div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 border border-red-500/20 bg-red-500/10 text-red-300 shadow-[0_0_20px_rgba(239,68,68,0.12)]">
                  <Zap className="w-5 h-5" strokeWidth={1.8} />
                </div>

                <h4 className="text-base font-semibold text-black dark:text-white mb-1">
                  AI Logic
                </h4>

                <p className="text-xs text-gray-600 dark:text-white/65 leading-relaxed max-w-xs mx-auto">
                  The AI listens, understands intent, and decides the right
                  action — booking, routing, or escalation.
                </p>
              </div>

              <div className="flex justify-center my-2">
                <div className="w-px h-5 bg-gradient-to-b from-red-500/40 to-transparent" />
              </div>
            </div>

            <div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 border border-red-500/20 bg-red-500/10 text-red-300 shadow-[0_0_20px_rgba(239,68,68,0.12)]">
                  <CalendarCheck className="w-5 h-5" strokeWidth={1.8} />
                </div>

                <h4 className="text-base font-semibold text-black dark:text-white mb-1">
                  Outcome
                </h4>

                <p className="text-xs text-gray-600 dark:text-white/65 leading-relaxed max-w-xs mx-auto">
                  An appointment is booked, a message is taken, or the call is
                  routed to the right staff member or technician.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
</section>

        {/* ── HOW CALLACY WORKS ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                How It Works: 3 Simple Steps
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {howItWorks.map((step, index) => {
                const palette = [
                  { color: "text-rose-600 dark:text-rose-400",    bg: "bg-rose-50 dark:bg-rose-950/30",    border: "border-rose-200 dark:border-rose-900",    glow: "group-hover:shadow-rose-500/30" },
                  { color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-950/30", border: "border-violet-200 dark:border-violet-900", glow: "group-hover:shadow-violet-500/30" },
                  { color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-950/30", border: "border-emerald-200 dark:border-emerald-900", glow: "group-hover:shadow-emerald-500/30" },
                  { color: "text-blue-600 dark:text-blue-400",     bg: "bg-blue-50 dark:bg-blue-950/30",     border: "border-blue-200 dark:border-blue-900",     glow: "group-hover:shadow-blue-500/30" },
                ];
                const p = palette[index % palette.length];
                return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="text-center group"
                >
                  <div className={`w-16 h-16 rounded-full ${p.bg} border ${p.border} flex items-center justify-center text-xl font-mono font-bold ${p.color} mb-6 mx-auto shadow-md ${p.glow} group-hover:shadow-lg group-hover:scale-105 transition-all duration-300`}>
                    {String(step.id).padStart(2, "0")}
                  </div>
                  <h3 className={`text-xl font-semibold mb-4 ${p.color}`}>{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── WORKFLOWS ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Built for Real Plumbing Workflows
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {plumbingWorkflows.map((workflow, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-white/10 rounded-2xl hover:border-gray-600 transition-colors"
                >
                  <div className="w-2 h-2 bg-red-50 dark:bg-red-900/20 rounded-full mb-4" />
                  <h3 className="font-medium">{workflow}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INTEGRATIONS ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Works With Your Existing Tools
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Seamless integration with the software your plumbing business already uses.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((integration, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-white/10 rounded-2xl hover:border-gray-600 transition-colors flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-lg border border-gray-700 flex items-center justify-center text-2xl">
                    {integration.logo}
                  </div>
                  <span className="font-medium">{integration.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 dark:bg-transparent transition-colors"
                  >
                    <h3 className="text-lg font-medium pr-4">{faq.question}</h3>
                    <div className="flex-shrink-0">
                      {expandedFaq === index ? (
                        <ChevronUp className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      )}
                    </div>
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-6">
                      <p className="text-gray-600 dark:text-gray-300">{faq.answer}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Stop Missing Valuable Calls
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every missed call is a missed booking and a missed opportunity. With
                your AI receptionist for plumbing, you're responsive around the clock.
                Give your team the support they deserve and your customers the
                experience they expect.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a
                  href="https://app.callacy.com/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4"
                  >
                    Start Free Trial
                  </Button>
                </a>
              </div>
              <div className="flex flex-wrap justify-center items-center gap-8 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>GDPR Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span>HIPAA Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeadphonesIcon className="w-4 h-4 text-purple-500" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <PublicFooter />
      </div>
    </>
  );
}
