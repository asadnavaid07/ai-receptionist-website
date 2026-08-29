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
    title: "AI Phone Agent for Salons and Spas | Callacy",
    description: "Appointments booked, client reminders sent, and questions answered via phone, chat, and SMS. Let your team focus on the client in the chair.",
    canonical: "https://callacy.com/uk/industries/salon-spa",
  });
 const formattedSlug = slug
  ?.split("-")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");
const bottleneckCards = [
  {
    icon: Phone,
    title: "Clients call when you are with someone",
    description:
      "Your team is mid-treatment, at the basin, or with a client at the desk. The phone rings and nobody can get to it. That caller was ready to book and they will not ring again."
  },
  {
    icon: Clock,
    title: "Evening and weekend calls reach voicemail",
    description:
      "Clients browse and book on their own schedule. Sunday afternoons and weekday evenings are peak booking times for most salons. When those calls hit voicemail, the booking goes elsewhere."
  },
  {
    icon: Calendar,
    title: "Saturdays are chaos for the phone",
    description:
      "Your busiest day is the hardest day to answer calls. Callacy handles every Saturday call simultaneously so your team can stay focused on the clients who are already in the chair."
  },
  {
    icon: AlertTriangle,
    title: "Cancellations leave gaps that nobody fills in time",
    description:
      "A last-minute cancellation needs a quick replacement. Without someone free to work the waitlist and make calls, that slot stays empty. Callacy manages the rebooking process immediately so nothing goes to waste."
  },
  {
    icon: User,
    title: "New callers do not get a second chance",
    description:
      "A potential new client who cannot get through will not try again. They will find a salon that picked up. That is not just one lost appointment. It is a client relationship that never started."
  },
  {
    icon: FileText,
    title: "Routine questions eat into treatment time",
    description:
      "Do you do lash lifts? How long does a full head of foils take? What is the price for a sports massage? These questions come in constantly. Callacy answers all of them so your team can stay where they are needed."
  }
];
const howItWorks = [
  {icon: <PhoneCall className="w-6 h-6" />,
    id: 1,
    title: "It Answers Every Incoming Call",
    description:
      "Every call is picked up on the first ring with a warm, friendly greeting. No hold time, no voicemail, no client wondering whether you are even taking bookings."
  },
  {icon: <Brain className="w-6 h-6" />,
    id: 2,
    title: "It Understands and Responds Intelligently",
    description:
      "Callacy identifies what the caller needs, whether that is a new booking, a treatment question, a cancellation, or a pricing query, and responds in a natural, welcoming tone that matches the feel of your salon."
  },
  {icon: <BookOpen className="w-6 h-6" />,
    id: 3,
    title: "It Books, Resolves, or Passes On Instantly",
    description:
      "Appointment confirmed in your live diary. Question answered accurately. Or call passed to the right member of your team with full context. All done before the caller hangs up."
  }
];

 const realEstateWorkflows = [
  "New treatment and appointment bookings",
  "Cancellation handling and rebooking",
  "Bridal and group spa day enquiries",
  "Pricing and package queries",
  "Patch test and consultation bookings",
  "Waitlist and last-minute slot management",
  "Gift voucher and loyalty scheme queries",
  "Student and promotional discount enquiries",
  "Complaint and aftercare follow-up calls",
  "Product and retail recommendation queries",
  "Opening hours and parking questions",
  "Out-of-hours and late evening booking calls"
];

  const integrations = [
  { name: "Treatwell", logo: "💆" },
  { name: "Fresha", logo: "💅" },
  { name: "Phorest", logo: "✂️" },
  { name: "Vagaro", logo: "🧖" },
  { name: "Google Calendar", logo: "📅" },
  { name: "Zapier", logo: "⚡" }
];

