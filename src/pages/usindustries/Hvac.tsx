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
  ArrowDown
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

export default function Hvac() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for HVAC Companies | Callacy AI",
    description: "Your customers call when their heat fails, their AC stops, and their patience runs out. Our AI answering service for HVAC companies answers every call 24/7 so you never lose a lead to voicemail again.",
    canonical: "https://callacy.com/industries/hvac",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Missed After-Hours Calls",
      description:
        "Your busiest seasons hit nights and weekends hardest. Without a 24/7 HVAC answering service, those calls go to voicemail, and your competitor picks up instead."
    },
    {
      icon: Calendar,
      title: "Manual Appointment Booking",
      description:
        "Your techs are in the field, and your office staff is juggling invoices, parts orders, and walk-ins. Nobody has time to manually schedule every incoming service request without mistakes or delays."
    },
    {
      icon: Phone,
      title: "Long Hold Times",
      description:
        "Customers with a broken furnace or a failing AC unit are already stressed. Putting them on hold costs you the job and the review, and sending them to voicemail is even worse."
    },
    {
      icon: FileText,
      title: "Repetitive FAQ Overload",
      description:
        "Your team answers the same questions dozens of times a day, including service areas, pricing ranges, and availability windows. That is time stolen from real work, real customers, and real revenue."
    },
    {
      icon: User,
      title: "Reception Overload",
      description:
        "One or two front-desk staff cannot handle peak-season call volume. Seasonal spikes should not require hiring and training temporary receptionists every summer and winter."
    },
    {
      icon: AlertTriangle,
      title: "Urgent Calls Misrouted",
      description:
        "An emergency no-heat call treated like a routine tune-up inquiry is a liability for your customer and your reputation. Every call needs proper triage from the first ring."
    }
  ];

  const howItWorks = [
    {
      id: 1,
      title: "Natural Conversation Flow",
      description:
        "The AI answers every call with a warm, professional greeting and guides the caller naturally through the conversation, collecting system details, service history, issue description, and location without ever sounding scripted or robotic."
    },
    {
      id: 2,
      title: "Intelligent Routing",
      description:
        "Based on what the caller shares, the AI classifies the call as an emergency dispatch, routine scheduling, a billing question, or a general inquiry, and routes it to the appropriate destination immediately, with no manual sorting needed."
    },
    {
      id: 3,
      title: "Systems Integration",
      description:
        "Every call result syncs directly with your dispatch board, CRM, and scheduling software, so whether an appointment was booked, an emergency flagged, or a message taken, your team wakes up to a pre-filled schedule and zero missed requests."
    }
  ];

  const hvacWorkflows = [
    "Emergency dispatch",
    "Seasonal tune-up booking",
    "System fault triage",
    "Warranty inquiry handling",
    "Service area FAQs",
    "Maintenance reminders",
    "Billing and payment calls",
    "After-hours coverage",
    "Follow-up scheduling",
    "New customer intake"
  ];

  const integrations = [
    { name: "HubSpot", logo: "📊" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "ServiceTitan", logo: "🔧" },
    { name: "Housecall Pro", logo: "📋" }
  ];

  const faqs = [
    {
      question: "Can the AI book appointments directly into our system?",
      answer:
        "Yes. Our HVAC appointment scheduling integration works with most major dispatch and field service management platforms. Appointments are booked in real time during the call with no manual entry required on your end."
    },
    {
      question: "How are urgent HVAC calls handled?",
      answer:
        "Emergency calls are identified automatically based on what the caller describes. No heat, no cooling, system alarms, and carbon monoxide concerns are all flagged immediately, and your on-call technician receives an alert with full call details and the customer location."
    },
    {
      question: "Is customer data kept secure?",
      answer:
        "All call data is encrypted in transit and at rest, so your customers' personal and home information stays fully protected at all times."
    },
    {
      question: "How does the after-hours answering service work?",
      answer:
        "Our HVAC after-hours answering service operates identically to your regular business hours, with the same professional greeting, triage logic, and dispatch capability. Your customers never know it is after hours, and your on-call team gets exactly the information they need."
    },
    {
      question: "Can calls be routed to specific staff members?",
      answer:
        "Yes. You define the routing rules: emergency dispatch, routine scheduling, warranty calls, and billing inquiries each follow their own path based on your preferences."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description:
        "Round-the-clock coverage for every call with no gaps between shifts, no after-hours voicemail, and no customers lost to hold queues."
    },
    {
      icon: CalendarCheck,
      title: "Appointment Scheduling",
      description:
        "Callers book directly into your dispatch calendar during the call, with no callbacks, double bookings, or scheduling gaps."
    },
    {
      icon: MessageSquare,
      title: "Intelligent Triage",
      description:
        "The AI identifies emergency calls, including no-heat, no-cool, and system failures, and escalates them to the right technician instantly."
    },
    {
      icon: Shield,
      title: "Secure Data Handling",
      description:
        "All call data is stored and transmitted securely, so your customer information stays protected at all times."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description:
        "Every caller reaches a live response in under 1 ring, with no hold queues, no frustration, and no reason to call your competitor."
    },
    {
      icon: AlertCircle,
      title: "Emergency Detection",
      description:
        "Urgent HVAC situations are flagged, prioritized, and dispatched automatically so your on-call tech gets the right information before they leave the driveway."
    }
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
            <li className="text-black dark:text-white">HVAC</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="relative py-16 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="pointer-events-none absolute inset-0" />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                HVAC
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">AI Receptionist for HVAC: Every Call Answered,
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent"> Every Job Booked</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Your customers call when their heat fails, their AC stops, and their patience runs out. Our AI answering service for HVAC companies answers every call 24 hours a day, 7 days a week, so you never lose a lead to voicemail again.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-rose-500/30 transition-all hover:scale-105 active:scale-95">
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

        {/* Bottleneck Section */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 dark:text-white text-sm font-medium mb-4">THE REAL COST OF MISSED CALLS</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 dark:text-white mb-8">
                Phone Calls Are the Lifeline of Your Business. Missing Them Is Missing Money.
              </h2>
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

        {/* Feature 1 — Answer Calls Any Time */}
        <section className="bg-black dark:bg-transparent text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer every HVAC call day night or holiday" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">My furnace stopped working, and it is freezing inside.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">I am sorry to hear that. Let us get this sorted right away. Can I get your address and confirm which system you have?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Answer Every HVAC Call: Day, Night, or Holiday</h2>
                <p className="text-gray-400 text-lg leading-relaxed">When a homeowner's heating system goes out at midnight, they do not leave a message and wait until morning. They call the next number on the list. Our AI receptionist for HVAC answers on the first ring and handles the conversation with the same professionalism as your best staff member. No hold music, no voicemail, and no missed opportunities.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature 2 — Automate Routine Calls */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Automate Routine HVAC Phone Calls and Capture the Details That Matter</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Not every incoming call is an emergency, but every call deserves a professional response. From scheduling seasonal tune-ups to answering questions about service areas and warranty coverage, our HVAC virtual receptionist handles it all without pulling your team away from the job. Every conversation is logged, and every detail — system type, issue description, address, and preferred appointment window — is captured and sent directly to your team, ready for dispatch.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine HVAC phone calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">Do you service the Lakewood area? And how much does an AC tune-up cost?</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">I noticed your system was last serviced over a year ago. Would you like to schedule a maintenance visit while I have you on the line?</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature 3 — Transcription Accuracy */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="99.8% transcription accuracy for HVAC calls" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">My AC unit is making a grinding noise and it's 95 degrees in here.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">I have flagged this as an emergency and notified your on-call technician. You will receive a text with their estimated arrival within the next few minutes.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Take Messages with 99.8%<br />Transcription Accuracy</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Every call your AI receptionist handles is transcribed in real time and delivered to your team clean, accurate, and ready to act on. Your dispatcher gets the full picture before they make a single callback, your CRM is automatically updated, and your team stays focused on the job instead of chasing down details from missed or garbled voicemails.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Everything Your HVAC Business Needs */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your HVAC Business Needs</h2>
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

        {/* Comparison Section */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">AI Receptionist vs Traditional Reception Team</span>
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
                    "24/7, 365 days — no gaps",
                    "Under 1 ring pickup every time",
                    "Scales instantly with call volume",
                    "Automatic emergency detection",
                    "Up to 60% cost reduction vs. staff",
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
                    "Limited business hours only",
                    "Hold times and queues during peak season",
                    "Capped by staff numbers",
                    "Depends on individual training",
                    "High recurring salary and turnover costs",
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

        {/* Your AI HVAC Receptionist */}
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
            Your AI HVAC Receptionist Handles Calls Like Your Best Staff Member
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
                The AI answers every call with a warm, professional greeting and
                guides the caller naturally through the conversation, collecting
                system details, service history, issue description, and location
                without ever sounding scripted or robotic.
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
                Based on what the caller shares, the AI classifies the call as
                an emergency dispatch, routine scheduling, a billing question,
                or a general inquiry, and routes it to the appropriate
                destination immediately, with no manual sorting needed.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 bg-red-600 dark:bg-red-500/15 dark:border dark:border-red-500/30 rounded-full flex items-center justify-center flex-shrink-0 mt-1 dark:shadow-[0_0_18px_rgba(239,68,68,0.22)]">
              <Check className="w-4 h-4 text-white dark:text-red-300" />
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2 text-red-600 dark:text-red-300">
                Systems integration
              </h3>

              <p className="text-gray-600 dark:text-white/70 leading-relaxed">
                Every call result syncs directly with your dispatch board, CRM,
                and scheduling software, so whether an appointment was booked,
                an emergency flagged, or a message taken, your team wakes up to
                a pre-filled schedule and zero missed requests.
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
                  Answered within 1 ring. AI identifies call type.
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
                  Emergency dispatch, scheduling, billing questions, and
                  service requests are handled automatically.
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
                  Full transcript delivered to your team. Zero missed requests.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
</section>

        {/* How Callacy Works */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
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

        {/* Built for Real HVAC Workflows */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real HVAC Workflows</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {hvacWorkflows.map((workflow, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-white/10 rounded-2xl hover:border-gray-600 transition-colors"
                >
                  <div className="w-2 h-2 bg-red-50 dark:bg-red-900/20 rounded-full mb-4"></div>
                  <h3 className="font-medium">{workflow}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations Section */}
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
                Seamless integration with the software your HVAC business already uses.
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

        {/* FAQ Section */}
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

        {/* Final CTA */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Stop Missing Calls. Stop Losing Jobs.
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every unanswered call is a missed appointment and a missed review. With our AI receptionist for HVAC companies, your phone line never goes dark, and your customers always get the fast, professional response they expect while your team gets the breathing room they deserve.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4">
                    Start Your Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>

              <div className="flex flex-wrap justify-center items-center gap-8 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>No Setup Fees</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeadphonesIcon className="w-4 h-4 text-purple-500" />
                  <span>24/7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span>Live in 48 Hours</span>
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
