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
  Stethoscope,
  Pill,
  Receipt,
  ClipboardPlus,
  Siren,
  BellRing,
  FileCheck2,
  CircleHelp,
  ClipboardCheck,
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { Link } from "wouter";
import HowItWorksCards from "@/components/Industry/HowItWorksCards";

export default function MedicalClinicsPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for UK Medical Clinics | Callacy",
    description:
      "Callacy answers every patient call 24/7, books appointments straight into your practice software, and flags urgent calls. Built for UK GP surgeries and private clinics.",
    canonical: "https://callacy.com/uk/industries/medical-clinic",
  });

  const painPoints = [
    {
      icon: Clock,
      title: "Evenings and Weekends Go Unanswered",
      description:
        "A mum ringing about her child's temperature at 7pm gets nothing but voicemail and ends up calling a different surgery instead. With Callacy on the line, that booking stays in your diary, not someone else's.",
    },
    {
      icon: Calendar,
      title: "One Caller Can Tie Up the Whole Line",
      description:
        "Working through a single booking by hand can eat five or six minutes while the waiting room fills up. Callacy handles it quietly in the background so reception keeps the queue moving.",
    },
    {
      icon: HeadphonesIcon,
      title: "Nobody Feeling Poorly Wants to Hold",
      description:
        "A patient who is unwell will not sit through a ringing phone or a queue message. With Callacy there is no hold music. Every call gets answered straight away.",
    },
    {
      icon: FileText,
      title: "The Same Few Questions, All Day Long",
      description:
        "Surgery hours, parking, how to get a test result, whether you're taking new NHS patients. Callacy answers these on repeat so your team's time goes to the people in front of them.",
    },
    {
      icon: User,
      title: "Flu Season Pushes Reception to Breaking Point",
      description:
        "Winter and the Monday morning rush can flood one desk with more calls than it can handle. Callacy absorbs that spike so it never lands on a single member of staff.",
    },
    {
      icon: AlertTriangle,
      title: "A Genuine Emergency Can Get Buried",
      description:
        "Chest pain or breathing trouble should never sit behind a repeat prescription query. Callacy picks up on the warning signs and moves that call to the front straight away.",
    },
  ];

  const features = [
    {
      icon: Clock,
      title: "Round the Clock Answering",
      description:
        "A patient ringing at 2am still gets a calm, helpful voice.",
    },
    {
      icon: CalendarCheck,
      title: "Hands Free Scheduling",
      description:
        "Bookings land directly in the practice software your reception team already uses, no typing required.",
    },
    {
      icon: MessageSquare,
      title: "Built In Triage",
      description:
        "Works out how urgent a call is and gets it in front of the right person.",
    },
    {
      icon: Shield,
      title: "GDPR and NHS Standard Security",
      description:
        "Handles patient data in line with UK GDPR and NHS data security expectations.",
    },
    {
      icon: PhoneIncoming,
      title: "No Hold Time",
      description:
        "The phone is answered the instant it rings, every time.",
    },
    {
      icon: Siren,
      title: "Urgent Call Alerts",
      description:
        "A serious case is spotted and pushed forward long before it has the chance to escalate.",
    },
  ];
  const integrations = [
    { name: "EMIS Web", logo: "🩺" },
    { name: "SystmOne", logo: "💊" },
    { name: "Vision", logo: "🏥" },
    { name: "Cliniko", logo: "📋" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
  ];

  const howItWorks = [
    {
      id: 1,
      icon: <PhoneCall className="w-7 h-7" />,
      title: "It's There From the Very First Ring",
      description:
        "Whoever rings, Callacy is already there with a calm, professional greeting that reflects your clinic, not a generic message. There's no gap and no chance of the call dropping out.",
    },
    {
      id: 2,
      icon: <Brain className="w-7 h-7" />,
      title: "It Listens and Gives a Proper Answer",
      description:
        "Callacy works out what the patient actually needs and responds accurately, whether that's your opening hours, how referrals work at your practice, or the next available slot.",
    },
    {
      id: 3,
      icon: <CalendarCheck className="w-7 h-7" />,
      title: "It Books, Routes, or Sorts It There and Then",
      description:
        "Depending on the call, Callacy confirms the booking, loops in a colleague, or answers the question outright, and your reception staff never has to step away from what they're already doing.",
    },
  ];

  const clinicalWorkflows = [
    "Sorting out new bookings and shifting existing ones",
    "Repeat prescription and test result enquiries",
    "Billing and private payment questions",
    "New patient registration and NHS sign-ups",
    "Urgent call routing to the right clinician",
    "Appointment reminders and missed appointment follow-ups",
    "Private health insurance queries",
    "General questions about the practice",
  ];

  const faqs = [
    {
      question: "Does Callacy actually book into our diary, or just take a message?",
      answer:
        "It books directly. Callacy links up with most UK practice management platforms, including EMIS Web and SystmOne, either natively or through Zapier, so a slot is reserved in real time and nobody has to copy it across by hand afterwards.",
    },
    {
      question: "What happens when a genuinely urgent call comes through?",
      answer:
        "Callacy is trained to pick up on the signs of a medical emergency in what a caller says. The moment it does, it stops the normal flow, gathers the essential details, and gets the caller straight through to your on-call clinician, or directs them to call 999 or attend A&E.",
    },
    {
      question: "Will my patients know they're speaking to an AI?",
      answer:
        "Callacy is upfront about being an AI receptionist if a patient asks directly, but it's built to hold a natural, warm conversation rather than read from a script, so most callers simply experience a quick, helpful call.",
    },
    {
      question: "Does it really work outside of surgery hours?",
      answer:
        "Yes. Evenings, weekends, and bank holidays are exactly when Callacy earns its keep, since that's when most practices have nobody on the phone at all.",
    },
    {
      question: "Is patient data kept secure?",
      answer:
        "Yes. Callacy is built to UK GDPR standards and aligned with NHS data security expectations, so patient information is handled the same way your practice is already required to handle it.",
    },
  ];

  return (
    <>

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/uk" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/uk/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Medical Clinics</li>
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
                <Stethoscope className="w-3.5 h-3.5" />
                Medical Clinics
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 leading-tight">
                AI Receptionist for UK Medical Clinics{" "}
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">That Never Lets a Patient Go to Voicemail</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                Reception teams in UK surgeries and private clinics are run off their feet, juggling
                check-ins, NHS referral queries, and a phone that never stops ringing. Callacy works
                alongside your team as a 24/7 AI receptionist, picking up every call, getting patients
                booked in, and flagging the ones that genuinely cannot wait.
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
                One Reception Desk Was Never Going to Be Enough
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
                Good care starts the moment someone picks up the phone, not when the patient finally
                reaches the consulting room. For most clinics, that is exactly where patients slip
                through.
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
                      My little girl's temperature won't come down and she's not herself at all.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      That sounds worrying, let's sort this straight away. I'm marking it as urgent, taking down her age and symptoms now, and putting you through to the on-call clinician.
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
                  24/7 Answering for Medical Practices
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Someone Picks Up, Whatever Time It Is
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  There's no voicemail here and no distant{" "}
                  <Link href="/uk/solutions/ai-call-center" className="text-primary underline">call centre</Link>{" "}
                  reading from a script. Callacy is built to sound like part of your practice, whether
                  you run a GP surgery, a{" "}
                  <Link href="/uk/industries/dental" className="text-primary underline">dental practice</Link>,
                  or a private specialist clinic. It tells a routine booking apart from a call that needs
                  urgent attention, takes down the right details either way, and decides what happens next
                  on its own, leaving your team free to focus on the patients already through the door.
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
                  Automated Scheduling for Medical Clinics
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  From a Ringing Phone to a Full Diary
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Sorting out a routine appointment shouldn't take longer than the appointment itself.
                  With Callacy, patients book, move, or confirm a visit just by talking it through, and
                  every detail goes straight into your practice software: who's coming in, what for,
                  which clinician they'd like, and when. No double bookings, no paper diary, no chasing
                  it up later.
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
                      Can I move my Tuesday appointment with Dr Patel?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Of course. You're now booked in with Dr Patel on Thursday at 10am, and your confirmation text is on its way.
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
                      Hello, it's James Whitfield. I need my blood pressure tablets sorted again please.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      All noted, James. I've logged your repeat prescription request and sent it through to your GP. They'll be in touch later today.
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
                  Notes Your Team Can Actually Trust
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  If a message gets written down badly, the patient is left waiting and nobody follows
                  it up. Whatever the call is about, a repeat prescription or a follow-up with the{" "}
                  <Link href="/uk/industries/physiotherapist" className="text-primary underline">physiotherapist</Link>,
                  Callacy logs it with 98% accuracy and hands your team a clear summary as soon as the
                  call finishes, including who rang, how to reach them, what they needed, and the next
                  step.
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
                What Comes Built Into Callacy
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
                Callacy AI Compared to a Traditional Reception Team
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
                    "Answers several calls at once without anyone waiting",
                    "Covers nights, weekends, and bank holidays",
                    "Copes with a sudden rise in call volume from day one",
                    "Never off sick, never resigns, never leaves a gap",
                    "Can bring reception overheads down by as much as 60 percent",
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
                    "One person can only handle one caller, so everyone else stays on hold or rings off",
                    "Falls silent as soon as the surgery locks up for the day",
                    "Coping with busier periods usually means recruiting and training someone new",
                    "A sick day or a leaver means the phone simply goes unanswered until cover is sorted",
                    "Full salary, pension contributions, and overheads every month",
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
          It Works Like the Best Person You've Ever Had on Reception
        </h2>

        <div className="space-y-8">
          {[
  {
    title: "It Holds a Proper Conversation",
    body: "Nothing about it feels scripted. Callacy picks up on what's actually bothering a caller and responds the way a thoughtful colleague would, so even someone ringing in a panic comes away feeling looked after.",
    color: "text-blue-600 dark:text-blue-300",
    bg: "bg-blue-600 dark:bg-blue-500/15",
    border: "dark:border-blue-500/30",
    icon: "text-white dark:text-blue-300",
    glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
  },
  {
    title: "It Knows Where a Call Belongs",
    body: "A booking, a billing question, and a possible emergency are not the same thing. Callacy works out which is which and routes it to the right team, the right queue, or the urgent line.",
    color: "text-purple-600 dark:text-purple-300",
    bg: "bg-purple-600 dark:bg-purple-500/15",
    border: "dark:border-purple-500/30",
    icon: "text-white dark:text-purple-300",
    glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
  },
  {
    title: "It Fits Around What You Already Use",
    body: "Appointments, notes, and call records flow straight into your existing practice management system, so there's nothing new for your team to learn.",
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
            How a Call Actually Plays Out
          </h3>

          <div className="space-y-6">
            {[
              {
                icon: PhoneIncoming,
                iconBg:
                  "bg-background text-blue-600 ",
                label: "The Phone Rings, Callacy Answers",
                desc: "First ring, every time, with no one left hanging on.",
              },
              {
                icon: Zap,
                iconBg:
                  "bg-background text-purple-600",
                label: "It Works Out What's Needed",
                desc: "Callacy listens, picks up the intent, and decides the next step there and then.",
              },
              {
                icon: CalendarCheck,
                iconBg:
                  "bg-background text-green-600 ",
                label: "It Sees the Job Through",
                desc: "The appointment gets booked, the message gets logged, or the call is passed to the right person.",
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
      How Callacy Handles Every Call, Start to Finish
    </h2>
    <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
      From the first ring to the final outcome, Callacy handles every patient
      call with speed, accuracy, and care.
    </p>
  </motion.div>

 <HowItWorksCards items={howItWorks}/>
</div>
        </section>

        {/* ── SECTION 9.5: BUILT FOR REAL CLINICAL WORKFLOWS ── */}
        <section className="py-20 bg-white dark:bg-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                Built Around How UK Clinics Actually Operate
              </h2>
            </motion.div>

            <div className="grid lg:grid-cols-4 gap-4 w-full mx-auto">
              {clinicalWorkflows.map((workflow, index) => (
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
           \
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
                Works Alongside the Software You Already Run
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Seamless integration with the systems UK clinics rely on day to day.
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
                Stop Letting Good Patients Go to Voicemail
              </h2>
              <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                An unanswered call rarely means the patient just tries again later. More often they find
                somewhere else willing to pick up. Callacy keeps your clinic reachable at any hour, gives
                your reception staff some breathing room, and makes sure patients get the attention they
                rang in for.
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
                  <span>NHS DSPT Aligned</span>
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