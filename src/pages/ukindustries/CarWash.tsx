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
  BookOpen,
  PhoneCall,
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import HowItWorksCards from "@/components/Industry/HowItWorksCards";
import { Link } from "wouter";

export default function CarWashPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for Car Wash Businesses | Callacy",
    description:
      "Callacy answers every car wash call 24/7, books and reschedules valets straight into your system, and quotes your real prices. UK GDPR compliant, enterprise-grade security.",
    canonical: "https://callacy.com/uk/industries/car-wash",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Calls You Miss After Closing",
      description:
        "A lot of people only think about booking a wash once they've finished work for the day. If the phone rings out after hours, they don't wait until morning, they just ring the next car wash on the list.",
    },
    {
      icon: Calendar,
      title: "Saturday Mornings Are Brutal",
      description:
        "Your busiest queue and your busiest phone line hit at exactly the same time. Whoever's on the till can't finish the customer in front of them and talk to the one calling in.",
    },
    {
      icon: Phone,
      title: "Nobody Likes Being Put on Hold",
      description:
        "Most callers won't wait more than a minute before they hang up. Every single one of those hang-ups might have been a membership, a fleet account or a full valet booking you never even knew about.",
    },
    {
      icon: FileText,
      title: "The Same Five Questions, All Day Long",
      description:
        "What time do you close, how much for a wash and wax, do you do ceramic coating, can you sort out dog hair in the boot. Your team ends up reciting the same answers instead of getting on with the cars.",
    },
    {
      icon: User,
      title: "Bookings Written on the Back of a Receipt",
      description:
        "A rushed phone booking scrawled down somewhere quickly turns into a double-booked bay or a customer who turns up to find their slot's gone. That's lost revenue, and it happens more often than most operators admit.",
    },
    {
      icon: AlertTriangle,
      title: "Voicemails That Go Nowhere",
      description:
        "Someone rings about a scratch on their bonnet or a lost item, leaves a message, and never hears back. Small slip-ups like this are exactly what ends up as a one-star review.",
    },
  ];

  const howItWorks = [
    {
      icon: <PhoneCall className="w-6 h-6" />,
      id: 1,
      title: "It Answers Every Call",
      description:
        "The phone rings and Callacy's there straight away. Every caller hears a consistent, professional greeting that sounds like your business, with no queue and no dropped connections.",
    },
    {
      icon: <Brain className="w-6 h-6" />,
      id: 2,
      title: "It Understands What's Being Asked",
      description:
        "Callacy listens, works out the request and responds accurately. It quotes prices, explains services, takes down vehicle details, and walks callers through booking.",
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      id: 3,
      title: "It Finishes the Job",
      description:
        "Callacy confirms the booking, hands the caller to a team member, or sorts the query out there and then, all without anyone stepping away from a car.",
    },
  ];

  const carWashWorkflows = [
    "Wash and valet bookings and reschedules",
    "Price and package enquiries",
    "Membership sign-ups and renewals",
    "Opening times and directions",
    "Fleet and contract account enquiries",
    "Lost property reports",
    "Complaint handling and callbacks",
    "Gift voucher enquiries",
    "Weather rebooking calls",
  ];

  const integrations = [
    { name: "Booking Platform", logo: "🧽" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "Payment Tools", logo: "💳" },
  ];

  const faqs = [
    {
      question: "Can Callacy quote our actual wash and valeting prices?",
      answer:
        "Yes. You load in your full service menu, package prices and add-ons during setup, and Callacy quotes them accurately on every call. You can update pricing yourself whenever it changes.",
    },
    {
      question: "What happens on a Saturday when ten people call at once?",
      answer:
        "Callacy doesn't put anyone in a queue. It can hold ten conversations, or a hundred, at exactly the same time, so every caller gets answered straight away even when your forecourt and your phone line are both at their busiest.",
    },
    {
      question: "Can it sign customers up to our monthly membership?",
      answer:
        "Yes. Callacy explains your membership tiers, takes the customer's details, and gets them signed up there and then, including any add-ons or upgrades they fancy along the way.",
    },
    {
      question: "How does it handle weather cancellations and rebookings?",
      answer:
        "If rain's forecast or a customer simply needs to move their slot, Callacy checks your live availability and rebooks it on the spot, then sends a text confirmation so there's no confusion about the new time.",
    },
    {
      question: "What if someone calls about a scratch or a service complaint?",
      answer:
        "Callacy stays calm and professional, takes down every detail of what happened, and flags it as urgent so it lands directly with your manager or site lead rather than sitting in a general voicemail.",
    },
    {
      question: "Will customers realise they're speaking to an AI?",
      answer:
        "Callacy introduces itself honestly from the start, so there's no confusion. Most callers are simply glad someone picked up the phone and sorted their query without a wait.",
    },
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description:
        "Round-the-clock phone cover, so an enquiry never just sits there unanswered.",
    },
    {
      icon: CalendarCheck,
      title: "Appointment Scheduling",
      description:
        "Bookings flow straight into whichever calendar or software you already run.",
    },
    {
      icon: MessageSquare,
      title: "Smart Call Routing",
      description:
        "Urgent and high-value calls get to the right person without delay.",
    },
    {
      icon: Shield,
      title: "Built With Security in Mind",
      description:
        "Customer details stay protected behind enterprise-grade security.",
    },
    {
      icon: PhoneIncoming,
      title: "No Hold Music, No Waiting",
      description:
        "Every call gets picked up the moment it comes in.",
    },
    {
      icon: AlertCircle,
      title: "Natural Upselling",
      description:
        "Memberships and add-on packages come up naturally, at the right point in the conversation.",
    },
  ];

  return (
    <>
      

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.3),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Car Wash</li>
          </ol>
        </nav>

        {/* ── HERO ── */}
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
                Car Wash
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">
                AI Receptionist for <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                  Car Wash Businesses
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Your staff should be drying cars, not answering the phone for
                the fifth time this hour. Callacy picks up every call to
                your car wash, sorts out bookings, quotes prices, confirms
                details and takes messages whatever the time, even when the
                forecourt's heaving and everyone's hands are full of suds.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a
                  href="https://app.callacy.com/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-700 px-10 py-4 text-lg font-bold text-white shadow-lg shadow-rose-500/30 transition-all hover:scale-105 active:scale-95"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Statistics */}
          <div className="flex flex-wrap justify-center gap-6 text-2xl text-gray-600 dark:text-gray-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-6 h-6 text-blue-500" />
                  <span className="font-medium">Always-On Cover</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-500" />
                  <span className="font-medium">0.2 Second Response</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-6 h-6 text-green-500" />
                  <span className="font-medium">98% Accuracy</span>
                </div>
              </div>
          </div>
        </section>

        {/* ── PROBLEM ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 dark:text-white text-sm font-medium mb-4">THE PROBLEM</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 dark:text-white mb-8">
                A Busy Forecourt Shouldn't Mean a Silent Phone
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                Your team can't be elbow-deep in a valet and on the phone at
                the same time, yet both happen constantly. Here's where most
                UK car washes are quietly handing bookings to the place down
                the road.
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

        {/* ── DARK FEATURE 1 ── */}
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
                  alt="Answer calls any time of day"
                  className="w-full h-72 object-cover rounded-2xl opacity-70"
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>
                      Customer
                    </p>
                    <p className="text-white text-sm font-medium">
                      Hiya, do you do a full valet with pet hair removal, and roughly what's that going to cost me?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      We do. A full valet with pet hair removal starts at £65 and takes around two hours. I've got a slot free tomorrow at 9am or 1pm, would either of those work for you?
                    </p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-rose-500 dark:text-rose-400 text-sm font-semibold uppercase tracking-widest mb-3">
                  24/7 Answering Service for Car Washes
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Someone Picks Up, Whatever the Hour
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Callacy works around the clock as a dedicated receptionist
                  for your wash. It's briefed on your services, prices,
                  opening hours and location, so it handles questions the
                  way a properly trained member of staff would, not a
                  script reading robot. Every caller gets a warm greeting,
                  their query sorted there and then, and anything urgent
                  gets passed straight to your team. Your staff stay focused
                  on the cars in front of them while the phone looks after
                  itself.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── DARK FEATURE 2 ── */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-rose-500 dark:text-rose-400 text-sm font-semibold uppercase tracking-widest mb-3">
                  Automated Appointment Scheduling
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Bookings Get Locked In While the Customer's Still on the Line
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Nobody wants to ring back three times just to book a wash.
                  Callacy takes the booking, moves it, or confirms it during
                  the call itself, the same way it would for a <Link href='/uk/industries/mechanic-shop' className='text-primary'>mechanic's garage </Link>or a <Link href='/uk/industries/tire-shop-owner' className='text-primary'>tyre shop</Link>, capturing the customer's name,
                  vehicle, contact number, requested service and preferred
                  time, then dropping it straight into your booking system.
                  Your diary fills up on its own while your staff carry on
                  working.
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
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>
                      Customer
                    </p>
                    <p className="text-white text-sm font-medium">
                      It looks like it's going to chuck it down Saturday, any chance I could move my full valet to Monday instead?
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Of course, I've moved your full valet to Monday at 11am. You'll get a confirmation text shortly.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── DARK FEATURE 3 ── */}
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
                  alt="Take messages with high transcription accuracy"
                  className="w-full h-72 object-cover rounded-2xl opacity-60"
                />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>
                      Customer
                    </p>
                    <p className="text-white text-sm font-medium">
                      Hi, it's Megan calling. I think I've left my sunglasses on the dashboard, I dropped the car off this morning.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>
                      Callacy AI
                    </p>
                    <p className="text-gray-900 dark:text-white text-sm">
                      Thanks, Megan, I've logged that and let the team on site know. Someone will check the car and give you a call back within the hour.
                    </p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-rose-500 dark:text-rose-400 text-sm font-semibold uppercase tracking-widest mb-3">
                  Message Accuracy
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Every Message Captured Properly, No Guesswork
                </h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  When someone leaves a message, getting the details right
                  matters. Callacy transcribes calls with 99.8% accuracy and
                  sends your team a clean, readable summary covering the
                  caller's name, number, vehicle, reason for calling and
                  anything they're expecting back. Nothing gets lost in
                  translation, and nobody has to play a muffled voicemail
                  back four times to work out what was said.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── BUSINESS NEEDS ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Everything Your Car Wash Needs
              </h2>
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

        {/* ── COMPARISON ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
                  AI Receptionist vs a Traditional Front Desk
                </span>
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
                    "Takes unlimited calls at once, no queue forming",
                    "On duty 24/7, bank holidays included",
                    "Handles a surge in calls without breaking a sweat",
                    "Never off sick, never needs retraining",
                    "Cuts front desk costs significantly",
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
                  <h3 className="text-2xl font-bold text-red-700 dark:text-red-400">Traditional Reception</h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Tied to set shifts and opening hours",
                    "Knowledge walks out the door when staff leave",
                    "Can only speak to one caller at a time",
                    "Slows down when things get busy or staff get tired",
                    "Comes with ongoing wages and overheads",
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

        {/* ── CALL HANDLING ── */}
        <section className="py-20 bg-white dark:bg-[#050000]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-red-600 dark:text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
          Your AI Receptionist
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          An AI Receptionist That Works Like Your Best Member of Staff
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Natural Conversation",
              body: "Callacy talks the way people actually talk to each other. It follows the thread of a conversation, picks up on context, and keeps callers at ease from hello to goodbye.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Smart Routing",
              body: "Every call lands in the right place, whether that's the booking flow, a manager on site, or a quick answer there and then. Callacy works out the intent and acts on it.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Fits Into What You Already Use",
              body: "Callacy connects with your booking platform, CRM and payment tools, so call records and appointments land in the systems your team already has open.",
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
                desc: "A customer rings your number and Callacy answers on the first ring.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Callacy works out what's needed and decides the right next step in real time.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "The wash gets booked, a message gets taken, or the call gets passed to a team member.",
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

        {/* ── HOW CALLACY WORKS ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                How Callacy Works for Your Car Wash
              </h2>
            </motion.div>

            <HowItWorksCards items={howItWorks} />
          </div>
        </section>

        {/* ── WORKFLOWS ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Built for Real Car Wash Workflows
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {carWashWorkflows.map((workflow, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-white/10 rounded-2xl hover:border-gray-600 transition-colors"
                >
                  <div className="w-2 h-2 bg-red-50 dark:bg-red-900/20 rounded-full mb-4" />
                  <h3 className="font-medium">{workflow}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── INTEGRATIONS ── */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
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
                Callacy connects with the booking platform, CRM and payment
                tools your car wash already relies on, so nothing changes
                except how quickly the phone gets answered.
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

        {/* ── FAQ ── */}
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

        {/* ── CTA ── */}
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
                Stop Handing Bookings to a Ringing Phone
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every call that goes unanswered is a customer who tries
                somewhere else next. Callacy keeps your car wash reachable,
                professional and responsive at every hour, so your team can
                keep their attention on the cars and your customers get the
                service they expect.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a
                  href="https://app.callacy.com/signup"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4"
                  >
                    Start Free Trial
                  </Button>
                </a>
              </div>
              <div className="flex flex-wrap justify-center items-center gap-8 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>UK GDPR Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span>Enterprise-Grade Security</span>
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