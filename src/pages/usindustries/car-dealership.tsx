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
    title: "AI Receptionist for Car Dealerships | 24/7 Call Answering & Test Drive Booking",
    description: "Callacy is the AI receptionist made for car dealerships. It answers every buyer call, books test drives, and never lets a hot lead slip to voicemail.",
    canonical: "https://callacy.com/industries/car-dealership",
    service: { name: "Car Dealership", ratingValue: "4.2", reviewCount: "235" },
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Weekend floor traffic drowns the phones",
      description:
        "Saturdays bring in the buyers, and that's exactly when your sales floor gets too busy to answer properly. Callacy takes every call at once, even when five buyers ring in the same ten minutes."
    },
    {
      icon: Calendar,
      title: "Evening browsers hit voicemail",
      description:
        "Most people scroll listings after dinner, then pick up the phone. A call that lands on voicemail at 8 PM is a buyer who's already dialing your competitor by 8:05."
    },
    {
      icon: Phone,
      title: "Test drives get scribbled on sticky notes",
      description:
        "A handwritten reminder on a salesperson's desk is one busy afternoon away from a missed appointment. Callacy puts the booking straight into your diary, complete with model, trim, and time."
    },
    {
      icon: FileText,
      title: "The same questions eat up the day",
      description:
        "\"Is it still in stock?\" \"What's the drive-away price?\" \"Will you take my trade-in?\" Your closers shouldn't be stuck fielding these instead of working ready buyers."
    },
    {
      icon: User,
      title: "Sales and service calls pile into one queue",
      description:
        "A buyer asking about a vehicle shouldn't wait behind someone booking an oil change. Callacy instantly tells the calls apart and routes each one to where it belongs."
    },
    {
      icon: AlertTriangle,
      title: "Promotions bring a flood your team can't handle",
      description:
        "The moment you run a sale or a new model lands, your phone lines take a hit. Callacy scales with volume rather than buckling under it."
    }
  ];

  const howItWorks = [
    {icon: <PhoneCallIcon className="w-6 h-6" />,
      id: 1,
      title: "Answers every call",
      description:
        "The instant a buyer calls, Callacy picks up with a professional greeting tailored to your dealership. No hold music, no voicemail, no lead lost to the dealership down the road."
    },
    {icon: <Brain className="w-6 h-6" />,
      id: 2,
      title: "Understands and responds intelligently",
      description:
        "Callacy listens for what the buyer actually needs, whether that's a price, a trade-in estimate, or stock availability, and either answers directly or gathers the right details for a follow-up."
    },
    {icon: <BookOpen className="w-6 h-6" />,
      id: 3,
      title: "Books, routes, or resolves it on the spot",
      description:
        "Depending on the call, Callacy books the test drive, hands the lead to a salesperson, or wraps up the inquiry right then, all without pulling anyone off the floor."
    }
  ];

  const automotiveWorkflows = [
    "Test drive booking and rescheduling",
    "Trade-in valuations and finance inquiries",
    "Stock availability and drive-away pricing checks",
    "New buyer intake and qualification",
    "Service and parts call routing",
    "After-hours lead capture",
    "CRM and diary integration",
    "Weekend and end-of-month rush coverage"
  ];

  const integrations = [
    { name: "CRM Platforms", logo: "📊" },
    { name: "Dealer Management Systems", logo: "🚗" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" }
  ];

  const faqs = [
    {
      question: "Can Callacy book test drives straight into our system?",
      answer:
        "Yes. Callacy connects with most CRM and dealer management platforms through a native API or Zapier, so every test drive and service booking lands in your diary in real time without anyone touching a keyboard."
    },
    {
      question: "How does it handle a buyer who's ready to purchase?",
      answer:
        "Callacy picks up on buying signals during the conversation, like questions about financing terms or drive-away pricing, and flags the lead as high priority right away, routing it straight to a salesperson instead of letting it sit in a general queue."
    },
    {
      question: "Does it work for dealerships of any size?",
      answer:
        "Yes. Callacy is built to handle everything from a single-lot independent dealer to a multi-location group, scaling call volume up or down without adding staff."
    },
    {
      question: "Can it answer questions about specific vehicles?",
      answer:
        "Yes. Once connected to your inventory feed, Callacy can confirm what's in stock, walk through trim levels and pricing, and answer common questions buyers have about a vehicle on your lot."
    },
    {
      question: "What happens if a buyer wants to speak to a real salesperson?",
      answer:
        "Callacy transfers the call right away if the buyer asks for a specific person, or if the conversation requires a level of detail only your sales team can provide. It's there to support your staff, not replace the conversations that close deals."
    },
    {
      question: "Do we need new hardware to get started?",
      answer:
        "No. Callacy works with your existing phone lines and number, so there's no equipment to install and no downtime during the switchover."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Answering",
      description:
        "Covers the late-night browsers and the weekend rush without missing a beat."
    },
    {
      icon: CalendarCheck,
      title: "Test Drive Scheduling",
      description:
        "Bookings land straight in your diary, demo car included."
    },
    {
      icon: MessageSquare,
      title: "Finance & Trade-In Triage",
      description:
        "Separates serious buyers from casual browsers before they reach your desk."
    },
    {
      icon: Shield,
      title: "Customer Data Handling",
      description:
        "Captures buyer details and contact records securely, every single time."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description:
        "No buyer sits on hold while your team is busy on the floor."
    },
    {
      icon: AlertCircle,
      title: "Stock Inquiry Handling",
      description:
        "Confirms availability, pricing, and trim details on the spot."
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
            <li className="text-black dark:text-white">Car Dealerships</li>
          </ol>
        </nav>

        {/* Top Hero Section */}
        <section className="relative py-5">
          <div className="pointer-events-none absolute inset-0"  />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >  <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                            <Phone className="w-3.5 h-3.5" />
                            Car Dealership
                          </div>
              <h1 className="text-7xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">AI Receptionist for 
                <span className="bg-gradient-to-r from-red-600 to-red-600 bg-clip-text text-transparent"> Car Dealerships That Never Miss a Sale</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                A car dealership lives and dies by how fast it answers the phone. Callacy is the AI receptionist that picks up every call your showroom misses, qualifies the buyer, books the test drive, and handles the finance and trade-in questions your team doesn't have time for between walk-ins.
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
                Every Unanswered Call Is a Sale Walking Out the Door
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Car buyers don't wait around. If your dealership doesn't pick up, the lot three exits down will. Here's where most dealerships lose buyers without even realizing it.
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
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer every buyer call, any time of day" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Buyer</p>
                    <p className="text-white text-sm font-medium">Is the 2023 Ranger Wildtrak still on the lot?</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">It's still here, in Meteor Grey. Want me to book you a test drive? I've got Saturday at 11 AM or 2 PM open.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">An Answering Service That Actually Understands Car Sales</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Callacy works around the clock, covering evenings, weekends, public holidays, and the chaos of an end-of-month push. It isn't a call center reading off a generic script. It knows what a trim level is, why drive-away pricing matters, and how to tell a finance question from a service booking, then routes each call to the right place so your team stays focused on the floor.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 2 */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Turn Phone Calls Into<br />Booked Test Drives</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Whether it's a buyer waiting on a test drive, a driver after a <Link  className='text-primary underline'  href='/industries/tire-shop-owner'>tyre fitting</Link>, or someone booking a service, nobody should be left hanging on a callback that might never come. Callacy books, reschedules, and confirms appointments right there on the call, whether you run a car dealership, a tire shop, or a  <Link className='text-primary underline' href='/industries/mechanic-shop'>mechanic shop</Link>, capturing the exact vehicle, service, and time the customer wants, then dropping it straight into your diary. No sticky notes, no double-booked demo cars, and no overlapping bays.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Turn phone calls into booked test drives" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Buyer</p>
                    <p className="text-white text-sm font-medium">I'd like to enquire about a trade-in on my Hilux.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Thanks, Amelia. I've logged your trade-in inquiry on the Hilux. Someone from our team will call you back within two hours.</p>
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
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Every message captured, down to the detail" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Buyer</p>
                    <p className="text-white text-sm font-medium">Can I move my service booking to Thursday?</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Done. You're booked for Thursday at 10 AM, and a confirmation text is heading your way now.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Every Message Captured,<br />Down to the Detail</h2>
                <p className="text-gray-400 text-lg leading-relaxed">In car sales, a half-written message can cost you a deal. Callacy records every call with 99.8% transcription accuracy and hands your team a clean summary: the buyer's name, number, the exact vehicle they're after, trade-in details, and whether financing came up. Your salespeople call back already knowing the whole story.</p>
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
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">BUILT FOR DEALERSHIPS LIKE YOURS</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Dealership Needs</h2>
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
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">
                    <span className="text-white">Callacy AI</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "Handles ten weekend callers at once with zero queue",
                    "Works nights, holidays, and end-of-month rushes without complaint",
                    "Scales instantly the moment a new model launch spikes your calls",
                    "No sick days, no staff turnover, no retraining costs",
                    "Cuts front desk costs by up to 60%"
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
                    <span className="text-white">Traditional Team</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    "One receptionist, one call, while everyone else hits voicemail",
                    "Phones go quiet the second the showroom closes",
                    "Gets overwhelmed whenever a promotion drives call volume up",
                    "Performance slips through fatigue and a busy weekend",
                    "Comes with a full salary and overhead every month"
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
          Your AI Receptionist Handles Calls Like Your Best Salesperson
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Conversations That Feel Real",
              body: "Callacy doesn't read off a script. It talks naturally about models and pricing, picks up on buying signals, and keeps the conversation warm from the first hello.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Routing That Knows the Showroom",
              body: "A test drive request, a service booking, and a parts question all belong in different places. Callacy sorts them out and sends each one to the right person or department.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Built Around Your Existing Tools",
              body: "Callacy connects to your CRM and dealer management system, feeding buyer details, vehicle interest, and call records directly into the platform your team already uses.",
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
            How a Call Flows
          </h3>

          <div className="space-y-6">
            {[
              {
                icon: PhoneIncoming,
                iconBg: "bg-background text-blue-600",
                label: "Incoming Call",
                desc: "A buyer dials in, and Callacy picks up on the first ring.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "It works out whether it's a sales lead, a service booking, or a quick stock check.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "A test drive gets booked, a finance inquiry gets logged, or the call lands with the right salesperson.",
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