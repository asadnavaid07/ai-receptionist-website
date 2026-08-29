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
    title: "AI Receptionist for Tire Shops | 24/7 Call Answering & Booking",
    description: "Callacy is the AI receptionist made for tire shops. It answers every call, quotes tire sizes and prices, books fittings, and routes fleet inquiries, so the work in the bays never stops.",
    canonical: "https://callacy.com/industries/tire-shop-owner",
    service: { name: "Tire Shop", ratingValue: "4.1", reviewCount: "262" },
  });

  const bottleneckCards = [{
      icon: Phone,
      title: "Shoppers Who Call Around and Book Fast",
      description:
        "Most tire buyers call two or three shops and go with whoever answers quickly and gives a clear price. Every unanswered call is a quote your competitor gets instead of you."
    },
    {
      icon: Clock,
      title: "Evening shoppers who won't wait",
      description:
        "A lot of customers compare tire prices at night after work and book with whoever picks up first. A call that goes to voicemail at 7 PM usually means that the customer is already booked somewhere else by the time you open."
    },
    {
      icon: Phone,
      title: "Quotes that eat up counter time",
      description:
        "\"What's the price for four 215/55 R17S, installed and balanced?\" sounds simple enough, but answering it properly pulls your counter person away from the customer standing right in front of them."
    },
    {
      icon: Calendar,
      title: "A ready buyer stuck on hold",
      description:
        "Someone calls in ready to order a full set of tires, but your front desk is mid-transaction. They wait, lose patience, and hang up before anyone ever hears what they want."
    },
    {
      icon: FileText,
      title: "A schedule held together by sticky notes",
      description:
        "A booking scribbled down between two jobs is a booking that's easy to lose. Then two customers show up for the same 9 AM slot, and one of them walks out annoyed."
    },
    {
      icon: AlertTriangle,
      title: "Commercial accounts calling at the worst time",
      description:
        "Fleet and commercial customers tend to call exactly when your shop is slammed. Make them wait once or twice, and they start calling a supplier who's easier to reach."
    }
  ];

  const howItWorks = [
    {icon: <PhoneCallIcon className="w-6 h-6" />,
      id: 1,
      title: "Answers every call",
      description:
        "Morning rush, lunch break, after closing time. Every caller hears a real greeting with your shop's name, not a hold tone or a voicemail beep."
    },
    {icon: <Brain className="w-6 h-6" />,
      id: 2,
      title: "Figures out what they need",
      description:
        "A price on a set of tires, a fitting booking, a stock check, directions, or a callback request. Callacy handles the conversation naturally and pulls the right details without ever sounding like an automated phone menu."
    },
    {icon: <BookOpen className="w-6 h-6" />,
      id: 3,
      title: "Wraps it up",
      description:
        "The booking lands in your calendar, the quote reaches your team with the tire size attached, or the fleet call goes straight to the right person. Nothing sits around waiting for someone to check a voicemail later."
    }
  ];

  const automotiveWorkflows = [
    "New tire quotes by size, brand, and budget",
    "Fitting and balancing bookings, new and rescheduled",
    "Stock checks and tire size availability",
    "Fleet and commercial account call handling",
    "Wheel alignment and rotation scheduling",
    "Seasonal tire changeovers and off-road tire inquiries",
    "Warranty questions and follow-up calls",
    "Hours, location, and \"do you have my size in stock\" questions"
  ];

  const integrations = [
    { name: "Shop Management Software", logo: "🔧" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "Booking Tools", logo: "📊" }
  ];

  const faqs = [
    {
      question: "Can Callacy quote tire prices over the phone?",
      answer:
        "Yes. You provide your pricing by size, brand, and service such as fitting, balancing, or alignment, and Callacy quotes directly from that list. Anything outside it gets logged as a quote request for your team to price."
    },
    {
      question: "Can it tell customers if a specific tire size is in stock?",
      answer:
        "Yes. Once it's connected to your inventory system, Callacy can check stock levels in real time and let the caller know right away, or flag it for your team to confirm if you'd rather handle stock checks manually."
    },
    {
      question: "How does it handle fleet and commercial accounts?",
      answer:
        "Callacy recognizes returning commercial numbers and account names, then routes those calls to whoever manages fleet accounts at your shop, so they don't get stuck behind one-off retail calls."
    },
    {
      question: "Does it understand callers who don't know their tire size?",
      answer:
        "Yes. It can work from the vehicle's make, model, and year, or walk the caller through finding the size on their tire sidewall, just as an experienced counter person would."
    },
    {
      question: "Can customers book a fitting for tires they bought online?",
      answer:
        "Yes. Callacy can schedule a fitting appointment for tires purchased elsewhere and note that in the booking, so your fitters know what to expect before the car arrives."
    },
    {
      question: "Will it work with my current booking calendar?",
      answer:
        "In most cases, yes. Callacy connects with common scheduling and shop management systems, and where a direct connection isn't available, it can still send booking details straight to your team."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description:
        "A late-night tire inquiry turns into tomorrow's first booking instead of a missed call."
    },
    {
      icon: CalendarCheck,
      title: "Live Booking",
      description:
        "Fittings, rotations, balancing, and alignments scheduled straight into your calendar in real time."
    },
    {
      icon: MessageSquare,
      title: "Smart Call Sorting",
      description:
        "A ready buyer gets booked, a price check gets quoted, and a fleet call reaches the right person."
    },
    {
      icon: Shield,
      title: "Secure Customer Data",
      description:
        "Vehicle details, contact info, and account records are handled with strong, enterprise-grade security."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Hold Time",
      description:
        "No customer waits behind the one who's paying at the counter."
    },
    {
      icon: AlertCircle,
      title: "Fleet Call Priority",
      description:
        "Commercial and trade accounts are recognized instantly and routed correctly every time."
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
            <li className="text-black dark:text-white">Tire Shops</li>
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
                Tire Shop
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">AI Receptionist for
                <span className="bg-gradient-to-r from-red-600 to-red-600 bg-clip-text text-transparent"> Tire Shops Businesses</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                You can’t run through a busy bay and answer the phone at the same time. Callacy picks up every call for your tire shop, quotes tire sizes and prices, books fittings straight into your calendar, and sends fleet inquiries to the right person, so the work on the floor never has to stop just because the phone won’t quit ringing. Built around how a real tire shop actually operates, day after day.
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
              <p className="text-sm font-medium mb-4">THE PROBLEM</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold  mb-8">
                A Missed Call Is a Missed Sale
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                A caller who can't get through rarely leaves a voicemail. They just dial the next tire shop on the list, and you never even find out you lost the sale. Here's what that looks like across a normal week at your shop.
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
                    <p className="text-white text-sm font-medium">Are you open this weekend? I need a full set before a road trip.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">We're open Saturday from 8 to 1. I can get you booked for a four-tire install at 8:30 or 11:00. Which time works better for you?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Answer Every Customer Call at Any Time of Day</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Callacy answers your call at any hour, including Sunday afternoon, when someone finally decides their worn-out tires can't wait until Monday, or when a customer just wants to book a quick <Link href='/industries/car-wash' className='text-primary underline'>car wash</Link> before the work week starts. It isn't a basic answering service that just scribbles down a message. It knows your tire shop's brands, fitting prices, bay schedule, and hours, just as well as it knows your car wash packages and open slots, so it can actually finish the conversation instead of leaving a customer with a callback promise that goes nowhere.</p>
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
                <p className="text-gray-400 text-lg leading-relaxed">Whether a customer needs a new set fitted, a rotation, a balance, or an alignment, Callacy checks your real-time availability, confirms a time, and adds the job to your system with everything your fitters need before the car even pulls in: vehicle details, tire size, the service requested, and whether the customer is waiting or dropping off. No notepads, no double bookings, no surprises when the car shows up.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine phone bookings" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Customer</p>
                    <p className="text-white text-sm font-medium">I need to move my appointment; something came up Thursday.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">No problem. Your Thursday 2 PM is cleared. I have Friday at 9 AM or Monday at 11, whichever works better for you.</p>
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
                    <p className="text-white text-sm font-medium">This is Mark from City Towing. Two of our trucks need new rears, both 245/70 R19.5.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Got it, Mark. Two trucks, rear tires, size 245/70 R19.5 commercial. Our team will check stock and call you back shortly.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Take Messages with 99.8%<br />Transcription Accuracy</h2>
                <p className="text-gray-400 text-lg leading-relaxed">One wrong digit on a tire size means the wrong stock gets pulled and a frustrated customer walking back through your door. Callacy transcribes every call with 99.8% accuracy, so the tire size, vehicle details, phone number, and job notes that reach your team match exactly what the caller said. Every call becomes a clean, readable message: who called, what they drive, what they need, and when they need it done.</p>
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
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">BUILT FOR SHOPS LIKE YOURS</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Tire Shop Needs</h2>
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
                <span className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">AI Receptionist vs. Hiring Another Counter Staff</span>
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
                    "Handles ten calls at once during your busiest hour",
                    "Works weekends, holidays, and late nights without complaint",
                    "Costs a fraction of a full-time salary",
                    "Never calls in sick during your busiest week",
                    "Gives the same accurate quote on call one and call one thousand"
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
                    <span className="text-white">Another Counter Staff</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "One call at a time while everyone else waits",
                    "Set hours, overtime, and shift coverage to plan around",
                    "Salary, benefits, paid leave, and payroll taxes",
                    "Out sick or on leave like anyone else",
                    "Weeks of training on pricing, sizes, and brands"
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
          Your AI Tire Shop Receptionist Sounds Like Someone Who Actually Works at a Tire Shop
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Understands How Customers Actually Talk",
              body: "Callers say things like \"the regular size\" or \"maybe a 215, not totally sure,\" and Callacy works with it. It asks the same follow-up questions a good counter person would, without ever making the caller feel embarrassed for not knowing the exact spec.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Knows the Difference Between Browsing and Buying",
              body: "A caller pricing tires for next month and one who needs four tires fitted before a weekend trip aren't the same conversation. Callacy reads the situation and either books the job, logs the quote, or routes the call to the right person.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Connects With the Tools You Already Use",
              body: "Whatever system runs your shop, Callacy sends bookings and call details straight into it. Your fitters see job details on the screen they already check, not on a sticky note by the register.",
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
                desc: "The phone rings once, and Callacy has already answered.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "It works out whether this is a booking, a quote, a stock check, or a fleet inquiry.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "A slot gets booked, a quote gets logged, a call gets routed, or a message gets delivered, all before the next car pulls in.",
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">How Callacy Works for Your Tire Shop</h2>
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Real Tire Shop Workflows</h2>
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
                Callacy integrates with the shop management, scheduling, and calendar software your tire shop already uses, so nothing changes except how quickly you answer the phone.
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
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">STOP LOSING SALES TO THE TIRE SHOP DOWN THE STREET</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Stop Losing Sales to the Tire Shop Down the Street
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Tire buyers book with whoever answers first and gives a clear price. Callacy makes sure that's always you, on every call, at every hour, while you and your fitters stay focused on the work that actually makes money: tires going on cars.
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
                  <span>GDPR Compliant</span>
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