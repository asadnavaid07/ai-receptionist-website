import { motion } from "framer-motion";
import { Link } from "wouter";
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
  PhoneCall,
  Flag,
  Zap,
  CalendarCheck,
  MessageSquare,
  AlertCircle,
  PhoneIncoming,
  ArrowDown,
  Brain,
  BookOpen
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useParams } from "wouter";
import HowItWorksCards from "@/components/Industry/HowItWorksCards";

export default function RealEsate() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const { slug } = useParams();

  useSEO({
    title: "24/7 AI Answering Service for Law Firms | Callacy",
    description: "New client intake handled, urgent matters routed to the right solicitor, and web chat answered 24/7. Professional call handling around the clock.",
    canonical: "https://callacy.com/uk/industries/law-firms",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Out-of-hours calls go nowhere",
      description:
        "A client whose offer has just been accepted does not wait until Monday to speak to their conveyancer. Someone facing an employment dispute calls when the anxiety hits, not when your receptionist is at her desk. Callacy is there when your office is not."
    },
    {
      icon: Calendar,
      title: "Front desk capacity gets stretched",
      description:
        "One receptionist covering calls, walk-ins, post, and internal requests cannot give every caller the attention they deserve. When the phones are busy, something gets missed. Callacy removes that pressure entirely."
    },
    {
      icon: Phone,
      title: "New instructions slip through at the wrong moment",
      description:
        "A prospective client calling about a will, a lease, or a personal injury claim does not know your team is in a full morning of client meetings. They just know nobody picked up. Callacy picks up every time."
    },
    {
      icon: FileText,
      title: "Fee earners field calls that should never reach them",
      description:
        "General enquiries, fee questions, and availability checks should not land on a solicitor's direct line. Callacy intercepts and handles all of it, so your legal team only receives calls that genuinely require their expertise."
    },
    {
      icon: User,
      title: "Call volume spikes without warning",
      description:
        "A change in legislation, a high-profile legal ruling, or a local news story can drive a sudden surge in enquiries. Callacy handles any volume of simultaneous calls without a single one being dropped or missed."
    },
    {
      icon: AlertTriangle,
      title: "Time-critical calls are not being treated that way",
      description:
        "Completion day queries, bail conditions, injunction timelines. Some calls need an immediate response. Callacy reads the urgency in every conversation and routes those calls before the window closes."
    }
  ];

  const howItWorks = [
    {
      icon: <PhoneCall className="w-6 h-6" />,
      id: 1,
      title: "It answers every incoming call",
      description:
        "Picked up on the first ring with a calm, professional greeting. No hold time, no voicemail, no caller left with doubts about whether your firm is on top of things."
    },
    {
      icon: <Brain className="w-6 h-6" />,
      id: 2,
      title: "It understands and responds intelligently",
      description:
        "Callacy reads the nature of every call, whether it is a new matter enquiry, an existing client chasing an update, or a time-sensitive situation, and responds in measured, professional English."
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      id: 3,
      title: "It books, routes, or resolves instantly",
      description:
        "Consultation added to the right solicitor's diary. Matter details captured and passed to your team. Or call put straight through to the right person. All of it handled before the caller hangs up."
    }
  ];

  const legalWorkflows = [
    "New client and matter enquiries",
    "Conveyancing and property transaction calls",
    "Family law, divorce, and child arrangement queries",
    "Employment law and tribunal support calls",
    "Wills, probate, and estate administration enquiries",
    "Commercial contract and dispute queries",
    "Personal injury and clinical negligence calls",
    "Existing client case update requests",
    "Time-critical matter escalation",
    "Initial consultation and callback booking",
    "Third-party and referral partner calls",
    "Out-of-hours legal support calls"
  ];

  const integrations = [
    { name: "Clio", logo: "⚖️" },
    { name: "Osprey", logo: "🦅" },
    { name: "LEAP", logo: "📋" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" }
  ];

  const faqs = [
    {
      question: "Can Callacy book consultations into our practice management system?",
      answer:
        "Yes. Callacy integrates with leading legal practice management platforms to schedule initial consultations, follow-up calls, and callback appointments directly into your existing diary. No manual input is needed from your reception team or fee earners."
    },
    {
      question: "How does Callacy handle calls involving sensitive or distressing situations?",
      answer:
        "Callacy is configured to respond with care and professionalism in sensitive situations, including family law matters, bereavement calls, and urgent legal crises. When a call requires immediate attention, it is escalated to the right fee earner without delay."
    },
    {
      question: "Is client data stored in line with UK GDPR and SRA expectations?",
      answer:
        "Yes. All call recordings, client details, and matter summaries are stored and processed in full compliance with UK data protection legislation. Callacy is designed to meet the professional standards expected of firms regulated under UK law."
    },
    {
      question: "How are calls managed outside of working hours?",
      answer:
        "Callacy has no closing time. Every out-of-hours call is answered with the same level of professionalism as a call received during the working day. All details are captured, summarised, and ready for your team when the office opens."
    },
    {
      question: "Can calls be routed to specific solicitors or practice area teams?",
      answer:
        "Yes. Callacy follows the routing rules your firm sets, by practice area, team, seniority level, or named fee earner. If your structure changes, routing is updated without any disruption to your callers."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "Round-the-Clock Call Answering",
      description:
        "Every client and prospective instruction reaches a professional, composed response at any hour. No voicemail, no missed matter."
    },
    {
      icon: CalendarCheck,
      title: "Consultation and Callback Scheduling",
      description:
        "Callacy books initial consultations and callback appointments directly into your fee earners' diaries. No manual coordination and no double bookings."
    },
    {
      icon: MessageSquare,
      title: "New Enquiry Qualification",
      description:
        "Captures the nature of the legal matter, the client's situation, and their urgency level before your team gets involved."
    },
    {
      icon: Shield,
      title: "GDPR-Compliant Data Handling",
      description:
        "All client information and call records are stored and processed in full accordance with UK data protection legislation."
    },
    {
      icon: PhoneIncoming,
      title: "No Hold Times",
      description:
        "Every call is answered the moment it comes in. Clients never sit on hold or ring off out of frustration."
    },
    {
      icon: AlertCircle,
      title: "Urgent Matter Routing",
      description:
        "Time-sensitive calls are identified and put through to the right fee earner immediately. Nothing urgent waits in a queue."
    }
  ];

  return (
    <>

      <PublicHeader />
      <div className="min-h-screen bg-white  dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/uk" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/uk/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Law Firms</li>
          </ol>
        </nav>

        {/* Top Hero Section */}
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
                Law Firms
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">
              AI Receptionist for  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent"> Law Firms</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                When a client rings your firm, they are rarely calling about something minor. Callacy makes sure every one of those calls is picked up, handled with care, and dealt with properly, so your solicitors can give their full attention to the legal work in front of them.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-rose-500/30 transition-all hover:scale-105 active:scale-95">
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
                  <span className="font-medium">Set Up in Minutes</span>
                </div>
              </div>
          </div>
        </section>

        {/* Bottleneck Section */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 dark:text-white text-sm font-medium mb-4">THE PROBLEM</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 dark:text-white mb-8">
                Your Phone Lines Are Losing You Instructions Every Single Week
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Legal clients expect professionalism at every touchpoint. When a call goes unanswered or lands in voicemail, the impression it leaves is hard to recover from. Here is where firms quietly lose business:
              </p>
            </motion.div>

            {/* Problem Cards Grid */}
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

        {/* Feature 1 — Answer Calls Any Time of Day */}
        <section className="bg-black dark:bg-transparent text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer calls any time of day" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">I need to speak to someone about a problem with my landlord today.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Noted. Can I take your name? I will have our property team call you back this afternoon.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">ALWAYS ON</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Always Available. Always Professional.</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Legal clients are often calling during one of the more stressful periods of their lives. The last thing they need is to reach a voicemail box and wonder whether anyone actually cares. Callacy gives every caller a composed, professional response that reflects the standard of your firm, whether your team is in a partners meeting, conducting a tribunal, or closed for the bank holiday. This is not a generic answering service. It is a call handling solution built around the tone, the terminology, and the expectations of a UK legal practice.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature 2 — Automate Routine Calls */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">SMART INTAKE</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stop Your Legal Team Fielding Calls That Are Not Their Job</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Solicitors and paralegals are at their most valuable when they are working on client matters, not answering the same general enquiries that come through every day. Callacy owns the front line of your inbound calls so your fee earners never have to. Configure it once with your practice areas, your team structure, and how you want enquiries handled. It takes care of everything from that point on.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine phone calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">I need help with a disputed will.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Our probate team handles exactly this. When would suit you for a call with one of our solicitors?</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature 3 — Transcription Accuracy */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Call summaries that actually make sense" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">We are meant to exchange today and cannot reach anyone.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">I am flagging this as urgent right now. Your conveyancing team will call you within minutes.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">ZERO GUESSWORK</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Call Summaries That Actually Make Sense</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Legal teams do not have time to decode vague voicemails at the end of a long working day. Callacy records every relevant detail from each call — the caller's name, the nature of their matter, the practice area involved, and how soon they need a response — and delivers it as a concise written summary with the full call recording attached. Your fee earners know exactly what they are walking into before they return a single call.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Everything Your Practice Needs */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">FEATURES</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Law Firm Needs to Handle Every Call Properly</h2>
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

        {/* Comparison Section */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">AI Receptionist vs Traditional Reception Team</span>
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
                    "Around the clock including evenings, weekends, and bank holidays",
                    "Picks up within a fraction of a second, no waiting",
                    "Unlimited simultaneous calls handled without dropping one",
                    "No absence, no gaps in cover, consistent every time",
                    "Considerably lower than employing a full-time legal receptionist",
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
                    "Contracted office hours only, voicemail after close",
                    "Callers hold or hang up when lines are busy",
                    "Restricted by the number of reception staff on shift",
                    "Staff illness and turnover creates inconsistent service",
                    "Salary, employment costs, training, and ongoing overhead",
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

        {/* Your AI Receptionist — 3 blocks + flowchart */}
        <section className="py-20 bg-white dark:bg-[#050000]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-red-600 dark:text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
          Intelligent Call Flow
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          Your AI Law Firm Receptionist Handles Every Call Like Your Most Trusted Legal PA
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Natural Conversation Flow",
              body: "Clients speak naturally about their situations, and Callacy responds with the same care and clarity you would expect from a trained legal PA. It understands UK legal terminology across practice areas, from conveyancing and employment to family law, probate, and commercial disputes.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Intelligent Call Routing",
              body: "Conveyancing enquiries go to the conveyancing team. Employment matters reach the employment team. Commercial calls land with the right partner. Every call is directed accurately without a single manual transfer.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Integrates With Your Existing Systems",
              body: "Callacy connects with the case management and scheduling platforms your firm already relies on. No migration, no retraining, and no disruption to how your team currently works.",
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
                desc: "A client, new enquiry, or professional contact rings your firm. Callacy answers instantly with a professional, composed greeting.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Callacy identifies the nature of the call and selects the right action — intake, routing, consultation booking, or urgent escalation.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "Consultation booked, matter summarised, or call routed to the right fee earner. All resolved before the caller hangs up.",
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

        {/* How Callacy Works */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">How Callacy Works</h2>
            </motion.div>
      <HowItWorksCards items={howItWorks} />
           
          </div>
        </section>

        {/* Built for Real Legal Workflows */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">PURPOSE-BUILT</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Every Call a Law Firm Handles</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {legalWorkflows.map((workflow, index) => (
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

        {/* Integrations Section */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Works With the Tools Your Firm Already Uses
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Callacy connects directly with your practice management software, client diary, and communication tools. No new platforms to implement and no changes to how your team works day to day.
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

        {/* FAQ Section */}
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

        {/* Final CTA */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">STOP MISSING VALUABLE CALLS</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Every Call Your Firm Misses Is a Matter Someone Else Just Took On
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Your clients deserve to reach a firm that is ready for them. Give your practice a front desk that never closes, never misses a call, and always represents your firm the way you would want it to be represented.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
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
                  <span>SRA Aware</span>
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