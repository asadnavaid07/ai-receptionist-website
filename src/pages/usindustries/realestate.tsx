import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Check,
  Shield,
  Clock,
  HeadphonesIcon,
  User,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Zap,
  CalendarCheck,
  MessageSquare,
  AlertCircle,
  PhoneIncoming,
  Lock,
  Home,
  TrendingUp,
  Phone,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

export default function RealEstatePage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for Real Estate | Callacy AI",
    description:
      "Callacy keeps your real estate business responsive around the clock, handling buyer inquiries, rental questions, and seller calls so your team stays focused on closing deals.",
    canonical: "https://callacy.com/industries/real-estate",
  });

  const painPoints = [
    {
      icon: Clock,
      title: "After-hours calls go to voicemail",
      description:
        "Home buyers shop on their own schedule: evenings, weekends, holidays. When your office is closed, Callacy is not. Each call gets a live, intelligent response, whether it is a Saturday night showing request or a Monday morning price inquiry.",
    },
    {
      icon: CalendarCheck,
      title: "Scheduling eats up agent time",
      description:
        "Back-and-forth phone tags to book a viewing is time no agent should be spending. Callacy connects directly with your calendar and CRM, locking in property viewings and open house slots without a single human touchpoint.",
    },
    {
      icon: PhoneIncoming,
      title: "Hold times drive buyers to competitors",
      description:
        "Serious buyers do not wait. If they hit a busy tone or a hold queue, they move on to the next listing. Callacy picks up instantly with zero hold time and zero lost leads.",
    },
    {
      icon: MessageSquare,
      title: "The same questions, answered a hundred times a day",
      description:
        "Pricing, square footage, parking, pet policies. Your agents field these questions constantly. Callacy handles it all automatically, so your team is only pulled in when it truly matters.",
    },
    {
      icon: AlertCircle,
      title: "Peak-hour call floods",
      description:
        "A new listing goes live. An open house gets announced. Suddenly, your phones are ringing off the hook. Callacy scales instantly with no dropped calls, no overwhelmed staff, and no leads slipping through the cracks.",
    },
    {
      icon: TrendingUp,
      title: "Hot leads are getting lost in the shuffle",
      description:
        "Not every caller is browsing. Some are ready to make an offer today. Callacy flags urgent buyers and routes them to the right agent immediately so your highest-value leads always get first attention.",
    },
  ];

  const features = [
    {
      icon: Clock,
      title: "24/7 Call Answering",
      description:
        "Buyers, sellers, and tenants can reach your agency any time with no answering machine and no missed opportunities.",
    },
    {
      icon: CalendarCheck,
      title: "Viewing Scheduling",
      description:
        "Callacy functions as your AI appointment booking for property showings, syncing directly with your calendar so nothing gets double-booked or overlooked.",
    },
    {
      icon: User,
      title: "Intelligent Lead Qualification",
      description:
        "Captures buyer budget, move-in timeline, property preferences, and financing status, all before an agent gets involved.",
    },
    {
      icon: TrendingUp,
      title: "Hot Lead Escalation",
      description:
        "Cash buyers and ready-to-close clients get flagged and routed immediately. No serious lead sits in a queue.",
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description:
        "No hold music. No 'please leave a message.' Just a fast, helpful response that keeps buyers engaged.",
    },
    {
      icon: Shield,
      title: "Secure Data Handling",
      description:
        "Enterprise-grade encryption protects every client interaction, listing detail, and transaction record.",
    },
  ];

  const workflowItems = [
    "Property viewing scheduling",
    "New listing inquiries",
    "Rental property questions",
    "Buyer pre-qualification calls",
    "Hot lead detection and routing",
    "Follow-up reminders",
    "Mortgage and financing FAQs",
    "Commission and fee questions",
    "Open house registrations",
    "Tenant maintenance requests",
  ];

  const integrations = [
    { name: "HubSpot", logo: "📊" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "Zocdoc", logo: "📋" },
    { name: "MLS Platforms", logo: "🏠" },
  ];

  const faqs = [
    {
      question: "Can Callacy book viewings directly into our CRM?",
      answer:
        "Yes. Callacy integrates with your existing real estate CRM and calendar tools to automatically schedule property viewings, open house slots, and consultations with no manual entry required.",
    },
    {
      question: "How are urgent buyers and hot leads handled?",
      answer:
        "Callacy listens for buying signals during every call, including urgency, financing readiness, and specific timelines. When it detects a high-intent caller, it flags the lead and routes them to the right agent in real time.",
    },
    {
      question: "Is client information kept secure?",
      answer:
        "Absolutely. Callacy uses enterprise-grade encryption and is built to meet GDPR and HIPAA standards, keeping every client conversation and transaction detail fully protected.",
    },
    {
      question: "How does it handle calls after business hours?",
      answer:
        "The same way it handles calls during the day: immediately and professionally. After-hours callers get a full response, not a voicemail.",
    },
    {
      question: "Can calls be routed to specific agents?",
      answer:
        "Yes. You define routing rules by inquiry type, agent specialty, property type, or location, and Callacy automatically follows them.",
    },
  ];

  return (
    <>

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Real Estate</li>
          </ol>
        </nav>

        {/* ── HERO ── */}
        <section className="relative py-16 bg-white dark:bg-transparent">
          <div className="pointer-events-none absolute inset-0" />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                Real Estate
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 leading-tight">
                AI Receptionist for{" "}
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Real Estate</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                Buyers make decisions fast, and they rarely call twice. Callacy keeps your real estate
                business responsive around the clock, handling buyer inquiries, rental questions, and
                seller calls so your team stays focused on what actually moves the needle: closing deals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-rose-500/30 transition-all hover:scale-105 active:scale-95">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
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
            </motion.div>
          </div>
        </section>

        {/* ── PROBLEM STATEMENT ── */}
        <section className="py-20 bg-gray-50 dark:bg-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-black dark:text-white mb-6">
                Real Estate Calls Are Costing You More Than You Think
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
                The phone is still the fastest path to a deal in real estate. But between showings,
                client meetings, and paperwork, nobody has time to answer every ring. Here is where
                most agencies quietly bleed leads:
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {painPoints.map((card, index) => {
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
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group bg-white dark:bg-white/[0.03] p-7 border border-gray-200 dark:border-white/10 rounded-3xl hover:border-red-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-black dark:text-white">{card.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{card.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── FEATURE 1: ALWAYS AVAILABLE ── */}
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
                  alt="Always available for real estate calls"
                  className="w-full h-72 object-cover rounded-2xl opacity-70"
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>
                      Caller
                    </p>
                    <p className="text-white text-sm font-medium">
                      Is the property on Maple Street still available?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      It is! Would you like to schedule a viewing? I have openings tomorrow at 10 AM or 2 PM. Which works better for you?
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
                  Always Available. Always Professional.
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Sending a caller to voicemail is not just inconvenient; it is also disrespectful. It
                  signals that your agency is not ready. Callacy gives every caller a warm, knowledgeable
                  response from the first ring, whether you are in a showing, on another call, or off for
                  the weekend.
                </p>
                <p className="text-gray-400 text-lg leading-relaxed mt-4">
                  As a reliable answering service for real estate, Callacy handles the front line of your
                  communication so your team can focus on the relationships that lead to signed contracts.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── FEATURE 2: ROUTINE CALLS ── */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Stop Losing Time on Routine Calls
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Winning a client often comes down to who picks up first and what they say next.
                  Callacy's AI phone answering for real estate means callers never hit a dead end.
                  Train your AI receptionist once with your listings, FAQs, and preferred tone, and
                  it handles everything from there.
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
                  alt="Stop losing time on routine calls"
                  className="w-full h-72 object-cover rounded-2xl opacity-70"
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>
                      Caller
                    </p>
                    <p className="text-white text-sm font-medium">
                      What is the rental price for the 2-bedroom on Oak Ave?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      That unit is listed at $2,400/month. Want me to book a showing for you this week?
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── FEATURE 3: TRANSCRIPTION ── */}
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
                  alt="Message summaries that actually make sense"
                  className="w-full h-72 object-cover rounded-2xl opacity-60"
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>
                      Caller
                    </p>
                    <p className="text-white text-sm font-medium">
                      We need to move in by the first of next month. Is that possible?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Understood. I will mark this as time-sensitive and have an agent follow up within the hour to confirm availability.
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
                  Message Summaries That Actually Make Sense
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Listening through voicemails after a long day is nobody's idea of a good time.
                  Callacy captures the key details from every call, including caller name, inquiry type,
                  and urgency level, then sends a clean, readable summary with a full recording attached.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── FEATURES GRID ── */}
        <section className="py-20 bg-white dark:bg-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4">
                Built Around How Real Estate Actually Works
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => {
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
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-black dark:text-white">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{feature.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── COMPARISON TABLE ── */}
        <section className="py-20 bg-gray-50 dark:bg-transparent">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4">
                Callacy vs. a Traditional Reception Team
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
                    "Available 24/7 — answers every inquiry, day or night",
                    "Responds in under 1 second, no hold times ever",
                    "Handles unlimited calls simultaneously during open days",
                    "No sick days, no staff turnover, no missed leads",
                    "Up to 90% less cost than a traditional reception team",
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
                  <h3 className="text-2xl font-bold text-red-700 dark:text-red-400">Traditional Team</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Business hours only — leads go cold after 5 PM",
                    "Hold times frustrate buyers who call multiple agents",
                    "Call volume capped by the number of available staff",
                    "Staff turnover means constant retraining and dropped leads",
                    "High monthly salary, benefits, and overhead costs",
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

        {/* ── HOW IT HANDLES CALLS ── */}
        <section className="py-20 bg-white dark:bg-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4">
                Conversations That Sound Like Your Best Agent
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Natural, context-aware dialogue",
                  body: "Callacy understands real estate language, including square footage, freehold, escrow, closing costs, and HOA fees, so conversations flow naturally without the robotic back-and-forth buyers hate.",
                  color: "text-blue-600",
                },
                {
                  title: "Smart call routing",
                  body: "Buying inquiries go to sales. Rental questions go to leasing. Maintenance requests go to the property manager. Callacy's AI call center for real estate logic automatically routes every call.",
                  color: "text-purple-600",
                },
                {
                  title: "Works with your existing stack",
                  body: "Whether you are running HubSpot, Salesforce, or a custom MLS setup, Callacy connects cleanly. It is a true AI CRM platform for real estate agents, not another tool your team has to manage separately.",
                  color: "text-green-600",
                },
                {
                  title: "Workflow automation that removes the busywork",
                  body: "From follow-up reminders to post-call summaries, Callacy's AI workflow automation for realtors keeps deals moving without anyone falling through the cracks.",
                  color: "text-orange-600",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 p-6 border border-gray-200 dark:border-white/10 rounded-2xl"
                >
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-2 ${item.color}`}>{item.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">{item.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW A CALL BECOMES A DEAL ── */}
        <section className="py-20 bg-gray-50 dark:bg-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4">
                How a Call Becomes a Closed Deal
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  id: 1,
                  title: "Answered on the first ring",
                  description: "Zero hold time. Zero missed leads. A warm, professional greeting the moment the phone rings.",
                },
                {
                  id: 2,
                  title: "Intent understood. Response personalized.",
                  description: "Callacy's conversational AI processes what the caller actually needs, whether it is a viewing request, price inquiry, or rental availability, and responds accordingly in plain English.",
                },
                {
                  id: 3,
                  title: "Action taken immediately",
                  description: "Viewing booked. Lead captured. Call routed. Everything is logged in your CRM before the caller hangs up.",
                },
              ].map((step, index) => {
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
                  <h3 className={`text-xl font-semibold mb-3 ${p.color}`}>{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{step.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── WORKFLOW ITEMS ── */}
        <section className="py-20 bg-white dark:bg-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4">
                What Callacy Handles for Your Agency
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                This is not just AI customer support for real estate. It is a complete front-of-house
                communication layer built for the pace of the property market.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {workflowItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06 }}
                  className="p-4 border border-gray-200 dark:border-white/10 rounded-xl hover:border-red-500/50 transition-colors"
                >
                  <div className="w-2 h-2 bg-red-50 dark:bg-red-900/20 rounded-full mb-3" />
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-100">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PLATFORM CAPABILITIES ── */}
        <section className="py-16 bg-black dark:bg-transparent text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                One Platform. Every Channel. Every Client.
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
                Beyond inbound calls, Callacy supports AI outbound calling for realtors with automated
                follow-ups, lead re-engagement, and appointment reminders sent without your agents
                lifting a finger. Combined with SMS and email touchpoints, it serves as a full AI
                communication platform for realtors, keeping your pipeline warm at every stage.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed mb-4">
                For agencies managing multiple properties or locations, Callacy also works as an AI
                receptionist for property management, handling tenant inquiries, maintenance
                coordination, and lease-related questions across your entire portfolio.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                Need a setup tailored to your team's exact workflow? Callacy's AI custom agents for
                real estate can be trained on your specific listings, scripts, and routing rules so
                every caller gets an experience that feels uniquely yours.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ── INTEGRATIONS ── */}
        <section className="py-20 bg-white dark:bg-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4">
                Integrates With the Tools You Already Use
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((integration, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-white/10 rounded-2xl hover:border-gray-400 transition-colors flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-lg border border-gray-200 dark:border-white/10 flex items-center justify-center text-2xl">
                    {integration.logo}
                  </div>
                  <span className="font-medium text-black dark:text-white">{integration.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-20 bg-gray-50 dark:bg-transparent">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4">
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
                  transition={{ delay: index * 0.08 }}
                  className="border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden bg-white dark:bg-white/[0.03]"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 dark:bg-transparent transition-colors"
                  >
                    <h3 className="text-lg font-medium pr-4 text-black dark:text-white">{faq.question}</h3>
                    <div className="flex-shrink-0">
                      {expandedFaq === index ? (
                        <ChevronUp className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                      )}
                    </div>
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-6">
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FINAL CTA ── */}
        <section className="py-24 bg-red-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Your Next Serious Buyer Is One Call Away
              </h2>
              <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                Make sure someone is there to answer it. Callacy keeps your agency reachable,
                responsive, and ready to convert, around the clock and without the overhead.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-white text-red-600 hover:bg-gray-100 px-10 py-4 text-lg font-bold"
                  >
                    Start Free Trial
                  </Button>
                </a>
              </div>
              <div className="flex flex-wrap justify-center gap-6 text-sm text-red-100">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  <span>GDPR Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  <span>HIPAA Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeadphonesIcon className="w-4 h-4" />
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
