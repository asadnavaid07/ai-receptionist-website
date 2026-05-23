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

export default function Automotive() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const { slug } = useParams();

  useSEO({
    title: "AI Phone Agents for Automotive | Callacy AI",
    description: "Never miss a service appointment or roadside assistance call again. Callacy AI receptionist answers every customer call 24/7, books appointments, handles inquiries, and keeps your bays full.",
    canonical: "https://callacy.com/au/industries/automotive",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Missed after-hours calls",
      description:
        "Car trouble doesn’t follow a 9-to-5 schedule. Our AI receptionist picks up every call, whether it’s a Saturday night breakdown or an early Monday morning service request."
    },
    {
      icon: Calendar,
      title: "Manual appointment booking",
      description:
        "Skip the notepad scribbles and missed callbacks. The AI books service appointments straight into your scheduling system, no double-bookings, no forgotten slots."
    },
    {
      icon: Phone,
      title: "Long hold times",
      description:
        "Customers won't wait around when their check engine light is on. They'll just call the shop down the road. Instant pickup keeps them with you."
    },
    {
      icon: FileText,
      title: "Repetitive customer questions",
      description:
        "Shop hours, pricing estimates, towing options, warranty details. The AI handles the routine questions so your advisors can focus on actual repairs and upsells."
    },
    {
      icon: User,
      title: "Front desk overload",
      description:
        "Your service writers shouldn't be glued to their phones when customers are at the counter. Let the AI take the pressure off during peak hours."
    },
    {
      icon: AlertTriangle,
      title: "Urgent breakdown calls missed",
      description:
        "Roadside emergencies need fast answers. The AI immediately recognizes urgency and connects callers to the right person without delay."
    }
  ];

  const howItWorks = [
    {
      id: 1,
      title: "AI picks up every call",
      description:
        "No ringing out, no voicemail dead-ends. Just a professional, friendly greeting the moment your phone rings."
    },
    {
      id: 2,
      title: "Understands what the caller needs",
      description:
        "Powered by advanced conversational AI that handles automotive terminology and casual customer questions with equal confidence."
    },
    {
      id: 3,
      title: "Books, routes, or resolves on the spot",
      description:
        "Direct integration with your shop tools means calls become real bookings and real outcomes, not just messages waiting in a queue."
    }
  ];

  const automotiveWorkflows = [
    "Service appointment booking and rescheduling",
    "Parts availability and pricing inquiries",
    "Towing and roadside assistance requests",
    "New customer intake and vehicle information",
    "Emergency and breakdown call routing",
    "Service reminder follow-ups",
    "Warranty and estimate questions",
    "General shop FAQ handling"
  ];

  const integrations = [
    { name: "HubSpot", logo: "📊" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "Shop-Ware", logo: "🔧" },
    { name: "Mitchell 1", logo: "📋" }
  ];

  const faqs = [
    {
      question: "Can Callacy book service appointments directly into our shop management system?",
      answer:
        "Yes. Callacy integrates with automotive shop management tools such as Shop-Ware, Mitchell 1, Tekmetric, and more to automatically book appointments in real time."
    },
    {
      question: "How does the AI handle towing and roadside emergency calls?",
      answer:
        "The AI detects urgent situations like breakdowns or accidents instantly and routes callers straight to your tow dispatcher or emergency team without delay."
    },
    {
      question: "Can it handle questions about repair estimates and pricing?",
      answer:
        "Yes. Callacy can be trained on your service pricing, diagnostic fees, labor rates, and common repair estimates to accurately answer customer questions."
    },
    {
      question: "Does it know about different vehicle makes and models?",
      answer:
        "Absolutely. The AI understands automotive terminology, vehicle makes and model years, and common service issues to enable natural, relevant conversations."
    },
    {
      question: "Is customer and vehicle information kept secure?",
      answer:
        "Yes. Callacy uses enterprise-grade security, encryption, and compliance standards to protect customer details, vehicle data, and call records."
    }, {
      question: "Does Callacy work for specialty shops like body shops, detailing, or tire centers?",
      answer:
        "Yes. Callacy works across body shops, tire centers, detailing businesses, collision repair, and full-service automotive shops with custom workflows."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Call Answering",
      description:
        "Round-the-clock coverage so no customer ever hits a voicemail."
    },
    {
      icon: CalendarCheck,
      title: "Service Appointment Scheduling",
      description:
        "Automated bookings that sync directly with your shop management software."
    },
    {
      icon: MessageSquare,
      title: "Smart Call Routing",
      description:
        "The AI knows the difference between a tire quote and a transmission emergency, and routes accordingly."
    },
    {
      icon: Shield,
      title: "Secure & Compliant",
      description:
        "Customer data handled with enterprise-grade security and full compliance standards."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Wait Times",
      description:
        "Every caller gets picked up instantly, every single time."
    },
    {
      icon: AlertCircle,
      title: "Emergency Detection",
      description:
        "Towing requests, accident calls, and urgent breakdowns get flagged and escalated immediately."
    }
  ];

  return (
    <>
      <PublicHeader />
      <div className="min-h-screen bg-white text-black">
        
        {/* Top Hero Section */}
        <section className="py-20 mt-16 bg-white text-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black mb-6">
                <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  AI Receptionist for Automotive
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
Keep your automotive business moving with a 24/7 AI receptionist for automotive shops that answers every customer call, books service appointments, and handles inquiries without missing a beat. From oil change bookings to roadside emergency calls, Callacy keeps your service bay full and your customers happy, even after your team has clocked out.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-black hover:bg-gray-800 text-white px-8 py-4">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Statistics */}
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <div className="text-3xl font-bold text-black mb-2">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">24/7 Availability</span>
                </div>
                <p className="text-gray-600">Customer calls answered any hour, any day</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <div className="text-3xl font-bold text-black mb-2">
                  <span className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 bg-clip-text text-transparent">0.2s Latency</span>
                </div>
                <p className="text-gray-600">Picks up faster than your service advisor</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                <div className="text-3xl font-bold text-black mb-2">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">98% Accuracy</span>
                </div>
                <p className="text-gray-600">Reliable conversations your customers can count on</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Bottleneck Section */}
        <section className="py-20 bg-white text-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="text-center mb-16">
              <p className="text-red-500 text-sm font-medium mb-4">THE BOTTLENECK</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-red-500 mb-8">
                Customer Calls Shouldn’t Stall Your Shop
              </h2>
              <p>The phone never stops ringing at a busy auto shop, and that's exactly the problem. Between walk-ins, parts orders, and customers waiting at the counter, your team simply can't catch every call. Here's where most automotive businesses lose business:</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bottleneckCards.map((card, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 rounded-2xl hover:border-red-500 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-red-500 flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{card.title}</h3>
                  <p className="text-gray-600">{card.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
         <section className="bg-black text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer calls any time of day" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">Is the property on Maple Street still available?</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 text-sm">Yes it is! Would you like to schedule a viewing? I have availability tomorrow at 10 AM or 2 PM.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Answer calls any time of day</h2>
                <p className="text-gray-400 text-lg leading-relaxed">When you send a caller to voicemail, it doesn't send the right message. With Callacy's AI receptionist, you can be available 24/7 and give your callers a better customer experience.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Feature Showcase 2 ── */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Automate routine phone calls,<br />capture crucial information</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Answering the phone or not can make the difference between winning a client or letting them go to a competitor. Our AI never makes them wait. Train your receptionist to answer questions about listings and financing instantly.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine phone calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">What's the rental price for the 2-bedroom on Oak Ave?</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 text-sm">That unit is listed at $2,400/month. Would you like me to book an inspection this week?</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Feature Showcase 3 ── */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Take messages with 99.8% transcription accuracy" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">We need to move in by the first of next month, is that possible?</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 text-sm">Absolutely. I'll flag this as urgent and have an agent call you back within the hour to confirm availability.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Take messages with 99.8%<br />transcription accuracy</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Nobody wants to spend time after a long day listening to voicemails. Our AI receptionist asks the right questions, takes notes, and sends you an easy-to-read summary with a full recording for every call.</p>
              </motion.div>
            </div>
          </div>
        </section>
        {/* Business Needs */}
        <section className="py-20 bg-white text-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Auto Shop Needs</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessNeeds.map((need, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 rounded-2xl"
                >
                  <div className="w-12 h-12 rounded-lg bg-red-500/10 flex items-center justify-center mb-4">
                    <need.icon className="w-6 h-6 text-red-500" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{need.title}</h3>
                  <p className="text-gray-600 text-sm">{need.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* AI vs Traditional */}
        <section className="py-20 bg-white text-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                AI Receptionist vs Traditional Front Desk
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div className="bg-green-50 border-2 border-green-500 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-700 mb-6">Callacy AI</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Always on, unlimited call capacity</div>
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Instant pickup (under 1 second)</div>
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Scales effortlessly with your shop’s growth</div>
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> No call-outs, no holidays, no turnover</div>
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Cuts reception costs by up to 90%</div>
                </div>
              </motion.div>

              <motion.div className="bg-red-50 border-2 border-red-300 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-red-700 mb-6">Traditional Front Desk</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Stuck within business hours</div>
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Hold queues and busy signals during rush periods.</div>
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Limited by how many people you can hire</div>
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Hit hard by sick days and staff changes.</div>
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Heavy ongoing payroll expense</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Automated Call Flow */}
        <section className="py-20 bg-white text-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-5xl font-bold mb-8">
                  Your AI Automotive Receptionist Works Like Your Top Service Advisor
                </h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Natural conversation flow</h4>
                      <p className="text-gray-600">Customers chat like they would with a real person, no robotic menus or "press 1 for service." The AI understands automotive lingo, vehicle makes, common issues, and customer tone.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Smart routing</h4>
                      <p className="text-gray-600">Every call is automatically directed to the right place, whether it's the service bay, parts counter, sales floor, or the shop manager.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Check className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold">Seamless integration</h4>
                      <p className="text-gray-600">Plugs straight into your existing shop management and scheduling tools, so every call becomes a tracked, actionable record.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Automated Call Flow Visual */}
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <h3 className="text-xl font-bold text-center mb-8 text-purple-600">Automated Call Flow</h3>
                <div className="space-y-6 text-center">
                  <div>
                    <div className="w-20 h-20 bg-blue-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <PhoneIncoming className="w-10 h-10 text-white" />
                    </div>
                    <p className="font-medium">Incoming Call</p>
                    <p className="text-sm text-gray-600">A customer dials your shop. The AI answers warmly on the first ring</p>
                  </div>
                  <ArrowDown className="w-6 h-6 text-gray-400 mx-auto" />
                  <div>
                    <div className="w-20 h-20 bg-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <Zap className="w-10 h-10 text-white" />
                    </div>
                    <p className="font-medium">AI Logic</p>
                    <p className="text-sm text-gray-600">It listens, picks up on what the caller actually needs, and figures out the next step.</p>
                  </div>
                  <ArrowDown className="w-6 h-6 text-gray-400 mx-auto" />
                  <div>
                    <div className="w-20 h-20 bg-green-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                      <CalendarCheck className="w-10 h-10 text-white" />
                    </div>
                    <p className="font-medium">Outcome</p>
                    <p className="text-sm text-gray-600">A service appointment gets booked, a quote request is logged, or the call is handed off to the right team member.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Feature Showcase 1 ── */}
       

        {/* How Callacy Works */}
        <section className="py-20 bg-white text-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">How Callacy Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {howItWorks.map((step, index) => (
                <motion.div key={index} className="text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}>
                  <div className="w-16 h-16 rounded-full bg-red-500 text-white flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                    {step.id}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflows */}
        <section className="py-20 bg-white text-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">Built for Real Automotive Workflows</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {automotiveWorkflows.map((workflow, index) => (
                <div key={index} className="p-6 border border-gray-200 rounded-2xl hover:border-red-500 transition-colors">
                  <div className="w-2 h-2 bg-red-500 rounded-full mb-4"></div>
                  <p className="font-medium">{workflow}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section className="py-20 bg-white text-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Works With Your Existing Tools</h2>
            <p className="text-center text-gray-600 mb-12">Easy integration with the platforms your automotive business already uses.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((item, index) => (
                <div key={index} className="p-6 border border-gray-200 rounded-2xl flex items-center gap-4 hover:border-gray-400 transition-colors">
                  <div className="text-3xl">{item.logo}</div>
                  <span className="font-medium">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white text-black">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50"
                  >
                    <h3 className="font-medium pr-6">{faq.question}</h3>
                    {expandedFaq === index ? <ChevronUp /> : <ChevronDown />}
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-6 text-gray-600">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 bg-white text-black">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">Stop Missing Auto Service Calls</h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Every missed call is a lost service appointment. Let Callacy AI keep your bays full 24/7.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-black hover:bg-gray-800 text-white px-10 py-4 text-lg">
                Start Free Trial
              </Button>
            </a>
          </div>
        </section>

        <PublicFooter />
      </div>
    </>
  );
}