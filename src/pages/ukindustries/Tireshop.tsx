import { motion } from "framer-motion";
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
  Zap,
  CalendarCheck,
  MessageSquare,
  AlertCircle,
  PhoneIncoming,
  ArrowDown,
  Brain,
  PhoneCall,
  BookOpen
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import HowItWorksCards from "@/components/Industry/HowItWorksCards";
import { Link } from "wouter";

export default function TyreShops() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Phone Receptionist for Tyre Shops | Callacy",
    description: "Callacy works out the tyre size, gives an accurate price, and gets a fitting into your diary before you've even had the chance to wipe your hands.",
    canonical: "https://callacy.com/uk/industries/tire-shop-owner",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Out of Hours Browsers Who Book Fast",
      description:
        "A good number of customers do their tyre shopping in the evening, after the shop's shut, and book in with the first garage that actually answers. Voicemail at half seven tonight often means a booking somewhere else by the time you're back in tomorrow."
    },
    {
      icon: Calendar,
      title: "A Five Minute Question That Stops the Whole Counter",
      description:
        "Working out the price for four 225/45 R17s, fitted and balanced, isn't hard, but it pulls your counter person off whatever else they were doing. Do that thirty times in a day and you can see where the hours go."
    },
    {
      icon: Phone,
      title: "Money on the Phone With Nobody Free to Answer",
      description:
        "A customer rings, ready to commit to a full set, but the only person at the desk is mid-payment with someone else. They hang on for a bit, then hang up, and that sale's gone."
    },
    {
      icon: FileText,
      title: "When the Booking Only Exists on a Scrap of Paper",
      description:
        "A fitting scrawled down between two other jobs is one that's easy to misplace. Then two vehicles arrive for the same morning slot and somebody's left annoyed in the car park."
    },
    {
      icon: User,
      title: "Trade Accounts Ringing While the Bays Are Full",
      description:
        "Fleet and dealership work tends to land exactly when you're already stretched. Leave them hanging a couple of times and they'll find a garage that's easier to reach."
    },
    {
      icon: AlertTriangle,
      title: "Callers Who Try a Few Garages Before Committing",
      description:
        "Tyre buyers often ring round and book with whichever shop answers fastest and gives them a straight price. Every call that goes unanswered is a quote your competitor gets to give instead."
    }
  ];

  const howItWorks = [
    {
      icon: <PhoneCall className="w-6 h-6" />,
      id: 1,
      title: "Picks Up, Every Time",
      description:
        "Whether it's the morning rush, your lunch break, or an hour after closing, every caller gets a proper greeting with your shop's name on it, not a hold tone."
    },
    {
      icon: <Brain className="w-6 h-6" />,
      id: 2,
      title: "Listens and Works Out What's Needed",
      description:
        "A tyre quote, a fitting, a stock check, directions, or just a callback — Callacy handles it like a conversation rather than a phone menu, and gets the right details as it goes."
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      id: 3,
      title: "Closes the Loop",
      description:
        "The booking's in the diary, the quote's with your team, the size is attached, or the trade call's already been passed on. Nothing's left sitting in a voicemail box."
    }
  ];

  const hvacWorkflows = [
    "Pricing new tyres against size, brand and budget",
    "Booking and rearranging fitting and balancing appointments",
    "Checking stock against the size a caller's after",
    "Adding a car wash or valet onto a tyre booking",
    "Looking after dealership forecourt and fleet account calls",
    "Slotting in wheel alignments and rotations",
    "Managing the rush around winter tyre changeovers",
    "Handling warranty questions and follow up calls",
    "Answering hours, location and \"do you have my size\" questions"
  ];

  const integrations = [
    { name: "Garage Management Software", logo: "🔧" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "Booking Tools", logo: "📋" }
  ];

  const faqs = [
    {
      question: "Can Callacy give tyre prices over the phone?",
      answer:
        "It can, once you've given it your price list broken down by size, brand, and the service involved, things like fitting, balancing or an alignment. If a caller asks about something outside that list, it gets noted down as a quote for your team to work out rather than guessed at."
    },
    {
      question: "Can it check whether a size is actually in stock?",
      answer:
        "Yes, as long as it's connected to your stock system. Rather than just promising a callback, it can confirm there and then whether what the caller needs is in stock."
    },
    {
      question: "How does it deal with fleet and dealership accounts?",
      answer:
        "Numbers tied to trade accounts are recognized automatically, so those calls go to whoever manages that relationship, with any agreed-upon pricing or terms applied rather than being treated as a one-off customer."
    },
    {
      question: "What if the caller doesn't know their tyre size?",
      answer:
        "It works through it the way a good counter person would, asking about the make and model and anything they do remember, until there's enough to give a proper quote."
    },
    {
      question: "Can someone book a fitting for tyres they've bought elsewhere?",
      answer:
        "Yes, the booking still goes in, with a note that the tyres are being supplied separately, so your fitters know what they're dealing with before the car arrives."
    },
    {
      question: "Does it work with the calendar we already use?",
      answer:
        "In most cases, yes. Callacy integrates with major scheduling and calendar platforms, either directly or via Zapier, so bookings sync without anyone having to type them in twice."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description:
        "An enquiry at midnight becomes a confirmed booking the next morning, not a call you never get back to."
    },
    {
      icon: CalendarCheck,
      title: "Live Booking",
      description:
        "Fittings, rotations, balances and alignments go straight into your diary as the call happens."
    },
    {
      icon: MessageSquare,
      title: "Smart Call Sorting",
      description:
        "A buyer ready to commit gets a slot, a price check gets a quote, and a trade call goes to the right desk."
    },
    {
      icon: Shield,
      title: "Secure Customer Data",
      description:
        "Registration numbers, contact details and account information are handled with proper security throughout."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Hold Time",
      description:
        "Nobody's left waiting behind the customer who's currently paying at the till."
    },
    {
      icon: AlertCircle,
      title: "Trade and Dealership Priority",
      description:
        "Fleet and dealership numbers are recognised the moment they call and routed correctly."
    }
  ];

  return (
    <>

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/uk" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/uk/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Tyre Shops</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="relative py-16 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="pointer-events-none absolute inset-0" />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                Tyre Shops
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">AI Phone Receptionist
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent"> for Tyre Shops</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Your hands are covered in grease, and the phone's going again. Callacy steps in to take that call: working out the tyre size, giving an accurate price, and getting a fitting into your diary before you've even had the chance to wipe your hands. Trade and dealership calls are routed straight to whoever handles them. Nothing about how your shop runs has to change, except that the phone no longer distracts.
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
                  <span className="font-medium">High Accuracy</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-6 h-6 text-blue-500" />
                  <span className="font-medium">24/7 Availability</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-500" />
                  <span className="font-medium">Instant Pickup</span>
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
                Every Unanswered Ring Is a Sale Walking Out the Door
              </h2>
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

        {/* Feature 1 — Answer Calls Any Time */}
        <section className="bg-black dark:bg-transparent text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer every tyre shop call day night or holiday" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">You open Saturdays? I need a full set on my Hilux before a trip up north.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">We are, eight till one. I can get you in for a four tyre fitting at half eight or eleven. Which works better?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">The Shop Never Actually Stops Taking Calls</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Callacy is on the line at every hour, including the Sunday afternoon when someone's finally had enough of a tyre that's been losing pressure all week, or a weekday evening when a regular wants to know if a <Link href="/uk/industries/tire-shop-owner" className='text-primary '>car wash bay</Link>  is free before the school run tomorrow. It isn't reading off a script and taking a vague message. It's working from your actual tyre prices, your fitting slots, and the accounts you run for <Link href='/uk/industries/car-wash' className='text-primary'>local dealerships</Link>, so the caller gets a proper answer there and then rather than a promise that someone will ring them back.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature 2 — Automate Routine Calls */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Every Booking Lands Where It Belongs, Straight Away</h2>
                <p className="text-gray-400 text-lg leading-relaxed">A new set, a rotation, a balance, an alignment, or a wash booked on alongside the tyre work, Callacy checks what slots are genuinely open before confirming anything. The job goes into your system with the vehicle, the size, the work needed, and whether the customer's waiting around or leaving the car with you. A dealership wanting several cars sorted before they go up for sale gets handled with the same care as someone booking in a single puncture repair, and the booking gets sent through to whoever manages that dealership account rather than sitting unconfirmed.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine tyre shop phone calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">Can we move my fitting? Something's come up Thursday.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">No problem at all. Thursday two o'clock's cleared. Friday nine or Monday eleven both free, your choice.</p>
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
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Accurate notes for every tyre shop call" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">It's Pete from Harbor Couriers. Two of our vans need fronts, both 195/75 R16C.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Logged, Pete. Two vans, front pairs, 195/75 R16C commercial. The team will check stock and ring you back inside the hour.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Get the Size Wrong by One Digit and the Wrong Tyres Turn Up</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Callacy records calls at 99.8% transcription accuracy, which matters more than it sounds. A mistyped registration or a transposed digit on a tyre size can mean the wrong stock gets ordered or a dealership vehicle leaves with the wrong rubber fitted. Whether the call's from a one-off customer, a regular, or a dealership placing an order across several cars, the message that reaches your team reads exactly as the caller said it: who rang, what they drive, what they're after, and when they need it sorted.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Everything Your Shop Needs */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Shop Needs From a Receptionist</h2>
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
                <span className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">What Callacy Covers That an Extra Hire Wouldn't</span>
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
                    "Can take several calls at once when the rush hits",
                    "Working weekends, bank holidays and the early hours without a fuss",
                    "A running cost well under a full wage",
                    "Doesn't take a single day off, even in your worst week",
                    "Quotes exactly as accurately on call one thousand as on call one",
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
                  <h3 className="text-2xl font-bold text-red-700 dark:text-red-400">Another Member of Staff</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Can only ever handle one call at a time",
                    "Rotas, overtime and cover need arranging around them",
                    "Wages, National Insurance and holiday pay to find each month",
                    "Gets ill and takes leave like anyone reasonably would",
                    "Needs weeks before they know your sizes, brands and pricing properly",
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

        {/* It Sounds Like Somebody Who's Actually Stood Behind the Counter */}
        <section className="py-20 bg-white dark:bg-[#050000]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-red-600 dark:text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
          Sounds Like the Counter, Not a Machine
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          It Sounds Like Somebody Who's Actually Stood Behind the Counter
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Understands How People Actually Describe Tyres",
              body: "Callers often don't know the exact spec, they'll say something like \"the regular ones\" or \"a 215, I think.\" Callacy works with that, asking the same questions your best counter person would, without making anyone feel silly for not knowing the details by heart.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Tells a Browser From Someone Ready to Buy",
              body: "Pricing tyres for next month and needing four fitted before Saturday's road trip are two very different calls. Callacy reads which one it's dealing with and either books the job, logs the quote, or passes the call along.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Fits Into Whatever System You're Already Running",
              body: "Bookings and call details get sent straight into the software your shop uses day to day. Fitters see the job on the screen they already look at, not scribbled on paper by the till.",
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
            What Happens on Every Call
          </h3>

          <div className="space-y-6">
            {[
              {
                icon: PhoneIncoming,
                iconBg: "bg-background text-blue-600",
                label: "The Call Comes In",
                desc: "One ring, and Callacy's already answered it.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "It Works Out the Job",
                desc: "Booking, quote, stock check, or a trade enquiry, sorted in seconds.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "The Job Gets Done",
                desc: "A slot's booked, a quote's logged, or the right person's been told, all before the next car's even on the ramp.",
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

        {/* From First Ring to Job Done */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">From First Ring to Job Done</h2>
            </motion.div>

            <HowItWorksCards items={howItWorks} />
          </div>
        </section>

        {/* What Callacy Actually Handles for You */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Callacy Actually Handles for You</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {hvacWorkflows.map((workflow, index) => (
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
                Connects With What You Already Run
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Callacy works alongside the garage management and scheduling and calendar tools you're already using, so the only real change is how quickly the phone gets answered.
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
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Don't Let the Garage Down the Road Take the Call You Missed
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Drivers tend to book with whoever picks up first and gives them a straight answer. Callacy makes sure that's you, every time the phone rings, so you and your fitters can stay where the actual work happens.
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
                  <HeadphonesIcon className="w-4 h-4 text-purple-500" />
                  <span>Secure Data Handling</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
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