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
  ChevronRight,
  PhoneCall,
  Flag,
  Zap,
  CalendarCheck,
  MessageSquare,
  AlertCircle,
  PhoneIncoming,
  ArrowDown,
  PhoneCallIcon,
  Brain,
  BookOpen
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import HowItWorksCards from "@/components/Industry/HowItWorksCards";

export default function AutomotiveIndustry() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for Mechanic Shops | 24/7 Call Answering & Booking",
    description: "Callacy is the AI receptionist made for mechanic shops. It answers every call, books services and MOTs, handles pricing queries, and flags urgent ones, so your team can stay focused on the work in the bay.",
    canonical: "https://callacy.com/uk/industries/mechanic-shop",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Calls during busy workshop hours go unanswered",
      description:
        "Your team is mid-job and cannot stop to answer the phone. That caller needed a service booking or an MOT slot and they rang your competitor next. Callacy means the phone is always answered regardless of what is happening in the bay."
    },
    {
      icon: Phone,
      title: "Early morning and evening calls reach voicemail",
      description:
        "Customers call before they head to work and after they get home. When your garage is not yet open or has closed for the day, those calls hit voicemail and the booking goes somewhere else before morning."
    },
    {
      icon: Calendar,
      title: "MOT and service reminder calls never get made",
      description:
        "Chasing customers for upcoming MOTs and service intervals is time your team does not have. Callacy manages outbound reminder calls and handles the inbound bookings that follow so your diary stays full without anyone having to chase."
    },
    {
      icon: AlertTriangle,
      title: "Breakdown and recovery calls need an immediate response",
      description:
        "A customer stranded on the roadside is not going to wait on hold. They need help now. Callacy identifies the urgency and routes those calls to the right person immediately so no breakdown call goes unattended."
    },
    {
      icon: FileText,
      title: "Quote and pricing calls slow your service advisers down",
      description:
        "How much is a full service? What does an MOT cost? Do you do timing belt replacements? These questions come in every day. Callacy handles all of them so your advisers can stay with the customer in front of them."
    },
    {
      icon: User,
      title: "New customers call once and never come back",
      description:
        "A first-time caller who cannot get through will not try again. That is a lost vehicle, a lost service history, and potentially a lost customer for life. Callacy makes sure every first call is answered properly."
    }
  ];

  const howItWorks = [
    {
      icon: <PhoneCallIcon className="w-6 h-6" />,
      id: 1,
      title: "It Answers Every Incoming Call",
      description:
        "Every call is picked up on the first ring with a professional, friendly greeting. No hold time, no voicemail, no customer wondering if your garage is even taking bookings."
    },
    {
      icon: <Brain className="w-6 h-6" />,
      id: 2,
      title: "It Understands and Responds Intelligently",
      description:
        "Callacy works out what the caller needs, whether that is a service booking, an MOT slot, a repair quote, or an urgent breakdown response, and replies in clear, straightforward English that fits the tone of your garage."
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      id: 3,
      title: "It Books, Logs, or Escalates Instantly",
      description:
        "Job confirmed in your workshop diary. Fault details captured and passed to the right mechanic. Or urgent call routed to the duty adviser immediately. Everything handled before the customer hangs up."
    }
  ];

  const automotiveWorkflows = [
    "MOT and service bookings",
    "Vehicle fault and warning light calls",
    "Repair quote and pricing enquiries",
    "Cambelt and timing chain replacement bookings",
    "Brake, tyre, and exhaust enquiries",
    "Breakdown and recovery assistance calls",
    "Diagnostic and engine management queries",
    "Air conditioning regas bookings",
    "Pre-purchase inspection requests",
    "Parts availability and lead time queries",
    "Collection and delivery arrangement calls",
    "Out-of-hours and weekend breakdown cover"
  ];

  const integrations = [
    { name: "Garage Hive", logo: "🔧" },
    { name: "Motasoft", logo: "🚗" },
    { name: "AutoTrader", logo: "📋" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Zapier", logo: "⚡" }
  ];

  const faqs = [
    {
      question: "Can Callacy book vehicles directly into our workshop diary?",
      answer:
        "Yes. Callacy integrates with Garage Hive, Motasoft, and other leading garage management platforms to book services, MOTs, and repairs directly into your workshop schedule. No manual input needed from your team and no risk of double bookings."
    },
    {
      question: "How does Callacy handle breakdown and emergency calls?",
      answer:
        "When a customer reports a breakdown, a warning light on a moving vehicle, or a situation where they feel unsafe driving, Callacy flags it immediately and routes the call to the duty adviser or recovery team without delay. No urgent situation sits in a queue."
    },
    {
      question: "Can Callacy handle fault descriptions and pass them to the right mechanic?",
      answer:
        "Yes. Callacy captures the vehicle make, model, mileage, and the customer's description of the fault and passes a clear summary to the appropriate mechanic before the job arrives. Your team walks into every job already knowing what to expect."
    },
    {
      question: "What happens to calls received outside garage hours?",
      answer:
        "Callacy operates around the clock. A customer calling on a Sunday evening about a fault or first thing Monday morning about an MOT slot gets the same professional response as one calling during the working day. All bookings and enquiries are confirmed or logged ready for your team."
    },
    {
      question: "Can calls be routed to specific mechanics or service advisers?",
      answer:
        "Yes. Callacy routes calls according to the structure your garage sets. MOT bookings, general servicing, specialist repairs, and breakdown calls each reach the right person automatically without any manual transfers."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Call Answering",
      description:
        "Customers can call to book, enquire, or report a fault at any hour. Every call gets a professional response with no answerphone and no missed job."
    },
    {
      icon: CalendarCheck,
      title: "Service and MOT Booking",
      description:
        "Callacy books services, MOTs, repairs, and diagnostics directly into your workshop diary with no double bookings and no manual input required from your team."
    },
    {
      icon: MessageSquare,
      title: "Vehicle Fault and Symptom Handling",
      description:
        "Captures the vehicle make, model, mileage, and the nature of the fault before passing the details to the right mechanic or service adviser so every job is briefed before it arrives."
    },
    {
      icon: Shield,
      title: "GDPR-Compliant Data Handling",
      description:
        "All customer details, vehicle records, and call data are stored and processed in full compliance with UK data protection law."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Hold Times",
      description:
        "Every call is answered the moment it comes in. No customer sits on hold and no booking is lost because the workshop was too busy to get to the phone."
    },
    {
      icon: AlertCircle,
      title: "Breakdown and Urgent Call Escalation",
      description:
        "Customers in a breakdown or with a vehicle that is unsafe to drive are identified immediately and routed to the right person. No urgent situation is left waiting."
    }
  ];

  return (
    <>
      

      
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <PublicHeader />
           <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.3),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-black/50 dark:text-white/50">
            <li><Link href="/uk" className="hover:text-black dark:hover:text-white transition-colors">Home</Link></li>
            <ChevronRight size={12} className="opacity-60" />
            <li><Link href="/uk/industries" className="hover:text-black dark:hover:text-white transition-colors">Industries</Link></li>
            <ChevronRight size={12} className="opacity-60" />
            <li className="text-black dark:text-white">Mechanic Shops</li>
          </ol>
        </nav>

        {/* Top Hero Section */}
        <section className="relative py-5">
          <div className="pointer-events-none absolute inset-0"  />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >  <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                Mechanic Shop
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">AI Receptionist for
                <span className="bg-gradient-to-r from-red-600 to-red-600 bg-clip-text text-transparent"> Mechanic Shops</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Your mechanics are under a car, your service advisers are with a customer, and the phone is ringing. Callacy answers every call, books every service, and handles every inquiry so your team can stay focused on the work in the bay and the customer at the counter.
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

        {/* Problem Section */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-sm font-medium mb-4">THE BOTTLENECK</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold  mb-8">
                Missed Calls Are Costing Your Garage More Work Than You Realise
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Running a busy mechanic shop means your team is rarely in a position to answer the phone properly. Between jobs in the workshop, customers at the desk, and parts being sourced, calls go unanswered and bookings go elsewhere. Here is exactly where it happens.
              </p>
            </motion.div>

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

        {/* Feature Showcase 1 */}
        <section className="bg-black text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer every customer call, any time of day" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Customer</p>
                    <p className="text-white text-sm font-medium">I need to book my car in for a full service and MOT. When is the earliest you can fit me in?</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">I can get you in this Thursday at 8:30am. Does that work for you?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Always Available. Always Professional.</h2>
                <p className="text-gray-400 text-lg leading-relaxed">A customer calling to book their car expects a quick, confident response. When they reach voicemail or hold music, they question whether your garage is the right choice before they have even visited. Callacy makes sure that doubt never forms. Every call is answered with the kind of straightforward, professional tone that tells a customer their vehicle is in safe hands. <Link href='/uk/industries/car-wash' className='text-primary'>Car wash businesses</Link> and <Link href='/uk/industries/car-dealership' className='text-primary'>car dealerships </Link>both understand this well, that the first point of contact shapes whether a customer comes back. For mechanic shops, it is no different, and Callacy makes sure every caller gets that first impression right.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 2 */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stop Pulling Your Team Out of the Workshop to Answer the Phone</h2>
                <p className="text-gray-400 text-lg leading-relaxed">A mechanic who has to stop mid-job to take a booking call is not working efficiently. A service adviser who spends twenty minutes fielding pricing enquiries is not giving their full attention to the customer at the desk. Callacy handles every inbound call so your team stays where they are most valuable. Set it up once with your services, pricing, and availability. It books jobs, answers queries, and manages your diary from that point on without anyone needing to put down their tools.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Stop losing time on routine calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Customer</p>
                    <p className="text-white text-sm font-medium">How much do you charge for a cambelt replacement on a Ford Focus?</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Cambelt replacements on a Ford Focus typically start from £280 including parts and labour. Would you like to book that in?</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 3 */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Call summaries that actually make sense" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Customer</p>
                    <p className="text-white text-sm font-medium">My warning light came on this morning and the car is making a noise I have not heard before. I am worried about driving it.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">That sounds like it needs looking at today. I am flagging this as urgent and getting one of our team to call you back within the hour.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Call Summaries That Actually Make Sense</h2>
                <p className="text-gray-400 text-lg leading-relaxed">At the end of a full day in the workshop, your team should not have to work through a list of unclear voicemails to figure out who needs a callback and what their vehicle issue is. Callacy logs every call with the details that matter: the customer's name, their vehicle, the nature of their enquiry, and whether it is urgent. A clean summary is ready for your service adviser at the start of every shift so every callback is informed, every job is booked correctly, and no customer is left waiting longer than they need to be.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Business Needs Grid */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">BUILT FOR MECHANIC SHOPS</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Mechanic Shop Needs to Handle Every Call and Fill Every Bay</h2>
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

        {/* Comparison Section */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">SEE THE DIFFERENCE</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">AI Receptionist vs Traditional Reception Team</span>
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
                    <Check className="w-6 h-6 " />
                  </div>
                  <h3 className="text-2xl font-bold">
                    <span >Callacy AI</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "24/7 including evenings, weekends, and bank holidays",
                    "Answers within a fraction of a second, no hold time",
                    "Handles unlimited simultaneous calls at any volume",
                    "No absence, no gaps, consistent every call",
                    "Considerably lower than a dedicated service adviser"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-green-600 font-medium">{item}</span>
                    </div>
                  ))}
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
                  <h3 className="text-2xl font-bold">
                    <span >Traditional Reception Team</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Garage hours only, calls missed outside those times",
                    "Callers wait or hang up when the desk is occupied",
                    "One call at a time, others go to voicemail",
                    "Staff illness leaves the phones unattended",
                    "Salary, employment costs, training, and ongoing overhead"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                      <span className="text-red-600 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Use Cases + Flowchart */}
        <section className="py-20 bg-white dark:bg-[#050000]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-red-600 dark:text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
          SEE IT IN ACTION
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          Your AI Receptionist Handles Mechanic Shop Calls Like Your Most Experienced Service Adviser
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Natural Conversation Flow",
              body: "Callacy understands how customers describe vehicle problems and responds in a way that feels knowledgeable and reassuring. Whether they are asking about a warning light, a strange noise, or a routine service interval, it handles the conversation with the same confidence your best service adviser would bring.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Intelligent Call Routing",
              body: "Booking calls go straight into the workshop diary. Fault and diagnostic enquiries are passed to the right mechanic. Breakdown and urgent calls reach the duty adviser immediately. Every call lands exactly where it needs to without anyone on your team having to intervene.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Works With Your Existing Garage Management System",
              body: "Callacy connects with the garage management software your business already uses, whether that is Garage Hive, Motasoft, or another platform. No disruption to your current setup and nothing new for your team to learn.",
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
                desc: "A customer or new enquiry rings your mechanic shop. Callacy picks up on the first ring.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Callacy identifies the nature of the call and selects the right action.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "Job booked, fault logged, or call routed to the right team member.",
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
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">How Callacy Works for Your Mechanic Shop</h2>
            </motion.div>

            <HowItWorksCards items={howItWorks}/>
          </div>
        </section>

        {/* Workflows Section */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Every Call a Mechanic Shop Receives</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {automotiveWorkflows.map((workflow, index) => (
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
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Works With the Tools Your Garage Already Uses
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Callacy connects with your existing garage management system, booking diary, and customer communication tools. No new software to set up and no disruption to how your team currently works.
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

        {/* Final CTA Section */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">STOP LETTING MISSED CALLS COST YOU JOBS</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Stop Letting Missed Calls Cost You Jobs
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every unanswered call is a booking that went to the garage around the corner. Give your mechanic shop a front desk that is always on, always professional, and always ready to keep your workshop full.
              </p>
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
                  <HeadphonesIcon className="w-4 h-4 text-purple-500" />
                  <span>24/7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span>Garage System Ready</span>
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