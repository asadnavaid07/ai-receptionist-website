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
    title: "AI Answering Service for Tire Shop Businesses Australia  | Callacy",
    description:
      "Built for the tire trade, Callacy gives every tire shop business an AI receptionist that quotes sizes, books fittings, and handles fleet calls while you stay on the tools.",
    canonical: "https://callacy.com/au/industries/tire-shop-owner",
  });
const healthcareWorkflows = [
  "New tire quotes by size, brand, and budget",
  "Fitting and balancing bookings, new and rescheduled",
  "Stock availability checks and size inquiries",
  "Fleet and trade account call handling",
  "Wheel alignment and rotation scheduling",
  "Seasonal changeover and 4WD tire inquiries",
  "Tire warranty and follow-up queries",
  "Hours, location, and \"do you stock my size\" questions"
];
 const painPoints = [
  {
    icon: Clock,
    title: "The After-Hours Buyer",
    description:
      "Plenty of customers research tires in the evening and call the first shop on their list. If your line goes to voicemail at 6:30 PM, the shop that answers in the morning gets a head start you can't claw back.",
  },
  {
    icon: FileText,
    title: "Quotes That Need a Price List and a Stock Check",
    description:
      "\"How much for four 225/45 R17s, fitted and balanced?\" is a five-minute job that interrupts whatever your counter staff was doing. Multiply that by thirty calls a day.",
  },
  {
    icon: PhoneIncoming,
    title: "Stock on the Shelf, Customer on Hold",
    description:
      "The caller is ready to book a full set. But your one front-desk person is processing a payment, so the buyer sits on hold, gives up, and a four-tire sale walks away.",
  },
  {
    icon: Calendar,
    title: "The Diary Nobody Updates",
    description:
      "A fitting scribbled on a notepad between jobs is a fitting that gets forgotten. Then two utes show up for the same 10 AM slot, and one of them leaves annoyed.",
  },
  {
    icon: User,
    title: "Fleet Calls During the Lunch Rush",
    description:
      "Fleet and trade accounts are your best volume, and their calls land exactly when the counter is slammed. Make them wait twice, and they find a supplier who doesn't.",
  },
  {
    icon: AlertTriangle,
    title: "Comparison Shoppers You Never Win Back",
    description:
      "Tire buyers ring three shops and book with whoever answers fastest with a clear price. Every missed call is a quote your competitor gave instead of you.",
  },
];

 const features = [
  {
    icon: Clock,
    title: "24/7 Answering",
    description:
      "The after-hours tire inquiry becomes tomorrow's first fitting.",
  },
  {
    icon: CalendarCheck,
    title: "Live Booking",
    description:
      "Fittings, rotations, balancing, and alignments scheduled straight into your diary.",
  },
  {
    icon: MessageSquare,
    title: "Smart Call Sorting",
    description:
      "A buyer ready to book gets a slot. A price check gets a quote. A fleet call connects you with your fleet manager.",
  },
  {
    icon: Shield,
    title: "Secure Customer Data",
    description:
      "Regos, contact details, and account info handled with enterprise-grade protection.",
  },
  {
    icon: PhoneIncoming,
    title: "Zero Hold Time",
    description:
      "Nobody waits behind the customer paying at the counter.",
  },
  {
    icon: AlertCircle,
    title: "Fleet Call Priority",
    description:
      "Trade and fleet accounts get recognized and routed to the right person.",
  },
];

  const howItWorks = [
  {
    id: 1,
    icon: <PhoneCall className="w-7 h-7" />,
    title: "Picks Up Every Call",
    description:
      "Morning rush, lunch break, after close. Every caller hears a professional greeting carrying your shop's name, not a hold tone or a voicemail beep.",
  },
  {
    id: 2,
    icon: <Brain className="w-7 h-7" />,
    title: "Sorts Out What They Need",
    description:
      "A price for a set of tires, a fitting booking, a stock check, directions, or a callback request. Callacy handles the conversation naturally and pulls the right details without sounding like a phone menu.",
  },
  {
    id: 3,
    icon: <CalendarCheck className="w-7 h-7" />,
    title: "Finishes the Job",
    description:
      "The booking goes in the calendar, the quote request reaches your team with the size attached, or the fleet call lands with whoever you've nominated. Nothing waits for someone to check the voicemail.",
  },
];

  const faqs = [
  {
    question: "Can Callacy quote tire prices over the phone?",
    answer:
      "Yes. You load your pricing by size, brand, and service (fitting, balancing, alignment), and Callacy quotes from that list. Anything outside it gets logged as a quote request for your team to price.",
  },
  {
    question: "Can it tell callers whether a specific tire size is in stock?",
    answer:
      "If your stock system is connected, yes, it answers from live data. If not, it captures the exact size and vehicle details and sends your team a stock check request so the callback takes seconds, not another full conversation.",
  },
  {
    question: "How does it handle fleet, trade accounts, and customers?",
    answer:
      "You can flag account numbers or business names so Callacy recognizes them. Fleet calls skip the standard flow and go straight to your fleet contact, with the vehicle list and tire requirements already captured.",
  },
  {
    question: "Does it understand callers who don't know their tire size?",
    answer:
      "Yes. It asks for the vehicle make, model, and year, as your counter staff would, and passes those details through so your team can confirm the size before the customer arrives.",
  },
  {
    question: "Can customers book a fitting for tires they bought online?",
    answer:
      "Yes. Callacy can take fitting-only bookings, capture where the tires are coming from and when they'll arrive, and schedule the job once your team confirms the slot.",
  },
  {
    question: "Will it work with my current booking calendar?",
    answer:
      "Callacy integrates with common calendars and workshop platforms directly or via Zapier. Bookings appear in real time, and your existing diary stays the single source of truth.",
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
            <li className="text-black dark:text-white">Tire Shop</li>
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
                Tire Shop
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 leading-tight">
                AI Receptionist for{" "}
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Tire Shop Businesses</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                You can't balance a wheel and a phone at the same time. Callacy picks up every call for you, quotes tire sizes and prices, books fittings into your calendar, and routes fleet inquiries to the right person, so the work in the bays never stops for a ringing phone. Built for the way tire shops in Australia actually operate.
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
                Every Ring of the Phone Costs You a Bay
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
                In this trade, the caller who doesn't get through doesn't leave a voicemail. They dial the next tire shop on the map, and you never hear about the set you didn't sell. This is what that looks like day to day:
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
              You blokes open Saturday? I need a full set for my Hilux before a trip up north.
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
              We are, 8 till 1. I can lock you in for a four-tire fitting at 8:30 or 11. Which suits?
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
          24/7 ANSWERING SERVICE FOR TIRE SHOPS
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          The Phone Gets Answered Even When the Shop Is Closed
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed">
          Callacy answers your line every hour of every day, including Sunday afternoon when someone finally decides their worn tires can't wait another week. It isn't a generic message-taking service. It knows your brands, your fitting prices, your bay availability, and your opening hours, so it can actually finish the conversation instead of promising a callback that loses the sale.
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
          235/55 R18 Means 235/55 R18, Every Time
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          In the tire business, one wrong digit means the wrong stock gets ordered, and the customer comes back angry. Callacy transcribes calls at 99.8% accuracy, so the size, the rego, the phone number, and the job notes that reach your team are exactly what the caller said. Every message arrives as a clean record: who called, what they drive, what they need, and when they need it.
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
              It's Pete from Harbor Couriers. Two of our vans need fronts, both run 195/75 R16C.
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
              Logged, Pete. Two vans, front pairs, 195/75 R16C commercial. The team will confirm stock and call you back within the hour.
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
              I need to push my fitting back; something's come up Thursday.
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
              No worries. Your Thursday 2 PM is canceled. I've got Friday 9 AM or Monday 11 open, take your pick.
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
          AUTOMATED APPOINTMENT SCHEDULING FOR TIRE SHOPS
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Bookings Land in Your Calendar, Not on a Notepad
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed mb-6">
          When a caller wants new tires fitted, a rotation, balancing, or an alignment, Callacy checks your live availability, confirms the slot, and writes the job into your system with everything your fitters need before the car arrives: vehicle, tire size, the work requested, and whether they're waiting or dropping off. No transcribing, no double-ups, no surprises at the counter.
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
                Everything Your Shop Needs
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
                AI Receptionist vs Hiring Another Counter Hand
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
                    "Takes ten calls at once during the morning rush",
                    "Works on public holidays, weekends, and at 2 AM",
                    "Costs a fraction of a full-time wage",
                    "Never calls in sick during your busiest week",
                    "Quotes the same accurate price on call one and call one thousand",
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
                  <h3 className="text-2xl font-bold text-red-700 dark:text-red-400">Another Staff Member</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "One call at a time; everyone else holds",
                    "Award wages, super, leave, and overtime",
                    "Weeks of training on sizes, brands, and pricing",
                    "Knowledge walks out the door when they quit",
                    "Tired by Friday, like everyone else",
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
          Your AI Receptionist for the Tire Trade
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          Sounds Like Someone Who Actually Works at a Tire Shop
        </h2>

        <div className="space-y-8">
          {[
  {
    title: "Talks the Trade",
    body: "Callers say \"the round black things\" or \"215 something R16,\" and Callacy works with it. It asks the right follow-up questions, the same ones your best counter person would, and gets to a real answer without making the customer feel stupid.",
    color: "text-blue-600 dark:text-blue-300",
    bg: "bg-blue-600 dark:bg-blue-500/15",
    border: "dark:border-blue-500/30",
    icon: "text-white dark:text-blue-300",
    glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
  },
  {
    title: "Knows Who's Ready to Buy",
    body: "A caller comparing prices for next month and a caller who needs four tires fitted before a weekend road trip are not the same call. Callacy reads the situation and either books the job, logs the quote, or routes the call accordingly.",
    color: "text-purple-600 dark:text-purple-300",
    bg: "bg-purple-600 dark:bg-purple-500/15",
    border: "dark:border-purple-500/30",
    icon: "text-white dark:text-purple-300",
    glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
  },
  {
    title: "Plugs Into Your Setup",
    body: "Whatever you run your shop on, Callacy feeds bookings and call records straight into it. Your fitters see the job details on the screen they already look at, not on a sticky note.",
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
                desc: "The phone rings once. Callacy has already answered.",
              },
              {
                icon: Zap,
                iconBg:
                  "bg-background text-purple-600",
                label: "AI Logic",
                desc: "It works out whether this is a booking, a quote, a stock check, or a fleet job.",
              },
              {
                icon: CalendarCheck,
                iconBg:
                  "bg-background text-green-600 ",
                label: "Outcome",
                desc: "Slot booked, quote logged, call routed, or message delivered. Done before your spanner is back on the trolley.",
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
      From the first ring to the final outcome, Callacy handles every tire shop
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
                Built for Real Tire Shop Workflows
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
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">Stop Losing Sales to the Shop Down the Road</h2>
              <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto leading-relaxed">
              Tire buyers book with whoever answers first and quotes clearly. Callacy makes sure that's always you, every call, every hour, while you and your fitters stay where the money is made: in the bays.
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
                  <span>Secure Data Handling</span>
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
