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
  ArrowDown
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

export default function ElectricianIndustry() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for Electricians | Callacy",
    description: "If you are an electrician or electrical contractor who stays busy on job sites and keeps missing incoming calls, you are losing high-paying customers every single day. Callacy's AI receptionist answers every call, books every job, and handles your front desk 24/7.",
    canonical: "https://callacy.com/industries/electrician",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Missed after-hours calls",
      description:
        "Homeowners with urgent electrical faults call at night. You miss it and someone else books the job. Every unanswered after-hours call is a paid contract walking straight to your competitor."
    },
    {
      icon: Calendar,
      title: "Manual appointment booking",
      description:
        "Back and forth scheduling wastes hours every week that could go toward billable work on site. Every minute spent chasing bookings is a minute taken away from jobs that actually pay."
    },
    {
      icon: Phone,
      title: "Long callback delays",
      description:
        "By the time you return the call, the customer has already moved on to another contractor. In electrical work, the first company to respond almost always gets the job."
    },
    {
      icon: FileText,
      title: "Repetitive FAQ overload",
      description:
        "Same pricing and availability questions pull you away from the actual work that pays. Your AI receptionist answers these instantly so your time stays on the tools."
    },
    {
      icon: User,
      title: "No front desk support",
      description:
        "Without reception staff, every call lands directly on you even during active site visits. Solo electricians and small crews lose hours every week managing phones instead of jobs."
    },
    {
      icon: AlertTriangle,
      title: "Urgent calls missed",
      description:
        "Electrical emergencies cannot wait. Customers who cannot reach you immediately move on. Missing an urgent call doesn't just lose one job — it loses the relationship."
    }
  ];

  const howItWorks = [
    {
      id: 1,
      title: "It answers every call",
      description:
        "Picks up instantly using your business name, days, nights, weekends and holidays included. No hold, no voicemail, and no missed opportunity regardless of the time or how busy your site is."
    },
    {
      id: 2,
      title: "Understands and books",
      description:
        "Qualifies the lead, collects job details, detects urgency level, and locks the appointment directly into your schedule. All before the caller hangs up."
    },
    {
      id: 3,
      title: "Notifies you instantly",
      description:
        "Full call summary sent to your phone the moment the call ends. Job type, urgency, customer details, and booked slot — all organized and ready for you to action."
    }
  ];

  const electricianWorkflows = [
    "Appointment booking",
    "Job lead qualification",
    "After-hours emergency routing",
    "Pricing and estimate FAQs",
    "Availability inquiries",
    "Commercial upgrade inquiries",
    "Callback request handling",
    "New customer intake",
    "Team routing by job type",
    "Multi-crew call routing"
  ];

  const integrations = [
    { name: "HubSpot", logo: "📊" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "ServiceM8", logo: "🔧" },
    { name: "Jobber", logo: "📋" },
    { name: "Tradify", logo: "🛠️" }
  ];

  const faqs = [
    {
      question: "Can the AI receptionist book appointments directly into my system?",
      answer:
        "Yes. It connects with most scheduling tools and books jobs during the call through a simple intake flow. A confirmation is sent to both you and the customer automatically once the slot is locked in."
    },
    {
      question: "How are urgent electrical calls handled?",
      answer:
        "You configure escalation rules so calls involving live wires, power outages, or safety hazards send an instant SMS alert to your mobile number while the AI keeps the customer informed and calm on the line."
    },
    {
      question: "How does it handle after-hours calls?",
      answer:
        "The AI receptionist works identically at 2 PM and 2 AM. After-hours calls are answered, qualified, and either scheduled or escalated based on your preferences with no drop in quality or professionalism."
    },
    {
      question: "Can calls be routed to specific team members?",
      answer:
        "Yes. Routing rules can be set by job type, location, or crew availability so the right person always receives the right call without you needing to manage it manually throughout the day."
    },
    {
      question: "Do I need to change my existing business phone number?",
      answer:
        "No. You keep your existing number. Customers call the same number they always have and your AI receptionist answers on behalf of your business seamlessly from the very first call."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description:
        "No call goes unanswered no matter the hour or day of the week. Every ring gets a real, immediate, intelligent response with no hold time and no voicemail."
    },
    {
      icon: CalendarCheck,
      title: "Appointment Scheduling",
      description:
        "Jobs booked directly into your calendar during the call itself. No double entries, no manual confirmation calls, no scheduling gaps left open at the end of the day."
    },
    {
      icon: MessageSquare,
      title: "Intelligent Triage",
      description:
        "Urgent jobs flagged instantly so you call the right leads first. Electrical hazards and same-day emergencies are identified and escalated to you without delay."
    },
    {
      icon: Shield,
      title: "Secure Call Handling",
      description:
        "Customer details captured and stored safely on every single call. Every interaction is private, protected, and handled under enterprise-grade security standards."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description:
        "Instant pickup every time. No hold music and no queue at all. Every caller is connected to an intelligent, helpful response the instant the call connects."
    },
    {
      icon: AlertCircle,
      title: "Emergency Detection",
      description:
        "Electrical hazards trigger an instant SMS alert to your mobile. Callacy reads urgency in the caller's language in real time so critical calls are never treated as routine."
    }
  ];

  return (
    <>
      <title>AI Receptionist for Electricians | Callacy</title>
      <meta name="description" content="If you are an electrician or electrical contractor who stays busy on job sites and keeps missing incoming calls, you are losing high-paying customers every single day. Callacy's AI receptionist answers every call, books every job, and handles your front desk 24/7." />
      <link rel="canonical" href="https://callacy.com/industries/electrician" />
      <meta property="og:title" content="AI Receptionist for Electricians | Callacy" />
      <meta property="og:description" content="Callacy's AI receptionist answers every call, books every job, and handles your electrical business front desk 24/7 so no paid contract ever gets missed." />
      <meta property="og:url" content="https://callacy.com/industries/electrician" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="AI Receptionist for Electricians | Callacy" />
      <meta name="twitter:description" content="Callacy's AI receptionist answers every call, books every job, and handles your front desk 24/7." />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white">

        {/* Hero Section */}
        <section className="py-20 mt-16 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">
                <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">Answering Service for Electricians</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                If you are an electrician or electrical contractor who stays busy on job sites and keeps missing incoming calls, you are losing high-paying customers every single day. Every unanswered call is a contract walking straight to your competitor. Callacy's AI receptionist picks up every call, books every job, and runs your front desk around the clock so you never lose another lead to voicemail.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-black hover:bg-gray-800 text-white px-8 py-4">
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Statistics */}
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">24/7</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300"><span className="text-green-600 font-medium">Call coverage, always on</span></p>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">62%</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300"><span className="text-yellow-600 font-medium">Callers who skip voicemail</span></p>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">0</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300"><span className="text-green-600 font-medium">Calls missed, ever</span></p>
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
              <p className="text-red-500 text-sm font-medium mb-4">THE BOTTOM LINE</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 mb-8">
                Electrical Contractor Calls Should Not Slow Down Your Business
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Phone calls are the lifeline of any electrical contracting business and also the biggest source of stress for solo electricians. When your hands are full, every missed call is a paid job going to someone else. Most callers will not leave a voicemail. Here is what electrical contractors deal with every single day.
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
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer calls any time of day" className="w-full h-80 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">Hi, my panel keeps tripping. Can someone come out?</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Of course! I can book a visit for you. Morning or afternoon this week?</p>
                  </div>
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">Tomorrow morning please.</p>
                  </div>
                 
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Answer Calls Any Time of Day</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Your AI receptionist picks up every incoming call within seconds. Days, nights, weekends, and holidays included. It greets callers using your business name, collects their details, and locks the appointment directly into your schedule. Build your call workflow, capture crucial information from every single customer interaction, and never lose another high-value job to an unanswered phone.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 2 */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Automate Routine Phone Calls,Capture Critical Information</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Answering the phone is only the beginning. Your AI receptionist for electricians also qualifies every lead, detects urgency level, logs job type, and sends a full summary straight to your phone after every call. Electrical contractors who use a round-the-clock phone answering service consistently report booking more jobs without adding a single extra staff member. Your business runs at full capacity even when you are heads-down on a rewire.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine phone calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">Caller:James Whitfield</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Request:	Panel inspection, tripping breaker</p>
                  </div>
                   <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">Urgency:	High</p>
                  </div>
                   <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Slot:	Tomorrow 9 AM</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Booked: High Priority  </p>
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
                    <p className="text-white text-sm font-medium">Hi, do you handle commercial panel upgrades in the downtown area?</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-yellow-50 dark:bg-yellow-900/20 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Yes we do. Can I get your name and the property address to get you scheduled?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Take Messages with 99.8%<br />Transcription Accuracy</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Every call is transcribed in real time so you have a complete written record of every customer conversation. No more relying on memory or incomplete voicemails. Search any call, review any inquiry, and follow up with full context every single time. Every message lands exactly where it needs to go, every time.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Business Needs Grid */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">CORE FEATURES</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Electrical Business Needs</h2>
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
                  <div className="w-12 h-12 rounded-lg bg-yellow-50 dark:bg-yellow-900/20/10 flex items-center justify-center mb-4">
                    <need.icon className="w-6 h-6 text-yellow-600" />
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
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">COMPARISON</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">AI Receptionist vs Traditional Reception Team</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">Traditional answering services for electricians rely on human operators working fixed shifts. That means hold times, inconsistency, and coverage gaps. An AI powered call answering solution runs around the clock at a fraction of the cost.</p>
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
                    "Unlimited capacity, no queue ever",
                    "Instant pickup under 3 seconds",
                    "Always available, zero absences",
                    "No training needed, no turnover risk",
                    "Up to 60% cost reduction"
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
                    <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Traditional Reception Team</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Limited to business hours and shift count",
                    "Hold times and busy signals are common",
                    "Coverage gaps due to absences and sick days",
                    "High training time and ongoing salary costs",
                    "Quality drops across different shift changes"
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
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">YOUR AI RECEPTIONIST</p>
                <h2 className="text-3xl sm:text-5xl font-bold mb-8">
                  <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">Your AI Receptionist Handles Calls Like Your Best Staff Member</span>
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        <span className="text-blue-600 font-medium">Instant confirmation flow</span>
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">Every booked job triggers an automatic confirmation to the customer and a summary alert directly to you. No manual follow-up, no missed confirmations, no double-bookings.</p>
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
                      <p className="text-gray-600 dark:text-gray-300">Calls routed by job type, location, or crew availability so the right team member always gets the right call. A commercial job in the downtown area goes to your commercial crew, not your residential team.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        <span className="text-green-600 font-medium">System integration</span>
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">Connects directly with your scheduling and CRM tools so every booked job syncs without manual entry. Your calendar stays accurate. Your team stays informed.</p>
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
                  <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">Automated Call Flow</span>
                </h3>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <PhoneIncoming className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2"><span className="text-blue-600 font-medium">Incoming Call</span></h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">A homeowner, commercial client, or new caller rings your business.</p>
                  </div>
                  <div className="flex justify-center">
                    <ArrowDown className="w-6 h-6 text-gray-400" />
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Zap className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2"><span className="text-purple-600 font-medium">AI Logic</span></h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">AI processes intent: booking, pricing query, emergency, or routing request.</p>
                  </div>
                  <div className="flex justify-center">
                    <ArrowDown className="w-6 h-6 text-gray-400" />
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CalendarCheck className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="font-semibold text-lg mb-2"><span className="text-green-600 font-medium">Outcome</span></h4>
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Job booked, message logged, or call escalated to the right team member.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How Callacy Works */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">HOW IT WORKS</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">How Callacy Works</h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">Getting set up with a round-the-clock phone answering service for your electrical contracting business takes less than 24 hours. No technical knowledge required and no extra hardware needed.</p>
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
                  <div className="w-16 h-16 rounded-full bg-yellow-50 dark:bg-yellow-900/20 text-white flex items-center justify-center text-2xl font-bold mb-6 mx-auto">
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
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real Electrical Contractor Workflows</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {electricianWorkflows.map((workflow, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-gray-600 transition-colors"
                >
                  <div className="w-2 h-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-full mb-4"></div>
                  <p className="font-medium text-gray-800 dark:text-gray-100">{workflow}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Works With Your Existing Tools</h2>
              <p className="text-gray-600 dark:text-gray-300">Callacy connects with the tools your electrical business already uses.</p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {integrations.map((integration, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="text-center p-4 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-gray-400 transition-colors"
                >
                  <div className="text-3xl mb-2">{integration.logo}</div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{integration.name}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 dark:bg-gray-800 transition-colors"
                  >
                    <span className="font-semibold text-lg pr-4">{faq.question}</span>
                    {expandedFaq === index
                      ? <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      : <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />}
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

        {/* Final CTA */}
        <section className="py-20 bg-black text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Stop Missing Valuable Calls
              </h2>
              <p className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto">
                Every missed call is a missed customer and a missed paycheck. With a professional AI answering service handling every inquiry day or night, your electrical contracting business stays responsive, competitive and fully booked.
              </p>
              <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-white dark:bg-gray-900 text-black dark:text-white hover:bg-gray-100 dark:bg-gray-800 px-10 py-4 text-lg font-semibold">
                  Start Free Today
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <div className="flex flex-wrap items-center justify-center gap-6 mt-10 text-sm text-gray-400">
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> Secure Call Handling</span>
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> Encrypted Data</span>
                <span className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> 24/7 Uptime</span>
              </div>
            </motion.div>
          </div>
        </section>

      </div>
      <PublicFooter />
    </>
  );
}
