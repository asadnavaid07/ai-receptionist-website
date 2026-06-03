import { motion } from "framer-motion";
import { Link } from "wouter";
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
  PhoneCall,
  Flag,
  Zap,
  CalendarCheck,
  MessageSquare,
  AlertCircle,
  PhoneIncoming,
  ArrowDown
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

export default function AutomotiveIndustry() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for Auto Repair Shops | Callacy",
    description: "Your technicians are on the floor. Your service advisor is managing the shop. Callacy's AI receptionist answers every call, books every appointment, and handles your front desk 24/7 so no job ever gets missed.",
    canonical: "https://callacy.com/industries/automotive",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Missed after-hours calls",
      description:
        "A customer's check engine light came on late at night. They called your shop, hit voicemail, and booked with whoever picked up next. That was a real repair job and a returning customer your business will not see again."
    },
    {
      icon: Calendar,
      title: "Manual appointment booking",
      description:
        "Your service advisor is balancing walk-ins, repair updates, and a ringing phone. One wrong note, one double-booked slot, and now a customer is standing at your counter with an appointment your system does not show."
    },
    {
      icon: Phone,
      title: "Long hold times",
      description:
        "Callers do not wait on hold to book routine services. When someone is kept waiting too long, they hang up, find another shop, and leave a review about their experience. Long hold times are a slow and steady revenue drain that most shops do not even track."
    },
    {
      icon: FileText,
      title: "Repetitive FAQ overload",
      description:
        "Hours, pricing, services, and walk-in availability. Your staff recites the same answers dozens of times a day. Every minute spent on repetitive questions is a minute taken away from actual shop work that moves cars and generates revenue."
    },
    {
      icon: User,
      title: "Reception overload",
      description:
        "A single front desk person cannot greet a walk-in, answer a ringing phone, process a repair order, and respond to a text message at the same time without something falling through. Overloaded staff make errors, and errors in an auto shop have real costs."
    },
    {
      icon: AlertTriangle,
      title: "Urgent calls missed",
      description:
        "A fleet account manager needs three vehicles cleared before an end-of-week deadline. No one picks up. They contact another shop and build that relationship instead. Missing high-priority calls does not just cost a single job. It costs the account."
    }
  ];

  const howItWorks = [
    {
      id: 1,
      title: "It answers every incoming call",
      description:
        "The moment your shop phone rings, Callacy picks up in your shop's name, instantly and professionally. No hold, no voicemail, and no missed opportunity regardless of the time or how busy your floor is."
    },
    {
      id: 2,
      title: "Understands intent and speaks naturally",
      description:
        "Callacy identifies what the caller needs, whether that is booking an appointment, asking about services, getting a price estimate, or flagging an emergency, and responds with accurate, conversational answers that feel like speaking to a real person."
    },
    {
      id: 3,
      title: "Books, routes, or resolves instantly",
      description:
        "Appointments are confirmed in real time. Urgent calls are escalated to the right person. Messages are transcribed and delivered. Every call ends with a clear completed action, not a callback promise."
    }
  ];

  const automotiveWorkflows = [
    "Appointment booking",
    "Service intake and vehicle capture",
    "Fleet account management calls",
    "After-hours emergency routing",
    "Pricing and estimate FAQs",
    "Walk-in availability inquiries",
    "Repair status update calls",
    "Missed cancellation flow",
    "New customer intake",
    "Multi-location call routing"
  ];

  const integrations = [
    { name: "HubSpot", logo: "📊" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "ServiceTitan", logo: "🔧" },
    { name: "Tekmetric", logo: "🚗" },
    { name: "Mitchell 1", logo: "🛠️" }
  ];

  const faqs = [
    {
      question: "Can Callacy book appointments directly into our system?",
      answer:
        "Yes. Callacy connects to most major shop management platforms through Zapier or a direct API integration. For multi-location shops in markets like Houston, where scheduling volume is high, appointments sync in real time across all locations with no manual entry and no risk of double-booking."
    },
    {
      question: "How are urgent calls handled?",
      answer:
        "Callacy uses live contextual detection to identify urgency based on language and tone. If a caller in Los Angeles is reporting a vehicle that will not start, a safety concern, or a time-critical fleet situation, that call is escalated immediately to the appropriate team member rather than processed through the standard response flow."
    },
    {
      question: "Is customer information secure?",
      answer:
        "Yes. All customer and vehicle data collected during calls is encrypted and managed under enterprise-grade security standards. Every interaction is private, protected, and handled in full compliance with applicable data regulations, regardless of shop size or call volume."
    },
    {
      question: "How does it handle after-hours calls?",
      answer:
        "After-hours calls are handled with the same quality and consistency as calls during business hours. For shops in high-demand markets like Dallas, where customers expect an immediate response at any hour, Callacy ensures no caller reaches a voicemail box or a missed ring, even at midnight on a weekend."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description:
        "No caller reaches a dead end, whether they call at noon or midnight. Every ring gets a real, immediate, intelligent response with no hold time and no voicemail."
    },
    {
      icon: CalendarCheck,
      title: "Appointment Scheduling",
      description:
        "Callacy books directly into your shop management system in real time. No double entries, no manual confirmation calls, no scheduling gaps left open at the end of the day."
    },
    {
      icon: MessageSquare,
      title: "Intelligent Triage",
      description:
        "Standard inquiries are handled automatically. Breakdowns, urgent fleet requests, and same-day emergencies are identified and escalated to the right staff member without delay."
    },
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description:
        "Every customer interaction is processed under enterprise-grade security standards. All data stays private, encrypted, and compliant with relevant regulations."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description:
        "No hold music. No automated phone trees. Every caller is connected to an intelligent, helpful response the instant the call connects."
    },
    {
      icon: AlertCircle,
      title: "Emergency Detection",
      description:
        "Callacy reads urgency in the caller's language in real time. When a situation needs immediate attention, it is escalated right away rather than queued like a routine inquiry."
    }
  ];

  return (
    <>
      <title>AI Receptionist for Auto Repair Shops | Callacy</title>
      <meta name="description" content="Your technicians are on the floor. Your service advisor is managing the shop. Callacy's AI receptionist answers every call, books every appointment, and handles your front desk 24/7 so no job ever gets missed." />
      <link rel="canonical" href="https://callacy.com/industries/automotive" />
      <meta property="og:title" content="AI Receptionist for Auto Repair Shops | Callacy" />
      <meta property="og:description" content="Callacy's AI receptionist answers every call, books every appointment, and handles your front desk 24/7 so no repair job or returning customer ever gets missed." />
      <meta property="og:url" content="https://callacy.com/industries/automotive" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="AI Receptionist for Auto Repair Shops | Callacy" />
      <meta name="twitter:description" content="Callacy's AI receptionist answers every call, books every appointment, and handles your front desk 24/7." />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white">

        {/* Top Hero Section */}
        <section className="py-20 mt-16 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">
                <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">AI Receptionist for Auto Repair Shops</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Your technicians are focused on the vehicles. Your service advisor is managing the floor. And somewhere in the middle of all that, calls are going unanswered, appointments are getting missed, and customers are quietly moving on to a shop that picked up. Callacy's AI receptionist answers every call, books every appointment, and handles your front desk around the clock so your team never has to choose between a customer on the phone and a car on the lift.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-black hover:bg-gray-800 text-white px-8 py-4">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Statistics */}
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">24/7 Availability</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-green-600 font-medium">Never miss a repair booking</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">Latency Under 1 sec</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-yellow-600 font-medium">Instant response on every call</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">HIPAA Compliant</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-green-600 font-medium">Enterprise-grade data security</span>
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 text-sm font-medium mb-4">THE BOTTLENECK</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 mb-8">
                Auto Repair Calls Shouldn't Slow Down Your Team
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Phone lines are the lifeline of any shop, but they are also the biggest source of stress for your front desk when staff are stretched thin, and customers keep calling. Here is what shops deal with every single day.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bottleneckCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-red-500 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-red-500 flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{card.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Showcase 1 */}
        <section className="bg-black text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer calls any time of day" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">I need to get my car in first thing Monday morning, can I book tonight?</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Absolutely! I have 7:30 AM available Monday. What's the make, model, and what's bringing you in?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Answer Calls Any Time of Day</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Picture a caller reaching out late on a Sunday night, needing to get their car in first thing Monday morning. Your AI receptionist picks up on the first ring, asks the right questions, collects their vehicle details and preferred time, and confirms the appointment before they hang up. No voicemail box. No morning pile of callbacks. Just a clean, confirmed booking already in your system before your team arrives.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 2 */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Automate Routine Phone Calls,<br />Capture Critical Information</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Picking up the phone is only the beginning. Callacy listens to every caller, captures the details that matter, and structures that data before your service advisor starts their shift. Vehicle make, model, mileage, service needed, drop-off preference — all organized and ready without a single manual entry. No sticky notes. No gaps in the intake log. Every call becomes a clean record your team can act on immediately.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine phone calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">2019 Toyota Camry, about 74,000 miles, needs an oil change and brake check.</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Got it — 2019 Camry, 74k miles, oil change and brake check. I've logged that and booked you in for Tuesday at 9 AM.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 3 */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Take messages with 99.8% transcription accuracy" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">Can you let the service manager know I need a callback about my truck — it's urgent.</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Noted. I've flagged this as urgent and sent your message directly to the service manager with your callback number.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Take Messages with 99.8%<br />Transcription Accuracy</h2>
                <p className="text-gray-400 text-lg leading-relaxed">When a caller leaves a message, they are trusting your shop to actually receive it. Callacy transcribes every message with near-perfect accuracy, routes it to the right person on your team, and surfaces anything time-sensitive so it gets addressed before it becomes a missed opportunity. No more digging through a voicemail inbox. No more lost numbers. Every message lands exactly where it needs to go, every time.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Business Needs Grid */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">BUILT FOR SHOPS LIKE YOURS</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Shop Needs</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessNeeds.map((need, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl"
                >
                  <div className="w-12 h-12 rounded-lg bg-red-50 dark:bg-red-900/20/10 flex items-center justify-center mb-4">
                    <need.icon className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{need.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">{need.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">SEE THE DIFFERENCE</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">AI Receptionist vs Traditional Reception Team</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-green-50 dark:bg-green-900/20 border-2 border-green-500 rounded-2xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">
                    <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">Callacy AI</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Unlimited, no cap on concurrent calls",
                    "Under 1 second on every call",
                    "24/7 with zero exceptions",
                    "None — no sick days or staff turnover",
                    "Up to 60% reduction in reception costs"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-green-600 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-red-50 dark:bg-red-900/20 border-2 border-red-300 rounded-2xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-400 rounded-full flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">
                    <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Traditional Team</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Limited to however many staff are on shift",
                    "Hold times, busy signals, missed calls",
                    "Restricted to business hours and staffing",
                    "Impacted by absences and resignations",
                    "Ongoing salary, benefits, and training"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                      <span className="text-red-600 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Use Cases + Flowchart */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-4 items-stretch">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">SEE IT IN ACTION</p>
                <h2 className="text-3xl sm:text-5xl font-bold mb-8">
                  <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent">Your AI Receptionist Handles Calls Like Your Best Staff Member</span>
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        <span className="text-blue-600 font-medium">Missed cancellation flow</span>
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">A customer calls to cancel their 10 AM appointment. Callacy takes the cancellation, updates the schedule instantly, and reopens that slot for the next caller looking to get in. Your team handles zero of this interaction.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        <span className="text-purple-600 font-medium">Intelligent routing</span>
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">A caller needs multiple vehicles serviced under a tight timeline. Callacy identifies the scope, captures every relevant detail, and routes the inquiry directly to the right contact at your shop without any manual handoff needed.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        <span className="text-green-600 font-medium">Questions integration</span>
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">A new caller asks about pricing, turnaround time, and whether your shop handles a specific vehicle type. Callacy answers every question accurately and offers to book the appointment before the conversation ends.</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700 h-full flex flex-col justify-center"
              >
                <h3 className="text-xl font-bold text-center mb-8">
                  <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Automated Call Flow</span>
                </h3>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <PhoneIncoming className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2">
                      <span className="text-blue-600 font-medium">Incoming Call</span>
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">A customer, fleet manager, or new caller rings your shop.</p>
                  </div>
                  <div className="flex justify-center">
                    <ArrowDown className="w-6 h-6 text-gray-400" />
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Zap className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2">
                      <span className="text-purple-600 font-medium">AI Logic</span>
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">AI processes intent: booking, service query, emergency, or routing request.</p>
                  </div>
                  <div className="flex justify-center">
                    <ArrowDown className="w-6 h-6 text-gray-400" />
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CalendarCheck className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2">
                      <span className="text-green-600 font-medium">Outcome</span>
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Appointment confirmed, message logged, or call escalated to the right team member.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How Callacy Works */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">How Callacy Works</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {howItWorks.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-900/20 text-white flex items-center justify-center text-2xl font-bold mb-6 mx-auto">
                    {step.id}
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflows Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real Automotive Workflows</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {automotiveWorkflows.map((workflow, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-gray-600 transition-colors"
                >
                  <div className="w-2 h-2 bg-red-50 dark:bg-red-900/20 rounded-full mb-4"></div>
                  <h3 className="font-medium">{workflow}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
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
                Seamless integration with the software your auto repair shop already uses.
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
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-gray-600 transition-colors flex items-center gap-4"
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

        {/* FAQ Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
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
                  className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-100 dark:bg-gray-800 transition-colors"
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

        {/* Final CTA Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">STOP MISSING VALUABLE CALLS</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Stop Missing Valuable Calls
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every missed call at your shop is a missed repair and a missed relationship. Callacy connects every caller with a professional, accurate, and immediate response around the clock. Give your team the support they deserve and your customers the experience that keeps them coming back. No extra headcount. No after-hours gaps. Just a front desk that works as hard as your best staff member, every single day.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4">
                    Start Free Trial
                  </Button>
                </a>
              </div>

              <div className="flex flex-wrap justify-center items-center gap-8 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>GDPR Ready</span>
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
