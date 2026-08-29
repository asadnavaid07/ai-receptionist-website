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

export default function DealershipPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for Your Car Dealership Business Australia | Callacy",
    description:
      "Grow a smarter Car Dealership Business with an AI receptionist that books test drives, answers finance and trade-in questions, and captures buyers 24/7.",
    canonical: "https://callacy.com/au/industries/car-dealership",
  });

  const healthcareWorkflows = [
    "Test drive booking and rescheduling",
    "Trade-in valuations and finance enquiries",
    "Stock availability and drive-away pricing checks",
    "New buyer intake and qualification",
    "Service and parts call routing",
    "After-hours lead capture",
    "CRM and diary integration",
    "Weekend and end-of-month rush coverage",
  ];

  const painPoints = [
    {
      icon: Clock,
      title: "The Saturday Rush Buries Your Team",
      description:
        "Weekends are when buyers actually show up, and that's exactly when your phones overflow. Callers chasing stock or finance get put on hold while staff juggle the floor. The AI answers every one of them at once.",
    },
    {
      icon: Calendar,
      title: "After-Hours Enquiries Hit Voicemail",
      description:
        "Most buyers browse listings at night, then call. If that call lands on voicemail, they move to the next dealer by morning. The AI answers at 9 PM the same way it does at 9 AM.",
    },
    {
      icon: HeadphonesIcon,
      title: "Test Drive Bookings Get Lost in the Shuffle",
      description:
        "A scribbled note on the sales desk is a test drive that never happens. The AI books it straight into your diary with the model, variant, and preferred time attached.",
    },
    {
      icon: FileText,
      title: "The Same Five Questions, All Day Long",
      description:
        "\"Is it still available?\" \"What's the drive-away price?\" \"Do you take trade-ins?\" \"Can I get finance?\" The AI handles the repeat enquiries so your closers stay on the floor with ready buyers.",
    },
    {
      icon: AlertTriangle,
      title: "Service and Sales Calls Get Tangled",
      description:
        "A service booking and a $40k sales enquiry shouldn't sit in the same queue. The AI tells them apart instantly and routes each to the right department.",
    },
  ];

  const features = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description:
        "Cover for the late-night browsers and weekend rush.",
    },
    {
      icon: CalendarCheck,
      title: "Test Drive Scheduling",
      description:
        "Bookings dropped straight into your diary, demo car and all.",
    },
    {
      icon: MessageSquare,
      title: "Finance & Trade-In Triage",
      description:
        "Sorts serious buyers from casual enquiries before they reach your desk.",
    },
    {
      icon: Shield,
      title: "Customer Data Handling",
      description:
        "Secure capture of buyer details and contact records. ",
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description:
        "No buyer left on hold while staff work the floor.",
    },
    {
      icon: AlertCircle,
      title: "Stock Enquiry Handling",
      description:
        "Confirms availability, pricing, and variants on the spot.",
    },
  ];

  const howItWorks = [
    {
      id: 1,
      icon: <PhoneCall className="w-7 h-7" />,
      title: "Answers Every Call",
      description:
        "The moment a buyer rings, Callacy picks up with a consistent, professional greeting set up for your dealership. No queue, no voicemail, no lead lost to the lot down the road.",
    },
    {
      id: 2,
      icon: <Brain className="w-7 h-7" />,
      title: "Understands and Replies Intelligently",
      description:
        "Callacy listens to what the buyer needs, whether it's a price, a trade-in value, or availability, and responds with the right answer or gathers the details for a follow-up.",
    },
    {
      id: 3,
      icon: <CalendarCheck className="w-7 h-7" />,
      title: "Books, Routes, or Resolves on the Spot",
      description:
        "Depending on the call, Callacy books the test drive, passes the lead to a salesperson, or settles the enquiry then and there, all without pulling a staff member off the floor.",
    },
  ];

  const faqs = [
    {
      question: "Can Callacy book test drives straight into our system?",
      answer:
        "Yes. Callacy links with most CRM and dealer management platforms through native API or Zapier, so every test drive and service booking lands in your diary in real time with no manual entry.",
    },
    {
      question: "How does it handle a serious buyer who's ready to purchase?",
      answer:
        "Callacy picks up on high-intent enquiries, like a buyer asking about finance or drive-away pricing on a specific model, and routes them straight to a salesperson so the deal doesn't cool off on a callback.",
    },
    {
      question: "Does it work for dealerships across Australia?",
      answer:
        "Absolutely. Callacy suits dealerships in every state and territory, handling local enquiries, time zones, and after-hours calls so no buyer goes unanswered, wherever your showroom sits.",
    },
    {
      question: "Can it answer questions about specific vehicles?",
      answer:
        "Yes. Callacy can confirm availability, share drive-away pricing, explain finance options, and cover trade-in basics, then book a test drive when the buyer is ready for the next step.",
    },
    {
      question: "What happens if a buyer wants to speak to a real salesperson?",
      answer:
        "When a query gets complex or a buyer asks directly, Callacy routes the call to the right team member, or takes a detailed message with the vehicle and finance details attached so nothing slips.",
    },
    {
      question: "Do we need new hardware to get started?",
      answer:
        "No. Callacy runs on your existing phone setup and connects to the tools you already use, so there's nothing to install before you go live.",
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
            <li className="text-black dark:text-white">Car Dealership</li>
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
                Car Dealership
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 leading-tight">
                AI Receptionist Built for Every{" "}
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Car Dealership in Australia</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                Your showroom closes, but your buyers don't stop calling. Callacy gives your dealership a 24/7 AI receptionist that knows the difference between a tire-kicker and a serious buyer, books test drives on the spot, and fields finance and trade-in questions while your sales team is busy on the floor.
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
                Don't Let a Hot Lead Drive to Another Dealer
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
                In car sales, the dealer who answers first usually wins the deal. A buyer comparing the same model across three lots will book with whoever picks up. Here's where those buyers quietly slip away.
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
                  alt="Answer every buyer call at any time of day"
                  className="w-full h-72 object-cover rounded-2xl opacity-70"
                />

                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">
                        B
                      </span>
                      Buyer
                    </p>
                    <p className="text-white text-sm font-medium">
                      Is the 2023 Ranger Wildtrak still on the lot?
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
                      It is, in the Meteor Grey. Would you like to book a test drive? I've got Saturday at 11 AM or 2 PM.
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
                  24/7 ANSWERING SERVICE FOR DEALERSHIPS
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Pick Up Every Call, From the First Enquiry to the Final Follow-Up
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed">
                  Callacy runs as a full-time answering service made for the way dealerships actually work, covering nights, weekends, public holidays, and the end-of-month sales push. It isn't a generic call centre reading off a script. It knows what a variant is, understands why someone's asking about drive-away pricing, and can tell a finance question from a service booking, sorting each call by urgency so your team stays on the floor.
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
                  Capture Every Lead With 99.8% Accuracy
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  In this trade, a half-recorded message is a lost sale. Callacy logs each call with 99.8% transcription accuracy and hands your team a clean record: the buyer's name, number, the exact vehicle they're chasing, their trade-in details, and whether finance came up. Your sales team calls back already knowing the deal.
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
                  alt="Capture every lead with 99.8% transcription accuracy"
                  className="w-full h-72 object-cover rounded-2xl opacity-70"
                />

                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">
                        B
                      </span>
                      Buyer
                    </p>
                    <p className="text-white text-sm font-medium">
                      I'd like to enquire about a trade-in on my Hilux.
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
                      Thanks, Amelia. I've logged your trade-in enquiry on the Hilux and someone from the team will call you back within two hours.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── SECTION 5: FEATURE — AUTOMATED BOOKING ── */}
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
                  alt="Automated test drive booking for car dealerships"
                  className="w-full h-72 object-cover rounded-2xl opacity-60"
                />

                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">
                        B
                      </span>
                      Buyer
                    </p>
                    <p className="text-white text-sm font-medium">
                      Can I move my service booking to Thursday?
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
                      Done. You're booked in for Thursday at 10 AM, and a confirmation text is on its way.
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
                  AUTOMATED BOOKING FOR DEALERSHIPS
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Turn Enquiries Into Booked Test Drives
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  A buyer ready for a test drive shouldn't have to wait for a callback that never comes. <Link href='/au' className='text-primary underline'>Callacy</Link> books, reschedules, and confirms test drives and service appointments directly over the phone, capturing the exact vehicle, variant, and preferred time, then dropping it all into your diary. No sticky notes, no double-bookings on the demo car.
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
                Everything Your Dealership Needs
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
                AI Receptionist vs a Traditional Reception Team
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
                    "Answers ten weekend callers at once with no queue",
                    "Works after-hours, holidays, and end-of-month pushes",
                    "Scales instantly when a new model launch spikes your calls",
                    "No sick days, no turnover, no retraining costs",
                    "Cuts front desk costs by up to 60%",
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
                    "One receptionist, one call, while others hit voicemail",
                    "Phones go dark the moment the showroom closes",
                    "Buried whenever a promotion drives call volume up",
                    "Performance dips through fatigue and busy weekends",
                    "Heavy monthly salaries and overheads",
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
                  Your AI Dealership Agent
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
                  Your AI Dealership Receptionist Handles Calls Like Your Best Salesperson
                </h2>

                <div className="space-y-8">
                  {[
                    {
                      title: "Conversations That Feel Real",
                      body: "Callacy doesn't sound scripted. It chats naturally about models and pricing, picks up when a buyer is keen, and keeps the conversation warm from the first hello.",
                      color: "text-blue-600 dark:text-blue-300",
                      bg: "bg-blue-600 dark:bg-blue-500/15",
                      border: "dark:border-blue-500/30",
                      icon: "text-white dark:text-blue-300",
                      glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
                    },
                    {
                      title: "Routing That Knows the Showroom",
                      body: "A test drive request, a service booking, and a parts enquiry all go to different places. Callacy tells them apart and sends each to the right department or salesperson.",
                      color: "text-purple-600 dark:text-purple-300",
                      bg: "bg-purple-600 dark:bg-purple-500/15",
                      border: "dark:border-purple-500/30",
                      icon: "text-white dark:text-purple-300",
                      glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
                    },
                    {
                      title: "Fits Your Dealership's Tools",
                      body: "Callacy plugs into your CRM and dealer management system, feeding buyer details, vehicle interest, and call records straight into the platform your team already works in.",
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
                    How a Call Flows
                  </h3>

                  <div className="space-y-6">
                    {[
                      {
                        icon: PhoneIncoming,
                        iconBg: "bg-background text-blue-600",
                        label: "Incoming Call",
                        desc: "A buyer dials in and Callacy answers on the first ring.",
                      },
                      {
                        icon: Zap,
                        iconBg: "bg-background text-purple-600",
                        label: "AI Logic",
                        desc: "It works out whether it's a sales lead, a service booking, or a quick stock check.",
                      },
                      {
                        icon: CalendarCheck,
                        iconBg: "bg-background text-green-600",
                        label: "Outcome",
                        desc: "A test drive is booked, a finance enquiry is captured, or the call lands with the right salesperson.",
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
                How Callacy Works for Your Car Dealership
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                From the first ring to the final outcome, Callacy handles every buyer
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
                Built for Real Dealership Workflows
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
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">Stop Letting Buyers Drive to the Next Dealer</h2>
              <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                Every missed call is a buyer booking a test drive somewhere else. With Callacy answering around the clock, your dealership stays reachable, quick to respond, and ready to capture the lead the moment it calls, day, night, or the middle of a Saturday rush. Look after your buyers, and free your team to do what they do best: sell cars.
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