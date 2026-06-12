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
export default function RealEsate() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
const { slug } = useParams();
  useSEO({
    title: "AI Phone Agent for Dental Clinics | Callacy",
    description: "Dental appointments booked, SMS reminders sent, and patient questions answered via phone and chat. Reduce no-shows and keep your schedule full.",
    canonical: "https://callacy.com/industries/dental",
  });
 const formattedSlug = slug
  ?.split("-")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");
const bottleneckCards = [
  {
    icon: Clock,
    title: "Missed after-hours calls",
    description:
      "Property buyers don’t follow a 9-to-5 schedule. AI answers every call instantly, whether it’s a weekend showing request or a late-night inquiry."
  },
  {
    icon: Calendar,
    title: "Manual viewing scheduling",
    description:
      "Stop wasting agent time on phone tags. AI syncs directly with your CRM and calendar to automatically book property viewings."
  },
  {
    icon: Phone,
    title: "Long hold times",
    description:
      "Serious buyers don’t wait; they call the next agent on their list. AI delivers zero-wait-time service, keeping leads engaged."
  },
  {
    icon: FileText,
    title: "Repetitive FAQ overload",
    description:
      "Automate answers about pricing, location, square footage, and amenities so your agents can focus on closing deals."
  },
  {
    icon: User,
    title: "Lead overload during peak hours",
    description:
      "When a new listing or open house triggers a flood of calls, AI handles the volume without dropping a single lead."
  },
  {
    icon: AlertTriangle,
    title: "Hot leads missed",
    description:
      "AI are instantly identified as serious buyers and urgent inquiries, then routed to the right agent."
  }
];
const howItWorks = [
  {
    id: 1,
    icon: <PhoneIncoming className="w-7 h-7" strokeWidth={1.8} />,
    title: "AI answers every incoming call",
    description:
      "Zero hold time. Zero missed leads. Just a warm, professional greeting on the very first ring."
  },
  {
    id: 2,
    icon: <MessageSquare className="w-7 h-7" strokeWidth={1.8} />,
    title: "Understands intent and speaks naturally",
    description:
      "Advanced conversational AI that feels human and confidently understands real estate terms like mortgage, listing, amenities, and closing."
  },
  {
    id: 3,
    icon: <CalendarCheck className="w-7 h-7" strokeWidth={1.8} />,
    title: "Books, routes, or resolves instantly",
    description:
      "Direct integration with your calendar and CRM for seamless operations and faster deal progression."
  }
];

 const realEstateWorkflows = [
  "Property viewing scheduling",
  "New listing inquiries",
  "Rental property questions",
  "Buyer pre-qualification",
  "Hot lead routing",
  "Follow-up reminders",
  "Mortgage and financing FAQs",
  "Commission and fee inquiries",
  "Open house registrations",
  "Tenant maintenance requests"
];

  const integrations = [
  { name: "HubSpot", logo: "📊" },
  { name: "Salesforce", logo: "☁️" },
  { name: "Google Calendar", logo: "📅" },
  { name: "Zapier", logo: "⚡" },
  { name: "Cliniko", logo: "🏥" },
  { name: "Zocdoc", logo: "📋" }
];

const faqs = [
  {
    question: "Can Callacy book viewings directly into our CRM?",
    answer:
      "Yes. Callacy integrates with popular real estate CRMs and calendar tools to schedule property viewings, open house registrations, and consultations directly into your system."
  },
  {
    question: "How are hot leads and urgent buyers handled?",
    answer:
      "The AI detects tone, budget mentions, and urgency signals to identify ready-to-close leads, then instantly routes them to your top agent."
  },
  {
    question: "Is client information secure?",
    answer:
      "Absolutely. Enterprise-grade encryption and secure data handling keep your clients' personal information and deal details fully protected."
  },
  {
    question: "How does it handle after-hours calls?",
    answer:
      "The AI is available 24/7. Whether it's an 11 PM property inquiry or a Sunday morning rental question, every call is professionally handled and logged for follow-up."
  },
  {
    question: "Can calls be routed to specific agents?",
    answer:
      "Yes. You can set rules based on location, property type, price range, or language preference so calls reach the right agent every time."
  }
];