const faqs = [
  {
    question: "Can Callacy book appointments into our existing salon software in real time?",
    answer:
      "Yes. Callacy connects with Treatwell, Fresha, Phorest, Vagaro, and other platforms to book appointments, handle cancellations, and update your diary as calls come in. No manual input needed and no risk of double bookings."
  },
  {
    question: "How does Callacy manage last-minute cancellations and empty slots?",
    answer:
      "When a client cancels, Callacy handles the conversation, releases the slot, and immediately offers available times from your waitlist or to the caller directly. Your diary fills back up without your team having to stop what they are doing."
  },
  {
    question: "Can Callacy handle bridal party and group spa bookings?",
    answer:
      "Yes. Callacy is set up with your group packages, pricing, and availability. It handles the initial enquiry, captures all the relevant details, and passes everything to your senior team to finalise. No enquiry gets lost and no group booking falls through the cracks."
  },
  {
    question: "What happens when a client calls outside opening hours?",
    answer:
      "Callacy does not have opening hours. A client calling at 9pm to book for next weekend gets the same warm, professional response as one calling on a Tuesday morning. Every booking is confirmed or logged and ready for your team the next day."
  },
  {
    question: "How is client information kept secure?",
    answer:
      "All client details, booking records, and call data are stored with full GDPR compliance and handled with the same level of care and discretion your clients would expect from your salon. Their personal information is never shared or used outside of the service."
  }
];

