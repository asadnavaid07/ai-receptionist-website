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

export default function LocksmithPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for Your Locksmith Business Australia | Callacy",
    description:
      "Running a Locksmith business in Australia means the calls never come at a convenient time, usually when you are flat out on a job and cannot reach the phone. Callacy has your back. Think of it as a 24/7 AI receptionist that always picks up, sorts the booking in seconds, and calmly handles the person locked out at 2 AM when you are halfway across town.",
    canonical: "https://callacy.com/au/industries/locksmith",
  });

  const healthcareWorkflows = [
    "Booking and rescheduling lockouts, rekeys and lock changes",
    "Quote and call-out inquiries",
  ];

  const painPoints = [
    {
      icon: Clock,
      title: "The Lockout You Cannot Reach",
      description:
        "Hands deep in a deadbolt, the phone rings out, and the customer books someone else. Callacy answers and holds the job for you.",
    },
    {
      icon: Calendar,
      title: "Bookings That Eat Your Evening",
      description:
        "Quotes, addresses, time windows. The AI captures it all and drops the job in your schedule while you keep working.",
    },
    {
      icon: HeadphonesIcon,
      title: "Callers Who Will Not Wait",
      description:
        "Someone locked out at night will not sit on hold. With no queue, every caller reaches someone instantly.",
    },
    {
      icon: FileText,
      title: "The Same Questions on Repeat",
      description:
        "Call-out fees, service area, how fast you can get there. The AI handles the repeats so you stop explaining the basics.",
    },
    {
      icon: AlertTriangle,
      title: "A Phone That Never Stops After Hours",
      description:
        "Nights and weekends are when lockouts spike. Let the AI absorb the surge so nothing gets dropped.",
    },
    {
      icon: AlertCircle,
      title: "The Emergency Lost in the Noise",
      description:
        "A family locked out with a baby inside cannot wait behind a routine key. Callacy hears the urgency and pushes it straight to you.",
    },
  ];

  const features = [
    {
      icon: Clock,
      title: "Always-On Answering",
      description:
        "A midnight lockout still reaches a calm, helpful voice.",
    },
    {
      icon: CalendarCheck,
      title: "Effortless Scheduling",
      description:
        "Integrates directly into the software you already use.",
    },
    {
      icon: MessageSquare,
      title: "Smart Triage",
      description:
        "Weighs up urgency and sends each call exactly where it should go.",
    },
    {
      icon: Shield,
      title: "Local Data Protection",
      description:
        "Keeps every customer record safe in line with Australian privacy rules.",
    },
    {
      icon: PhoneIncoming,
      title: "No Waiting on Hold",
      description:
        "The phone is answered the moment it rings.",
    },
    {
      icon: AlertCircle,
      title: "Emergency Alerts",
      description:
        "Pushes a genuine lockout to the front before the job slips away.",
    },
  ];

  const howItWorks = [
    {
      id: 1,
      icon: <PhoneCall className="w-7 h-7" />,
      title: "It Picks Up Before the Second Ring",
      description:
        "The instant a call comes through, Callacy greets the caller with a steady, consistent welcome tailored to your business. Nobody waits, nobody hangs up.",
    },
    {
      id: 2,
      icon: <Brain className="w-7 h-7" />,
      title: "It Listens and Answers",
      description:
        "Callacy works out what the customer really needs and gives them the right answer, whether that is your call-out fee, your service area, or how soon you can get there.",
    },
    {
      id: 3,
      icon: <CalendarCheck className="w-7 h-7" />,
      title: "It Books, Routes, or Resolves",
      description:
        "Depending on the call, Callacy locks in the job, passes it to a team member, or clears up the question on the spot, all without pulling you off the tools.",
    },
  ];

  const faqs = [
    {
      question: "Does Callacy know the difference between a quick quote and a real emergency?",
      answer:
        "Yes. It listens for the urgent signals, like someone stranded outside at night or a shopfront that cannot be secured, and bumps those straight to you or your on-call locksmith. Routine quote inquiries are handled calmly without tying up the line.",
    },
    {
      question: "Can it give callers a rough call-out price?",
      answer:
        "It can share the standard call-out fees and service info you set up, so customers get a straight answer instead of voicemail. For anything that needs your judgment, it takes the details and books a callback or a quote.",
    },
    {
      question: "What if two lockout calls come in at the same time?",
      answer:
        "Callacy answers both at once, no busy tone and no caller left ringing out. Each one gets its own conversation, its own details captured, and its own spot in your schedule.",
    },
    {
      question: "Will it sound like a robot to a stressed customer?",
      answer:
        "No. Callacy speaks naturally and stays calm and reassuring, which matters most when someone is locked out and frustrated. To most callers, it simply feels like a friendly, switched-on person answered the phone.",
    },
    {
      question: "Does it actually pick up overnight and on weekends?",
      answer:
        "Yes, every hour of every day, including public holidays. The late-night lockout calls that used to slip away to voicemail now get answered, logged and booked.",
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
            <li className="text-black dark:text-white">Locksmith</li>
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
                Locksmith Business
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 leading-tight">
                AI Receptionist for Your {" "}
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Locksmith Business</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                Running a Locksmith business in Australia means the calls never come at a convenient time, usually when you are flat out on a job and cannot reach the phone. Callacy has your back. Think of it as a 24/7 AI receptionist that always picks up, sorts the booking in seconds, and calmly handles the person locked out at 2 AM when you are halfway across town.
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
                A Ringing Phone You Cannot Always Reach
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
                People do not call a locksmith to browse. They call because they are locked out and stressed, and they ring the next name on the list the moment you do not pick up. Here is where the work slips away.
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
                        C
                      </span>
                      Caller
                    </p>
                    <p className="text-white text-sm font-medium">
                      I am locked out of my house, and it is freezing; can someone come now?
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
                      I have got you; let us sort this fast. I am marking it urgent, taking down your address, and finding the nearest available locksmith to head your way now.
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
                  ALWAYS ON CALL FOR LOCKSMITHS
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  The One Line That Never Rings Out
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed">
                  Forget voicemail, and forget a distant call center reading from a script. Callacy is a round-the-clock answering service that actually understands the trade, just as it does for an after-hours <Link href="/au/industries/electrician" className='text-primary underline'>electrician</Link> taking emergency calls. It can tell a routine rekey inquiry apart from a genuine emergency lockout, gathers exactly the right details, and works out the next step on its own, so you can stay focused on the job in front of you.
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
                  NOTHING LOST IN TRANSLATION
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Every Detail Captured, Word for Word
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  A message taken down wrong is a callback that never happens and a quote that never gets sent. Whether the caller needs a jammed lock fixed or a <Link href='/au/industries/plumbing' className='underline text-primary'>plumbing emergency </Link>logged, Callacy writes up every call with 99.8% accuracy and leaves you a clean summary the second it hangs up, with the caller's name, number, address, the problem, and what needs to happen next.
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
                  alt="Every detail captured word for word"
                  className="w-full h-72 object-cover rounded-2xl opacity-70"
                />

                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">
                        C
                      </span>
                      Caller
                    </p>
                    <p className="text-white text-sm font-medium">
                      It is Alex from the shop on King Street; the front door lock has jammed, and we cannot close up.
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
                      Got it, Alex. I have logged the jammed lock at the King Street shop and flagged it as a priority. A locksmith will call you back within the hour.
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
                  alt="Automated booking for locksmith businesses"
                  className="w-full h-72 object-cover rounded-2xl opacity-60"
                />

                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">
                        C
                      </span>
                      Caller
                    </p>
                    <p className="text-white text-sm font-medium">
                      Can you push my Tuesday lock change to later in the week?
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
                      Done. You are now booked for Thursday morning between 9 and 11, and a confirmation is already on its way to your phone.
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
                  BOOKINGS WITHOUT THE BACK AND FORTH
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Every Job Logged Before You Pocket the Phone
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  A call-out should not cost you ten minutes off the job. With Callacy, customers book, move, or confirm work just by talking, and every detail automatically syncs to your scheduling software: the address, the type of lock, what went wrong, and when they need you. It keeps the diary just as tidy when a <Link href='/au/industries/gas-fitter' className='underline text-primary'>gas fitter</Link> callout and a routine lock change land in the same hour. No missed jobs, no double-booked Saturdays.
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
                One Tool, Every Base Covered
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
                Callacy vs a Traditional Front Desk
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
                    "Answers a rush of calls at once without dropping one",
                    "Awake through nights, weekends and public holidays",
                    "Keeps pace the instant your call volume climbs",
                    "No sick days, no resignations, no coverage gaps",
                    "Brings office costs down by up to 60%",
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
                    "Tied up with one caller while the rest ring out",
                    "Switches off the moment the office closes",
                    "Needs new hires and weeks of training to catch up",
                    "Absences and turnover leave the phones bare",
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
                  Your AI Locksmith Receptionist
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
                  Like Hiring Your Best Office Hand, Minus the Roster
                </h2>

                <div className="space-y-8">
                  {[
                    {
                      title: "It Holds a Genuine Conversation",
                      body: "No stiff script, no robotic tone. Callacy listens, hears the stress in a locked-out customer's voice, and replies in a calm, reassuring manner, so callers feel looked after rather than processed.",
                      color: "text-blue-600 dark:text-blue-300",
                      bg: "bg-blue-600 dark:bg-blue-500/15",
                      border: "dark:border-blue-500/30",
                      icon: "text-white dark:text-blue-300",
                      glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
                    },
                    {
                      title: "It Sends Each Call the Right Way",
                      body: "A new quote, an account question, and an emergency lockout could not be more different. Callacy reads each one correctly and directs it to the right queue, the right team member, or straight to you.",
                      color: "text-purple-600 dark:text-purple-300",
                      bg: "bg-purple-600 dark:bg-purple-500/15",
                      border: "dark:border-purple-500/30",
                      icon: "text-white dark:text-purple-300",
                      glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
                    },
                    {
                      title: "It Fits the System You Already Use",
                      body: "Bookings, job details, and call records slot neatly into your existing scheduling and CRM software, so your setup stays exactly as it is.",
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
                        desc: "First ring, every time, with nobody left waiting.",
                      },
                      {
                        icon: Zap,
                        iconBg: "bg-background text-purple-600",
                        label: "It Works Out What the Caller Needs",
                        desc: "Callacy listens, reads the intent, and picks the next step on the spot.",
                      },
                      {
                        icon: CalendarCheck,
                        iconBg: "bg-background text-green-600",
                        label: "It Finishes the Job",
                        desc: "The job is booked, the message is logged, or the call goes straight to the right person.",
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
                Three Steps From Ring to Result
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
                Made for How Locksmiths Really Work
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
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">Stop Letting Good Jobs Go to Voicemail</h2>
              <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                Every call that rings out is a job that just went to the locksmith down the road. Callacy keeps your business answered, booked, and responsive no matter the hour, giving you room to stay on the tools and your customers the fast, reliable help they were hoping for.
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