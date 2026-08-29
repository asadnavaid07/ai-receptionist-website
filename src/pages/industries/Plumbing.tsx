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

export default function PlumbingPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for Your Plumbing Business Australia | Callacy",
    description:
      "Keep your phone covered every hour of the day. Callacy handles calls for your plumbing business, from burst pipe emergencies to simple service bookings, 24/7.",
    canonical: "https://callacy.com/au/industries/plumbing",
  });

  const healthcareWorkflows = [
    "Booking and rescheduling jobs",
    "Quote and callout inquiries",
  ];

  const painPoints = [
    {
      icon: Clock,
      title: "Calls After Hours Go Unanswered",
      description:
        "Leaks and blocked drains rarely happen between nine and five. Callacy answers the late-night calls too, so that urgent job goes into your diary instead of a rival's.",
    },
    {
      icon: Calendar,
      title: "Bookings Handled by Hand",
      description:
        "Forget chasing customers back and forth. The system drops appointments straight into your calendar with no clashes and no notes lost on the dash of the ute.",
    },
    {
      icon: HeadphonesIcon,
      title: "Callers Giving Up on Hold",
      description:
        "People hang up fast when they are left waiting. With no hold time, every caller is greeted right away and stays on the line.",
    },
    {
      icon: FileText,
      title: "The Same Questions Over and Over",
      description:
        "\"Do you fix gas hot water?\" \"What do you charge to come out?\" The AI fields these for you so the crew can keep their hands on the tools.",
    },
    {
      icon: AlertTriangle,
      title: "Phones Running Hot",
      description:
        "When the busy season hits, your office gets buried. Callacy soaks up the volume so not a single lead falls through.",
    },
    {
      icon: AlertCircle,
      title: "Emergencies Left Waiting",
      description:
        "A flooded bathroom cannot sit in a queue. Critical jobs are spotted at once and sent to the right person on your crew without delay.",
    },
  ];

  const features = [
    {
      icon: Clock,
      title: "Always Answering",
      description:
        "Cover on the line at every hour so no caller is ever left hanging.",
    },
    {
      icon: CalendarCheck,
      title: "Job Booking",
      description:
        "Automatic scheduling that lines up with the diary your office and crew already follow.",
    },
    {
      icon: MessageSquare,
      title: "Smart Triage",
      description:
        "The AI knows a real emergency and pushes it through to the right person fast.",
    },
    {
      icon: Shield,
      title: "Locked Down Security",
      description:
        "Strong, business-grade protection wrapped around your customer details.",
    },
    {
      icon: PhoneIncoming,
      title: "No Waiting",
      description:
        "Picked up on the first ring, every call, no exceptions.",
    },
    {
      icon: AlertCircle,
      title: "Emergency Spotting",
      description:
        "Burst pipes, gas leaks, and floods get flagged the second they come up.",
    },
  ];

  const howItWorks = [
    {
      id: 1,
      icon: <PhoneCall className="w-7 h-7" />,
      title: "It Answers the Call",
      description:
        "The moment the phone rings, Callacy is there. No queue, no waiting, no dropped connections, just a steady, professional greeting in a natural Australian voice, tailored to your plumbing company.",
    },
    {
      id: 2,
      icon: <Brain className="w-7 h-7" />,
      title: "It Understands and Replies",
      description:
        "Callacy takes in what the caller needs and answers with the right information. It can clear up common questions, gather job details, or walk the caller through a booking.",
    },
    {
      id: 3,
      icon: <CalendarCheck className="w-7 h-7" />,
      title: "It Books, Routes, or Resolves",
      description:
        "Off the back of the call, Callacy locks in the job, sends it to a crew member, or settles the inquiry right then and there, leaving nothing for your team to chase.",
    },
  ];

  const faqs = [
    {
      question: "Can Callacy put jobs straight into our system?",
      answer:
        "Yes. It integrates with most job management and scheduling platforms via native connections or Zapier, so jobs arrive in real time with no typing on your end.",
    },
    {
      question: "How does it deal with urgent callouts?",
      answer:
        "Callacy picks up on a real emergency, like a burst pipe, a gas leak, or a serious flood, the second it is mentioned, and routes the call to your on-call plumber so nothing big is missed.",
    },
    {
      question: "Does it cover nights and weekends?",
      answer:
        "Yes. Callacy is on the line 24/7, including evenings, weekends, and public holidays, so you can still reach the work when the office is shut.",
    },
    {
      question: "Will it sound like a machine to my customers?",
      answer:
        "No. Callacy talks naturally and carries your brand well, and most callers never realize they are not speaking to a person.",
    },
    {
      question: "Can it handle more than one call at the same time?",
      answer:
        "Yes. Callacy handles any number of calls at once, so even on your busiest day, when the phone is running hot, no caller is left waiting and no lead is lost.",
    },
    {
      question: "Do I need any special hardware to get started?",
      answer:
        "No. There is nothing to install and no new phones to buy. Callacy works with your existing number, so you can be up and running without changing how your business already operates.",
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
            <li className="text-black dark:text-white">Plumbing</li>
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
                Plumbing Business
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 leading-tight">
                AI Receptionist Built for Every{" "}
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Plumbing Business in Australia</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                Keep your phone covered every hour of the day. Callacy picks up each call with a warm, local-sounding Aussie voice and handles the rest, from frantic burst pipe emergencies to simple service bookings. Set it up your own way and your line keeps turning callers into booked jobs, even when every plumber on your team is out on a site.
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
                A Ringing Phone Is Worth Nothing If Nobody Answers
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto text-lg">
                For a plumber, the phone is where the work comes from. It is also where the work quietly disappears. These are the gaps costing trades real money every week.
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
                      My laundry is flooding, and the water won't stop; this can't wait.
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
                      I can have a plumber there today. There's a window at 2 PM or 4 PM, which suits you better?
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
                  24/7 ANSWERING FOR THE TRADE
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Someone Picks Up Every Time, At Any Hour
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed">
                  Callacy runs as a round-the-clock answering service for your plumbing company, on duty through nights, weekends, and public holidays. This is nothing like voicemail or a faceless call center. It greets your callers in a natural Australian voice, so people feel like they are talking to a local outfit rather than a machine. It knows the trade, recognizes a blocked drain from a faulty hot water unit or a gas job, asks the right questions, and sorts calls by urgency so your team stays in charge without living on the phone.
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
                  99.8% Transcription Accuracy
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Clean Messages, Captured at 99.8% Accuracy
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  When someone leaves a message, the details have to be right. Callacy writes down call notes with 99.8% accuracy and hands your team a tidy, complete record every time, covering the caller's name, their number, the type of job, the property address, and anything that needs follow-up.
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
                  alt="Clean messages captured at 99.8% accuracy"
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
                      Hi, it's Dave at 14 Oak Street, there's a tap dripping under the bathroom vanity. Can someone ring me back today?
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
                      No worries Dave, I've taken your details and address, and a plumber will call you back inside two hours.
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
                  alt="Automated job scheduling for plumbing businesses"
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
                      Can we move my hot water service to Thursday instead?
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
                      All sorted. You're now down for Thursday at 10 AM, and a confirmation text is on its way.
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
                  AUTOMATED SCHEDULING
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Let the Phone Book the Job and Capture What Matters
                </h2>

                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  A booking should not swallow ten minutes of anyone's day. With Callacytaking care of scheduling, callers can lock in a time, push it back, or confirm a visit straight over the phone. You set the rules, deciding how calls are greeted, what counts as urgent, and which questions get asked before a job is booked. The address, a short note on the fault, gate or access details, and the time they prefer all land in your workflow with zero typing from your side.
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
                Everything a Busy Plumbing Outfit Needs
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
                Callacy Against a Traditional Front Desk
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
                    "Takes any number of calls at once with no jam",
                    "On duty 24/7, after hours, weekends, and holidays included",
                    "Grows with your call volume in an instant",
                    "Never calls in sick, never quits, never needs training",
                    "Trims front desk costs by as much as 60%",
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
                  <h3 className="text-2xl font-bold text-red-700 dark:text-red-400">A Traditional Front Desk</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Boxed in by office hours and rosters",
                    "Constant retraining as staff come and go",
                    "Only as many calls as the people on shift can take",
                    "Off days when staff are tired or away",
                    "Wages and overheads stacking up every month",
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
                  Your AI Plumbing Agent
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
                  It Works the Phone Like Your Sharpest Office Hand
                </h2>

                <div className="space-y-8">
                  {[
                    {
                      title: "Talks Like a Local",
                      body: "There is nothing robotic about it. Callacy holds a real, easy conversation in a friendly Aussie voice, follows what the caller means, keeps a warm tone, and leaves people feeling looked after.",
                      color: "text-blue-600 dark:text-blue-300",
                      bg: "bg-blue-600 dark:bg-blue-500/15",
                      border: "dark:border-blue-500/30",
                      icon: "text-white dark:text-blue-300",
                      glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
                    },
                    {
                      title: "Sends Calls the Right Way",
                      body: "Not every call wants the same treatment. Callacy listens closely and steers each one where it belongs, whether that is a booking, an urgent emergency line, or a particular member of your crew. You decide the routing rules, and it follows them on every call.",
                      color: "text-purple-600 dark:text-purple-300",
                      bg: "bg-purple-600 dark:bg-purple-500/15",
                      border: "dark:border-purple-500/30",
                      icon: "text-white dark:text-purple-300",
                      glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
                    },
                    {
                      title: "Slots Into Your Setup",
                      body: "Callacy integrates with the job management and scheduling tools you already use, so booking details, job notes, and call records feed straight into the systems your business uses daily.",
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
                    The Call Flow
                  </h3>

                  <div className="space-y-6">
                    {[
                      {
                        icon: PhoneIncoming,
                        iconBg: "bg-background text-blue-600",
                        label: "A Call Comes In",
                        desc: "The customer dials your number and Callacy answers on the first ring.",
                      },
                      {
                        icon: Zap,
                        iconBg: "bg-background text-purple-600",
                        label: "The AI Thinks",
                        desc: "It listens, works out what the job is, and picks the right move in real time.",
                      },
                      {
                        icon: CalendarCheck,
                        iconBg: "bg-background text-green-600",
                        label: "Something Gets Done",
                        desc: "A job is booked, a message is logged, or the emergency is sent to your on-call plumber.",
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
                How Callacy Works for Your Plumbing Business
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
                Built Around How Plumbers Actually Work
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
                Questions People Ask Us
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
              <h2 className="text-4xl sm:text-5xl font-bold mb-6">Stop Letting Good Calls Slip Away</h2>
              <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto leading-relaxed">
                Every call that rings out is a job lost and money gone. With Callacy answering for your trade, your business stays reachable, professional, and quick to respond no matter the hour. Give your customers the fast, dependable service they are after, and win back the work that used to slip through the cracks.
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