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
    title: "AI Receptionist for Locksmiths | 24/7 Call Answering & Booking",
    description: "Callacy is the AI receptionist made for locksmiths. It answers every call, handles emergency lockouts, captures job details, and dispatches work so you never miss a job again.",
    canonical: "https://callacy.com/uk/industries/locksmith",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "You are mid-job when the next call comes in",
      description:
        "You are fitting a lock and your phone rings. You cannot answer. That caller needed someone within the hour and they found one. Callacy answers every call even when your hands are not free."
    },
    {
      icon: Phone,
      title: "Night-time and weekend calls reach nobody",
      description:
        "Most lockout emergencies happen outside of nine to five. When a customer calls at midnight and reaches voicemail, they are on the phone to your competitor before you have even seen the missed call notification."
    },
    {
      icon: Calendar,
      title: "Quote calls interrupt your workflow",
      description:
        "Do you cover my postcode? How much for a new cylinder? How long will it take? These questions come in constantly throughout the day. Callacy handles every one so you can stay focused on the job."
    },
    {
      icon: AlertTriangle,
      title: "Burglary repair calls need immediate triage",
      description:
        "A customer calling after a break-in is distressed and needs reassurance fast. Callacy identifies the urgency, captures the address, and gets the right locksmith moving without the customer having to explain themselves twice."
    },
    {
      icon: FileText,
      title: "Commercial and landlord calls need a different approach",
      description:
        "A letting agent managing twelve properties needs a different conversation to a homeowner who has lost their keys. Callacy reads the situation and routes each call appropriately from the start."
    },
    {
      icon: User,
      title: "Reputation is built on response time",
      description:
        "In a trade where reviews are driven by how quickly you showed up, every missed call is a missed five-star review. Callacy makes sure you are always the locksmith who answered."
    }
  ];

  const howItWorks = [
    {
      icon: <PhoneCallIcon className="w-6 h-6" />,
      id: 1,
      title: "It Answers Every Incoming Call",
      description:
        "Every call is picked up on the first ring with a calm, professional response. No hold time, no voicemail, no customer left standing outside wondering if anyone is coming."
    },
    {
      icon: <Brain className="w-6 h-6" />,
      id: 2,
      title: "It Understands and Responds Intelligently",
      description:
        "Callacy identifies what the caller needs, whether that is an emergency lockout, a burglary repair, a lock upgrade, or a pricing enquiry, and responds in clear, confident English suited to the situation."
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      id: 3,
      title: "It Dispatches, Books, or Logs Instantly",
      description:
        "Emergency job confirmed and locksmith en route. Non-urgent booking added to your schedule. Or enquiry logged with full details for a same-day callback. All handled before the customer hangs up."
    }
  ];

  const automotiveWorkflows = [
    "Emergency lockout responses",
    "Snapped and broken key extraction",
    "Lock replacement and cylinder upgrade calls",
    "Burglary damage and break-in repair bookings",
    "uPVC and composite door mechanism enquiries",
    "Mortice and deadlock fitting queries",
    "Master key system enquiries",
    "Letting agent and landlord portfolio calls",
    "Commercial access and security survey bookings",
    "Safe opening and installation enquiries",
    "Garage door and shed lock calls",
    "Overnight and weekend emergency cover"
  ];

  const integrations = [
    { name: "ServiceM8", logo: "🔧" },
    { name: "Jobber", logo: "📋" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Zapier", logo: "⚡" },
    { name: "WhatsApp Business", logo: "💬" }
  ];

  const faqs = [
    {
      question: "Can Callacy handle lockout emergencies at any time of night?",
      answer:
        "Yes. Callacy operates around the clock and treats every lockout with the urgency it requires. The caller's address, lock type, and situation are captured immediately and the nearest available locksmith is notified straight away. No emergency call ever goes to voicemail."
    },
    {
      question: "What happens when I am already on a job and a new call comes in?",
      answer:
        "Callacy answers every call regardless of what you are doing. Whether you are mid-job, travelling between sites, or unavailable for the evening, every incoming call is handled professionally and either booked into your schedule or escalated to the next available locksmith in your team."
    },
    {
      question: "Does Callacy capture the job details I need before attending?",
      answer:
        "Yes. Callacy takes the full address, door and lock type, and a description of the situation before confirming the job. You arrive at every call already knowing what you are walking into rather than finding out on the doorstep."
    },
    {
      question: "How does Callacy handle calls from vulnerable or distressed callers?",
      answer:
        "When a caller is clearly distressed, such as a break-in victim, an elderly person locked inside, or someone in an unsafe situation, Callacy identifies the vulnerability immediately and treats the call as a priority. The right locksmith is dispatched without delay and the caller is kept calm throughout."
    },
    {
      question: "Can calls be routed to different locksmiths based on area or job type?",
      answer:
        "Yes. Callacy routes calls according to the coverage areas, specialisms, and availability rules you set. Emergency lockouts, commercial jobs, and non-urgent bookings each reach the right person automatically with no manual coordination required from you."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Emergency Call Cover",
      description:
        "Every customer gets through at any hour. No voicemail, no missed emergency, no job going to a competitor because the call was not answered."
    },
    {
      icon: CalendarCheck,
      title: "Job Booking and Diary Management",
      description:
        "Callacy books lockouts, lock replacements, security surveys, and commercial jobs directly into your schedule with no manual input and no clashes."
    },
    {
      icon: MessageSquare,
      title: "Address and Job Detail Capture",
      description:
        "Takes the full address, door and lock type, and situation details before confirming the job so you arrive prepared and briefed rather than finding out on the doorstep."
    },
    {
      icon: Shield,
      title: "GDPR-Compliant Data Handling",
      description:
        "All customer records, job details, and call data are stored and processed in full compliance with UK data protection law."
    },
    {
      icon: PhoneIncoming,
      title: "No Hold Times",
      description:
        "Every call is answered the moment it comes in. No customer is left outside waiting for a callback that may never come."
    },
    {
      icon: AlertCircle,
      title: "Emergency and Break-In Escalation",
      description:
        "Burglary repairs, vulnerable caller situations, and urgent lockouts are identified immediately and dispatched to the nearest available locksmith without delay."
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
            <li className="text-black dark:text-white">Locksmith</li>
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
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                Locksmith
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">AI Receptionist for
                <span className="bg-gradient-to-r from-red-600 to-red-600 bg-clip-text text-transparent"> Locksmiths</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Locksmith customers do not browse and compare. They call the first number that answers and go with whoever picks up. Callacy makes sure that it is always you, around the clock, so every emergency call, every booking, and every quote inquiry turns into work in your diary.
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

            {/* Trust Badges */}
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
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8">
                Every Call You Miss Is a Job Someone Else Just Took
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                In locksmith work, speed wins. A customer locked out of their home at 10pm is not going to leave a voicemail and wait. Here is exactly where the work is walking away.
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
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Always available for locksmith calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Customer</p>
                    <p className="text-white text-sm font-medium">I have locked myself out and my landlord is not answering. I need someone tonight.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Not a problem. Can I take your address? I will get a locksmith to you and confirm an ETA within the next few minutes.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Always Available. Always Professional.</h2>
                <p className="text-gray-400 text-lg leading-relaxed">When someone calls a locksmith, they are rarely in a calm situation. They are outside in the cold, they have just discovered a break-in, or they are trying to get back into their home after a long day. The response they get in that first moment shapes everything. A calm, competent voice that tells them help is coming changes the entire experience. <Link href='/uk/industries/hvac' className='text-primary'>HVAC engineers</Link> and <Link href='/uk/industries/electrician' className='text-primary'>electricians face</Link> exactly the same pressure. When a boiler goes out in January or the power fails, the first trade to answer gets the job, and every second of delay loses it. Locksmiths operate in the same high-urgency environment, and Callacy makes sure your phone is always the one that gets answered.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 2 */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stop Answering the Phone When You Should Be on the Job</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Every call you take while you are mid-job is a distraction that slows you down and costs you money. Callacy handles every inbound call so you only find out about a job when it is confirmed and ready for you to attend. Set it up once with your service area, your rates, and your availability. From that point on it manages enquiries, books jobs, and captures all the details you need before you arrive without you having to stop what you are doing.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Stop losing time on routine calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Customer</p>
                    <p className="text-white text-sm font-medium">I need to change all the locks after splitting up with my partner. How much would that cost?</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">That depends on the lock types. Can I take your address and the number of doors? I will get a locksmith to call you back with a fixed quote today.</p>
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
                    <p className="text-white text-sm font-medium">My elderly mother is locked inside and cannot reach the handle. She has mobility issues and I am worried.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">I understand. I am treating this as urgent and dispatching a locksmith to her address now. Can I take the full address?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Call Summaries That Actually Make Sense</h2>
                <p className="text-gray-400 text-lg leading-relaxed">After a full day of lockouts, lock changes, and security jobs, you should not have to go through a list of messages trying to work out which ones were genuine emergencies and which were quote requests you have not followed up yet. Callacy logs every call with the information that matters: the caller's name, their address, the type of job, and how urgent it is. A clear written summary is ready at the end of every working day so you know exactly what is booked, what needs a callback, and what is already on the way.</p>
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
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">BUILT FOR LOCKSMITHS</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Locksmith Business Needs to Answer Every Call and Win Every Job</h2>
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
                <span className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">AI Receptionist vs Traditional Answering Service</span>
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
                    <span className="">Callacy AI</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Around the clock including overnight, weekends, and bank holidays",
                    "Connects within a fraction of a second, no hold",
                    "Manages unlimited simultaneous calls without dropping one",
                    "Full address, lock type, and urgency captured on every call",
                    "Considerably lower than a traditional answering service"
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
                    <span className="">Traditional Answering Service</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Limited hours, often unavailable at peak emergency times",
                    "Callers wait or ring off during busy periods",
                    "Restricted by the number of operators on shift",
                    "Basic message taking with minimal job context",
                    "Monthly fees plus per-call charges that accumulate quickly"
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
                  Your AI Receptionist Handles Locksmith Calls Like Your Most Dependable Business Partner
                </h2>

                <div className="space-y-8">
                  {[
                    {
                      title: "Natural Conversation Flow",
                      body: "Customers call locksmiths in all kinds of states, panicked, frustrated, distressed, or just in a hurry. Callacy responds with the calm confidence that settles a caller down and gets the job moving. From snapped keys and seized cylinders to multipoint locking mechanisms and commercial access systems, every conversation flows naturally.",
                      color: "text-blue-600 dark:text-blue-300",
                      bg: "bg-blue-600 dark:bg-blue-500/15",
                      border: "dark:border-blue-500/30",
                      icon: "text-white dark:text-blue-300",
                      glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
                    },
                    {
                      title: "Intelligent Call Routing",
                      body: "Emergency lockouts are routed to the nearest available locksmith immediately. Non-urgent bookings go into the diary. Commercial and landlord enquiries are flagged for a more detailed callback. Every call is handled correctly from the first ring.",
                      color: "text-purple-600 dark:text-purple-300",
                      bg: "bg-purple-600 dark:bg-purple-500/15",
                      border: "dark:border-purple-500/30",
                      icon: "text-white dark:text-purple-300",
                      glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
                    },
                    {
                      title: "Works With Your Existing Tools",
                      body: "Callacy connects with Jobber, ServiceM8, and other job management platforms your business already uses. No new systems to get to grips with and no disruption to how you currently manage your workload.",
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
                        desc: "A customer or new enquiry contacts your locksmith business.",
                      },
                      {
                        icon: Zap,
                        iconBg: "bg-background text-purple-600",
                        label: "AI Logic",
                        desc: "Callacy identifies the urgency and nature of the call and acts accordingly.",
                      },
                      {
                        icon: CalendarCheck,
                        iconBg: "bg-background text-green-600",
                        label: "Outcome",
                        desc: "Job dispatched, booking confirmed, or enquiry captured for follow-up.",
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">How Callacy Works for Your Locksmith Business</h2>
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Every Call a Locksmith Business Handles</h2>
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
                Works With the Tools Your Business Already Uses
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Callacy connects with your existing job management software, diary, and communication tools. No new platforms to set up and no changes to how you currently run your work.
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
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">THE LOCKSMITH WHO ANSWERS FIRST GETS THE JOB</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                The Locksmith Who Answers First Gets the Job. Make Sure That Is Always You.
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every missed call is a job, a review, and a repeat customer that went somewhere else. Give your business a front desk that never misses a call, never loses a job, and always makes sure your customers get the help they need the moment they ring.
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
                  <span>Which? Trusted Trader Ready</span>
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