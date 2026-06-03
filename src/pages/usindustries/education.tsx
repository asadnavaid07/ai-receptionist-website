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
    title: "24/7 AI Receptionist for Schools & Colleges | Callacy",
    description: "Schools using Callacy cut costs by 60% while answering every student call 24/7. AI phone answering for schools handling admissions, scheduling, and routing.",
    canonical: "https://callacy.com/industries/education",
  });
  const formattedSlug = slug
    ?.split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Missed After-Hours Calls",
      description: "Admissions inquiries and urgent calls arrive outside office hours with no one to answer. Every missed call is a missed enrollment opportunity."
    },
    {
      icon: Calendar,
      title: "Manual Appointment Booking",
      description: "Staff spend hours scheduling campus visits, counselor meetings, and parent-teacher conferences by hand, slowing down the entire institution."
    },
    {
      icon: Phone,
      title: "Long Hold Times",
      description: "Students and parents wait on hold for simple answers about department hours, admission deadlines, and fee structure that an AI can resolve instantly."
    },
    {
      icon: FileText,
      title: "Repetitive FAQ Overload",
      description: "Front desk staff answer the same enrollment and admissions questions dozens of times daily, leaving no bandwidth for complex student needs."
    },
    {
      icon: User,
      title: "Reception Overload",
      description: "A single receptionist cannot handle simultaneous calls from parents, students, and vendors, leading to dropped calls and poor first impressions."
    },
    {
      icon: AlertTriangle,
      title: "Urgent Calls Missed",
      description: "Critical calls from parents about student safety or medical situations get lost in the queue without a smart triage system in place."
    }
  ];

  const howItWorks = [
    {
      id: 1,
      title: "Answers Every Call",
      description: "Callacy picks up every incoming call to your school or college instantly with no wait and no voicemail."
    },
    {
      id: 2,
      title: "Understands and Routes",
      description: "The AI identifies call intent, whether admissions, scheduling, fee queries, or emergencies, and acts accordingly."
    },
    {
      id: 3,
      title: "Books or Notes",
      description: "Schedules appointments, records messages, or notifies the right staff instantly for a real-time response."
    }
  ];

  const educationWorkflows = [
    "Admissions scheduling",
    "New student intake",
    "Existing student follow-up",
    "Emergency call escalation",
    "Department routing",
    "Fee and billing FAQs",
    "Enrollment reminders",
    "Document request handling",
    "After-hours coverage",
    "Referral and visitor capture"
  ];

  const integrations = [
    { name: "HubSpot", logo: "📊" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "PowerSchool", logo: "🎓" },
    { name: "Blackboard", logo: "📋" }
  ];

  const faqs = [
    {
      question: "Can Callacy book appointments directly into our school system?",
      answer: "Yes. Callacy integrates with school management and scheduling platforms through Zapier and native integrations. Student appointments, campus visits, and counselor bookings flow directly into your existing calendar system without any manual entry from your staff."
    },
    {
      question: "How are urgent calls from parents handled?",
      answer: "Callacy's AI detects urgency signals in real time. Mentions of student safety, medical issues, or behavioral incidents are immediately escalated to the designated staff member, bypassing standard routing so critical situations always reach the right person fast."
    },
    {
      question: "Is student information kept secure and private?",
      answer: "Absolutely. All call data, transcripts, and student information are handled in compliance with FERPA privacy standards for educational institutions. Your data is encrypted and never shared or sold to any third party."
    },
    {
      question: "Does it handle after-hours calls for schools?",
      answer: "Yes, that is one of the biggest advantages. Callacy operates around the clock, answering admissions inquiries, recording absence notifications, and scheduling callbacks even when your office is closed. No call is ever missed regardless of the time."
    },
    {
      question: "Can calls be routed to specific departments or staff?",
      answer: "Yes. You configure routing rules based on call type. Admissions calls go to the admissions office, fee inquiries go to accounts, and counseling requests go to the guidance team. Callacy follows your institution's structure precisely."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 AI Answering",
      description: "No call goes unanswered on nights, weekends, or holidays. Never lose a prospective student again."
    },
    {
      icon: CalendarCheck,
      title: "Appointment Scheduling",
      description: "Campus tours, counselor sessions, and parent meetings are booked automatically with zero manual effort from your staff."
    },
    {
      icon: MessageSquare,
      title: "Intelligent Triage",
      description: "Routes admissions calls, fee inquiries, and urgent parent calls to the right staff member right away."
    },
    {
      icon: Shield,
      title: "HIPAA Compliant ",
      description: "Student data is handled with the highest privacy standards required for educational institutions."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description: "Every caller, whether a student, parent, or staff member, gets an instant response with no hold time."
    },
    {
      icon: AlertCircle,
      title: "Emergency Detection",
      description: "Automatically escalates urgent calls about student safety, medical issues, or campus emergencies to the right person."
    }
  ];

  return (
    <>
      <title>24/7 AI Receptionist for Schools & Colleges | Callacy</title>
      <meta name="description" content="Schools using Callacy cut costs by 60% while answering every student call 24/7. AI phone answering for schools handling admissions, scheduling, and routing." />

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
                <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent capitalize">AI Receptionist for Education</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Callacy is a 24/7 AI receptionist built for schools, colleges, and educational institutions. It handles every admissions call, appointment request, and parent inquiry automatically so your staff can focus on what matters.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-black hover:bg-gray-800 text-white px-8 py-4">
                    Book a Free Demo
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
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">24/7</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-green-600 font-medium">Call Answering</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">99.8%</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-yellow-600 font-medium">Transcription Accuracy</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">60%</span>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-green-600 font-medium">Cost Reduction</span>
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
              <p className="text-red-500 text-sm font-medium mb-4">THE PROBLEM</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 mb-8">
                Education Calls Shouldn't Slow Down Your Staff
              </h1>
              <p>Phone lines are the lifeline of every school and college. They are also the biggest source of frustration for your front desk when students and parents cannot get through.</p>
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
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer every admissions and student call day or night" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">Hi, I would like to know about admission for next year.</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Applications open January 15. Would you like to schedule a campus visit?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-widest mb-2">24/7 School Answering Service</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Answer Every Admissions and Student Call, Day or Night</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Callacy's AI receptionist for schools answers every incoming call instantly. Whether it is an admissions inquiry at 11 PM or a parent calling during peak hours, your school stays responsive. No voicemail, no hold music, and no missed opportunities for enrollment.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 2 */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-widest mb-2">AI Phone Answering for Schools</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Automate Routine Calls and Capture Student Information</h2>
                <p className="text-gray-400 text-lg leading-relaxed">From answering FAQs about course offerings to collecting prospective student details, Callacy handles routine school calls automatically. Your administrative staff can focus on complex tasks while the AI receptionist manages the high-volume inquiries that flood education offices every day.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine school phone calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">Hi, I'm Sofia. I want to apply for BS Computer Science. What is the process?</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Hi Sofia! Applications are open until March 31. Would you like me to schedule a counselor meeting this week?</p>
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
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Parent — 8:47 PM</p>
                    <p className="text-white text-sm font-medium">My son Emmett has a fever and won't be in school tomorrow. Mark him absent and inform his teacher. Roll number 47, Section B, Grade 9.</p>
                  </div>
                  <div className="bg-white dark:bg-gray-900 rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Noted. Emmett marked absent for tomorrow. Class teacher notified and transcript sent to admin.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-widest mb-2">Education Call Answering Service</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Take Messages with 99.8% Transcription Accuracy</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Every student inquiry and parent message is transcribed with near-perfect accuracy and routed to the right department instantly. No more lost sticky notes or misheard messages. Your counselors, registrar, and admissions team receive clean, complete transcripts directly in their workflow.</p>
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your School or College Needs</h2>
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
                <span className="bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">Callacy AI vs Traditional Reception</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">See why schools and colleges are switching to Callacy's virtual receptionist for education instead of relying on traditional front desk teams.</p>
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
                    <span className="text-green-600 font-medium">Available 24/7 including holidays</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">No sick days or staff turnover</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Up to 60% cost reduction</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Scales during enrollment season</span>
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
                    <span className="text-red-600 font-medium">Limited to staff count</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Hold times and queues</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Office hours only</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Absence disrupts service</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">High recurring salary costs</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Requires extra hiring</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* AI Receptionist Check Blocks + Flowchart */}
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
                  <span className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 bg-clip-text text-transparent">Your AI School Receptionist Handles Every Call Professionally</span>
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
                      <p className="text-gray-600 dark:text-gray-300">Admissions officers and counselors receive full call summaries with student details, not just voicemails or missed calls.</p>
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
                      <p className="text-gray-600 dark:text-gray-300">Calls about admissions go to the admissions office, fee inquiries to accounts, and emergencies get immediate escalation to the right staff member.</p>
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
                      <p className="text-gray-600 dark:text-gray-300">Connects directly with your school management system, scheduling tools, and CRM so every booking and note flows into your existing workflow.</p>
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
                    <p className="text-gray-600 dark:text-gray-300 text-sm">A student, parent, or vendor calls your school or college.</p>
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
                    <p className="text-gray-600 dark:text-gray-300 text-sm">AI processes intent: admissions inquiry, scheduling request, fee question, or emergency escalation.</p>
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
                    <p className="text-gray-600 dark:text-gray-300 text-sm">Appointment booked, message logged, or call routed. Full transcript delivered. Zero missed.</p>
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">How Callacy Works for Schools</h2>
              <p className="text-gray-600 dark:text-gray-300">Getting your school's AI phone answering service live takes minutes, not weeks.</p>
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

        {/* Education Workflows */}
        <section className="py-20 bg-white dark:bg-gray-900 text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real Education Workflows</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {educationWorkflows.map((workflow, index) => (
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
                Seamless integration with the software your school or college already uses.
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
              <p className="text-gray-600 dark:text-gray-300">Common questions from schools and colleges exploring our AI receptionist service.</p>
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
                Stop Missing Valuable Admissions Calls
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every missed call is a missed student. Give your school the 24/7 answering support it deserves, intelligent, professional, and always on.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4">
                    Start Your Free Trial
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
                  <span>FERPA Ready</span>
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
