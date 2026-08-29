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
    title: "AI Answering Service for Car Washes Australia | Callacy",
    description:
      "Customers call or text, Callacy answers in seconds. 24/7 AI answering service that turns every message into a booking for your car wash business. Try it for free.",
    canonical: "https://callacy.com/au/industries/car-wash",
  });
const healthcareWorkflows = [
  "Wash and detail bookings and reschedules",
  "Price and package enquiries",
  "Membership sign-ups and renewal questions",
  "Opening hours and directions",
  "Fleet and corporate account requests",
  "Lost property reports",
  "Complaint logging and callbacks",
  "Gift voucher enquiries",
  "Rain-check and weather rebooking calls"
];
 const painPoints = [
  {
    icon: Clock,
    title: "Calls That Come In After Closing",
    description:
      "Plenty of customers plan their wash at night or early in the morning. When voicemail picks up instead of a person, they keep scrolling and book somewhere else.",
  },
  {
    icon: Calendar,
    title: "Weekend Rush Overload",
    description:
      "Saturdays bring your busiest queues and your highest call volume at the same time. Your crew cannot serve the car in front of them and the caller on the line at once.",
  },
  {
    icon: PhoneIncoming,
    title: "Hold Times That Drive People Away",
    description:
      "Most callers give up within a minute of waiting. Every hang-up is a detail, a membership, or a fleet contract you never got the chance to win.",
  },
  {
    icon: FileText,
    title: "The Same Questions on Repeat",
    description:
      "Opening hours, wash prices, how long a ceramic coating takes, whether you remove pet hair. Your staff repeat these answers dozens of times a week instead of working on vehicles.",
  },
  {
    icon: AlertTriangle,
    title: "Booking Mix-Ups",
    description:
      "Scribbled notes and rushed phone bookings lead to double-booked bays and no-shows. Sloppy scheduling costs you real revenue every single week.",
  },
  {
    icon: MessageSquare,
    title: "Messages That Never Reach Anyone",
    description:
      "A customer calls about lost property or a complaint, leaves a voicemail, and nobody follows up. Small misses like these quietly damage your reputation.",
  },
];

 const features = [
  {
    icon: Clock,
    title: "24/7 Answering",
    description:
      "Full phone coverage at all hours, so no enquiry slips through.",
  },
  {
    icon: CalendarCheck,
    title: "Appointment Scheduling",
    description:
      "Bookings sync straight into the calendar and software you already use.",
  },
  {
    icon: MessageSquare,
    title: "Intelligent Triage",
    description:
      "Urgent and high-value calls reach the right person immediately.",
  },
  {
    icon: Shield,
    title: "Secure by Design",
    description:
      "Enterprise-grade protection keeps every customer record safe.",
  },
  {
    icon: PhoneIncoming,
    title: "Zero Wait Times",
    description:
      "Instant pickup on every call, with no hold music and no queue.",
  },
  {
    icon: AlertCircle,
    title: "Natural Upselling",
    description:
      "Memberships, add-ons, and packages come up in conversation at the right moment.",
  },
];

  const howItWorks = [
  {
    id: 1,
    icon: <PhoneCall className="w-7 h-7" />,
    title: "It Answers Every Incoming Call",
    description:
      "The phone rings and Callacy picks up immediately. Every caller hears a consistent, professional greeting that matches your brand, with no queue and no missed connections.",
  },
  {
    id: 2,
    icon: <Brain className="w-7 h-7" />,
    title: "It Understands and Responds Intelligently",
    description:
      "Callacy listens to the caller, works out what they need, and gives accurate answers. It quotes prices, explains services, collects vehicle details, and guides callers through booking.",
  },
  {
    id: 3,
    icon: <CalendarCheck className="w-7 h-7" />,
    title: "It Books, Routes, or Resolves on the Spot",
    description:
      "Callacy finishes what the call started. It confirms the appointment, passes the caller to a team member, or resolves the question right there, all without your staff lifting a finger.",
  },
];

  const faqs = [
  {
    question: "Can Callacy quote our exact wash and detailing prices?",
    answer:
      "Yes. During setup, you load your full service menu, package prices, and add-ons. Callacy quotes them accurately on every call, and you can update pricing any time it changes.",
  },
  {
    question: "What happens during a busy Saturday when ten people call at once?",
    answer:
      "Callacy answers every one of them at the same time. It handles unlimited simultaneous calls, so a weekend rush never pushes a single customer to voicemail.",
  },
  {
    question: "Can it sign customers up for our monthly wash membership?",
    answer:
      "It can. Callacy explains your membership tiers, answers questions about inclusions, and either completes the sign-up over the phone or sends the caller a link to finish online.",
  },
  {
    question: "How does it handle weather cancellations and rebookings?",
    answer:
      "Rainy days trigger a wave of reschedule calls, and Callacy absorbs all of them. It moves bookings to new slots instantly and sends each customer a confirmation, so your calendar stays clean without any manual sorting.",
  },
  {
    question: "What if a caller is upset about a scratch or a service issue?",
    answer:
      "Callacy recognises sensitive calls right away. It records the complaint in detail, reassures the customer, and routes the matter to your manager so a human handles the resolution.",
  },
  {
    question: "Will customers know they are talking to an AI?",
    answer:
      "Most callers cannot tell. Callacy uses natural, conversational speech and responds in a fraction of a second, so the experience feels like talking to a friendly front desk person.",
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
            <li className="text-black dark:text-white">Car Wash</li>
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
                Car Wash
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 leading-tight">
                AI Receptionist for{" "}
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Car Wash Business</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                Your team should spend their time washing cars, not chasing the phone. Callacy answers every call for your car wash business with speed, accuracy, and a friendly voice. It books washes, quotes prices, confirms details, and takes messages around the clock, even when every bay is full and your staff have their hands soaked in suds.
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
                  <Clock className="w-6 h-6 text-blue-500" />
                  <span className="font-medium">24/7 Availability</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-500" />
                  <span className="font-medium">0.2s Latency</span>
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
                The Problem
              </p>
              <h2 className="text-4xl sm:text-5xl font-bold text-black dark:text-white mb-6">
                The Phone Steals Time Your Crew Doesn't Have
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
                A ringing phone interrupts the wash bay all day long. Each call pulls someone away from a vehicle, and each missed call sends a paying customer straight to your competitor. These are the leaks that drain bookings from most operators:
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
              Hey, do you guys do interior steam cleaning, and what does it cost?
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
              We do! Interior steam cleaning starts at $129 and takes around 90 minutes. I have openings tomorrow at 10 AM and 2 PM. Would you like me to reserve one for you?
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
          24/7 ANSWERING SERVICE FOR CAR WASHES
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Pick Up Every Call, Day or Night
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed">
          Callacy works as a round-the-clock receptionist for your wash. It knows your services, your prices, your hours, and your site, so it answers questions the way a well-trained staff member would. It greets each caller warmly, handles the enquiry from start to finish, and passes urgent matters to your team straight away. Your crew stays focused on the cars while the phone takes care of itself.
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
          MESSAGE ACCURACY
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Capture Every Message With 99.8% Transcription Accuracy
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          When a caller leaves a message, the details matter. Callacy transcribes each call with 99.8% accuracy and sends your team a clean summary that includes the caller's name, number, vehicle details, reason for calling, and any follow-up they expect. Nothing gets lost, and nobody has to decode a rushed voicemail again.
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
              Hi, this is Priya. I think I left my house keys in the cup holder when I dropped my car off this morning.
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
              Thanks, Priya. I've logged your request and notified the team on site. Someone will check the lost property tray and call you back within the hour.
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
              It's meant to rain Saturday. Can I push my full detail to next Tuesday instead?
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
              Of course. I've moved your full detail to Tuesday at 11 AM. A confirmation text is on its way to you now.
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
          AUTOMATED APPOINTMENT SCHEDULING
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Turn Phone Calls Into Confirmed Bookings
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          Nobody enjoys a long back-and-forth just to lock in a wash. Callacy books, reschedules, and confirms appointments during the call itself. It captures the customer's name, vehicle type, contact number, requested service, and preferred time, then writes everything directly into your booking system. Your calendar fills itself while your team keeps working.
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
                Everything Your Car Wash Needs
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
                    "Handles unlimited calls at the same time",
                    "Works 24/7, including weekends and public holidays",
                    "Scales instantly when call volume spikes",
                    "Never calls in sick and never needs retraining",
                    "Cuts front desk costs by up to 90%",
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
                    "Covers limited hours and fixed shifts",
                    "Loses knowledge every time staff move on",
                    "Handles one caller per person at a time",
                    "Slows down during rush periods and fatigue",
                    "Carries ongoing wages and overheads",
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
          Your AI Agent for Car Washes
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          An AI Receptionist That Works Like Your Best Staff Member
        </h2>

        <div className="space-y-8">
          {[
  {
    title: "Natural Conversation Flow",
    body: "Callacy speaks the way people actually talk. It follows the thread of a conversation, picks up on context, and keeps callers comfortable from the first hello to the final goodbye.",
    color: "text-blue-600 dark:text-blue-300",
    bg: "bg-blue-600 dark:bg-blue-500/15",
    border: "dark:border-blue-500/30",
    icon: "text-white dark:text-blue-300",
    glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
  },
  {
    title: "Intelligent Routing",
    body: "Every call gets the response it needs. Callacy listens, understands the intent, and sends each caller to the right place, whether that means the booking flow, the site manager, or a quick answer on the spot.",
    color: "text-purple-600 dark:text-purple-300",
    bg: "bg-purple-600 dark:bg-purple-500/15",
    border: "dark:border-purple-500/30",
    icon: "text-white dark:text-purple-300",
    glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
  },
  {
    title: "Seamless Integration",
    body: "Callacy plugs into your existing booking platform, CRM, and payment tools. Call records and appointments land in the systems your team already opens every day.",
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
                desc: "A customer dials your number and Callacy answers on the first ring.",
              },
              {
                icon: Zap,
                iconBg:
                  "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Callacy understands what the caller wants and chooses the right action in real time.",
              },
              {
                icon: CalendarCheck,
                iconBg:
                  "bg-background text-green-600 ",
                label: "Outcome",
                desc: "The system books the wash, takes a message, or transfers the call to your staff.",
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
      From the first ring to the final outcome, Callacy handles every car wash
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
                Built for Real Car Wash Workflows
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
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">Stop Losing Bookings to a Ringing Phone</h2>
              <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Every unanswered call hands a customer to the wash down the road. Callacy keeps your business reachable, professional, and responsive at every hour, and operators across Australia already trust it to protect their bookings. Give your crew the freedom to focus on vehicles and give your customers the service they expect.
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
                  <span>Enterprise-Grade Security</span>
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
