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
import { useParams } from "wouter";

export default function RealEsate() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const { slug } = useParams();

  useSEO({
    title: "AI Receptionist for Law Firms | Callacy AI",
    description: "When a potential client calls your firm after hours and no one answers, they call the next firm on Google. Callacy picks up every call, handles intake, and books consultations so your firm captures every case, around the clock.",
    canonical: "https://callacy.com/industries/law-firms",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Missed after-hours calls",
      description:
        "Most people research lawyers in the evening. When they finally work up the nerve to call and no one answers, that moment is gone. They move on before morning."
    },
    {
      icon: Calendar,
      title: "Manual intake scheduling",
      description:
        "Your paralegal shouldn't be spending half the day playing calendar tag with potential clients. That time has a real dollar value, and it belongs in actual legal work."
    },
    {
      icon: Phone,
      title: "Long hold times",
      description:
        "A client calling in the middle of a crisis doesn't want hold music. They want a human voice, or something close to it. Long waits signal that their case isn't a priority."
    },
    {
      icon: FileText,
      title: "Repetitive FAQ overload",
      description:
        "\"What are your fees?\" \"Do you handle DUIs?\" \"Where are you located?\" Your front desk answers these same questions forty times a week. That's not reception. That's a waste of trained staff."
    },
    {
      icon: User,
      title: "Reception overload",
      description:
        "When one person is managing walk-ins, a ringing phone, and an intake form simultaneously, something gets dropped. Usually, it's the caller."
    },
    {
      icon: AlertTriangle,
      title: "Urgent calls slipping through",
      description:
        "A client calling about a court date moved to tomorrow, or a witness who needs to reach their attorney. Those calls can't go to voicemail. When they do, the consequences go beyond a bad review."
    }
  ];

  const howItWorks = [
    {
      id: 1,
      title: "Your phone rings. Callacy answers.",
      description:
        "Every incoming call is picked up within one ring, day or night. Your callers never reach voicemail, and your staff never has to interrupt what they're doing to answer the phone."
    },
    {
      id: 2,
      title: "It listens, qualifies, and responds.",
      description:
        "Callacy understands why the person is calling, asks the right questions for your practice area, and responds in a natural, professional tone, exactly as a trained receptionist would."
    },
    {
      id: 3,
      title: "Books, routes, or escalates instantly.",
      description:
        "Based on what the caller needs, Callacy either schedules a consultation, connects them to the right person, or flags the call as urgent. Your team gets a full summary with everything they need to follow up."
    }
  ];

  const legalWorkflows = [
    "Consultation scheduling",
    "New case intake",
    "Existing client follow-up",
    "Emergency matter escalation",
    "Practice area routing",
    "Fee and billing FAQs",
    "Court date reminders",
    "Document request handling",
    "After-hours coverage",
    "Referral capture"
  ];

  const integrations = [
    { name: "HubSpot", logo: "📊" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "Clio", logo: "⚖️" },
    { name: "MyCase", logo: "📋" }
  ];

  const faqs = [
    {
      question: "Can Callacy book consultations directly into our system?",
      answer:
        "Yes. Callacy integrates with most legal practice management and calendar tools and handles the full booking process, including scheduling, confirming, and rescheduling, without any staff involvement."
    },
    {
      question: "How are urgent matters handled?",
      answer:
        "Callacy detects urgency in real time. When a caller signals an emergency, whether an active legal situation, a court deadline, or something time-sensitive, the call is immediately escalated to the appropriate contact at your firm."
    },
    {
      question: "Is client information kept confidential?",
      answer:
        "Absolutely. All call data, transcripts, and client details are encrypted and stored in accordance with the security standards law firms are required to meet. Your clients' information is protected at every step."
    },
    {
      question: "What happens when someone calls after hours?",
      answer:
        "The same thing that happens during business hours. Callacy answers, assists the caller, and delivers a complete summary to your team. After-hours callers get a professional experience, not a voicemail box."
    },
    {
      question: "Can calls be routed to specific attorneys or departments?",
      answer:
        "Yes, fully customizable. Routing is set up based on your firm's structure, including practice area, caller type, case urgency, or any other criteria that fit how your team operates."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description:
        "Every call answered, every time. No voicemail, no missed intake, no client left wondering if anyone is there."
    },
    {
      icon: CalendarCheck,
      title: "Consultation Scheduling",
      description:
        "Callacy books directly into your calendar. Confirmations, reminders, and reschedules are handled automatically without your staff in the loop."
    },
    {
      icon: MessageSquare,
      title: "Intelligent Triage",
      description:
        "Not every call is equal. Callacy identifies which callers need immediate attention and gets them to the right person fast."
    },
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description:
        "Every call, every transcript, every piece of client data is handled to the security standard your clients expect from their legal counsel."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description:
        "Callers are greeted in under a second. No hold music, no \"please continue to hold,\" no reason to hang up and try someone else."
    },
    {
      icon: AlertCircle,
      title: "Emergency Detection",
      description:
        "When a caller signals an urgent matter, such as a court date, an arrest, or an active legal emergency, Callacy flags it and escalates it immediately."
    }
  ];

  return (
    <>
      <title>AI Receptionist for Law Firms | Callacy AI</title>
      <meta name="description" content="When a potential client calls your firm after hours and no one answers, they call the next firm on Google. Callacy picks up every call, handles intake, and books consultations so your firm captures every case, around the clock." />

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
                <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">AI Receptionist for Law Firms</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                When a potential client calls your firm after hours, and no one answers, they don't leave a voicemail. They call the next firm on Google. Callacy picks up every call, handles intake, and books consultations so your firm captures every case, around the clock.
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
                  <span className="text-green-600 font-medium">Never miss a potential client</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">0.2s Latency</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-yellow-600 font-medium">Instant response for every caller</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">98% Accuracy</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-green-600 font-medium">Reliable intake capture every time</span>
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Bottleneck Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 text-sm font-medium mb-4">THE REAL PROBLEM</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 mb-8">
                Client Calls Shouldn't Cost You Cases
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Your phones are one of the most important things your firm manages, and one of the most overlooked. Every unanswered ring, every caller put on hold, every voicemail that never gets returned is a client your firm lost before the conversation even started.
              </p>
            </motion.div>

            {/* Problem Cards Grid */}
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

        {/* Feature 1 — Answer Calls Any Time of Day */}
        <section className="bg-black text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer calls any time of day" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">Hi, you've reached [Firm Name]. Are you an existing client, or are you looking to speak with someone about a new matter?</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">I can set up a callback with our intake team. What's the best number and time to reach you?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">ALWAYS ON</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Answer every call, day or night</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Most people looking for a lawyer don't call at 10 AM on a Tuesday. They call after dinner, on weekends, sometimes in the middle of the night when a situation has just gone sideways. Callacy is there every single time: professional, calm, and ready to help. Your firm never misses the call that turns into your next major case.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature 2 — Automate Routine Calls */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">SMART INTAKE</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stop taking notes.<br />Start getting cases.</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Callacy doesn't just answer. It works. It walks each caller through your intake process, asks the right qualifying questions for your practice areas, and logs every detail cleanly before your team ever picks up the phone. Whether you handle personal injury, criminal defense, family law, or estate matters, Callacy knows what to ask and how to ask it.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine phone calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">Can I ask what kind of legal matter you're reaching out about today?</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Got it. We can have someone from our team call you back within the hour. Does that work?</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature 3 — Transcription Accuracy */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="99.8% transcription accuracy" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">I need to speak to someone today. My court date was just moved to tomorrow.</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Understood. I'm flagging this as urgent right now and will have your attorney notified immediately.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">ZERO GUESSWORK</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Every detail, captured exactly as it was said</h2>
                <p className="text-gray-400 text-lg leading-relaxed">No more decoding rushed voicemails or chasing down incomplete intake forms. Every call Callacy handles comes with a clean, accurate transcript: caller name, contact number, nature of the matter, urgency level, delivered directly to your team. You walk into every follow-up already knowing the full picture.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Everything Your Practice Needs */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">FEATURES</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Practice Needs</h2>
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
                  <h3 className="text-2xl font-bold text-green-700">
                    <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">Callacy AI</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Unlimited — handles every call simultaneously",
                    "24/7, including weekends and holidays",
                    "Answers in under 1 second",
                    "Same professional experience, every single call",
                    "Up to 60% less than a full-time receptionist",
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
                  <h3 className="text-2xl font-bold text-red-700">
                    <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Traditional Team</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "One call at a time, limited by headcount",
                    "Business hours only",
                    "Hold times, transfers, missed calls",
                    "Varies by mood, workload, and staffing gaps",
                    "Salary, benefits, training, turnover costs",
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

        {/* Your AI Receptionist — 3 blocks + flowchart */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">INTELLIGENT CALL FLOW</p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-4 items-stretch">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl sm:text-5xl font-bold mb-8">
                  <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent">Your AI Law Firm Receptionist Handles Every Call Like Your Sharpest Team Member</span>
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        <span className="text-blue-600 font-medium">Smooth intake flow</span>
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">From the first hello to a confirmed consultation, Callacy moves callers through your intake process without friction. No transfers, no hold music, no dropped details. The same professional experience on every single call, whether it's 2 PM or 2 AM.</p>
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
                      <p className="text-gray-600 dark:text-gray-300">Billing question? Goes to the right person. Emergency matter? Escalated immediately. New case inquiry for family law? Routed to your intake team. Callacy knows your firm's structure and routes every call accordingly. No caller lands in the wrong place.</p>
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
                      <p className="text-gray-600 dark:text-gray-300">Your CRM, case management platform, and intake forms are automatically updated. Client answers from every call are logged cleanly. No manual entry, no duplicate records, no one asking a client the same questions twice.</p>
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
                    <p className="text-gray-600 dark:text-gray-300 text-sm">A potential or existing client calls your firm.</p>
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
                    <p className="text-gray-600 dark:text-gray-300 text-sm">AI processes intent and determines the right action — intake, routing, or emergency escalation.</p>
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
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Consultation booked, matter logged, or call escalated to the right attorney.</p>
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

        {/* Built for Real Legal Workflows */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">PURPOSE-BUILT</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real Law Firm Workflows</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {legalWorkflows.map((workflow, index) => (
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
                Seamless integration with the software your law firm already uses.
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

        {/* Final CTA */}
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
                Every unanswered call at your law firm is a real person who needed legal help and chose someone else because you weren't there. Callacy makes sure that never happens again. Professional, reliable, and built specifically for law firms, your phones are covered every hour of every day.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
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
