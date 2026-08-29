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
    title: "AI Answering Service for AC Technicians Australia | Callacy",
    description: " Never miss a customer call again. Callacy answers calls, books AC service jobs, takes messages, and escalates urgent breakdowns 24/7.",
    canonical: "https://callacy.com/au/industries/ac-technician",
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
      "A broken aircon in the middle of summer can't wait until 9 AM. When customers can't reach you, they simply call the next technician on the list."
  },
  {
    icon: Calendar,
    title: "Manual job booking",
    description:
      "Stop juggling calls between jobs. Scribbled notes, missed details, and double-booked time slots cost you more than just time."
  },
  {
    icon: Phone,
    title: "Long hold times",
    description:
      "Customers hang up when no one picks up. Most won't leave a voicemail. They'll just book someone else."
  },
  {
    icon: FileText,
    title: "Repetitive FAQ overload",
    description:
      "Service rates, callout fees, availability, service areas. Answering the same questions all day pulls you away from paid work."
  },
  {
    icon: User,
    title: "On-the-job interruptions",
    description:
      "Every call you take mid-job slows the work down. Every call you ignore is potential revenue walking away."
  },
  {
    icon: AlertTriangle,
    title: "Urgent breakdowns missed",
    description:
      "A failed system at a commercial site or a home with kids during a heatwave is urgent. Critical calls need to reach you fast, not sit in voicemail."
  }
];
const howItWorks = [
  {
    id: 1,
    icon: <PhoneCall className="w-7 h-7" />,
    title: "It Answers Every Incoming Call",
    description:
      "The moment a customer calls, Callacy picks up. No delays, no queues, no missed connections. Every call gets a consistent, professional greeting tailored to your business.",
  },
  {
    id: 2,
    icon: <Stethoscope className="w-7 h-7" />,
    title: "Understands and Responds Intelligently",
    description:
      "Callacy listens to what the customer needs and responds with accurate, relevant information. It can answer common questions, collect job details, or guide the caller through the booking process.",
  },
  {
    id: 3,
    icon: <CalendarCheck className="w-7 h-7" />,
    title: "Books, Routes, or Resolves Instantly",
    description:
      "Based on the call, Callacy either books the job, escalates it to a team member, or resolves the query on the spot without any manual involvement from your crew.",
  },
];

 const healthcareWorkflows = [
  "Job booking and rescheduling",
  "Emergency breakdown triage",
  "Quote and callout fee inquiries",
  "Service area and availability questions",
  "Maintenance reminders and follow-ups",
  "After-hours call handling"
];

  const integrations = [
  { name: "HubSpot", logo: "📊" },
  { name: "Salesforce", logo: "☁️" },
  { name: "Google Calendar", logo: "📅" },
  { name: "Zapier", logo: "⚡" },
  { name: "ServiceM8", logo: "🔧" },
  { name: "Simpro", logo: "📋" }
];

 const faqs = [
  {
    question: "Can Callacy book AC service jobs directly into our calendar?",
    answer:
      "Yes. Callacy connects with most job management and scheduling platforms, including ServiceM8 and Simpro, through native API or Zapier integrations. When a customer books over the phone, the job appears on your calendar in real time, with the name, address, system type, and fault details already filled in."
  },
  {
    question: "How does Callacy handle after-hours and emergency breakdown calls?",
    answer:
      "Callacy answers every call 24/7, including nights, weekends, and public holidays. It's trained to recognize urgency, so calls about complete system failures, commercial sites, or households with no cooling in extreme heat are flagged and escalated to your team straight away instead of sitting in voicemail."
  },
  {
    question: "Will my customers know they're speaking to an AI receptionist?",
    answer:
      "Callacy holds natural, human-like conversations and handles callers the way a well-trained receptionist would. It's entirely up to you whether it introduces itself as an AI assistant or simply answers under your business name."
  },
  {
    question: "What if a caller asks something the AI can't answer?",
    answer:
      "If a call gets too complex, Callacy transfers it to a nominated team member. If no one is available, it takes a detailed message with full transcription, including the customer's contact details and the reason for the call, so your team can follow up quickly."
  },
  {
    question: "How long does it take to set up Callacy for an AC business?",
    answer:
      "Most AC businesses are live within a day. You share your services, pricing, callout fees, service areas, and availability, and Callacy starts answering calls with that information from the very first ring."
  }
];

 const businessNeeds = [
  {
    icon: Clock,
    title: "24/7 Answering",
    description:
      "Round-the-clock coverage so no customer ever goes unanswered."
  },
  {
    icon: CalendarCheck,
    title: "Job Scheduling",
    description:
      "Automated booking that syncs with your calendar or job software."
  },
  {
    icon: MessageSquare,
    title: "Intelligent Triage",
    description:
      "Recognizes urgent breakdowns and routes them to the right person."
  },
  {
    icon: Shield,
    title: "Secure & Compliant",
    description:
      "Enterprise-grade security built to protect your customer data."
  },
  {
    icon: PhoneIncoming,
    title: "Zero Wait Times",
    description:
      "Instant pickup, every single time. No hold music, no hang-ups."
  },
  {
    icon: AlertCircle,
    title: "Emergency Detection",
    description:
      "Critical situations such as commercial failures or lack of cooling during a heatwave are escalated the moment they're identified."
  }
];

  return (
    <>

      <PublicHeader />
        <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        
        {/* Top Hero Section */}
                {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/au" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/au/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">AC Technicians</li>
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
                AC Technicians
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">AI Receptionist for{" "}
                 <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">AC Technician Business Australia</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Your hands are on the tools, so let Callacy handle the phone. This 24/7 AI receptionist for AC technicians books jobs, answers customer questions, and flags urgent breakdowns as soon as they come in. Your business keeps moving while you stay on the job.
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
                  <span className="text-green-600 font-medium">Customer calls handled any hour, any day</span>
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
                  <span className="text-green-600 font-medium">Reliable conversations your customers can trust</span>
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
              <p className="e text-sm font-medium mb-4">THE BOTTLENECK</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8">
               Customer Calls Shouldn't Cost You Jobs
              </h1>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
               When you're on a roof or elbow-deep in a compressor, the phone doesn't stop ringing. Here's where most AC businesses lose customers and money:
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

        {/* ── SECTION 3: FEATURE — 24/7 ANSWERING ── */}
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
              My aircon's stopped working, and it's boiling in here. Can someone come out today?
            </p>
          </div>
          <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
              Callacy AI
            </p>
            <p className="text-gray-900 dark:text-white text-sm">
              Sorry to hear that. Let's get it sorted. I've got a slot available at 2 PM or 4:30 PM today. Which works better for you?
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
          24/7 Answering Service for AC Technicians
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Answer Every Customer Call at Any Time of Day
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Callacy works as a full-time answering service for your air conditioning business, around the clock, including nights, weekends, and public holidays. Unlike voicemail or a generic call center, it understands the trade. It greets customers properly, asks the right questions about their system and the fault, and routes calls by urgency so you can stay focused on the tools instead of the phone.
        </p>
      </motion.div>
    </div>
  </div>
</section>

{/* ── SECTION 4: FEATURE — AUTOMATED JOB BOOKING ── */}
<section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
          Automated Job Booking for AC Businesses
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Automate Routine Phone Calls and Capture Job Details
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Booking a service call shouldn't take a ten-minute conversation. Callacy's automated scheduling can book, reschedule, or confirm jobs directly over the phone. The customer's name, address, system type, fault description, and preferred time all flow straight into your calendar or job management software without any manual data entry. And it works across the trades too, so whether your team includes a <Link href="/au/industries/gas-fitter" className='text-primary underline'>gas fitter</Link> on call or you run a side <Link href='/au/industries/locksmith' className='text-primary underline'>locksmith service</Link>, the same receptionist covers every line.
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
              Can I move my Tuesday service to Thursday instead?
            </p>
          </div>
          <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
              Callacy AI
            </p>
            <p className="text-gray-900 dark:text-white text-sm">
              Done. I've moved your service appointment to Thursday at 10 AM. You'll get a confirmation text shortly.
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
              This is Mark Davies. The ducted system at our Brunswick office is leaking again. Need someone this week.
            </p>
          </div>
          <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
              Callacy AI
            </p>
            <p className="text-gray-900 dark:text-white text-sm">
              Got it, Mark. I've logged your request and flagged it as a repeat issue. A technician will call you back within 2 hours.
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
          When a customer leaves a message, every detail matters: the address, the unit model, the fault, the phone number. Callacy captures call details with 99.8% transcription accuracy and delivers clean, complete records to your team after every call, so nothing gets lost between the job site and the office.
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your AC Business Needs</h2>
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
                    <span className="text-green-600 font-medium">Available 24/7, including after hours and public holidays</span>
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
                    <span className="text-red-600 font-medium">Call volume capped by the number of available staff</span>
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
          Your AI Receptionist Handles Calls Like Your Best Office Staff
        </h2>

        <div className="space-y-8 mt-3">
          {[
            {
              title: "Natural conversation flow",
              body: "Callacy doesn't sound robotic. It holds real, natural conversations with customers, understands context, responds with patience, and keeps callers comfortable from hello to hang-up.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Intelligent routing",
              body: "Not every call needs the same response. Callacy listens carefully and sends each call to the right place, whether that's the booking queue, an urgent dispatch, or a specific team member.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Seamless integration",
              body: "Callacy connects with your existing job management software, calendar, and customer records, feeding call data straight into the tools your team already uses every day.",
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
                desc: "Customer dials your number. Callacy answers instantly, on the first ring.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Callacy listens, understands the issue and its urgency, and decides the right action in real time.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "A job is booked, a message is taken, or the call is routed to a technician.",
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

        {/* Built for Real AC Workflows */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real AC Service Workflows</h2>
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
                Seamless integration with the software your business already runs on.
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
                Stop Missing Valuable Customer Calls
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every missed call is a missed customer and a missed job. With Callacy's AI receptionist for AC technicians, your business stays accessible, professional, and responsive around the clock. Give your customers the answer they deserve and schedule the bookings it needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-black bg-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4">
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
                               <Clock className="w-4 h-4 text-blue-500" />
                               <span className="font-medium">Secure by Design</span>
                             </div>
                             <div className="flex items-center gap-2">
                               <Zap className="w-4 h-4 text-yellow-500" />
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