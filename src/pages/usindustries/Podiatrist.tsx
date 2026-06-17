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
  Footprints,
  Siren,
  ClipboardCheck,
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { Link } from "wouter";
export default function PodiatristsPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Phone Answering Service for Podiatrists | Callacy",
    description:
      "Patient calls answered, appointments booked, and urgent foot care calls routed automatically. Callacy keeps your podiatry practice reachable around the clock.",
    canonical: "https://callacy.com/industries/podiatrists",
  });
  const integrations = [
    { name: "HubSpot", logo: "📊" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "ServiceM8", logo: "🔧" },
    { name: "Tradify", logo: "📋" },
  ];
  const painPoints = [
    {
      icon: Clock,
      title: "Missed After-Hours Calls",
      description:
        "Diabetic foot concerns, post-surgery questions, and sudden pain flare-ups do not happen on a schedule. Callacy answers every call at any hour so no patient ever feels ignored.",
    },
    {
      icon: Calendar,
      title: "Patients Not Getting Booked on the First Call",
      description:
        "If a patient has to call back or wait for a callback, they are likely to book elsewhere. Callacy locks in the appointment during the very first conversation.",
    },
    {
      icon: HeadphonesIcon,
      title: "Nobody Available During Busy Periods",
      description:
        "When your phones are busiest, your team is busiest too. Callacy handles the overflow without missing a single call.",
    },
    {
      icon: FileText,
      title: "Basic Questions Pulling Staff Away From Patients",
      description:
        "Insurance coverage, clinic directions, what to expect before a procedure. Callacy answers it all, so your team stays focused on clinical work.",
    },
    {
      icon: AlertTriangle,
      title: "Urgent Calls Not Reaching the Right Person Fast Enough",
      description:
        "A patient describing a worsening wound or severe swelling needs to reach someone immediately. Callacy spots that urgency and routes the call straight away.",
    },
    {
      icon: User,
      title: "After-Hours Gaps Leaving Patients Without Support",
      description:
        "Your practice closes, but patient needs do not. Callacy keeps the line open and captures every detail so your team can follow up first thing in the morning.",
    },
  ];

  const features = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description:
        "No patient ever reaches voicemail. Callacy is live around the clock, including weekends and holidays.",
    },
    {
      icon: CalendarCheck,
      title: "Appointment Scheduling",
      description:
        "Automated booking that syncs directly with your practice management software in real time.",
    },
    {
      icon: MessageSquare,
      title: "Intelligent Triage",
      description:
        "Callacy reads urgency in every call and gets it to the right person without delay.",
    },
    {
      icon: Shield,
      title: "HIPAA Compliant",
      description:
        "Enterprise-grade security built specifically for patient data and practice records.",
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description:
        "Instant pickup on every single call, no exceptions.",
    },
    {
      icon: Siren,
      title: "Emergency Detection",
      description:
        "Critical patient situations are flagged and escalated as soon as they come in.",
    },
  ];

  const howItWorks = [
    {
      id: 1,
      icon: <PhoneCall className="w-7 h-7" />,
      title: "Answers Every Incoming Call",
      description:
        "The moment a patient calls, Callacy picks up. No hold music, no voicemail, no missed opportunities. Every caller gets a professional, personalized greeting from the very first ring.",
    },
    {
      id: 2,
      icon: <Brain className="w-7 h-7" />,
      title: "Understands and Responds Intelligently",
      description:
        "Callacy listens to what the patient is calling about and responds with the right information. It collects details, answers common questions, confirms availability, and walks the caller through next steps without pulling anyone from your team.",
    },
    {
      id: 3,
      icon: <CalendarCheck className="w-7 h-7" />,
      title: "Books, Routes, or Resolves Instantly",
      description:
        "Depending on what the patient needs, Callacy books the visit, flags an urgent situation, or closes the call cleanly. Your staff only gets involved when the situation genuinely calls for it.",
    },
  ];

  const podiatryWorkflows = [
    "New patient intake and first appointment booking",
    "Diabetic foot care and wound related call handling",
    "Orthotic fitting and treatment inquiries",
    "Appointment rescheduling and confirmations",
    "Urgent and emergency call routing",
    "Post-procedure follow-up reminders",
    "Insurance and billing questions",
    "General FAQ handling",
  ];

  const faqs = [
    {
      question: "Can Callacy handle calls from diabetic patients with urgent foot concerns?",
      answer:
        "Yes. Callacy picks up on urgency the moment it hears it. Calls from patients reporting worsening wounds, numbness, or sudden swelling are flagged immediately and routed to the appropriate clinical staff without delay.",
    },
    {
      question: "How does Callacy manage appointment bookings for podiatry procedures?",
      answer:
        "Callacy books appointments in real time during the call. Whether a patient is coming in for nail surgery, an orthotic fitting, or a routine checkup, the visit gets confirmed on the spot, and the details go straight into your scheduling system.",
    },
    {
      question: "Can patients ask about custom orthotics or treatment costs over the phone?",
      answer:
        "Yes. Callacy handles inquiries about treatments, pricing, and what to expect before a procedure so your front desk team does not have to stop what they are doing to answer the same questions repeatedly.",
    },
    {
      question: "What happens when a patient calls outside clinic hours?",
      answer:
        "Callacy operates around the clock, so after-hours callers get a professional response just like they would during the day. All patient details are captured and delivered to your team first thing in the morning, ready to act on.",
    },
    {
      question: "Does Callacy integrate with podiatry practice management software?",
      answer:
        "Yes. Callacy connects with most practice management platforms through direct API integrations and Zapier so bookings, patient notes, and call records flow into your system automatically without any manual entry.",
    },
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
            <li className="text-black dark:text-white">Podiatrists</li>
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
                <Footprints className="w-3.5 h-3.5" />
                Podiatrists
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 leading-tight">
                AI Receptionist for Podiatrists{" "}
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">That Never Misses a Call</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                Most podiatry practices lose patients not because of the quality of care but because
                the phone was not answered in time. Callacy fixes that by staying available around the
                clock, responding to every caller professionally, and booking appointments on the spot
                so your schedule stays full and your patients stay with you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-rose-500/30 transition-all hover:scale-105 active:scale-95">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
              <div className="flex flex-wrap justify-center gap-6 text-2xl text-gray-600 dark:text-gray-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-6 h-6 text-blue-500" />
                  <span className="font-medium">24/7 Availability</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-500" />
                  <span className="font-medium">0.2s Response Time</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-6 h-6 text-green-500" />
                  <span className="font-medium">98% Accuracy</span>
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
                The Bottleneck
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold text-black dark:text-white mb-6">
                Your Podiatry Practice Is Losing Patients It Does Not Even Know About
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
                Between managing treatment rooms, processing referrals, and keeping up with paperwork,
                your front desk team is already at capacity. A ringing phone on top of all that means
                something gets missed. Here is where most podiatry practices quietly lose patients
                every week.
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
                  alt="Answer every patient call at any time"
                  className="w-full h-72 object-cover rounded-2xl opacity-70"
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>
                      Patient
                    </p>
                    <p className="text-white text-sm font-medium">
                      I have been having sharp heel pain for a few days and really need to get seen soon.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      I am sorry to hear that. I have an opening tomorrow at 10 AM and another at 2 PM. Which works better for you?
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
                  24/7 Answering Service for Podiatrists
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Answer Every Patient Call at Any Time of Day
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Callacy operates as a dedicated answering service for your podiatry practice,
                  available every hour, every day, including weekends and public holidays. It greets
                  every caller the right way, listens to what they need, gathers the details that
                  matter, and handles each interaction based on the urgency of the situation. Your
                  front desk stays in control without being buried by call volume.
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
                  Automated Appointment Scheduling for Podiatrists
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Book More Appointments Without the Back and Forth
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Getting a patient onto your calendar should take one call and nothing more. Whether
                  someone is coming in for a nail procedure, a custom orthotic fitting, a follow-up
                  after treatment, or your practice receives referrals from a <Link className='underline text-primary' href='/industries/medical-clinic'>Medical Clinic</Link> or a <Link href='/industry/vet' className='underline text-primary' >local vet treating</Link> patients with mobility-related concerns, Callacy books it on the spot.
                  Patient name, contact number, reason for visit, and preferred time all go directly
                  into your system the moment the call ends, with zero manual work on your end.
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
                      Can I move my Wednesday appointment to Friday morning?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Done. I have moved your appointment to Friday at 9 AM. You will get a confirmation shortly.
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
                  alt="99.8% transcription accuracy"
                  className="w-full h-72 object-cover rounded-2xl opacity-60"
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>
                      Patient
                    </p>
                    <p className="text-white text-sm font-medium">
                      This is Karen Bell. I need to check whether my insurance covers custom orthotics.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Got it, Karen. I have passed that to the team, and someone will call you back within 2 hours.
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
                  When a patient calls to share details about their condition or ask about their
                  treatment plan, every word counts. Callacy records each call with 99.8% transcription
                  accuracy and sends a complete, clean summary to your team right after. Patient name,
                  number, reason for calling, and required follow-up are all there and ready to act on.
                </p>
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
                Everything Your Podiatry Practice Needs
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
                AI Receptionist vs Traditional Reception Team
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
                    "Handles unlimited calls simultaneously",
                    "Available 24 hours a day, 7 days a week",
                    "Scales instantly when call volume spikes",
                    "No sick days, turnover, or retraining needed",
                    "Up to 60 percent reduction in front desk costs",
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
                  <h3 className="text-2xl font-bold text-red-700 dark:text-red-400">Traditional Reception Team</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Limited to one call at a time per staff member",
                    "Restricted to business hours and shift schedules",
                    "Capacity is capped by available headcount",
                    "High turnover means constant hiring and training costs",
                    "High monthly salaries plus overhead expenses",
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
          Your AI Healthcare Agent
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          Your AI Receptionist Handles Patient Calls Like Your Best Staff Member
        </h2>

        <div className="space-y-8">
          {[
  {
    title: "Natural Conversations",
    body: "Callacy does not sound like an automated system. It holds genuine conversations with patients, responds with care, and makes every caller feel heard whether they are booking a routine visit or describing a painful condition.",
    color: "text-blue-600 dark:text-blue-300",
    bg: "bg-blue-600 dark:bg-blue-500/15",
    border: "dark:border-blue-500/30",
    icon: "text-white dark:text-blue-300",
    glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
  },
  {
    title: "Intelligent Routing",
    body: "A patient asking about parking gets a different response than someone calling about a post-surgical wound. Callacy listens to every call and handles it the right way based on what the patient actually needs.",
    color: "text-purple-600 dark:text-purple-300",
    bg: "bg-purple-600 dark:bg-purple-500/15",
    border: "dark:border-purple-500/30",
    icon: "text-white dark:text-purple-300",
    glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
  },
  {
    title: "Seamless Integration",
    body: "Callacy works with the practice management software you already use. Appointment data, patient notes, and call records all flow in automatically so nothing needs to be entered twice.",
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
                desc: "A patient dials your practice number. Callacy answers on the first ring.",
              },
              {
                icon: Zap,
                iconBg:
                  "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Callacy listens, understands what the patient needs, and decides the right action in real time.",
              },
              {
                icon: CalendarCheck,
                iconBg:
                  "bg-background text-green-600 ",
                label: "Outcome",
                desc: "An appointment gets booked, a message gets captured, or the call gets routed to your team.",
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
      How Callacy Works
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

        {/* ── SECTION 9.5: BUILT FOR REAL PODIATRY WORKFLOWS ── */}
        <section className="py-20 bg-white dark:bg-transparent">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="text-red-600 text-sm font-semibold uppercase tracking-widest mb-3">
                Coverage
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-4">
                Built for Real Podiatry Workflows
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-4  mx-auto">
              {podiatryWorkflows.map((workflow, index) => (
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

        {/* ── SECTION 10: TRUST STRIP / INTEGRATIONS ── */}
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
                Seamless integration with the software your plumbing business already uses.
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
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">
                Stop Losing Patients to an Unanswered Phone
              </h2>
              <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                Every missed call is a patient in discomfort who found another provider. With Callacy's
                AI Receptionist, your podiatry practice stays reachable, responsive, and professional
                at any hour. Give your team the breathing room they need and give your patients the
                experience that brings them back every time.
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
                  <span>GDPR Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  <span>HIPAA Ready</span>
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