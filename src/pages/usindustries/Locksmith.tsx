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
    title: "AI Receptionist for Locksmiths | Callacy",
    description: "Locksmith customers call once and move on. Callacy answers every call on the first ring, dispatches jobs, and captures details 24/7 so you never lose a job again.",
    canonical: "https://callacy.com/industries/locksmith",
  });
  const formattedSlug = slug
    ?.split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Missed After-Hours Calls",
      description: "Lockouts and break-ins do not follow business hours. A customer stranded at 11 PM will not leave a voicemail and wait until morning. They will find someone who picks up right now, and that someone should be you."
    },
    {
      icon: Calendar,
      title: "Manual Job Booking",
      description: "Writing down addresses and lock details by hand while you are already on a job leads to mistakes. A wrong street number or a missed callback costs you the work and leaves a bad impression that is hard to recover from."
    },
    {
      icon: Phone,
      title: "Long Hold Times",
      description: "Keeping a stressed customer on hold for even 90 seconds is too long. Most people hang up before the two-minute mark and try a different number. Every second on hold is a second they are reconsidering their choice."
    },
    {
      icon: FileText,
      title: "Repetitive FAQ Overload",
      description: "Your team answers the same questions every single day. Prices, coverage areas, wait times. These calls pile up fast and pull your staff away from the jobs that actually generate revenue."
    },
    {
      icon: User,
      title: "Reception Overload",
      description: "One person at the front desk cannot handle incoming calls, dispatch updates, and supplier queries simultaneously. When everything lands at the same time, something always slips at the worst possible moment."
    },
    {
      icon: AlertTriangle,
      title: "High-Value Jobs Missed",
      description: "A commercial lockout or a post-break-in emergency can be worth several hundred dollars. Missing that call because the phone rang out is the kind of loss that is hard to shake off, especially when it could have been avoided."
    }
  ];

  const howItWorks = [
    {
      id: 1,
      title: "Forward Your Number",
      description: "Point your existing business number to Callacy. Your number stays exactly the same, your customers notice nothing different, and it works with any phone provider you currently use."
    },
    {
      id: 2,
      title: "Configure Your Preferences",
      description: "Enter your service area, call-out rates, team availability, and routing rules. The whole setup takes about five minutes, and everything is adjustable from the dashboard whenever you need it."
    },
    {
      id: 3,
      title: "Answer, Book, and Grow",
      description: "Every call handled, every job logged, every customer looked after. You focus on the work in front of you while Callacy keeps the phone covered around the clock without missing a beat."
    }
  ];

  const locksmithWorkflows = [
    "Residential lockouts",
    "Car lockouts",
    "Commercial security calls",
    "Lock upgrades and rekeying",
    "After-hours emergencies",
    "Pricing and coverage FAQs",
    "Post break-in emergency",
    "Key extraction jobs",
    "Access control setup",
    "Master key requests"
  ];

  const integrations = [
    { name: "HubSpot", logo: "📊" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "ServiceTitan", logo: "🔧" },
    { name: "Jobber", logo: "📋" },
    { name: "Tradify", logo: "🛠️" }
  ];

  const faqs = [
    {
      question: "Can Callacy book jobs directly into my scheduling system?",
      answer: "Yes. Callacy connects with the most widely used locksmith job management tools. Every booking is automatically added to your schedule, and both you and the customer receive a confirmation straight away. If you use a custom system, the API connection is straightforward and needs no coding on your end."
    },
    {
      question: "How are urgent emergency locksmith calls handled?",
      answer: "Callacy is trained to pick up on urgency in natural conversation, recognising language linked to lockouts, break-ins, and security failures. When it spots a high-priority situation, it flags the call immediately and sends your on-call technician a text alert with the caller's details, address, and job type so nothing is delayed."
    },
    {
      question: "Is customer information kept secure?",
      answer: "All customer data, including names, addresses, and call recordings, is encrypted and stored in full compliance with data protection regulations. We never share your information with any third party, and you retain complete ownership of every record the platform generates on your behalf."
    },
    {
      question: "How does it handle after-hours calls?",
      answer: "After-hours calls are handled exactly the same way as daytime calls. Callacy answers, collects the job details, and either books the work into the next available slot or escalates it as urgent to your on-call technician, depending on the routing rules you have set. You configure it once, and the system handles everything from there."
    },
    {
      question: "Can calls be routed to specific staff members?",
      answer: "Yes. You can configure routing rules based on job type, the caller's location, time of day, or which technician is available at that moment. Commercial jobs go to your senior tech, residential lockouts go to whoever is closest, and overnight calls go to your designated on-call person. All rules are easy to update from the dashboard whenever your team changes."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering Service",
      description: "Every call gets a proper answer, day or night, on weekends, and on public holidays. Your customers always reach someone who can actually move things forward for them."
    },
    {
      icon: CalendarCheck,
      title: "Appointment Scheduling",
      description: "Standard bookings are added to your schedule with zero effort from your team. The customer gets a confirmation text, and you get a clean job entry ready to dispatch."
    },
    {
      icon: MessageSquare,
      title: "Intelligent Triage",
      description: "The system reads the urgency of each call in real time. Genuine emergencies are escalated to your on-call technician with a full brief before the caller even hangs up."
    },
    {
      icon: Shield,
      title: "GDPR Compliant",
      description: "All caller data is encrypted and handled in line with data protection regulations. Nothing is shared with outside parties, and you retain full control of your customer records at all times."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description: "No hold music, no busy signals, no frustrated customers hanging up mid-call. Every caller connects instantly, no matter how many jobs your team is already running across the city."
    },
    {
      icon: AlertCircle,
      title: "Emergency Detection",
      description: "Picks up on urgency cues in natural conversation and flags high-priority calls immediately so your team can respond within seconds rather than finding out about it minutes too late."
    }
  ];

  return (
    <>

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-black dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Locksmith</li>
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
                Locksmith
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">AI Receptionist for
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent"> Locksmith</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Locksmith customers do not shop around. They call the first number they find, and if no one answers, they move on to the next. The locksmith AI receptionist makes sure the number is always yours, answers on the first ring, and has a technician on the way before the customer even checks their watch.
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
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-300">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span className="font-medium">HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                  <span className="font-medium">24/7 Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span className="font-medium">Set Up in Minutes</span>
                </div>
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
              <p className="text-red-500 dark:text-white text-sm font-medium mb-4">THE REAL PROBLEM</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 dark:text-white  mb-8">
                Unanswered Calls Are Costing You Jobs
              </h1>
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

        {/* Feature Showcase 1 */}
        <section className="bg-black dark:bg-transparent text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer every locksmith call any time of day" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller — 2:43 AM</p>
                    <p className="text-white text-sm font-medium">Hi, I have locked my keys in my car outside the shopping centre on Miller Road. I really need someone out here as soon as possible.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">We can absolutely help right now. What is the make and model of your car, and can you give me the closest entrance so I can get the nearest technician heading your way?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Your Phone Gets Answered Every Single Time</h2>
                <p className="text-gray-400 text-lg leading-relaxed">It does not matter if it is 4 AM on a bank holiday or the busiest Saturday of the year. Your virtual receptionist picks up on the first ring, speaks naturally with the caller, gathers everything your technician needs, and gets the job moving straight away. No voicemail. No missed calls. No lost revenue.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 2 */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Routine Calls Handled.<br />Urgent Ones Escalated.</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Not every incoming call is an emergency, but each one represents a potential customer. Your AI phone agent handles pricing questions, coverage checks, and appointment bookings on its own. When a genuine emergency comes through, it flags it immediately and gets the right person notified without delay. Your team only needs to step in when a real human touch is needed.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine locksmith phone calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">Do you cover the Northgate area? My tenant just moved out, and I want the locks rekeyed before the new one moves in. No rush at all.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Yes, Northgate is within our coverage area. Would a morning or afternoon slot work better for you later this week?</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 3 */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Take messages with 99.8% transcription accuracy" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">I have been locked out of my house since this morning. My children are inside with a neighbour, and I need to get back in as soon as possible.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">That is our top priority right now. I am marking this as urgent. What is your full address? Your technician will arrive in about 20 minutes and you will get a text update shortly.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Take Messages with 99.8%<br />Transcription Accuracy</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Every call is written up word-for-word and saved the moment it ends. Your technician gets the customer's name, full address, lock type, urgency level, and any additional notes, so they arrive prepared and the job runs smoothly from the start. Pull up any transcript later for billing queries, quality checks, or onboarding new staff.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Business Needs */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Locksmith Business Needs</h2>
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

        {/* Comparison */}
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
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">A clear look at what changes when you replace a human receptionist with a system purpose-built to handle locksmith calls around the clock.</p>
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
                    "Unlimited call capacity",
                    "Answers on the first ring every time",
                    "No sick days or unexpected absences",
                    "Scales as your business grows",
                    "No disruption from staff turnover",
                    "From $49/mo flat rate",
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
                    "Limited by staff count",
                    "Hold times and missed calls",
                    "Staff absences disrupt service",
                    "Must hire more staff to scale",
                    "High recurring risk from turnover",
                    "$1,800 or more per month",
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

        {/* Check Blocks + Flowchart */}
        <section className="py-14 bg-white dark:bg-[#050000] text-black dark:text-white">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-10 items-start">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl sm:text-4xl font-bold mb-7">
          <span className="text-black dark:text-white">
            Handles Every Type of Locksmith Call Like Your Best Staff Member
          </span>
        </h2>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 bg-red-600 dark:bg-red-500/15 dark:border dark:border-red-500/30 rounded-full flex items-center justify-center flex-shrink-0 mt-1 dark:shadow-[0_0_18px_rgba(239,68,68,0.22)]">
              <Check className="w-4 h-4 text-white dark:text-red-300" />
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2 text-red-600 dark:text-red-300">
                Natural conversation flow
              </h3>

              <p className="text-gray-600 dark:text-white/70 leading-relaxed">
                Callacy understands locksmith terminology and urgency naturally.
                Customers speak normally and the AI collects every detail needed
                without sounding like a form being filled out.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 bg-red-600 dark:bg-red-500/15 dark:border dark:border-red-500/30 rounded-full flex items-center justify-center flex-shrink-0 mt-1 dark:shadow-[0_0_18px_rgba(239,68,68,0.22)]">
              <Check className="w-4 h-4 text-white dark:text-red-300" />
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2 text-red-600 dark:text-red-300">
                Intelligent routing
              </h3>

              <p className="text-gray-600 dark:text-white/70 leading-relaxed">
                Residential jobs, commercial security calls, and emergencies are
                each handled differently. The right technician or team member
                gets notified with a full job brief the moment a call wraps up.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 bg-red-600 dark:bg-red-500/15 dark:border dark:border-red-500/30 rounded-full flex items-center justify-center flex-shrink-0 mt-1 dark:shadow-[0_0_18px_rgba(239,68,68,0.22)]">
              <Check className="w-4 h-4 text-white dark:text-red-300" />
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2 text-red-600 dark:text-red-300">
                System integration
              </h3>

              <p className="text-gray-600 dark:text-white/70 leading-relaxed">
                Connects directly with your job management platform, calendar,
                and dispatch system so every booking flows in automatically
                without any manual data entry from your team.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative rounded-2xl p-5 border border-gray-200 bg-gray-50 dark:border-red-500/15 dark:bg-[#120404] dark:shadow-[0_0_45px_rgba(220,38,38,0.08)] overflow-hidden h-full flex flex-col justify-center"
      >
        <div className="absolute inset-0 hidden dark:block bg-[radial-gradient(circle_at_top,rgba(239,68,68,0.12),transparent_45%)]" />

        <div className="relative z-10">
          <h3 className="text-lg font-bold text-center text-black dark:text-white mb-5">
            Automated Call Flow
          </h3>

          <div className="space-y-3">
            <div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 border border-red-500/20 bg-red-500/10 text-red-300 shadow-[0_0_20px_rgba(239,68,68,0.12)]">
                  <PhoneIncoming className="w-5 h-5" strokeWidth={1.8} />
                </div>

                <h4 className="text-base font-semibold text-black dark:text-white mb-1">
                  Incoming Call
                </h4>

                <p className="text-xs text-gray-600 dark:text-white/65 leading-relaxed max-w-xs mx-auto">
                  A customer calls with a lockout, break-in, or security inquiry.
                </p>
              </div>

              <div className="flex justify-center my-2">
                <div className="w-px h-5 bg-gradient-to-b from-red-500/40 to-transparent" />
              </div>
            </div>

            <div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 border border-red-500/20 bg-red-500/10 text-red-300 shadow-[0_0_20px_rgba(239,68,68,0.12)]">
                  <Zap className="w-5 h-5" strokeWidth={1.8} />
                </div>

                <h4 className="text-base font-semibold text-black dark:text-white mb-1">
                  AI Logic
                </h4>

                <p className="text-xs text-gray-600 dark:text-white/65 leading-relaxed max-w-xs mx-auto">
                  AI triages urgency, collects job details, and routes to
                  emergency dispatch, booking, or FAQ resolution.
                </p>
              </div>

              <div className="flex justify-center my-2">
                <div className="w-px h-5 bg-gradient-to-b from-red-500/40 to-transparent" />
              </div>
            </div>

            <div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2 border border-red-500/20 bg-red-500/10 text-red-300 shadow-[0_0_20px_rgba(239,68,68,0.12)]">
                  <CalendarCheck className="w-5 h-5" strokeWidth={1.8} />
                </div>

                <h4 className="text-base font-semibold text-black dark:text-white mb-1">
                  Outcome
                </h4>

                <p className="text-xs text-gray-600 dark:text-white/65 leading-relaxed max-w-xs mx-auto">
                  Tech dispatched, job logged, or appointment booked. Full
                  transcript saved instantly.
                </p>
              </div>
            </div>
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
              <p className="text-gray-600 dark:text-gray-300">No new hardware, no technical headaches. You can be live and answering calls in under ten minutes from the moment you sign up.</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {howItWorks.map((step, index) => {
                const palette = [
                  { color: "text-rose-600 dark:text-rose-400",    bg: "bg-rose-50 dark:bg-rose-950/30",    border: "border-rose-200 dark:border-rose-900",    glow: "group-hover:shadow-rose-500/30" },
                  { color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-950/30", border: "border-violet-200 dark:border-violet-900", glow: "group-hover:shadow-violet-500/30" },
                  { color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-950/30", border: "border-emerald-200 dark:border-emerald-900", glow: "group-hover:shadow-emerald-500/30" },
                  { color: "text-blue-600 dark:text-blue-400",     bg: "bg-blue-50 dark:bg-blue-950/30",     border: "border-blue-200 dark:border-blue-900",     glow: "group-hover:shadow-blue-500/30" },
                ];
                const p = palette[index % palette.length];
                return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className="text-center group"
                >
                  <div className={`w-16 h-16 rounded-full ${p.bg} border ${p.border} flex items-center justify-center text-xl font-mono font-bold ${p.color} mb-6 mx-auto shadow-md ${p.glow} group-hover:shadow-lg group-hover:scale-105 transition-all duration-300`}>
                    {String(step.id).padStart(2, "0")}
                  </div>
                  <h3 className={`text-xl font-semibold mb-4 ${p.color}`}>{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Locksmith Workflows */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Call Types Covered</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {locksmithWorkflows.map((workflow, index) => (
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
                Works With Your Existing Tools
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Seamless integration with the platforms your locksmith business already uses.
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
              <p className="text-gray-600 dark:text-gray-300">A few things locksmith business owners usually ask before getting started with Callacy.</p>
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

        {/* Bottom CTA Section */}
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
                Stop Missing Valuable Locksmith Calls
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Most locksmith businesses lose jobs not because of bad work but because of missed calls. Fix that one thing and watch your bookings grow. Callacy is free to try, takes minutes to set up, and starts paying for itself the moment it answers your first call.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4">
                    Start My Free Trial
                  </Button>
                </a>
              </div>

              <div className="flex flex-wrap justify-center items-center gap-8 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>GDPR Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-blue-500" />
                  <span>No Lock-In Contracts</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeadphonesIcon className="w-4 h-4 text-purple-500" />
                  <span>Cancel Anytime</span>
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