const businessNeeds = [
  {
    icon: Clock,
    title: "24/7 Answering",
    description:
      "Round-the-clock availability for buyers, sellers, and tenants, no matter when they call."
  },
  {
    icon: CalendarCheck,
    title: "Viewing Scheduling",
    description:
      "Automated property viewing and open house booking directly into your CRM."
  },
  {
    icon: MessageSquare,
    title: "Intelligent Lead Qualification",
    description:
      "AI captures buyer budget, timeline, and preferences to pre-qualify leads on the call."
  },
  {
    icon: Shield,
    title: "Secure Data Handling",
    description:
      "Enterprise-grade security to protect client information and transaction details."
  },
  {
    icon: PhoneIncoming,
    title: "Zero Wait Times",
    description:
      "No more serious buyers hanging up because they were left on hold."
  },
  {
    icon: AlertCircle,
    title: "Hot Lead Detection",
    description:
      "Instant recognition and escalation of cash buyers or ready-to-close clients."
  }
];

  return (
    <>

      <PublicHeader />
             <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">
 <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Dental</li>
          </ol>
        </nav>
        
        {/* Top Hero Section */}
        <section className="py-20 mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            ><div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                Healthcare
              </div>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6 leading-tight">AI Receptionist for{" "}
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent"> Dental</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Every missed call is a missed listing, property viewing, or commission. Callacy AI receptionist handles buyer inquiries, rental questions, and seller calls 24/7, so your team can focus on closing deals instead of chasing phones. 
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-red-600 hover:bg-gray-800 text-white px-8 py-4">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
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
                  <span className="text-green-600 font-medium">Never miss a property inquiry</span>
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
                  <span className="text-yellow-600 font-medium">  Instant response for serious buyers</span>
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
                  <span className="text-green-600 font-medium">Reliable lead capture every time</span>
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trust Header */}
        {/* <section className="py-6   border-b border-gray-200 dark:border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-6">
              <p className="text-sm text-gray-600 dark:text-gray-300">TRUSTED BY PREMIUM HEALTHCARE NETWORKS</p>
            </div>
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <Flag className="w-4 h-4 text-blue-500" />
                <span>Australian Owned</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-500" />
                <span>Sub-1s Latency</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-purple-500" />
                <span>10k+ Daily Calls</span>
              </div>
            </div>
          </div>
        </section> */}

        {/* AI vs Traditional Comparison */}

        {/* Hero Section with Bottleneck */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 text-sm font-medium mb-4">THE BOTTLENECK</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold  mb-8">
               Real Estate Calls Shouldn't Slow Down Your Deals
              </h1>
              {/* <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
               Phone lines are the lifeline of any clinic, but they are also the biggest source of stress for your front desk. Here is where most practices lose patients and time:
              </p> */}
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

        {/* ── Feature Showcase 2 ── */}

        {/* ── Feature Showcase 3 ── */}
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
                      I need to book an appointment for my child — it's urgent.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Of course. I have slots available today at 2 PM and 4 PM. Which works better for you?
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
                  24/7 Answering Service for Healthcare
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Answer Every Patient Call at Any Time of Day
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Callacy works as a full-time answering service for your healthcare business,
                  available around the clock, including nights, weekends, and public holidays. Unlike
                  voicemail or a generic call center, it understands healthcare, knows how to greet
                  patients, gathers the right information, and routes calls by urgency so your team
                  stays in control without being tied to the phone.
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
                  Automated Appointment Scheduling for Healthcare
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Automate Routine Phone Calls and Capture Crucial Information
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Booking an appointment should not require a 10-minute phone call. With Callacy's
                  automated appointment scheduling for healthcare, patients can schedule, reschedule,
                  or confirm appointments directly over the phone, and every detail, including patient
                  information, reason for visit, and preferred time slots, is sent straight into your
                  workflow without any manual effort.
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
                      Can I reschedule my Tuesday appointment to Thursday?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Done. I've moved your appointment to Thursday at 10 AM. You'll receive a confirmation shortly.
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
                      This is Sarah Jones — I need a refill for my blood pressure medication.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Got it, Sarah. I've logged your request and sent it to your doctor. Expect a callback within 2 hours.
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
                  When a patient leaves a message, every word matters. Callacy captures call details
                  with 99.8% transcription accuracy and delivers clean, complete records to your team
                  after every call, including patient name, contact number, reason for calling, and
                  any follow-up needed.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
          <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Real Estate Business Needs</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessNeeds.map((feature, index) => {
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
        
         <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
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
                    <span className="text-green-600 font-medium">24/7 Unlimited Capacity</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Instant Pickup (under 1 sec)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">100% scalable as you grow</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">No sick days, no leave, no turnover</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Up to 90% cost reduction</span>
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
                    <span className="text-red-600 font-medium">Limited to business hours</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Hold times and busy tones</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Limited to Staff Count</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Staff Turnover and Leave</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">High Monthly Salary</span>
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
          Your AI Healthcare Agent
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          Your AI Receptionist Handles Healthcare Calls Like Your Best Staff Member
        </h2>

        <div className="space-y-8">
          {[
  {
    title: "Natural Conversation Flow",
    body: "Callacy does not sound like a robot. It holds real, natural conversations with patients, understands context, responds with empathy, and keeps callers comfortable throughout the interaction.",
    color: "text-blue-600 dark:text-blue-300",
    bg: "bg-blue-600 dark:bg-blue-500/15",
    border: "dark:border-blue-500/30",
    icon: "text-white dark:text-blue-300",
    glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
  },
  {
    title: "Intelligent Routing",
    body: "Not every call needs the same response. Callacy listens carefully and routes each call to the appropriate destination, whether a booking queue, an urgent care line, or a specific staff member.",
    color: "text-purple-600 dark:text-purple-300",
    bg: "bg-purple-600 dark:bg-purple-500/15",
    border: "dark:border-purple-500/30",
    icon: "text-white dark:text-purple-300",
    glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
  },
  {
    title: "Seamless Integration",
    body: "Callacy connects with your existing practice management software so appointment data, patient notes, and call records flow directly into the tools your team already uses every day.",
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
                desc: "Patient dials your clinic number. Callacy answers instantly on the first ring.",
              },
              {
                icon: Zap,
                iconBg:
                  "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Callacy listens, understands intent, and decides the right action in real time.",
              },
              {
                icon: CalendarCheck,
                iconBg:
                  "bg-background text-green-600 ",
                label: "Outcome",
                desc: "An appointment is booked, a message is taken, or the call is routed to staff.",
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

        {/* ── Feature Showcase 1 ── */}

        {/* How Callacy Works */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">How Callacy Works</h2>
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

        {/* Built for Real Healthcare Workflows */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real Healthcare Workflows</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {realEstateWorkflows.map((workflow, index) => (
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

        {/* Everything Your Business Needs */}

        {/* Integrations Section */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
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
                Seamless integration with the software your healthcare clinic already uses.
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
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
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
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-100 dark:bg-black transition-colors"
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
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
Stop Missing Valuable Real Estate Leads  </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
             Every missed call is a lost commission. Our AI receptionist ensures you never lose a serious buyer or seller to a competitor because of poor phone service. </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4">
                    Start Free Trial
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
                  <span>HIPAA Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeadphonesIcon className="w-4 h-4 text-purple-500" />
                  <span>24/7 Support</span>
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
