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
  ArrowDown
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useParams } from "wouter";
import HowItWorksCards from "@/components/Industry/HowItWorksCards";
export default function Roofing() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
const { slug } = useParams();
  useSEO({
    title: "AI Answering Service for Roofing Companies | Callacy",
    description: "Every roofing inquiry captured via phone and web chat, estimate appointments booked, and follow-ups sent by SMS. Win more jobs without extra staff.",
    canonical: "https://callacy.com/industries/roofing",
    service: { name: "Roofing", ratingValue: "4.3", reviewCount: "129" },
  });
 const formattedSlug = slug
  ?.split("-")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");
const bottleneckCards = [
  {
    icon: Clock,
    title: "After-hours calls go to voicemail",
    description:
      "Roof damage does not keep office hours. AI picks up the weekend leak and the late-night emergency before the caller gives up and dials someone else."
  },
  {
    icon: Calendar,
    title: "Estimates buried in phone tag",
    description:
      "Stop trading missed calls back and forth for a week. AI books the inspection straight into your calendar while the homeowner is still on the line."
  },
  {
    icon: Phone,
    title: "Callers give up on hold",
    description:
      "A homeowner left waiting just calls the next roofer on the list. AI answers instantly and keeps the lead warm."
  },
  {
    icon: FileText,
    title: "The same five questions, all day",
    description:
      "Pricing, materials, warranties, timelines. AI handles the repeat questions so your team spends its time quoting and closing."
  },
  {
    icon: User,
    title: "Storm season buries the front desk",
    description:
      "When hail triggers a hundred calls in one afternoon, AI handles the surge without dropping a single homeowner."
  },
  {
    icon: AlertTriangle,
    title: "Emergencies slip through the cracks",
    description:
      "Active leaks get flagged the second they come in and pushed to the right crew lead, instead of sitting unread in a full inbox."
  }
];
const howItWorks = [
  {
    id: 1,
    icon: <PhoneCall className="w-7 h-7" />,
    title: "It answers every incoming call",
    description:
      "Zero hold time. Zero missed leads. Just a warm, professional greeting on the very first ring.",
  },
  {
    id: 2,
    icon: <MessageSquare className="w-7 h-7" />,
    title: "It understands intent and speaks naturally",
    description:
      "Conversational AI that feels human and handles roofing talk like estimate, tear-off, flashing, and insurance claim without missing a beat.",
  },
  {
    id: 3,
    icon: <CalendarCheck className="w-7 h-7" />,
    title: "It books, routes, or resolves on the spot",
    description:
      "Direct integration with your calendar and CRM for smooth scheduling and faster job turnaround.",
  },
];

 const roofingWorkflows = [
  "Inspection and estimate scheduling",
  "New roof and replacement inquiries",
  "Repair and maintenance requests",
  "Storm and hail damage calls",
  "Emergency leak routing",
  "Follow-up reminders",
  "Insurance claim questions",
  "Warranty and material FAQs",
  "Free quote requests",
  "Commercial roofing inquiries"
];

  const integrations = [
  { name: "HubSpot", logo: "📊" },
  { name: "Salesforce", logo: "☁️" },
  { name: "Google Calendar", logo: "📅" },
  { name: "Zapier", logo: "⚡" },
  { name: "Jobber", logo: "🧰" },
  { name: "ServiceTitan", logo: "🔧" }
];

