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
  ArrowDown,
  Brain,
  BookOpen,
  PhoneCall,
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import HowItWorksCards from "@/components/Industry/HowItWorksCards";
import { Link } from "wouter";

export default function PhysiotherapyPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist Built for Physiotherapy Clinics Across the UK | Callacy",
    description:
      "Callacy answers every call to your physiotherapy clinic 24/7, books and reschedules appointments straight into your practice software, and flags urgent injury calls without delay. GDPR compliant, 256-bit encrypted.",
    canonical: "https://callacy.com/uk/industries//physiotherapist",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Calls You Miss After Closing",
      description:
        "Your clinic might shut at half five, but injuries don't keep office hours. A patient who tweaks their back on a Sunday evening will ring round until somebody picks up, and if that's not you, it's your nearest competitor.",
    },
    {
      icon: Calendar,
      title: "Reception Tied Up With Bookings",
      description:
        "Your front desk team ends up spending half their morning on the phone juggling the diary instead of greeting the patients already sitting in your waiting room.",
    },
    {
      icon: Phone,
      title: "Patients Left on Hold",
      description:
        "Nobody wants to sit on hold for ten minutes just to book a physio appointment. Long waits push people to hang up and try the next clinic on the list.",
    },
    {
      icon: FileText,
      title: "The Same Questions, Over and Over",
      description:
        "\"Do you take NHS referrals?\" \"What's your cancellation policy?\" \"Are you near the train station?\" Reception staff answer the same handful of questions dozens of times a week, and Callacy can take that off their plate entirely.",
    },
    {
      icon: User,
      title: "Reception Overwhelmed at Peak Times",
      description:
        "Monday mornings and the run-up to a bank holiday weekend bring a flood of calls all at once, and a small front desk team simply can't keep pace without something slipping through.",
    },
    {
      icon: AlertTriangle,
      title: "Urgent Calls Lost in the Mix",
      description:
        "When someone rings after surgery with swelling or sharp pain, that call needs to reach a physio fast. Callacy spots the urgency and flags it straight away, so nothing serious sits in a voicemail inbox.",
    },
  ];

  const howItWorks = [
    {
      icon: <PhoneCall className="w-6 h-6" />,
      id: 1,
      title: "Picks Up Every Call Instantly",
      description:
        "The second a patient calls your clinic, Callacy answers. No ringing out, no diverting to voicemail.",
    },
    {
      icon: <Brain className="w-6 h-6" />,
      id: 2,
      title: "Understands What They Need",
      description:
        "Using AI built for healthcare conversations, Callacy works out whether the patient wants to book in, ask about pricing, or get directions, and replies in a calm, natural voice.",
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      id: 3,
      title: "Books, Routes or Resolves on the Spot",
      description:
        "A booking goes straight into your calendar. A query for a specific physio gets routed to them. A common question gets answered there and then.",
    },
  ];

  const clinicWorkflows = [
    "Booking and rescheduling appointments",
    "New patient enquiries and screening questions",
    "Billing, insurance and payment queries",
    "Urgent injury and post-op call handling",
    "Cover for calls outside clinic hours",
    "Chasing up missed or follow-up appointments",
    "GP and consultant referral questions",
    "General clinic information (location, parking, opening times)",
  ];

  const integrations = [
    { name: "Cliniko", logo: "🩺" },
    { name: "TM3", logo: "📋" },
    { name: "Jane", logo: "🗂️" },
    { name: "Power Diary", logo: "📅" },
    { name: "Google Calendar", logo: "📆" },
    { name: "Zapier", logo: "⚡" },
  ];

  const faqs = [
    {
      question: "Can Callacy book physiotherapy appointments straight into our practice software?",
      answer:
        "Yes. Callacy connects with platforms such as Cliniko, TM3 and Jane through direct integrations. When a patient books over the phone, the appointment is confirmed and added to your diary in real time, with nothing for your team to type in by hand.",
    },
    {
      question: "What happens if a patient calls about a flare-up or an urgent injury?",
      answer:
        "Callacy recognises language that signals urgency and flags the call immediately, making sure it reaches a physio or your on-call team straight away rather than sitting in a general queue.",
    },
    {
      question: "Can patients ask for a specific physiotherapist when they ring?",
      answer:
        "Yes, patients can request a particular physio by name and Callacy will book them in with that person where availability allows, or offer the next best option if they're fully booked.",
    },
    {
      question: "Does Callacy actually understand physiotherapy terminology?",
      answer:
        "Callacy is trained on healthcare and physiotherapy-specific language, so it understands terms like flare-up, mobilisation, post-op rehab and referral without needing patients to simplify what they're saying.",
    },
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "Round the Clock Coverage",
      description:
        "Callacy doesn't clock off. Patients reach your clinic any hour of the day or night and get a helpful answer straight away, no voicemail, no lost bookings.",
    },
    {
      icon: CalendarCheck,
      title: "Diary Management",
      description:
        "Plugs into the practice software you already use to book, move and confirm appointments without anyone at the desk lifting a finger.",
    },
    {
      icon: MessageSquare,
      title: "Smart Call Sorting",
      description:
        "Not every call deserves the same response. Callacy reads what each call needs and sends it to the right place, whether that's a new patient enquiry, a routine follow-up, or something urgent.",
    },
    {
      icon: Shield,
      title: "GDPR Compliant",
      description:
        "Patient information stays protected. Callacy is built to UK data protection standards, keeping every call and message handled in line with GDPR.",
    },
    {
      icon: PhoneIncoming,
      title: "No Queues, No Waiting",
      description:
        "Calls are picked up the instant they come in. No music, no queue, no patients giving up and ringing the next clinic.",
    },
    {
      icon: AlertCircle,
      title: "Spots Genuine Emergencies",
      description:
        "Callacy recognises when a call needs urgent attention and escalates it immediately, so a serious concern never gets buried under routine bookings.",
    },
  ];

  return (
    <>
      

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.3),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/uk" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/uk/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Physiotherapy</li>
          </ol>
        </nav>

        {/* ── HERO ── */}
        <section className="relative py-16 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="pointer-events-none absolute inset-0"  />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                Physiotherapist
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">
                AI Receptionist Built for <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                  Physiotherapy Clinics Across the UK
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Patients ring your physiotherapy clinic at every hour of the
                day, booking a first appointment, asking about a flare up,
                or trying to shift a session because work got in the way.
                Callacy's AI receptionist takes every one of those calls
                personally and accurately, leaving your physios and front
                desk free to focus on hands-on care instead of the handset.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a
                  href="https://app.callacy.com/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-rose-500/30 transition-all hover:scale-105 active:scale-95"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Statistics */}
          <div className="flex flex-wrap justify-center gap-6 text-2xl text-gray-600 dark:text-gray-300">
                <div className="flex items-center gap-2">
                  <Shield className="w-6 h-6 text-green-500" />
                  <span className="font-medium">GDPR Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-6 h-6 text-blue-500" />
                  <span className="font-medium">24/7 Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-500" />
                  <span className="font-medium">Live in Under a Day</span>
                </div>
              </div>
          </div>
        </section>

        {/* ── PROBLEM ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 dark:text-white text-sm font-medium mb-4">THE PROBLEM</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 dark:text-white mb-8">
                The Phone Shouldn't Be the Bottleneck in Your Clinic
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Whether you run a single-physio practice on the high street
                or a multi-site group across several towns, every call that
                goes unanswered is a patient who books somewhere else.
                Here's where most UK physiotherapy practices lose time and
                patients.
              </p>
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

        {/* ── DARK FEATURE 1 ── */}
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
                  alt="Answer calls any time of day"
                  className="w-full h-72 object-cover rounded-2xl opacity-70"
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>
                      Patient
                    </p>
                    <p className="text-white text-sm font-medium">
                      Hiya, I did my knee in playing five-a-side last night, can I get seen today?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Sorry to hear that. I've got an opening at 11:30 this morning or 3pm this afternoon, which suits you better?
                    </p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-rose-500 dark:text-rose-400 text-sm font-semibold uppercase tracking-widest mb-3">
                  24/7 Answering Service for Physiotherapists
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Picks Up Every Patient Call, Day or Night
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Callacy works as your physiotherapy clinic's full-time
                  answering service, covering early mornings, evenings,
                  weekends and bank holidays without a single gap. It isn't
                  voicemail and it isn't an offshore <Link href='/uk/solutions/ai-call-center' className='text-primary'>call centre reading </Link>
                  from a script. It understands physiotherapy, greets
                  patients properly, asks the right follow-up questions, and
                  sorts calls by urgency so your team stays in the loop
                  without being chained to the desk phone.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── DARK FEATURE 2 ── */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-rose-500 dark:text-rose-400 text-sm font-semibold uppercase tracking-widest mb-3">
                  99.7% Transcription Accuracy
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Captures Every Message Word for Word
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  When a patient leaves a message, the details matter.
                  Callacy logs each call with 99.7% transcription accuracy
                  and passes a clean, complete note to your team straight
                  after, covering the patient's name, number, reason for
                  calling, and anything that needs a follow-up. Nothing gets
                  missed, no callback gets forgotten, and no patient is left
                  wondering whether their message ever reached anyone.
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
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>
                      Patient
                    </p>
                    <p className="text-white text-sm font-medium">
                      It's Tom Whitfield, can someone call me back about my insurance excess for last week's session?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Thanks Tom, I've noted that down and passed it to billing. Expect a call back by the end of day.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── DARK FEATURE 3 ── */}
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
                  alt="Take messages with high accuracy"
                  className="w-full h-72 object-cover rounded-2xl opacity-60"
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>
                      Patient
                    </p>
                    <p className="text-white text-sm font-medium">
                      Could I push my Wednesday session back to Friday instead?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      All sorted, you're booked in for Friday at 9:15am. A confirmation text is on its way to you.
                    </p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-rose-500 dark:text-rose-400 text-sm font-semibold uppercase tracking-widest mb-3">
                  Automated Appointment Scheduling for Physiotherapists
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Books and Reshuffles Appointments Without Lifting a Finger
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Booking a physio session shouldn't mean being stuck on the
                  phone for ten minutes working through a diary. With
                  <Link href='/uk' className='text-primary'>Callacy</Link>, patients can book, move, or <Link href='/uk/solutions/ai-appointment-booking' className='text-primary'>confirm appointments</Link>
                  over the phone in one go. Every detail, patient
                  information, reason for the visit, preferred times, lands
                  directly in your practice management system without
                  anyone at reception typing a thing.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── BUSINESS NEEDS ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Everything a Modern Physio Clinic Needs From Reception
              </h2>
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

        {/* ── COMPARISON ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
                  AI Physiotherapist Receptionist vs Human Receptionist
                </span>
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
                    "Answers calls 24/7, including weekends and bank holidays",
                    "No queue, ever",
                    "Handles any volume of calls at once",
                    "Costs a fraction of an extra staff wage",
                    "Same calm, consistent service on every call",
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
                  <h3 className="text-2xl font-bold text-red-700 dark:text-red-400">Traditional Reception</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Covers opening hours only",
                    "Hold times build up when it's busy",
                    "Capped by however many staff are on shift",
                    "Full salary plus pension and holiday pay",
                    "Quality shifts with energy, mood and workload",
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

        {/* ── CALL HANDLING ── */}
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
          Handles Your Phones Like Your Most Reliable Team Member
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Talks Like a Person, Not a Script",
              body: "Patients speak naturally and Callacy keeps up, picking up on physiotherapy terms, context and tone without sounding robotic.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Routes With Purpose",
              body: "Calls land with the right physio or team member based on what the patient actually needs, not a generic queue.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Fits Into Your Existing Setup",
              body: "Works directly with the practice management software you already rely on, so nothing gets lost between the call and your calendar.",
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
                desc: "A patient rings your clinic and Callacy answers straight away, listening to what they need.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Works out the intent behind the call and decides what to do with it in real time.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "An appointment gets booked, a message gets taken, or the call is sent to the right person.",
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

        {/* ── HOW CALLACY WORKS ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                How Callacy Works for Your Physiotherapy Clinic
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                From the first ring to the final result, Callacy takes care
                of every patient call with speed and a personal touch.
              </p>
            </motion.div>

            <HowItWorksCards items={howItWorks} />
          </div>
        </section>

        {/* ── WORKFLOWS ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Built for Real Physiotherapy Workflows
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {clinicWorkflows.map((workflow, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-white/10 rounded-2xl hover:border-gray-600 transition-colors"
                >
                  <div className="w-2 h-2 bg-red-50 dark:bg-red-900/20 rounded-full mb-4" />
                  <h3 className="font-medium">{workflow}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INTEGRATIONS ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Built to Work With the Tools You Already Use
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Connects smoothly with the software your physiotherapy clinic runs on already.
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

        {/* ── FAQ ── */}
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

        {/* ── CTA ── */}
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
                Stop Letting Patients Slip Through to Someone Else
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every call your physiotherapy clinic misses is a patient who
                needed help and a booking that ended up elsewhere. With
                Callacy, your practice stays reachable, professional and
                ready to respond at any hour.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a
                  href="https://app.callacy.com/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4"
                  >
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
                  <span>256-bit Encrypted</span>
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