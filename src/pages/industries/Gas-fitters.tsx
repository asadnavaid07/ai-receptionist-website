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
  ArrowDown,
  Stethoscope
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useParams } from "wouter";
import HowItWorksCards from "@/components/Industry/HowItWorksCards";
export default function NewLanding() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
const { slug } = useParams();
  useSEO({
    title: "AI Answering Service for Gas Fitters in Australia | Callacy",
    description: "Get a 24/7 AI answering service for gas fitters in Australia that talks to customers on calls, replies to texts, and books appointments while you work.",
    canonical: "https://callacy.com/au/industries/gas-fitters",
  });
 const formattedSlug = slug
  ?.split("-")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");
 const bottleneckCards = [
  {
    icon: Clock,
    title: "Missed after-hours calls",
    description:
      "Gas leaks and broken hot water systems don't wait for business hours. When the phone rings at 9 PM and nobody picks up, that customer calls the next gas fitter on the list."
  },
  {
    icon: Calendar,
    title: "Manual job booking",
    description:
      "Stop the back-and-forth phone tag. Every booking taken by hand means double handling, scribbled notes, missed details, and double-booked mornings."
  },
  {
    icon: Phone,
    title: "Long hold times",
    description:
      "Customers hang up after being left on hold. With Callacy, every caller gets an answer on the first ring. No queue, no voicemail."
  },
  {
    icon: FileText,
    title: "Repetitive inquiry overload",
    description:
      "Service areas, call-out fees, compliance certificates, appliance installs. Answering the same questions all day keeps you off paid work."
  },
  {
    icon: User,
    title: "Calls while you're on the job",
    description:
      "You can't safely answer the phone mid-installation. Letting it ring means lost work, and stopping to answer means lost time."
  },
  {
    icon: AlertTriangle,
    title: "Urgent calls missed",
    description:
      "A suspected gas leak is a genuine emergency. Critical calls get detected instantly and routed to the right person without delay."
  }
];
const howItWorks = [
  {
    id: 1,
    icon: <PhoneCall className="w-7 h-7" />,
    title: "It Answers Every Incoming Call",
    description:
      "The moment a customer calls, Callacy picks up. No delays, no queues, no missed connections. Every call is answered with a consistent, professional greeting tailored to your business.",
  },
  {
    id: 2,
    icon: <Stethoscope className="w-7 h-7" />,
    title: "Understands and Responds Intelligently",
    description:
      "Callacy listens to what the caller needs and responds with accurate, relevant information. It can answer common questions, collect job details, or guide the caller through the scheduling process.",
  },
  {
    id: 3,
    icon: <CalendarCheck className="w-7 h-7" />,
    title: "Books, Routes, or Resolves Instantly",
    description:
      "Based on the call, Callacy either books the job, escalates it to a team member, or resolves the query on the spot, without any manual involvement from your team.",
  },
];

 const healthcareWorkflows = [
  "Emergency leak calls",
  "Job booking and rescheduling",
  "Quote and call-out fee inquiries",
  "Hot water system breakdowns",
  "Gas appliance installation requests",
  "Compliance certificate inquiries",
  "Service area questions",
  "After-hours call handling"
];

  const integrations = [
  { name: "HubSpot", logo: "📊" },
  { name: "Salesforce", logo: "☁️" },
  { name: "Google Calendar", logo: "📅" },
  { name: "Zapier", logo: "⚡" },
  { name: "ServiceM8", logo: "🔧" },
  { name: "simPRO", logo: "📋" }
];

 const faqs = [
  {
    question: "Can Callacy book jobs directly into my system?",
    answer:
      "Yes. Callacy connects with most job management and scheduling platforms through native API or Zapier integrations, so every booking lands in your calendar in real time without any manual entry."
  },
  {
    question: "How are urgent gas leak calls handled?",
    answer:
      "Callacy is trained to recognize emergency language. The moment a caller reports a gas odor or a suspected leak, the call is flagged as critical and escalated directly to you or your on-call technician."
  },
  {
    question: "Will customers know they're speaking with an AI?",
    answer:
      "Callacy holds natural, human-like conversations, so most callers simply experience a fast and helpful receptionist. You can also configure exactly how it introduces itself to match your business."
  },
  {
    question: "What happens if a question is too complex for the AI?",
    answer:
      "Callacy never guesses. If a query falls outside its scope, it takes a detailed message or transfers the call to a team member, so nothing slips through the cracks."
  },
  {
    question: "Can it handle multiple calls at the same time?",
    answer:
      "Yes. Unlike a single receptionist, Callacy answers every call simultaneously, even during peak periods or after a cold snap when hot water inquiries spike."
  },
  {
    question: "Is my customer data secure?",
    answer:
      "Absolutely. Callacy is built with enterprise-grade security and complies with GDPR standards, keeping every customer record fully protected."
  }
];

 const businessNeeds = [
  {
    icon: Clock,
    title: "24/7 Answering",
    description:
      "Round-the-clock coverage so no customer ever goes unheard."
  },
  {
    icon: CalendarCheck,
    title: "Job Scheduling",
    description:
      "Automated booking that syncs with your job management software."
  },
  {
    icon: MessageSquare,
    title: "Intelligent Triage",
    description:
      "Recognizes urgency. A suspected leak gets escalated, and a quote request gets booked."
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description:
      "Enterprise-grade security built to protect your customer data."
  },
  {
    icon: PhoneIncoming,
    title: "Zero Wait Times",
    description:
      "Instant pickup, every single time. No hold music, ever."
  },
  {
    icon: AlertCircle,
    title: "Emergency Detection",
    description:
      "Critical situations are escalated the moment they're identified."
  }
];

  return (
    <>

      <PublicHeader />
        <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        
        {/* Top Hero Section */}
                {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/au" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/au/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Gas Fitters</li>
          </ol>
        </nav>

        <section className="py-16 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                Gas Fitters
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">
                AI Receptionist for <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Gas Fitters in Australia</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Grow your gas fitter business without being glued to the phone. Callacy's 24/7 AI receptionist handles every call, including bookings, quotes, and emergencies, with the speed and care of your best front desk staff member.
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
                  <span className="text-green-600 font-medium">Customer calls handled anytime, day or night</span>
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
                  <span className="text-yellow-600 font-medium">Replies faster than a human receptionist</span>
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
                  <span className="text-green-600 font-medium">Dependable conversations your customers can trust</span>
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Hero Section with Bottleneck */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-white text-sm font-medium mb-4">THE BOTTLENECK</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-8">
                Phone Calls Shouldn't Pull You Off the Tools
              </h1>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Your phone is where the work comes from, but it's also the biggest interruption on site. Here's where most gas fitting businesses lose jobs and time:
              </p>
            </motion.div>

            {/* Problem Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bottleneckCards.map((card, index) => {
                const gradients = ["from-rose-500 to-pink-600","from-violet-500 to-purple-600","from-orange-500 to-amber-600","from-blue-500 to-indigo-600","from-emerald-500 to-teal-600","from-red-500 to-rose-600"];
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
{/* ── SECTION 3: FEATURE — 24/7 ANSWERING SERVICE ── */}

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
          alt="Answer every customer call at any time"
          className="w-full h-72 object-cover rounded-2xl opacity-70"
        />
        <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
          <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>
              Customer
            </p>
            <p className="text-white text-sm font-medium">
              My hot water system has stopped working. Can someone come out today?
            </p>
          </div>


      <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
          Callacy AI
        </p>
        <p className="text-gray-900 dark:text-white text-sm">
          Sorry to hear that! I can get a technician for you today. We have slots at 1 PM and 4 PM. Which suits you better?
        </p>
      </div>
    </div>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, x: 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
  >
    <p className="text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
      24/7 Answering Service for Gas Fitters
    </p>

    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
      Answer Every Customer Call at Any Time of Day
    </h2>

    <p className="text-gray-400 text-lg leading-relaxed">
      Callacy serves as a full-time answering service for your gas fitting business, available around the clock, including nights, weekends, and public holidays. Unlike voicemail or a generic call center, it understands the trade, knows how to greet customers, gathers the right job details, and routes calls by urgency so your day isn't tied to the phone.
    </p>
  </motion.div>
</div>


  </div>
</section>

{/* ── SECTION 4: FEATURE — AUTOMATED JOB SCHEDULING ── */}

<section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
          Automated Job Scheduling for Gas Fitters
        </p>


    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
      Automate Routine Phone Calls and Capture Crucial Job Details
    </h2>

    <p className="text-gray-400 text-lg leading-relaxed">
      Booking a job shouldn't take a 10-minute phone call. Callacy's automated scheduling lets customers book, reschedule, or confirm jobs directly over the phone. Every detail, from name, address, and contact number to appliance type and preferred time, lands straight in your job management system without any manual effort.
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
          <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>
          Customer
        </p>
        <p className="text-white text-sm font-medium">
          Can I move my Tuesday appointment to Thursday?
        </p>
      </div>

      <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
          Callacy AI
        </p>
        <p className="text-gray-900 dark:text-white text-sm">
          Done. I've moved your appointment to Thursday at 10 AM. You'll receive a confirmation shortly.
        </p>
      </div>
    </div>
  </motion.div>
</div>


  </div>
</section>

{/* ── SECTION 5: FEATURE — MESSAGE ACCURACY ── */}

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
          alt="99.8% transcription accuracy"
          className="w-full h-72 object-cover rounded-2xl opacity-60"
        />


    <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
      <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>
          Customer
        </p>
        <p className="text-white text-sm font-medium">
          This is Mark Davies, and I need a callback about my gas heater service.
        </p>
      </div>

      <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
          Callacy AI
        </p>
        <p className="text-gray-900 dark:text-white text-sm">
          Got it, Mark. I've logged your request and sent it to the team. Expect a callback within 2 hours.
        </p>
      </div>
    </div>
  </motion.div>

  <motion.div
    initial={{ opacity: 0, x: 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
  >
    <p className="text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
      Message Accuracy
    </p>

    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
      Take Messages with 99.8% Transcription Accuracy
    </h2>

    <p className="text-gray-400 text-lg leading-relaxed">
      When a customer leaves a message, every word matters, especially an address or a description of a gas fault. That's why trade industries are moving away from voicemail. Callacy captures call details with 99.8% transcription accuracy and delivers clean, complete records to your team after every call, including customer name, contact number, reason for calling, and any follow-up needed.
    </p>
  </motion.div>
</div>


  </div>
</section>

        {/* Everything Your Business Needs */}
          <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Gas Fitting Business Needs</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessNeeds.map((need, index) => {
                const gradients = ["from-rose-500 to-pink-600","from-violet-500 to-purple-600","from-orange-500 to-amber-600","from-blue-500 to-indigo-600","from-emerald-500 to-teal-600","from-red-500 to-rose-600"];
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
                  <h3 className="text-lg font-semibold mb-2 text-black dark:text-white">{need.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{need.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* AI vs Traditional Comparison */}
         <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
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
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Unlimited call capacity with no bottlenecks</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Available 24/7, including after hours and holidays</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Scales instantly as your call volume grows</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">No sick days, no turnover, no training costs</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Up to 90% reduction in front desk costs</span>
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
                  <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Traditional Team</span>
                </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Limited to working hours and shift schedules</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">High staff turnover means constant retraining</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Call volume is capped by the number of available staff</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Performance affected by fatigue and absences</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">High monthly salary and overhead costs</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Automated Call Flow */}
        <section className="py-20 bg-white dark:bg-[#050000]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-red-600 dark:text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
          Intelligent Call Flow
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          Your AI Receptionist Handles Calls Like Your Best Staff Member
        </h2>

        <div className="space-y-8 mt-3">
          {[
            {
              title: "Natural conversation flow",
              body: "Callacy doesn't sound robotic. It holds real, natural conversations with customers, understands context, responds with patience, and keeps callers comfortable throughout the interaction.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Intelligent routing",
              body: "Not every call needs the same response. Callacy listens carefully and routes each call to the appropriate destination, whether that's a booking, an urgent dispatch, or a message for a specific team member.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Seamless integration",
              body: "Callacy connects with your existing job management software, so bookings, customer details, and call records flow directly into the tools your team already uses every day.",
              color: "text-green-600 dark:text-green-300",
              bg: "bg-green-600 dark:bg-green-500/15",
              border: "dark:border-green-500/30",
              icon: "text-white dark:text-green-300",
              glow: "dark:shadow-[0_0_20px_rgba(34,197,94,0.25)]",
            },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1
                  ${item.bg}
                  ${item.border}
                  dark:border
                  ${item.glow}`}
              >
                <Check className={`w-4 h-4 ${item.icon}`} />
              </div>

              <div>
                <h3 className={`text-lg font-semibold mb-2 ${item.color}`}>
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-white/70 leading-relaxed">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative rounded-3xl p-8 border border-gray-200 bg-gray-50 dark:border-red-500/15 dark:bg-black dark:shadow-[0_0_50px_rgba(220,38,38,0.08)] overflow-hidden"
      >
        <div className="absolute inset-0 hidden dark:block bg-[radial-gradient(circle_at_top,rgba(239,68,68,0.14),transparent_45%)]" />

        <div className="relative z-10">
          <h3 className="text-xl font-bold text-center text-black dark:text-white mb-10">
            Automated Call Flow
          </h3>

          <div className="space-y-6">
            {[
              {
                icon: PhoneIncoming,
                iconBg: "bg-background text-blue-600",
                label: "Incoming Call",
                desc: "The customer dials your number. Callacy answers instantly on the first ring.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Callacy listens, understands intent, and decides the right action in real time.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "A job is booked, a message is taken, or the call is routed to your team.",
              },
            ].map((step, i) => (
              <div key={i}>
                <div className="text-center">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 border shadow-sm dark:shadow-[0_0_28px_rgba(239,68,68,0.15)] ${step.iconBg}`}
                  >
                    <step.icon className="w-7 h-7" strokeWidth={1.8} />
                  </div>

                  <h4 className="font-semibold text-black dark:text-white mb-1">
                    {step.label}
                  </h4>

                  <p className="text-gray-600 dark:text-white/65 text-sm max-w-sm mx-auto">
                    {step.desc}
                  </p>
                </div>

                {i < 2 && (
                  <div className="flex justify-center my-4">
                    <div className="w-px h-8 bg-gray-300 dark:bg-gradient-to-b dark:from-red-500/40 dark:to-transparent" />
                  </div>
                )}
              </div>
            ))}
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

            <HowItWorksCards items={howItWorks}/>
          </div>
        </section>

        {/* Built for Real Gas Fitting Workflows */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real Gas Fitting Workflows</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {healthcareWorkflows.map((workflow, index) => (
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
                Callacy integrates seamlessly with the software your gas fitting business already relies on.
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
                  className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-100 dark:bg-transparent transition-colors"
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

        {/* Bottom Hero Section */}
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
                Every missed call is a missed job and a missed customer. With Callacy's AI receptionist for your gas fitting business, your phone stays answered, professional, and responsive around the clock. Give your team the support they deserve and your customers the experience they expect.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4">
                    Start Free Trial
                  </Button>
                </a>
              </div>
              
             <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-300">
                             <div className="flex items-center gap-2">
                               <Shield className="w-4 h-4 text-green-500" />
                               <span className="font-medium">GDPR Compliant</span>
                             </div>
                             <div className="flex items-center gap-2">
                               <Shield className="w-4 h-4 text-blue-500" />
                               <span className="font-medium">Secure by Design</span>
                             </div>
                             <div className="flex items-center gap-2">
                               <Clock className="w-4 h-4 text-yellow-500" />
                               <span className="font-medium">24/7 Support</span>
                             </div>
                           </div>
            </motion.div>
          </div>
        </section>
          <PublicFooter/>
      </div>
    </>
  );
}