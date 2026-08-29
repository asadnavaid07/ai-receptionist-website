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

export default function MedicalClinicPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "Virtual Receptionist for Medical Clinics in Australia I Callacy",
    description:
      "Patient inquiries handled, appointments booked and follow-ups sent 24/7. Built for Australian medical clinics that need a dependable front desk.",
    canonical: "https://callacy.com/au/industries/medical-clinic",
  });

  const healthcareWorkflows = [
    "Booking and rescheduling patient appointments",
    "Repeat script and test result enquiries",
  ];

  const painPoints = [
    {
      icon: Clock,
      title: "After 5 PM, the Calls Just Stop Being Answered",
      description:
        "A parent rings about a sick toddler at dinner time, hears voicemail, and books the clinic two suburbs over. Callacy answers that call and keeps the patient with you.",
    },
    {
      icon: Calendar,
      title: "One Booking Ties Up the Whole Desk",
      description:
        "Sorting a single appointment can mean five minutes of back and forth while the waiting room grows. The AI handles it in the background so your receptionist keeps people moving.",
    },
    {
      icon: HeadphonesIcon,
      title: "Unwell Callers Will Not Hang On",
      description:
        "Nobody feeling rotten wants to listen to a phone ring out. With no queue to sit in, every caller reaches someone the second they dial.",
    },
    {
      icon: FileText,
      title: "Reception Repeats the Same Lines All Day",
      description:
        "Bulk billing, opening hours, parking, how to get test results. The AI fields these on repeat so your team can focus on the patients in front of them.",
    },
    {
      icon: AlertTriangle,
      title: "Peak Mornings Push Staff Past Breaking Point",
      description:
        "The Monday rush can bury one person under a pile of calls. Callacy soaks up that surge so the pressure never lands on a single set of shoulders.",
    },
    {
      icon: AlertCircle,
      title: "The Serious Call Gets Lost in the Everyday Ones",
      description:
        "Chest pain should never wait behind a repeat prescription. Callacy hears the warning signs and lifts that call to the top straight away.",
    },
  ];

  const features = [
    {
      icon: Clock,
      title: "Round-the-Clock Answering",
      description:
        "A worried patient at midnight still hears a friendly voice.",
    },
    {
      icon: CalendarCheck,
      title: "Hands-Free Scheduling",
      description:
        "Writes straight into the practice software you already use.",
    },
    {
      icon: MessageSquare,
      title: "Built-In Triage",
      description:
        "Judges urgency and points each call where it belongs.",
    },
    {
      icon: Shield,
      title: "Onshore-Standard Security",
      description:
        "Protects every patient record to Australian privacy rules.",
    },
    {
      icon: PhoneIncoming,
      title: "Zero Hold Time",
      description:
        "The phone gets picked up the instant it rings.",
    },
    {
      icon: AlertCircle,
      title: "Urgent-Call Alerts",
      description:
        "Lifts a serious case to the front before it turns into a crisis.",
    },
  ];

  const howItWorks = [
    {
      id: 1,
      icon: <PhoneCall className="w-7 h-7" />,
      title: "It Picks Up Before the Second Ring",
      description:
        "As soon as a call comes in, Callacy is already welcoming the caller with a steady, consistent greeting shaped around your clinic. No waiting, no drop-offs.",
    },
    {
      id: 2,
      icon: <Brain className="w-7 h-7" />,
      title: "It Listens and Answers",
      description:
        "Callacy figures out what the patient is really after and gives them the right answer, whether that is your bulk billing setup, your hours, or the next free appointment.",
    },
    {
      id: 3,
      icon: <CalendarCheck className="w-7 h-7" />,
      title: "It Books, Routes, or Resolves",
      description:
        "Depending on the call, Callacy locks in the booking, passes it to a team member, or clears up the question then and there, all without pulling anyone away from the desk.",
    },
  ];

  const faqs = [
    {
      question: "Can Callacy book appointments straight into our system?",
      answer:
        "Yes. It connects to most medical booking platforms through native API or Zapier, so appointments appear in your schedule in real time without anyone keying them in twice.",
    },
    {
      question: "What happens when an urgent medical call comes through?",
      answer:
        "Callacy is built to recognise the red flags, things like chest pain, breathing difficulty, or a high fever in a young child, and instantly routes that call to your on-call clinician or chosen staff member. Serious cases never sit in a queue.",
    },
    {
      question: "Will my patients realise they are speaking to an AI?",
      answer:
        "Most will not think twice about it. Callacy talks naturally and warmly, so callers feel like they have reached a helpful member of your front desk rather than a machine.",
    },
    {
      question: "Does it genuinely work after hours?",
      answer:
        "Yes, around the clock, every day of the year, weekends and public holidays included. The calls that used to disappear overnight now get answered.",
    },
    {
      question: "Is our patient data kept safe?",
      answer:
        "Absolutely. Callacy protects every record to strict Australian privacy and data security standards, and call details only ever reach the staff you have authorised.",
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
            <li className="text-black dark:text-white">Medical Clinic</li>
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
                Medical Clinic
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 leading-tight">
                AI Receptionist for Your {" "}
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Medical Clinic Australia</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                Medical clinics are busier than ever, and the front desk usually pays the price. While your receptionist is mid check-in or on hold with pathology, three more calls go unanswered. Callacy steps in as a 24/7 AI receptionist that greets every patient warmly, fills your appointment book, and quietly catches the urgent calls your team simply cannot get to in time.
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
                  <span className="font-medium">0.2s Latency</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-6 h-6 text-green-500" />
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
                The Front Desk Cannot Be in Three Places at Once
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
                Great care starts long before the patient sits down with the doctor. It starts on the phone, and that is exactly where most clinics are quietly bleeding patients.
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
                  alt="Answer every caller at any time of day"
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
                      My son has a high fever and just will not settle. What should I do?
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
                      I hear you, let us get this sorted right now. I am marking it urgent, taking down his age and symptoms, and putting you through to our on-call clinician.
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
                  24/7 ANSWERING FOR MEDICAL PRACTICES
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  A Real Voice on the Line, Day or Night
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed">
                  Forget voicemail and forget a far-off call centre working from a script. Callacy is a round-the-clock answering service that actually speaks the language of a clinic, whether you run a GP practice, a <Link href='/au/industry/dental' className='text-primary underline'>dental surgery</Link>, or a specialist room. It can tell a routine booking apart from someone who needs help now, collects exactly the right information, and decides the next step on its own, so your team is free to look after the patients already in the building.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── SECTION 4: FEATURE — MESSAGE ACCURACY ── */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
                  MESSAGE ACCURACY
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Notes You Can Actually Rely On
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  A message jotted down wrong is a callback that never happens and a result a patient never hears about. Whether the caller is after a repeat script or a follow-up with the <Link href='/au/industries/podiatrist' className='text-primary underline'>podiatrist</Link>, Callacy writes up every call with 99.8% accuracy and leaves your team a clean summary the second it hangs up, covering the patient's name, number, why they rang, and what comes next.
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
                  alt="Notes you can actually rely on"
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
                      Hi, this is Olivia. I need a repeat script for my blood pressure tablets.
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
                      All done, Olivia. I have noted your repeat script and passed it to your doctor. Expect a call back within a couple of hours.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── SECTION 5: FEATURE — AUTOMATED SCHEDULING ── */}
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
                  alt="Automated scheduling for medical clinics"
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
                      Can I shift my Tuesday appointment with Dr Lee to later that week?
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
                      Of course. You are now seeing Dr Lee on Thursday at 10 AM, and your confirmation is already on the way to your phone.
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
                  AUTOMATED BOOKING THAT FILLS THE SCHEDULE
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  From Phone Tag to a Full Appointment Book
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  Booking a standard visit should never take longer than the visit itself. With Callacy, patients arrange, move, or confirm appointments just by talking, and every detail lands in your practice software automatically: who is coming in, why, which doctor they want, and when. No paper diary, no two patients booked into the same slot.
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
                Everything Your Clinic Needs in One Place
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
                    "Handles a flood of calls at once without missing one",
                    "On duty through nights, weekends and public holidays",
                    "Grows with your call volume on day one",
                    "No sick days, no resignations, no gaps",
                    "Trims front desk costs by up to 60%",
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
                    "Stuck on one caller while the rest ring out",
                    "Goes quiet the moment the doors close",
                    "Needs more hires and weeks of training to cope",
                    "Absences and turnover leave the phone uncovered",
                    "Full wages, super and overheads every month",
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
                  Your AI Medical Receptionist
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
                  It Works Like Your Best Person on the Desk
                </h2>

                <div className="space-y-8">
                  {[
                    {
                      title: "It Actually Holds a Conversation",
                      body: "There is no robotic script here. Callacy listens, catches the concern in a patient's voice, and replies with genuine warmth, so even an anxious caller feels properly looked after.",
                      color: "text-blue-600 dark:text-blue-300",
                      bg: "bg-blue-600 dark:bg-blue-500/15",
                      border: "dark:border-blue-500/30",
                      icon: "text-white dark:text-blue-300",
                      glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
                    },
                    {
                      title: "It Knows Where Each Call Should Go",
                      body: "A booking, a billing query and a possible emergency are nothing alike. Callacy reads each one correctly and sends it to the right queue, the right staff member, or straight to the urgent line.",
                      color: "text-purple-600 dark:text-purple-300",
                      bg: "bg-purple-600 dark:bg-purple-500/15",
                      border: "dark:border-purple-500/30",
                      icon: "text-white dark:text-purple-300",
                      glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
                    },
                    {
                      title: "It Fits the System You Already Have",
                      body: "Appointments, notes and call records drop neatly into your existing practice management software, so your team learns nothing new and changes nothing.",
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
                    How a Call Actually Flows
                  </h3>

                  <div className="space-y-6">
                    {[
                      {
                        icon: PhoneIncoming,
                        iconBg: "bg-background text-blue-600",
                        label: "The Phone Rings and Callacy Answers",
                        desc: "First ring, every single time, with nobody left waiting.",
                      },
                      {
                        icon: Zap,
                        iconBg: "bg-background text-purple-600",
                        label: "It Works Out What the Caller Needs",
                        desc: "Callacy listens, reads the intent, and chooses the next step on the spot.",
                      },
                      {
                        icon: CalendarCheck,
                        iconBg: "bg-background text-green-600",
                        label: "It Finishes the Job",
                        desc: "The appointment is booked, the message is logged, or the call goes to the right person.",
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
                How Callacy Works for Your Medical Clinic
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                From the first ring to the final outcome, Callacy handles every caller
                with speed, accuracy, and care.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative items-stretch">
              {howItWorks.map((step, index) => {
                const palette = [
                  {
                    gradient: "from-blue-500 to-indigo-600",
                    shadow: "shadow-blue-500/30",
                    glow: "group-hover:shadow-blue-500/20",
                    label: "bg-blue-50 dark:bg-blue-950/40 border-blue-200/80 dark:border-blue-800/50",
                    tag: "text-blue-600 dark:text-blue-400",
                  },
                  {
                    gradient: "from-violet-500 to-purple-600",
                    shadow: "shadow-violet-500/30",
                    glow: "group-hover:shadow-violet-500/20",
                    label: "bg-violet-50 dark:bg-violet-950/40 border-violet-200/80 dark:border-violet-800/50",
                    tag: "text-violet-600 dark:text-violet-400",
                  },
                  {
                    gradient: "from-amber-500 to-orange-500",
                    shadow: "shadow-amber-500/30",
                    glow: "group-hover:shadow-amber-500/20",
                    label: "bg-amber-50 dark:bg-amber-950/40 border-amber-200/80 dark:border-amber-800/50",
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
                    <span
                      className={`absolute -bottom-4 -right-2 text-8xl font-black leading-none select-none opacity-[0.07] ${p.tag} pointer-events-none`}
                    >
                      {String(step.id).padStart(2, "0")}
                    </span>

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

                    <p className={`mb-2 text-[10px] font-extrabold uppercase tracking-widest ${p.tag}`}>
                      Step {String(step.id).padStart(2, "0")}
                    </p>

                    <h3 className="relative z-10 mb-3 text-xl font-bold leading-snug text-foreground">
                      {step.title}
                    </h3>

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
        <section className="py-16 dark:bg-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Built for the Way Clinics Actually Run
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
                ))}
              </div>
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
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">Stop Letting Good Calls Go to Voicemail</h2>
              <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                Every call that rings out is a patient who found someone else to look after them. Callacy keeps your practice answered, organised and responsive no matter the time, giving your team space to breathe and your patients the care they walked in for.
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
                  <span>Secure &amp; Ready</span>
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