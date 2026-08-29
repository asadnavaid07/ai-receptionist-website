import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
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
  Lock,
  Phone,
  ArrowRight,
  PhoneCall,
  Brain,
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { Link } from "wouter";

export default function HealthcarePage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Answering Service for Physios in Australia | Callacy",
    description:
      "Never miss a patient call. Callacy's AI answering service books physiotherapy appointments 24/7 and routes urgent calls built for Australian clinics ",
    canonical: "https://callacy.com/au/industries/physiotherapist",
  });
const healthcareWorkflows = [
  "Appointment booking and rescheduling",
  "New patient intake and qualification",
  "Billing and payment questions",
  "Emergency call routing",
  "After-hours patient support",
  "Follow-up call management",
  "Insurance and referral questions",
  "General clinic information"
];
 const painPoints = [
  {
    icon: Clock,
    title: "Missed After-Hours Calls",
    description:
      "Your physio clinic doesn't stop being needed at 5pm. Patients call after hours all the time, and without coverage, those bookings go to your competitor down the road.",
  },
  {
    icon: Calendar,
    title: "Manual Appointment Booking",
    description:
      "Your front desk team shouldn't be spending hours on the phone managing schedules. That time is better spent on patients sitting right in front of them.",
  },
  {
    icon: HeadphonesIcon,
    title: "Long Hold Times",
    description:
      "Nobody wants to wait on hold to book a physiotherapy appointment. Long hold times frustrate patients and lead to drop-offs before they ever get through.",
  },
  {
    icon: FileText,
    title: "Repetitive FAQ Handling",
    description:
      "\"What's your cancellation policy?\" \"Do you bulk bill?\" \"Where are you located?\" Your team answers the same questions dozens of times a week. Callacy handles all of that automatically.",
  },
  {
    icon: AlertTriangle,
    title: "Urgent Calls Missed",
    description:
      "When a patient calls with an urgent injury or post-surgery concern, missing that call isn't just bad for business. It's bad for care. Callacy flags urgent calls so the right person always knows immediately.",
  },
];

 const features = [
  {
    icon: Clock,
    title: "24/7 Answering",
    description:
      "Callacy never sleeps. Patients can call your physiotherapy clinic any time and get immediate, helpful responses. No voicemail, no missed opportunities.",
  },
  {
    icon: CalendarCheck,
    title: "Appointment Scheduling",
    description:
      "Seamlessly connects with your existing practice management software to book, reschedule, and confirm appointments without any manual input from your team.",
  },
  {
    icon: MessageSquare,
    title: "Intelligent Triage",
    description:
      "Not every call needs the same response. Callacy understands the nature of each call and routes it appropriately, whether it's a new patient inquiry, a follow-up, or an urgent one.",
  },
  {
    icon: Shield,
    title: "HIPAA & Privacy Compliant",
    description:
      "Patient data stays protected. Callacy is built with healthcare-grade security standards that meet Australian privacy obligations and best practices.",
  },
  {
    icon: PhoneIncoming,
    title: "Zero Wait Times",
    description:
      "Calls are answered instantly. No hold music, no queues, no frustrated patients hanging up before they book.",
  },
  {
    icon: AlertCircle,
    title: "Emergency Detection",
    description:
      "Callacy identifies emergencies and escalates them immediately, ensuring critical patient calls are never lost in the shuffle.",
  },
];

  const howItWorks = [
  {
    id: 1,
    icon: <PhoneCall className="w-7 h-7" />,
    title: "Answers Every Incoming Call",
    description:
      "The moment a patient calls your physiotherapy practice, Callacy picks up. No delays, no diverting to voicemail.",
  },
  {
    id: 2,
    icon: <Brain className="w-7 h-7" />,
    title: "Understands and Responds Naturally",
    description:
      "Callacy uses advanced AI to understand what each patient needs, whether it's appointment booking, clinic hours, directions, or pricing, and responds in a calm, professional, human-like voice.",
  },
  {
    id: 3,
    icon: <CalendarCheck className="w-7 h-7" />,
    title: "Books, Routes, or Resolves Instantly",
    description:
      "If it's a booking, it goes straight into your calendar. If it needs a staff member, it's routed to the right person. If it's a common question, it's answered on the spot.",
  },
];

  const faqs = [
  {
    question: "Can Callacy book physiotherapy appointments directly into our practice software?",
    answer:
      "Yes. Callacy integrates with platforms such as Nookal, Cliniko, and Power Diary via APIs. When a patient calls to book an appointment, it is confirmed and added to your schedule in real time, with no manual entry required from your team.",
  },
  {
    question: "What happens when a patient calls about an urgent injury or flare-up?",
    answer:
      "Callacy is trained to recognize urgent language, including things like sudden pain, post-surgery concerns, or acute injuries. These calls are immediately flagged and escalated to the right staff member or on-call physiotherapist, so nothing critical is ever missed.",
  },
  {
    question: "Can patients request a specific physiotherapist when they call?",
    answer:
      "Absolutely. You can configure Callacy to ask patients if they have a preferred practitioner and route the booking accordingly. This is especially useful for multi-practitioner clinics where patients have ongoing treatment relationships.",
  },
  {
    question: "Does Callacy understand physiotherapy-specific questions?",
    answer:
      "Yes. Callacy is trained on common questions physiotherapy patients ask, including Medicare and private health cover, referral requirements, what to bring to an initial assessment, treatment types, and more. It answers these accurately so your front desk doesn't have to repeat themselves all day.",
  },
  {
    question: "How does Callacy handle calls outside of clinic hours?",
    answer:
      "Callacy operates 24/7, including evenings, weekends, and Australian public holidays. Patients can book, reschedule, or get clinic information at any hour, and your team comes in the next morning with everything already sorted.",
  },
  {
    question: "Is patient data protected under Australian privacy laws?",
    answer:
      "Yes. Callacy is built with healthcare-grade security and operates in accordance with the Australian Privacy Act and the Australian Privacy Principles (APP). Patient information is handled with the same care and confidentiality your clinic upholds.",
  },
  {
    question: "We already have a receptionist. Can Callacy work alongside them?",
    answer:
      "Definitely. Callacy isn't a replacement for your human team. It's extra capacity. It handles overflow calls, after-hours inquiries, and repetitive questions, so your receptionist can give full attention to patients in the clinic.",
  },
];

  return (
    <>

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/au" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/au/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Physiotherapist</li>
          </ol>
        </nav>

        {/* ── SECTION 1: HERO ── */}
        <section className="py-16 bg-white dark:bg-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                Physiotherapist
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 leading-tight">
                AI Receptionist Built for Every{" "}
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Physiotherapist in Australia</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                Your physiotherapist clinic gets calls at all hours: new patients, urgent injuries, appointment changes. Callacy's AI receptionist answers every single one with care and accuracy, so your team can stay focused on treating patients, not chasing the phone.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-rose-500/30 transition-all hover:scale-105 active:scale-95">
                  Start Free Trail
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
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
            </motion.div>
          </div>
        </section>

        {/* ── SECTION 2: PROBLEM STATEMENT ── */}
        <section className="py-20 bg-gray-50 dark:bg-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-red-600 text-sm font-semibold uppercase tracking-widest mb-3">
                The Problem
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold text-black dark:text-white mb-6">
                Healthcare Calls Shouldn't Slow Down Your Practice
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
                Whether you run a solo physiotherapy practice or a multi-location clinic, missed calls mean missed revenue. Here's what costs you every single day:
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

        {/* ── SECTION 3: FEATURE — ANSWER CALLS ANYTIME ── */}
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
          alt="Answer every patient call at any time of day"
          className="w-full h-72 object-cover rounded-2xl opacity-70"
        />

        <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
          <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">
                P
              </span>
              Patient
            </p>

            <p className="text-white text-sm font-medium">
              I need to book an appointment for my child. It's urgent.
            </p>
          </div>

          <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">
                C
              </span>
              Callacy AI
            </p>

            <p className="text-gray-900 dark:text-white text-sm">
              Of course. I have slots available today at 2 PM and 4 PM. Which
              works better for you?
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
          24/7 ANSWERING SERVICE FOR PHYSIOTHERAPISTS

        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Answer Every Patient Call at Any Time of Day
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed">
          Callacy works as a full-time answering service for your physiotherapy
          practice, available around the clock, including nights, weekends, and
          public holidays. Unlike voicemail or a generic <Link href='/au/solutions/ai-call-center' className='text-primary underline'>call center</Link>, it
          understands <Link href='/au/industries/healthcare' className='text-primary underline'>healthcare</Link>, knows how to greet patients, gathers the right
          information, and routes calls by urgency so your team stays in control
          without being tied to the phone.
        </p>
      </motion.div>
    </div>
  </div>
</section>

        {/* ── SECTION 4: FEATURE — AUTOMATE ROUTINE CALLS ── */}
       <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
          99.8% Transcription Accuracy
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Take Messages with 99.8% Transcription Accuracy
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          When a patient leaves a message, every word matters. Callacy captures
          call details with 99.8% transcription accuracy and delivers clean,
          complete records to your team after every call, including patient name,
          contact number, reason for calling, and any follow-up needed.
        </p>

        <p className="text-gray-400 text-lg leading-relaxed">
          <span className="text-white font-semibold">Message Accuracy:</span>{" "}
          Every message is transcribed in full and delivered to your team
          instantly. No details missed, no callbacks forgotten, no patients left
          waiting without a response.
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
          alt="Take messages with 99.8% transcription accuracy"
          className="w-full h-72 object-cover rounded-2xl opacity-70"
        />

        <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
          <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">
                P
              </span>
              Patient
            </p>

            <p className="text-white text-sm font-medium">
              This is Maria Jones. I need a refill for my blood pressure
              medication.
            </p>
          </div>

          <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">
                C
              </span>
              Callacy AI
            </p>

            <p className="text-gray-900 dark:text-white text-sm">
              Got it, Maria. I've logged your request and sent it to your
              doctor. Expect a callback within 2 hours.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  </div>
</section>

        {/* ── SECTION 5: FEATURE — TRANSCRIPTION ACCURACY ── */}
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
          alt="Automated appointment scheduling for physiotherapists"
          className="w-full h-72 object-cover rounded-2xl opacity-60"
        />

        <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
          <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">
                P
              </span>
              Patient
            </p>

            <p className="text-white text-sm font-medium">
              Can I reschedule my Tuesday appointment to Thursday?
            </p>
          </div>

          <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">
                C
              </span>
              Callacy AI
            </p>

            <p className="text-gray-900 dark:text-white text-sm">
              Done. I've moved your appointment to Thursday at 10 AM. You'll
              receive a confirmation shortly.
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
          AUTOMATED APPOINTMENT SCHEDULING FOR PHYSIOTHERAPISTS
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Automate Routine Calls and Capture Every Patient Detail
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          Booking a physiotherapy appointment should not require a 10-minute
          phone call. With <Link href='/au' className='text-primary underline'>Callacy,</Link> patients can schedule, reschedule, or
          confirm appointments directly over the phone. Every detail, including
          patient information, reason for visit, and preferred time slots, flows
          straight into your practice management system without any manual
          effort from your team.
        </p>

        <div className="border-l-2 border-red-500 pl-5">
          <h3 className="text-xl font-semibold text-white mb-3">
            Stop Chasing Paperwork, Start Focusing on Patients
          </h3>

          <p className="text-gray-400 leading-relaxed">
            Every time your receptionist manually enters a booking, there's a
            chance for error. Callacy captures the right information the first
            time, every time. Patient name, contact number, reason for visit,
            and time preference are all recorded accurately and sent directly
            into your workflow so nothing slips through.
          </p>
        </div>
      </motion.div>
    </div>
  </div>
</section>

        {/* ── SECTION 6: FEATURES GRID ── */}
        <section className="py-20 bg-white dark:bg-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-red-600 text-sm font-semibold uppercase tracking-widest mb-3">
                Features
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4">
                Everything Your Physiotherapy Practice Needs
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

        {/* ── SECTION 7: COMPARISON TABLE ── */}
        <section className="py-20 bg-gray-50 dark:bg-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4">
                AI Physiotherapist Receptionist vs Human Receptionist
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
                    "24/7 Unlimited",
                    "Hold times None",
                    "Handles unlimited calls",
                    "Fraction of staffing cost",
                    "Same quality every call",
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
                    "Business hours only",
                    "Common during busy periods",
                    "Limited by staff capacity",
                    "Full-time salary + super + leave",
                    "Varies day to day",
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

        {/* ── SECTION 8: HOW IT HANDLES CALLS ── */}
      <section className="py-20 bg-white dark:bg-[#050000]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-red-600 dark:text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
          Your AI Physiotherapist Agent
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          Your AI Physiotherapist Receptionist Handles Calls Like Your Best Staff Member
        </h2>

        <div className="space-y-8">
          {[
  {
    title: "Natural Conversation Flow",
    body: "Patients talk naturally, no scripts or robotic prompts. Callacy understands medical terms, context, and tone.",
    color: "text-blue-600 dark:text-blue-300",
    bg: "bg-blue-600 dark:bg-blue-500/15",
    border: "dark:border-blue-500/30",
    icon: "text-white dark:text-blue-300",
    glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
  },
  {
    title: "Intelligent Routing",
    body: "Calls are directed to the right physiotherapist or staff member based on patient intent.",
    color: "text-purple-600 dark:text-purple-300",
    bg: "bg-purple-600 dark:bg-purple-500/15",
    border: "dark:border-purple-500/30",
    icon: "text-white dark:text-purple-300",
    glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
  },
  {
    title: "Seamless Integration",
    body: " Connects directly with your existing practice management software, so nothing falls through the cracks.",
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
                iconBg:
                  "bg-background text-blue-600 ",
                label: "Incoming Call",
                desc: "Patient dials your clinic. Callacy picks up instantly and listens.",
              },
              {
                icon: Zap,
                iconBg:
                  "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Understands patient intent and decides the right action in real time",
              },
              {
                icon: CalendarCheck,
                iconBg:
                  "bg-background text-green-600 ",
                label: "Outcome",
                desc: "Appointment booked, message taken, or call routed to the right person.",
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

        {/* ── SECTION 9: HOW CALLACY WORKS ── */}
        <section className="py-20 bg-gray-50 dark:bg-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="text-center mb-12"
  >
    <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4">
      How Callacy Works for Your Physio Clinic
    </h2>
    <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
      From the first ring to the final outcome, Callacy handles every patient
      call with speed, accuracy, and care.
    </p>
  </motion.div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative items-stretch">
  {howItWorks.map((step, index) => {
    const palette = [
      {
        gradient: "from-blue-500 to-indigo-600",
        shadow: "shadow-blue-500/30",
        glow: "group-hover:shadow-blue-500/20",
        label:
          "bg-blue-50 dark:bg-blue-950/40 border-blue-200/80 dark:border-blue-800/50",
        tag: "text-blue-600 dark:text-blue-400",
      },
      {
        gradient: "from-violet-500 to-purple-600",
        shadow: "shadow-violet-500/30",
        glow: "group-hover:shadow-violet-500/20",
        label:
          "bg-violet-50 dark:bg-violet-950/40 border-violet-200/80 dark:border-violet-800/50",
        tag: "text-violet-600 dark:text-violet-400",
      },
      {
        gradient: "from-amber-500 to-orange-500",
        shadow: "shadow-amber-500/30",
        glow: "group-hover:shadow-amber-500/20",
        label:
          "bg-amber-50 dark:bg-amber-950/40 border-amber-200/80 dark:border-amber-800/50",
        tag: "text-amber-600 dark:text-amber-400",
      },
    ];

    const p = palette[index % palette.length];

    return (
      <motion.div
  key={index}
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: index * 0.15 }}
  whileHover={{ y: -6 }}
  className={`
    group relative flex h-full flex-col items-center overflow-hidden rounded-2xl
    border border-border/60
    bg-background
    p-7 text-center
    shadow-md hover:shadow-xl ${p.glow}
    transition-all duration-300
  `}
>
  {/* Top Gradient Line */}
  

  {/* Background Watermark Number */}
  <span
    className={`absolute -bottom-4 -right-2 text-8xl font-black leading-none select-none opacity-[0.07] ${p.tag} pointer-events-none`}
  >
    {String(step.id).padStart(2, "0")}
  </span>

  {/* Icon Box */}
  <div
    className={`
      relative z-10 mb-6 flex h-16 w-16 items-center justify-center rounded-2xl
      bg-gradient-to-br ${p.gradient}
      text-white shadow-xl ${p.shadow}
      ring-4 ring-white dark:ring-slate-950
      transition-transform duration-300 group-hover:scale-110
    `}
  >
    {step.icon}
  </div>

  {/* Step Label */}
  <p
    className={`mb-2 text-[10px] font-extrabold uppercase tracking-widest ${p.tag}`}
  >
    Step {String(step.id).padStart(2, "0")}
  </p>

  {/* Title */}
  <h3 className="relative z-10 mb-3 text-xl font-bold leading-snug text-foreground">
    {step.title}
  </h3>

  {/* Description */}
  <p className="relative z-10 text-sm leading-relaxed text-muted-foreground">
    {step.description}
  </p>
</motion.div>
    );
  })}
</div>
</div>
        </section>

        {/* ── SECTION 10: TRUST STRIP ── */}
        <section className="py-16 dark:bg-transparent ">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Built for Real Physiotherapy Workflows
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {healthcareWorkflows.map((workflow, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 rounded-2xl hover:border-gray-600 transition-colors"
                >
                  <div className="w-2 h-2 bg-red-500 rounded-full mb-1"></div>
                  <h3 className="font-medium">{workflow}</h3>
                </motion.div>
              ))}</div>
            </motion.div>
          </div>
        </section>

        {/* ── SECTION 11: FAQ ── */}
        <section className="py-20 bg-white dark:bg-transparent">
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
                  className="border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden"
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

        {/* ── SECTION 12: FINAL CTA ── */}
        <section className="py-24 bg-red-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">Stop Losing Patients to Missed Calls</h2>
              <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Every unanswered call at your physiotherapy clinic is a patient who didn't get the help they needed, and a booking that went elsewhere. With Callacy, your practice stays accessible, professional, and fully responsive around the clock.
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
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  <span>256-bit Encrypted</span>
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
