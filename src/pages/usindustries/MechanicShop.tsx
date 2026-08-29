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
    description: "Callacy is the AI receptionist made for mechanic shops. It answers every call, books services and repairs, quotes jobs, and flags urgent ones, so the work in the bays never stops.",
    canonical: "https://callacy.com/industries/mechanic-shop",
    service: { name: "Mechanic Shop", ratingValue: "4.2", reviewCount: "65" },
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "The after-hours caller",
      description:
        "Most people only think about their car once they're home for the night. A call at 7 PM that goes to voicemail turns into a booking with whichever shop answers first thing tomorrow."
    },
    {
      icon: Phone,
      title: "The phone that pulls you off the job",
      description:
        "You're halfway through a brake job when the line rings. Stop, and you lose time on the car in front of you. Ignore it, and you lose the next one."
    },
    {
      icon: Calendar,
      title: "Hold music that loses customers",
      description:
        "Your one front-desk person is finishing an invoice while two lines ring at once. Callers give up within a minute, and a full-service quietly walks away."
    },
    {
      icon: FileText,
      title: "The same questions, all day long",
      description:
        "\"Do you do roadworthy inspections?\" \"How much for a service on a Hilux?\" \"Are you open Saturday?\" Your staff answers these on repeat instead of working on cars."
    },
    {
      icon: AlertTriangle,
      title: "Breakdowns that can't wait on hold",
      description:
        "A driver stuck on the side of the road needs a real answer right now, not a beep and a promise to call back. Miss that call, and you've missed the most urgent customer of the day."
    }
  ];

  const howItWorks = [
    {icon: <PhoneCallIcon className="w-6 h-6" />,
      id: 1,
      title: "It picks up every call",
      description:
        "Morning drop-off, lunch break, after close. Every caller hears a friendly greeting with your shop's name, not a hold tone or a voicemail beep."
    },
    {icon: <Brain className="w-6 h-6" />,
      id: 2,
      title: "It works out what they need",
      description:
        "A price for a service, a repair booking, a roadworthy question, directions, or a callback request. Callacy handles the conversation naturally and pulls out the right details without sounding like a phone menu."
    },
    {icon: <BookOpen className="w-6 h-6" />,
      id: 3,
      title: "It gets it sorted",
      description:
        "The booking goes into the diary, the quote request reaches your team with the car's details attached, or the breakdown gets sent to whoever you've designated. Nothing sits there waiting for someone to check the voicemail."
    }
  ];

  const automotiveWorkflows = [
    "Logbook and general service bookings",
    "Repair and diagnostic appointments",
    "Roadworthy and rego inspection inquiries",
    "Brake, clutch, and suspension jobs",
    "Quote and labor rate questions",
    "Breakdown and urgent problem calls",
    "Fleet and trade account handling",
    "Hours, location, and availability questions"
  ];

  const integrations = [
    { name: "Workshop Management Software", logo: "🔧" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "Booking Tools", logo: "📊" }
  ];

  const faqs = [
    {
      question: "Can Callacy quote service and repair prices over the phone?",
      answer:
        "Yes. You load your prices by service type, such as logbook services, brake jobs, and labor rates, and Callacy quotes straight from that list. Anything outside it gets saved as a quote request for your team to price properly."
    },
    {
      question: "How does it handle a breakdown or urgent call?",
      answer:
        "Callacy recognizes the urgency in how a caller describes the problem, things like overheating, a dead battery on the roadside, or a car that won't start, and routes those calls straight to your team instead of slotting them into a standard booking."
    },
    {
      question: "Can it get the car details before the car even arrives?",
      answer:
        "Yes. Callacy collects the make, model, rego, and the reported problem during the call, so your team already has everything they need on file before the customer pulls into the bay."
    },
    {
      question: "What if a caller doesn't know what's wrong with their car?",
      answer:
        "Callacy asks simple, natural follow-up questions, such as when the noise occurs or what the warning light looks like, to narrow things down without making the caller feel like they're being grilled."
    },
    {
      question: "Can it handle a few calls at the same time?",
      answer:
        "Yes. Callacy can answer multiple calls simultaneously, so nobody hits a busy signal even when three people ring in during the same five minutes."
    },
    {
      question: "Will it work with my current booking calendar?",
      answer:
        "Most likely. Callacy connects to common workshop and calendar systems via native integrations or Zapier, so your existing booking setup keeps working as it always has."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description:
        "The after-hours call becomes tomorrow's first booking."
    },
    {
      icon: CalendarCheck,
      title: "Live Booking",
      description:
        "Services, repairs, roadworthy checks, and inspections go straight into your diary."
    },
    {
      icon: MessageSquare,
      title: "Smart Call Sorting",
      description:
        "A booking gets a slot, a price question gets a quote, a breakdown gets you."
    },
    {
      icon: Shield,
      title: "Secure Customer Data",
      description:
        "Regos, contact details, and job history kept safe with enterprise-grade protection."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Hold Time",
      description:
        "Nobody waits behind the customer paying at the counter."
    },
    {
      icon: AlertCircle,
      title: "Emergency Routing",
      description:
        "Breakdowns and urgent issues are quickly spotted and routed to the right person."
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
            <li><Link href="/" className="hover:text-black dark:hover:text-white transition-colors">Home</Link></li>
            <ChevronRight size={12} className="opacity-60" />
            <li><Link href="/industries" className="hover:text-black dark:hover:text-white transition-colors">Industries</Link></li>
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
                You can't have a spanner in one hand and a phone in the other. Callacy answers every call coming into your mechanic shop, books services and repairs straight into your diary, quotes the jobs you've priced ahead of time, and flags the urgent ones that need you right away, so the work in the bays never stops because the phone won't.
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
                             <span className="font-medium">HIPAA Compliant</span>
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
              <p className="text-sm font-medium mb-4">THE PROBLEM</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold  mb-8">
                Every Missed Call Is a Lost Job
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                When a driver can't get through, they don't sit around waiting. They call the next workshop on the list, and you never even find out the job existed. Here's how that plays out in a normal week.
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
                    <p className="text-white text-sm font-medium">There's a grinding noise when I brake. Can you fit me in this week?</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">That's worth a look soon. I've got a brake check free tomorrow at 9 or 1. Which works for you?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Answer Every Customer Call at Any Time of Day</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Callacy answers your line every hour of every day, including the Sunday afternoon someone decides the rattle in their car can't wait until Monday. It isn't a basic message-taking service. It knows your services, prices, open slots, and hours, so it can actually finish the conversation instead of promising a callback that might cost you the job.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 2 */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Automate Routine Phone Bookings<br />and Capture the Details That Matter</h2>
                <p className="text-gray-400 text-lg leading-relaxed">When a driver wants a service, a repair, a roadworthy, or a quick check, Callacy checks your open slots, locks in the time, and <Link href='/solutions/jobs-manager' className='text-primary underline'>writes the job </Link>into your system with everything your team needs before the <Link className='text-primary underline' href='/industries/car-dealership'>car even arrives:</Link> make and model, rego, the problem or service required, and whether they're waiting or dropping off. No copying out notes, no <Link className='text-primary underline' href='/solutions/ai-appointment-booking'>double bookings</Link>, no surprises at the counter.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine phone bookings" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Customer</p>
                    <p className="text-white text-sm font-medium">Something's come up, I need to move my Tuesday service.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">No problem. I've cancelled the Tuesday slot. I've got Thursday at 8 or Friday at 11 open, take your pick.</p>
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
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Take messages with 99.8% transcription accuracy" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Customer</p>
                    <p className="text-white text-sm font-medium">It's Dave from the bakery. The work van's due for a service; it's the white Transit, rego CK29PT.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Got it, Dave. White Transit, rego CK29PT, due for a service. I've passed it to the team, and they'll call to confirm a time within the hour.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Take Messages with 99.8%<br />Transcription Accuracy</h2>
                <p className="text-gray-400 text-lg leading-relaxed">One wrong digit on a rego or a phone number means a wasted callback and a customer who has to explain everything twice. Callacy records calls with 99.8% accuracy, so the rego, contact number, problem, and job notes that reach your team are exactly what the driver said. Every message comes through clean: who called, what they drive, what they need, and when.</p>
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
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">BUILT FOR WORKSHOPS LIKE YOURS</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Workshop Needs</h2>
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
                <span className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">AI Mechanic Shop Receptionist vs Another Staff Member</span>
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
                  <h3 className="text-2xl font-bold">
                    <span className="text-white">Callacy AI</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Handles ten calls at once during the morning rush",
                    "Works public holidays, weekends, and 2 AM call-outs",
                    "Costs a fraction of a full-time wage",
                    "Never calls in sick during your busiest week",
                    "Quotes the same accurate price on call one and call one thousand"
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
                    <span className="text-white">Another Staff Member</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "One call at a time; everyone else waits on hold",
                    "Wages, super, leave, and overtime to budget for",
                    "Weeks of training on services, pricing, and your systems",
                    "Knowledge walks out the door the moment they quit",
                    "Worn out by Friday, like everyone else"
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
          Your AI Mechanic Shop Receptionist Sounds Like Someone Who Actually Works in the Workshop
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Talks the Trade",
              body: "Callers say \"it's making a weird noise\" or \"the engine light's on again,\" and Callacy works with it. It asks the same simple follow-up questions your best front-desk person would and gets to a real answer without making the driver feel silly for not knowing the technical term.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Knows Who Needs You Now",
              body: "A driver checking prices for next month and a driver stuck with an overheating engine are not the same call. Callacy reads the situation and either books the job, takes down the quote, or sends the urgent one straight to your team.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Fits Your Setup",
              body: "Whatever system you run the shop on, Callacy feeds bookings and call records straight into it. Your team sees the job details on the screen they already use, not on a torn-off notepad by the till.",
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
                desc: "The phone rings once. Callacy has already answered.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "It works out whether this is a booking, a quote, a problem, or a breakdown.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "Slot booked, quote taken, call routed, or message passed on, all before you're back under the car.",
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">How Callacy Works for Your Car Dealership</h2>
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real Dealership Workflows</h2>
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
                Works With the Tools You Already Use
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Callacy integrates with the CRM, dealer management system, and calendar software your dealership already uses, so nothing changes except how quickly you answer the phone.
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
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">STOP LETTING BUYERS DRIVE TO THE NEXT DEALERSHIP</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Stop Letting Buyers Drive to the Next Dealership
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every unanswered call is a buyer booking a test drive somewhere else. With Callacy picking up around the clock, your dealership stays reachable, quick to respond, and ready to capture the lead the moment it calls, whether that's on a Tuesday morning or in the middle of a Saturday rush. Let your team focus on what they do best: selling cars.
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
                  <span>Secure Data Handling</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeadphonesIcon className="w-4 h-4 text-purple-500" />
                  <span>24/7 Support</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span>No Setup Fees</span>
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