const faqs = [
  {
    question: "Can Callacy book inspections and estimates directly into our system?",
    answer:
      "Yes. Callacy connects with popular roofing and field-service CRMs and calendar tools, scheduling inspections, estimate visits, and consultations straight into your system with no manual entry on your end."
  },
  {
    question: "How are urgent storm damage and active leak calls handled?",
    answer:
      "AI recognizes an active leak or emergency the moment the call comes in, flags it as high priority, and routes it to your on-call crew right away, so it never sits in voicemail while a roof keeps leaking."
  },
  {
    question: "Does it actually understand roofing terms, or just read a script?",
    answer:
      "It understands the trade. Callacy follows real conversations about shingles, flashing, tear-offs, insurance claims, and warranties, and responds naturally instead of forcing callers through a rigid menu."
  },
  {
    question: "Can calls be routed to specific crews or team members?",
    answer:
      "Yes. Calls are sorted by type and urgency. New roof inquiries go to your sales rep, repairs to the service team, and emergencies straight to the on-call crew, all automatically."
  },
  {
    question: "Is customer and property information kept secure?",
    answer:
      "Yes. Every call and record is protected with enterprise-grade security and encryption, keeping homeowner contact details and property information safe at all times."
  }
];

 const businessNeeds = [
  {
    icon: Clock,
    title: "24/7 Answering",
    description:
      "Round-the-clock coverage so no homeowner call ever goes unheard."
  },
  {
    icon: CalendarCheck,
    title: "Estimate Scheduling",
    description:
      "Automated inspection and estimate booking synced straight to your calendar."
  },
  {
    icon: MessageSquare,
    title: "Intelligent Triage",
    description:
      "AI spots urgent storm and leak calls and flags them for the right crew."
  },
  {
    icon: Shield,
    title: "Secure Data Handling",
    description:
      "Enterprise-grade security that protects customer and property information."
  },
  {
    icon: PhoneIncoming,
    title: "Zero Wait Times",
    description:
      "No more homeowners hanging up because they were stuck on hold."
  },
  {
    icon: AlertCircle,
    title: "Emergency Detection",
    description:
      "Active leaks and storm damage escalate the moment they're identified."
  }
];

  return (
    <>

      <PublicHeader />
        <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Top Hero Section */}
                {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Roofing</li>
          </ol>
        </nav>

        <section className="py-16 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                Roofing
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">
                AI Receptionist for <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Your Roofing Company</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                A storm rolls through at midnight, a homeowner spots a fresh leak, and the calls start going out to roofers. Whoever answers first usually lands the job. Callacy picks up on the first ring, every hour of every day, so your roofing company is the one that gets booked while the rest go to voicemail.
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
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">24/7 Availability</span>
              </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-green-600 font-medium">Roofing calls handled day or night</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">0.2s Latency</span>
              </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-yellow-600 font-medium">Replies faster than a live front desk</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="text-3xl font-bold text-black dark:text-white mb-2">
                <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">98% Accuracy</span>
              </div>
                <p className="text-gray-600 dark:text-gray-300">
                  <span className="text-green-600 font-medium">Dependable lead capture on every call</span>
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Hero Section with Bottleneck */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className=" text-sm font-medium mb-4">THE BOTTLENECK</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold  mb-8">
               Your Phone Is Costing You Roofs
              </h1>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
               The phone is where roofing jobs are won and lost. Here is where most companies quietly bleed leads:
              </p>
            </motion.div>

            {/* Problem Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bottleneckCards.map((card, index) => {
                const gradients = ["from-rose-500 to-pink-600","from-violet-500 to-purple-600","from-orange-500 to-amber-600","from-blue-500 to-indigo-600","from-emerald-500 to-teal-600","from-red-500 to-rose-600"];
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

          {/* Feature 1 — Answer Calls Anytime */}
          <section className="bg-black dark:bg-transparent text-white py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                  <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer roofing calls any time of day" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                  <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                    <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                      <p className="text-white text-sm font-medium">A storm just tore shingles off my roof and it's starting to leak. Can someone come out?</p>
                    </div>
                    <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                      <p className="text-gray-900 dark:text-white text-sm">Absolutely. Let me get your address and number, flag this as an emergency, and schedule an inspection at the first available slot.</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">ALWAYS ON</p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Answer every call, day or night</h2>
                  <p className="text-gray-400 text-lg leading-relaxed">Roofing calls spike right after a storm, in the evening, and on weekends, exactly when your crews are on a roof and nobody's at the desk. Callacy answers every call: booking inspections, capturing storm-damage leads, and escalating emergencies to your team. The homeowner who calls in a panic books with you instead of the next company on the list.</p>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Feature 2 — Smart Intake */}
          <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">SMART INTAKE</p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stop taking notes.<br />Start booking inspections.</h2>
                  <p className="text-gray-400 text-lg leading-relaxed">Callacy doesn't just answer, it works. It asks the right questions for the job, the type of roof, the problem, whether it's insurance-related, and books the inspection straight into your calendar before your team ever picks up. Repairs, replacements, storm claims, the AI knows what to ask and captures it cleanly.</p>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                  <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine roofing calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                  <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                    <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                      <p className="text-white text-sm font-medium">I think I need a full replacement and I'm filing an insurance claim.</p>
                    </div>
                    <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                      <p className="text-gray-900 dark:text-white text-sm">Got it, a full replacement with an insurance claim. I've booked your inspection for Thursday morning and noted the claim for the estimator.</p>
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
                  <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Accurate roofing call records" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                  <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                    <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                      <p className="text-white text-sm font-medium">Water's pouring into my living room and it's getting worse by the minute.</p>
                    </div>
                    <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                      <p className="text-gray-900 dark:text-white text-sm">Understood. I'm flagging this as urgent right now and notifying the crew so we can get someone out to tarp it today.</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">ZERO GUESSWORK</p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Every detail, captured exactly as it was said</h2>
                  <p className="text-gray-400 text-lg leading-relaxed">No more decoding rushed voicemails or chasing down incomplete lead forms. Every call Callacy handles comes with a clean, accurate transcript: caller name, address, contact number, the nature of the problem, and urgency, delivered directly to your team. You walk into every estimate already knowing the full picture.</p>
                </motion.div>
              </div>
            </div>
          </section>

          <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Roofing Company Needs</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessNeeds.map((need, index) => {
                const gradients = ["from-rose-500 to-pink-600","from-violet-500 to-purple-600","from-orange-500 to-amber-600","from-blue-500 to-indigo-600","from-emerald-500 to-teal-600","from-red-500 to-rose-600"];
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
                  <h3 className="text-lg font-semibold mb-2 text-black dark:text-white">{need.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{need.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>
         <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">AI Receptionist vs Traditional Reception Team</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-green-50 dark:bg-green-900/20 border-2 border-green-500 rounded-2xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-700">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">Callacy AI</span>
                </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Unlimited call capacity with no bottlenecks</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Available 24/7 including nights, weekends, and holidays</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Scales instantly as your call volume grows</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">No sick days, no turnover, no training costs</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Up to 90% reduction in front desk costs</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-red-50 dark:bg-red-900/20 border-2 border-red-300 rounded-2xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-400 rounded-full flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-red-700">
                  <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Traditional Team</span>
                </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Limited to working hours and shift schedules</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">High turnover means constant retraining</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Capacity capped by how many people you've hired</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Performance dips with fatigue and absences</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">High monthly salary and overhead</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        {/* Automated Call Flow */}
        <section className="py-20 bg-white dark:bg-[#050000]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-red-600 dark:text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
          Your AI Roofing Agent
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          It Handles Calls Like Your Sharpest Crew Lead
        </h2>

        <div className="space-y-8 mt-3">
          {[
            {
              title: "Natural conversation flow",
              body: "Homeowners talk normally while AI follows the context and the trade, from shingles, flashing, and underlayment to insurance claims, tear-offs, and warranties.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Intelligent routing",
              body: "New roof inquiries reach your sales rep, repairs go to the service team, and emergency leaks hit the on-call crew, all routed automatically.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Seamless integration",
              body: "Plugs into the CRM, scheduling, and dispatch tools your roofing company already runs on.",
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
                desc: "A homeowner calls about a repair, replacement, or storm damage.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "AI reads the intent and picks the right action: book an inspection, log a lead, or route the call.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "Inspection scheduled, lead captured, or call sent to the right crew member.",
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

            <HowItWorksCards items={howItWorks}/>
          </div>
        </section>

        {/* Built for Real Roofing Workflows */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real Roofing Workflows</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {roofingWorkflows.map((workflow, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-gray-600 transition-colors"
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
                Works With Your Existing Tools
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Seamless integration with the software your roofing company already runs on.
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
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-gray-600 transition-colors flex items-center gap-4"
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
                  className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-100 dark:bg-transparent transition-colors"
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

        {/* Bottom Hero Section */}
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
                Win the Roofs You're Currently Losing
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                When a homeowner reaches for the phone, the first roofer to answer usually walks away with the job. Callacy keeps your company reachable, professional, and quick to respond around the clock, turning the leads that used to slip past you into booked inspections and signed contracts.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">

                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4">
                    Start Free Trial
                  </Button>
                </a>
              </div>

             <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-300">
                             <div className="flex items-center gap-2">
                               <Shield className="w-4 h-4 text-green-500" />
                               <span className="font-medium">GDPR Compliant</span>
                             </div>
                             <div className="flex items-center gap-2">
                               <Shield className="w-4 h-4 text-blue-500" />
                               <span className="font-medium">Secure &amp; Encrypted</span>
                             </div>
                             <div className="flex items-center gap-2">
                               <HeadphonesIcon className="w-4 h-4 text-purple-500" />
                               <span className="font-medium">24/7 Support</span>
                             </div>
                           </div>
            </motion.div>
          </div>
        </section>
          <PublicFooter/>
        {/* CTA Section */}

      </div>
    </>
  );
}
