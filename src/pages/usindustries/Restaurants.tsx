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
    title: "AI Phone Answering for Restaurants | Callacy",
    description: "Running a busy restaurant means your staff cannot always pick up the phone. Callacy handles every call, taking orders, booking tables, and answering questions 24/7.",
    canonical: "https://callacy.com/industries/restaurants",
  });
  const formattedSlug = slug
    ?.split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Missed reservation calls",
      description: "A ringing phone during a Friday dinner rush often goes unanswered. Those guests don't call back. They just book somewhere else."
    },
    {
      icon: Calendar,
      title: "Manual order taking",
      description: "Writing down phone orders mid-service creates mistakes. Wrong items, wrong addresses, wrong experiences for your customers."
    },
    {
      icon: Phone,
      title: "Long hold times",
      description: "Customers waiting on hold to place an order will hang up. A seamless AI phone-ordering system for restaurants means no one has to wait."
    },
    {
      icon: FileText,
      title: "Repetitive FAQ overload",
      description: "What are your hours? Do you do gluten-free? Your staff answers the same questions dozens of times a day, every day."
    },
    {
      icon: User,
      title: "Reception overload",
      description: "One host cannot seat guests and handle three simultaneous calls. Something always falls through the cracks during a busy shift."
    },
    {
      icon: AlertTriangle,
      title: "Urgent calls missed",
      description: "Catering inquiries, large group bookings, and special event requests. High-value calls get dropped when your lines are full."
    }
  ];

  const howItWorks = [
    {
      id: 1,
      title: "It answers every incoming call instantly",
      description: "Professional, friendly, and always on. Every call is picked up within one ring, 24 hours a day, 7 days a week."
    },
    {
      id: 2,
      title: "Understands intent and speaks naturally",
      description: "The AI identifies what the caller needs, whether it's a reservation, an order, a menu question, or an event inquiry, and responds accordingly."
    },
    {
      id: 3,
      title: "Books, routes, or resolves instantly",
      description: "Tables are booked, orders are captured, and requests are escalated. Every detail is logged directly to your dashboard."
    }
  ];

  const restaurantWorkflows = [
    "Reservation booking",
    "Phone order taking",
    "Catering inquiries",
    "Large group booking",
    "Menu FAQ handling",
    "After-hours coverage",
    "Special event requests",
    "Complaint escalation",
    "Delivery order routing",
    "Opening hours inquiries"
  ];

  const integrations = [
    { name: "HubSpot", logo: "📊" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "OpenTable", logo: "🍽️" },
    { name: "Toast POS", logo: "🧾" }
  ];

  const faqs = [
    {
      question: "Can Callacy take phone orders directly into our POS system?",
      answer: "Yes. Callacy integrates with leading restaurant POS platforms through our Quick Integrations suite, meaning orders captured over the phone flow directly into your system without manual re-entry."
    },
    {
      question: "How are urgent calls, such as large group bookings, handled?",
      answer: "Callacy detects high-priority call types and escalates them immediately to the right person on your team via notification, so nothing important gets missed."
    },
    {
      question: "Is customer data secure?",
      answer: "Absolutely. All data handled through Callacy is encrypted and stored in compliance with relevant data protection standards including PCI compliance for payment-related information."
    },
    {
      question: "How does it handle after-hours calls?",
      answer: "Callacy operates 24/7 with no drop in quality. After-hours callers can book reservations, leave messages, or get answers to common questions, all without a single staff member present."
    },
    {
      question: "Can calls be routed to specific staff members?",
      answer: "Yes. You configure routing rules during setup, by call type, time of day, or department, so the right person always gets the right call."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description: "Every call answered day or night, even during your busiest service hours."
    },
    {
      icon: CalendarCheck,
      title: "Reservation Scheduling",
      description: "Guests book tables directly over the phone without involving your front-of-house team."
    },
    {
      icon: MessageSquare,
      title: "Intelligent Triage",
      description: "Urgent requests, like a large booking or a complaint, are flagged and escalated immediately."
    },
    {
      icon: Shield,
      title: "PCI Compliant",
      description: "Payment and customer data are handled securely every time."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Hold Times",
      description: "Callers are never put on hold. Every restaurant call gets answered instantly."
    },
    {
      icon: AlertCircle,
      title: "Order Capture",
      description: "Complete phone orders are recorded accurately and sent directly to your POS or team."
    }
  ];

  return (
    <>
      <title>AI Phone Answering for Restaurants | Callacy</title>
      <meta name="description" content="Running a busy restaurant means your staff cannot always pick up the phone. Callacy handles every call, taking orders, booking tables, and answering questions 24/7." />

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
                <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">AI Receptionist for Restaurants</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Running a busy restaurant means your staff cannot always pick up the phone. Callacy handles every incoming call, taking orders, booking tables, and answering questions, so your team can focus on what they do best: serving great food.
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
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">No Hold Times</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-green-600 font-medium">Every caller answered instantly</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">Instant Pickup</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-yellow-600 font-medium">Within one ring, every time</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">Always Available</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-green-600 font-medium">24/7, even after closing</span>
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Hero Section with Bottleneck */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 text-sm font-medium mb-4">THE BOTTLENECK</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 mb-8">
                Restaurant Phone Calls Shouldn't Slow Down Your Team
              </h1>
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

        {/* Feature Showcase 1 */}
        <section className="bg-black text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer every restaurant call any time of day" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">Hi, do you have a table for 4 available this Saturday at 7 PM?</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Yes we do! Let me book that for you. Can I get your name and a contact number?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Answer Calls Any Time of Day</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Whether it's 2 PM on a Tuesday or midnight after closing, Callacy's restaurant AI answering service handles every call with accuracy and warmth. Customers get instant answers. No voicemail, no frustration, no lost business.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 2 */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Automate Routine Restaurant Calls, Capture Every Detail</h2>
                <p className="text-gray-400 text-lg leading-relaxed">From confirming reservations to routing special requests, Callacy's restaurant phone answering service handles the full call flow automatically. Your staff never has to stop what they're doing to pick up the phone. Every conversation is logged and every detail captured.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine restaurant phone calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">I'd like to place a delivery order. A large margherita pizza and two cokes.</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Got it! One large margherita and two cokes. Your total is $28. Estimated delivery is 35 minutes.</p>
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
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">I have a birthday party of 20 next Friday evening. Do you do private dining?</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Absolutely! I'll flag this for our events team. They'll call you back within the hour to arrange everything.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Take Messages with 99.8%<br />Transcription Accuracy</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Every call is transcribed with near-perfect accuracy, so nothing slips through. Your team gets clear, readable summaries of every conversation, from catering inquiries to dietary requests, delivered straight to your dashboard.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Business Needs */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Restaurant Needs</h2>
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

        {/* Comparison */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">Callacy AI vs Your Current Phone Setup</span>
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
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Unlimited call capacity</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Instant pickup, always</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Available 24/7</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">No sick days or turnover</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Handles rush-hour call volume</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Up to 60% cost reduction</span>
                  </div>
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
                    <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Traditional Setup</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Limited by staff count</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Hold times vary</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Shift-dependent</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Staff absences happen</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Frequently drops calls during rush</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">High ongoing labor costs</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Check Blocks + Flowchart */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-4 items-stretch">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl sm:text-5xl font-bold mb-4">
                  <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent">Your AI Receptionist for Restaurants Handles Calls Like Your Best Staff Member</span>
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        <span className="text-blue-600 font-medium">Natural conversation flow</span>
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">Callacy doesn't sound robotic. It holds genuine, context-aware conversations, confirms bookings, answers menu questions, and takes phone orders in a natural, friendly tone your guests will appreciate.</p>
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
                      <p className="text-gray-600 dark:text-gray-300">Specific requests get handled by the right person every time. A private dining inquiry goes to your events team. A complaint goes straight to the manager. Nothing falls through the cracks.</p>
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
                      <p className="text-gray-600 dark:text-gray-300">Callacy connects directly with your reservation platform, POS, or ordering system, so call data flows automatically into the tools your team already uses.</p>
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
                    <p className="text-gray-600 dark:text-gray-300 text-sm">A guest calls to order, reserve, or ask a question.</p>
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
                    <p className="text-gray-600 dark:text-gray-300 text-sm">AI processes intent: reservation, phone order, FAQ, or escalation to the right staff member.</p>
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
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Table booked, order captured, or call routed. Every detail logged to your dashboard instantly.</p>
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

        {/* Restaurant Workflows */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real Restaurant Workflows</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {restaurantWorkflows.map((workflow, index) => (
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
                Seamless integration with the platforms your restaurant already uses.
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

        {/* Bottom CTA Section */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Stop Missing Valuable Restaurant Calls
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every missed call is a missed reservation, a missed order, a missed opportunity to build a loyal customer. Callacy's AI phone answering for restaurants is always on, answering professionally, capturing every detail, and keeping your tables full.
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
                  <HeadphonesIcon className="w-4 h-4 text-purple-500" />
                  <span>24/7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span>PCI Compliant</span>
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
