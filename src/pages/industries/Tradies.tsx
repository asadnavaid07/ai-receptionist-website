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
  Wrench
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
    title: "AI Phone Answering for Tradies in Australia | Callacy",
    description: "Never miss a job call again. Answers, books and follows up for tradies across Australia. Keep your calendar full without stopping work to pick up the phone.",
    canonical: "https://callacy.com/au/industries/tradies",
  });
 const formattedSlug = slug
  ?.split("-")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");
 const bottleneckCards = [
  {
    icon: Phone,
    title: "Calls during jobs",
    description:
      "You are elbow-deep in a pipe or up on a roof. Customers calling while you work go straight to voicemail and often ring your competitor next."
  },
  {
    icon: Clock,
    title: "After-hours emergencies",
    description:
      "Burst pipes and power outages do not wait until Monday. Callacy answers emergency calls at any hour and routes them to the right person without delay."
  },
  {
    icon: Calendar,
    title: "Booking back and forth",
    description:
      "Phone tag costs everyone time. The AI books jobs straight into your scheduling software in real time, with no double-bookings and no manual follow-up."
  },
  {
    icon: FileText,
    title: "Repetitive call handling",
    description:
      "Quotes, hours, service areas, callout fees. The same questions are answered dozens of times a week. Callacy handles every one so your team focuses on the work."
  },
  {
    icon: User,
    title: "Long hold times",
    description:
      "Customers hang up and move on when they are kept waiting. With instant pickup on every call, no lead slips through because of a busy tone or hold music."
  },
  {
    icon: AlertTriangle,
    title: "Urgent calls going unnoticed",
    description:
      "Gas leaks, electrical faults, and flooding need immediate action. Callacy identifies high-priority calls on the spot and escalates them before a second passes."
  }
];
const howItWorks = [
  {
    id: 1,
    icon: <PhoneCall className="w-7 h-7" />,
    title: "AI Answers Every Call",
    description:
      "No hold music. No voicemail. A professional, friendly greeting on the very first ring, any time of day.",
  },
  {
    id: 2,
    icon: <Wrench className="w-7 h-7" />,
    title: "Understands and Responds Naturally",
    description:
      "Powered by conversational AI that handles real trade language and responds the way a skilled receptionist would.",
  },
  {
    id: 3,
    icon: <CalendarCheck className="w-7 h-7" />,
    title: "Books, Routes, or Resolves",
    description:
      "Direct integration with your scheduling tools means every call ends with a real outcome, not just a voicemail to chase.",
  },
];

 const healthcareWorkflows = [
  "Round-the-clock answering",
  "Job scheduling",
  "Smart call routing",
  "HIPAA compliant",
  "Emergency detection",
  "Zero setup friction",
];

  const integrations = [
  { name: "HubSpot", logo: "📊" },
  { name: "Salesforce", logo: "☁️" },
  { name: "Google Calendar", logo: "📅" },
  { name: "Zapier", logo: "⚡" },
  { name: "Cliniko", logo: "🏥" },
  { name: "Zocdoc", logo: "📋" }
];

 const faqs = [
  {
    question: "Does Callacy work for all types of trade businesses?",
    answer:
      "Yes. Callacy is built for plumbers, electricians, roofers, locksmiths, gas fitters, AC technicians, and any other trades business that relies on the phone to win and manage jobs."
  },
  {
    question: "Can it book jobs directly into my scheduling software?",
    answer:
      "Absolutely. Callacy integrates with your existing job management tools and books appointments in real time with no double-bookings and no manual follow-up needed from your team."
  },
  {
    question: "How does it handle emergency calls?",
    answer:
      "Callacy detects high-priority situations like gas leaks, electrical faults, and flooding the moment they are mentioned and escalates those calls instantly to the right person without delay."
  },
  {
    question: "What happens after hours?",
    answer:
      "Callacy operates around the clock. After-hours calls are answered with the same professional experience as business hours, with jobs booked, leads captured, and emergencies escalated immediately."
  },
  {
    question: "How long does setup take?",
    answer:
      "Most trades businesses are up and running within a few business days. Callacy connects to the tools you already use so nothing needs entering twice and no technical work is required on your end."
  }
];

 const businessNeeds = [
  {
    icon: Clock,
    title: "Round-the-Clock Answering",
    description:
      "Complete coverage so no customer ever goes unanswered, even on weekends and public holidays."
  },
  {
    icon: CalendarCheck,
    title: "Job Scheduling",
    description:
      "Automated booking that syncs directly with your existing job management software in real time."
  },
  {
    icon: MessageSquare,
    title: "Smart Call Routing",
    description:
      "Each call is sent to the right tradesperson or team member based on what the customer actually needs."
  },
  {
    icon: Shield,
    title: "HIPAA Compliant",
    description:
      "Enterprise-grade security that keeps every customer conversation and detail fully protected."
  },
  {
    icon: PhoneIncoming,
    title: "Emergency Detection",
    description:
      "High-priority situations like gas leaks or electrical faults are flagged and escalated the moment they are identified."
  },
  {
    icon: AlertCircle,
    title: "Zero Setup Friction",
    description:
      "Callacy connects to the tools you already use so nothing gets missed and no data needs entering twice."
  }
];

  return (
    <>

      <PublicHeader />
        <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        
        {/* Top Hero Section */}
                {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/au" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/au/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Tradies</li>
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
                Tradies
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">
                AI Receptionist for <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Tradies</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Callacy answers every call to your trades business around the clock, books jobs, handles routine questions, and escalates urgent requests instantly so you can stay on the tools.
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
          <div className="flex flex-wrap justify-center gap-6 text-2xl text-gray-600 dark:text-gray-300">
                <div className="flex items-center gap-2">
                  <Shield className="w-6 h-6 text-green-500" />
                  <span className="font-medium">HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-6 h-6 text-blue-500" />
                  <span className="font-medium">24/7 Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-500" />
                  <span className="font-medium">Set Up in Minutes</span>
                </div>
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
              <p className=" text-sm font-medium mb-4">THE PROBLEM</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold  mb-8">
               Your Phone Is Losing You Work
              </h1>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
               For plumbers, electricians, roofers, locksmiths, gas fitters, and AC technicians, missed calls are missed jobs. Here is where most trade businesses bleed leads every single day.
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
              There's water pouring from under my kitchen sink right now. Can someone come out today?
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
          24/7 Answering Service for Tradies
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Answer Every Customer Call at Any Time of Day
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Callacy works as a full-time answering service for your trade business, around the clock, including nights, weekends, and public holidays. Unlike voicemail or a generic call center, it understands the trade. It greets customers properly, asks the right questions about the job and the issue, and routes calls by urgency so you can stay focused on the tools instead of the phone.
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
          Automated Job Booking for Trade Businesses
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Automate Routine Phone Calls and Capture Job Details
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Booking a job shouldn't take a ten-minute conversation. Callacy's automated scheduling can book, reschedule, or confirm jobs directly over the phone. The customer's name, address, job type, issue description, and preferred time all flow straight into your calendar or job management software without any manual data entry. And it works across every trade, so whether your team includes a <Link href="/au/industries/gas-fitter" className='text-primary underline'>gas fitter</Link> on call or you run a side <Link href='/au/industries/locksmith' className='text-primary underline'>locksmith service</Link>, the same receptionist covers every line.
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
              Can I move my Tuesday job to Thursday instead?
            </p>
          </div>
          <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
              Callacy AI
            </p>
            <p className="text-gray-900 dark:text-white text-sm">
              Done. I've moved your appointment to Thursday at 10 AM. You'll get a confirmation text shortly.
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
              This is Mark Davies. The hot water system at our Brunswick office is playing up again. Need someone this week.
            </p>
          </div>
          <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
              Callacy AI
            </p>
            <p className="text-gray-900 dark:text-white text-sm">
              Got it, Mark. I've logged your request and flagged it as a repeat issue. A tradie will give you a call back within 2 hours.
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
          When a customer leaves a message, every detail matters: the address, the job details, the issue, the phone number. Callacy captures call details with 99.8% transcription accuracy and delivers clean, complete records to your team after every call, so nothing gets lost between the job site and the office.
        </p>
      </motion.div>
    </div>
  </div>
</section>
        {/* Why Tradies Choose Callacy */}

          <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Trade Needs</h2>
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
          <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-7xl flex justify-center items-center mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-5xl"
            >
              <h2 className="text-3xl sm:text-5xl text-center font-bold mb-8">
                Why Trades Businesses Across Australia Choose Callacy
              </h2>
              <div className="space-y-5 text-gray-600 dark:text-gray-300 text-xl leading-relaxed">
                <p>
                  When you are on the tools, answering calls is not possible. Every missed call from a plumber, electrician, roofer, locksmith, gas fitter, or AC technician is a job that goes straight to a competitor.
                </p>
                <p>
                  Callacy answers every call around the clock, books jobs into your software, handles common questions, and escalates urgent situations immediately. No voicemail. No missed leads. No after-hours gaps.
                </p>
                <p>
                  When customers reach a helpful voice that books their job on the spot, their confidence in your business grows. Callacy delivers that experience on every call, any time of day.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
         <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">The Smarter Front Desk</span>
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
                    <span className="text-green-600 font-medium">24/7 answering with no gaps or limits</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Instant pickup under one second</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Scales as your job volume grows</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">No sick days, leave, or staff turnover</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Up to 90% lower cost than a receptionist</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Emergency detection on every call</span>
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
                  <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Traditional Reception Team</span>
                </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Limited to standard business hours</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Hold times and engaged tones</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Capped by how many staff you hire</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Affected by absences and resignations</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">High ongoing salary and overhead costs</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Urgent calls can slip through the cracks</span>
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
          Your AI Receptionist for Tradies
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          Your AI Receptionist for Tradies Handles Calls Like Your Best Staff Member
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Natural Conversation Flow",
              body: "Customers speak naturally, without rigid scripts or robotic prompts. The AI understands trade terminology, context, and tone so every conversation feels genuine.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Intelligent Routing",
              body: "Calls are automatically directed to the right tradesperson or team member based on what the customer actually needs.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Seamless Integration",
              body: "Connects directly with your existing job management software so nothing falls through the cracks and no data needs entering twice.",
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
                desc: "A customer dials your trades business number. Callacy picks up instantly and listens.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "The AI understands intent and selects the right response path in real time.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "A job is booked, a message is recorded, or the call is transferred to the right person.",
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Three Steps, Zero Missed Calls</h2>
            </motion.div>

           <HowItWorksCards items={howItWorks}/>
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
                Works With the Tools You Already Use
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Callacy connects seamlessly with the software your trades business already relies on.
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
                Stop Letting Missed Calls Cost You Jobs
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every unanswered call is a job booked with someone else. Give your trades business a 24/7 AI answering service that keeps you competitive at every hour.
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
          <PublicFooter/>
      </div>
    </>
  );
}