const businessNeeds = [
  {
    icon: Clock,
    title: "24/7 Call Answering",
    description:
      "Every client gets through at any hour. No voicemail, no missed appointment, no booking that should have been yours going somewhere else."
  },
  {
    icon: CalendarCheck,
    title: "Real-Time Appointment Booking",
    description:
      "Callacy books treatments and consultations directly into your live diary with no double bookings and no calls back needed to confirm."
  },
  {
    icon: User,
    title: "New Client Handling",
    description:
      "Captures the treatment, preferred timing, and any relevant client notes before confirming the booking so your team knows exactly who is coming in and why."
  },
  {
    icon: MessageSquare,
    title: "Cancellation and Waitlist Management",
    description:
      "Cancellations are handled on the spot and available replacement slots offered immediately. Your diary fills back up without anyone on your team having to manage it manually."
  },
  {
    icon: PhoneIncoming,
    title: "No Hold Times",
    description:
      "Every call is answered the moment it comes in. No client sits on hold and no booking gets lost because the line was engaged."
  },
  {
    icon: Shield,
    title: "GDPR-Compliant Client Data Handling",
    description:
      "All client records, booking details, and call data are stored and handled in full compliance with UK data protection law."
  }
];

  return (
    <>

      <PublicHeader />
        <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.3),transparent_65%)] dark:bg-fixed text-black dark:text-white">

        {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/uk" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/uk/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Salon and Spa</li>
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
                Salons & Spa
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">AI Receptionist for 
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Salons and Spas</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
     Your clients come to you to feel their best. That feeling should start the moment they pick up the phone. Callacy answers every call, fills every booking slot, and keeps your diary moving so your team can deliver the experience your clients came for without ever being pulled to the front desk.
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
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 dark:text-white  text-sm font-medium mb-4">THE PROBLEM</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 dark:text-white  mb-8">
              Your Diary Has Gaps That Should Not Be There
              </h1>
              {/* <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
               Every missed call is a booking that did not happen. In a salon or spa, those add up faster than most owners realise. Here is exactly where the appointments are slipping away:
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
              <section className="bg-black dark:bg-transparent text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Always available for salon and spa calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">I am looking to book a deep tissue massage for two people on a Saturday.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">I have a couples slot available this Saturday at 11am. Shall I book that in for you?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Always Available. Always Professional.</h2>
                <p className="text-gray-400 text-lg leading-relaxed">The experience your clients have at your salon starts long before they arrive. It starts with the call. A warm, confident response when they ring tells them they made the right choice before they have even sat in the chair. A voicemail tells them something very different. Callacy makes sure every caller gets that first impression right, whatever time they call and however busy your team is at that moment. Education providers and legal practices have come to rely on Callacy for exactly this reason: because the quality of the first contact shapes everything that follows, and that standard cannot afford to slip.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Feature Showcase 2 ── */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stop Interrupting Treatments to Answer the Phone</h2>
                <p className="text-gray-400 text-lg leading-relaxed">A stylist who has to stop mid-blow-dry to answer a booking enquiry is not delivering the experience your clients pay for. A <Link href='/uk/industries/physiotherapist' className='text-primary '>therapist</Link> who breaks a massage to check availability is not doing their best work. Callacy removes that conflict entirely. Every inbound call is handled without your team needing to move. Set it up once with your services, your prices, and your diary. It takes bookings, answers questions, and manages cancellations from that point on so your team can stay exactly where they should be.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Stop losing time on routine calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">Do you offer a student discount on cuts and blow-dries?</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Yes, we offer 20 percent off for students with a valid ID. Would you like to book an appointment?</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Feature Showcase 3 ── */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Message summaries that actually make sense" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">I want to complain about my colour from last week. It has already started fading.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">I am sorry to hear that. I will make sure the salon manager gets back to you today to arrange a review appointment.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Call Summaries That Actually Make Sense</h2>
                <p className="text-gray-400 text-lg leading-relaxed">After a full day of treatments, your team should not have to sift through voicemails to figure out who called, what they wanted, and whether it is urgent. Callacy logs every call with the detail that actually matters, the client's name, the reason they rang, whether it was a booking, a cancellation, a complaint, or a general query, and flags anything that needs immediate attention. A clean summary is ready for your team at the end of every session so the diary is accurate, no message is missed, and no client feels forgotten.</p>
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Salon or Spa Needs to Keep Every Call and Every Booking Under Control</h2>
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
                    "24/7 including evenings, weekends, and bank holidays",
                    "Picks up within a fraction of a second, no hold",
                    "Manages unlimited simultaneous calls at any volume",
                    "No absence, no gaps, consistent every time",
                    "Considerably lower than a dedicated salon receptionist",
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
                    "Reception hours only, voicemail outside those times",
                    "Callers wait or hang up when the desk is occupied",
                    "One call at a time, others go to hold or voicemail",
                    "Staff illness and holidays leave the phones uncovered",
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
          YOUR AI SALON AND SPA RECEPTIONIST
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          Your AI Receptionist Handles Salon and Spa Calls Like Your Most Welcoming Front Desk Team Member
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Natural Conversation Flow",
              body: "Callacy speaks the language of beauty and wellness. Balayage, Dermaplaning, hot stone therapy, lash extensions, gel overlays. It handles every treatment enquiry with confidence so clients feel they are speaking to someone who knows your salon inside out.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Intelligent Call Routing",
              body: "Standard bookings go straight into the diary. Treatment consultations are flagged for the right therapist or stylist. Complaints and complex requests are passed to your senior team. Every call lands where it needs to without anyone on your staff having to intervene.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Works With Your Existing Booking Platform",
              body: "Callacy integrates with Treatwell, Fresha, Phorest, Vagaro, and other salon management tools so your diary stays accurate and up to date in real time. No new software and no changes to how your team already works.",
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
                desc: "A client or new enquiry rings your salon or spa.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Callacy identifies the purpose of the call and takes the right action.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "Booking confirmed, query resolved, or call passed to the right team member.",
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

        {/* Built for Every Call a Salon or Spa Receives */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Every Call a Salon or Spa Receives</h2>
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
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Works With the Tools Your Salon Already Uses
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Callacy connects with your existing booking platform and client management tools. No disruption to your current setup and nothing new for your team to get to grips with.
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
A Full Diary Starts With Answering Every Call
</h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
          Every missed call is an appointment that went to the salon next door. Give your business a front desk that is always on, always welcoming, and always ready to keep your bookings coming in.</p>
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
                  <span>Booking Platform Ready</span>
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