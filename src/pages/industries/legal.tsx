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
  Scale,
  Briefcase
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useParams } from "wouter";
import HowItWorksCards from "@/components/Industry/HowItWorksCards";

export default function LawFirm() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
  const { slug } = useParams();

  useSEO({
    title: "Virtual Receptionist for Law Firms in Australia | Callacy",
    description: "Every client call answered professionally and every inquiry logged automatically. Built for Australian law firms that cannot afford to miss a potential client.",
    canonical: "https://callacy.com/au/industries/law-firm",
  });

  const bottleneckCards = [
    {
      icon: Clock,
      title: "Potential clients calling after hours",
      description:
        "Someone searching for legal help at 9 PM will call the first firm that answers. If that's not you, it's your competitor. Callacy keeps your firm reachable at all hours without any after-hours staff."
    },
    {
      icon: Calendar,
      title: "Time lost on scheduling calls",
      description:
        "Booking a consultation shouldn't take three phone calls. Callacy handles the full scheduling process and adds the appointment to your calendar automatically."
    },
    {
      icon: Phone,
      title: "Prospects hanging up during hold times",
      description:
        "People looking for legal representation are not going to wait on hold. The moment a call goes unanswered or is routed to a queue, you're losing business."
    },
    {
      icon: FileText,
      title: "Staff spending the day on repeat questions",
      description:
        "Directions to the office, consultation fees, and which areas of law you cover. These questions deserve a quick answer, not your senior staff's attention."
    },
    {
      icon: User,
      title: "Intake bottlenecks slowing everything down",
      description:
        "New client qualification takes time when done manually. Callacy gathers key details upfront so your attorneys speak only with clients who are the right fit."
    },
    {
      icon: AlertTriangle,
      title: "Critical calls buried in a busy queue",
      description:
        "Not every call is routine. When a client has a time-sensitive legal matter, delays are not acceptable. Urgent calls get flagged and escalated right away."
    }
  ];

  const howItWorks = [
    {
      id: 1,
      icon: <PhoneCall className="w-7 h-7" />,
      title: "A Call Comes In",
      description:
        "Callacy answers instantly with a professional greeting. No hold, no voicemail.",
    },
    {
      id: 2,
      icon: <Scale className="w-7 h-7" />,
      title: "AI Understands the Intent",
      description:
        "It identifies whether the caller is a new prospect, existing client, or urgent matter using natural legal language.",
    },
    {
      id: 3,
      icon: <Briefcase className="w-7 h-7" />,
      title: "The Right Action Happens",
      description:
        "Consultation booked, lead captured in CRM, or call routed to the right attorney with full context.",
    },
  ];

  const lawFirmWorkflows = [
    "Initial consultation booking and rescheduling",
    "New client screening and intake",
    "Practice area and fee inquiries",
    "Directions, parking, and office information",
    "Existing client follow-up routing",
    "Document submission guidance",
    "After-hours message taking",
    "Urgent matter escalation"
  ];

  const integrations = [
    { name: "HubSpot", logo: "📊" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
    { name: "Cliniko", logo: "🏥" },
    { name: "Zocdoc", logo: "📋" }
  ];

  const faqs = [
    {
      question: "Does Callacy understand legal terminology?",
      answer:
        "Yes. Callacy is trained to handle real legal conversations, not just generic inquiries. It understands common legal terms, practice areas, and the types of questions clients typically ask before engaging a firm."
    },
    {
      question: "Can it qualify new clients before booking them in?",
      answer:
        "Absolutely. Callacy can ask the right screening questions upfront, such as the nature of the legal matter, urgency, and location — so your attorneys only take calls with genuinely suitable clients."
    },
    {
      question: "What happens if a call needs a real person?",
      answer:
        "Callacy knows when to hand it over. If a call requires attorney input or becomes too complex, it transfers the call or flags it for immediate follow-up, depending on your preferences."
    },
    {
      question: "How does Callacy handle confidential information?",
      answer:
        "All conversations are processed with strict data security standards. Callacy is built to handle sensitive legal information responsibly and in line with relevant compliance requirements."
    },
    {
      question: "Can we set different routing rules for different attorneys?",
      answer:
        "Yes. Routing is fully configurable. You decide which calls go to which team member, when live transfers happen, and how after-hours calls are handled."
    },
    {
      question: "How long does setup take?",
      answer:
        "Most firms are up and running within a few days. The onboarding process is straightforward, and your dedicated setup team walks you through every step."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "Round-the-Clock Answering",
      description:
        "Every Call is answered, day or night."
    },
    {
      icon: CalendarCheck,
      title: "Live Appointment Booking",
      description:
        "Consultations are scheduled directly in your system with no back-and-forth."
    },
    {
      icon: MessageSquare,
      title: "New Client Intake",
      description:
        "Key information collected before the Call even reaches your team."
    },
    {
      icon: Shield,
      title: "Smart Call Routing",
      description:
        "Callers are automatically connected to the right attorney or department."
    },
    {
      icon: PhoneIncoming,
      title: "Urgent Matter Escalation",
      description:
        "High-priority calls are identified and escalated without delay."
    },
    {
      icon: AlertCircle,
      title: "Secure by Design",
      description:
        "Built to handle confidential legal information responsibly."
    }
  ];

  return (
    <>
      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.13),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        
        {/* Top Hero Section */}
                {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/au" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/au/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Legal</li>
          </ol>
        </nav>

        <section className="py-16 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                Legal
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">
                AI Receptionist for <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Law Firms</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Running a law firm means every call counts. A missed call is not just an inconvenience — it is a client who has moved on. Callacy gives your firm a dedicated virtual receptionist that picks up every call, qualifies every lead, and keeps your schedule full without adding to your payroll.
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

        {/* Bottleneck Section */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="text-center mb-16">
              <p className=" text-sm font-medium mb-4">THE PROBLEM</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold  mb-8">
                Your Front Desk Cannot Do It All
              </h2>
              <p>Legal work demands focus. But when your staff is constantly fielding calls, transferring lines, and manually booking appointments, the real work suffers. These are the pressure points most law firms deal with every day:</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bottleneckCards.map((card, index) => {
                const gradients = ["from-rose-500 to-pink-600","from-violet-500 to-purple-600","from-orange-500 to-amber-600","from-blue-500 to-indigo-600","from-emerald-500 to-teal-600","from-red-500 to-rose-600"];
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

     

        {/* ── Feature Showcase 2 ── */}
       

        {/* ── Feature Showcase 3 ── */}
        

        {/* Feature 1 — Answer Calls Anytime */}
        <section className="bg-black dark:bg-transparent text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer legal calls any time of day" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">I think I need a lawyer. Something's just happened and I don't know where to start.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">I can set up a callback with our intake team. What's the best number and time to reach you?</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">ALWAYS ON</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Answer every call, day or night</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Most people looking for a lawyer don't call at 10 AM on a Tuesday. They call after dinner, on weekends, sometimes in the middle of the night when a situation has just gone sideways. Callacy is there every single time: professional, calm, and ready to help. Your firm never misses the call that turns into your next major case.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature 2 — Smart Intake */}
        <section className="bg-black dark:bg-transparent text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">SMART INTAKE</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stop taking notes.<br />Start getting cases.</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Callacy doesn't just answer. It works. It walks each caller through your intake process, asks the right qualifying questions for your practice areas, and logs every detail cleanly before your team ever picks up the phone. Whether you handle personal injury, criminal defence, family law, or estate matters, Callacy knows what to ask and how to ask it.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine legal intake calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">Can I ask what kind of legal matter you're reaching out about today?</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Got it. We can have someone from our team call you back within the hour. Does that work?</p>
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
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Accurate legal call records" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">I need to speak to someone today. My court date was just moved to tomorrow.</p>
                  </div>
                  <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Understood. I'm flagging this as urgent right now and will have your attorney notified immediately.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">ZERO GUESSWORK</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Every detail, captured exactly as it was said</h2>
                <p className="text-gray-400 text-lg leading-relaxed">No more decoding rushed voicemails or chasing down incomplete intake forms. Every call Callacy handles comes with a clean, accurate transcript: caller name, contact number, nature of the matter, urgency level, delivered directly to your team. You walk into every follow-up already knowing the full picture.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Business Needs */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">What Callacy Does for Your Firm</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessNeeds.map((need, index) => {
                const gradients = ["from-rose-500 to-pink-600","from-violet-500 to-purple-600","from-orange-500 to-amber-600","from-blue-500 to-indigo-600","from-emerald-500 to-teal-600","from-red-500 to-rose-600"];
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
                  <h3 className="text-lg font-semibold mb-2 text-black dark:text-white">{need.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{need.description}</p>
                </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* AI vs Traditional */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Callacy vs In-House Reception
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-500 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-green-700 mb-6">Callacy AI</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Around the clock availability</div>
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Pickup under one second</div>
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Handles any call volume</div>
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Same quality on every call</div>
                  <div className="flex items-center gap-3"><Check className="text-green-600" /> Fraction of a full-time hire</div>
                </div>
              </motion.div>

              <motion.div className="bg-red-50 dark:bg-red-900/20 border-2 border-red-300 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-red-700 mb-6">In-House Team</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Office hours only</div>
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Variable, often with hold time</div>
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Limited by staff numbers</div>
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Varies by staff and workload</div>
                  <div className="flex items-center gap-3"><AlertTriangle className="text-red-500" /> Full salary, super, and leave</div>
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
          Your AI Legal Agent
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          Your AI Receptionist Handles Every Call Professionally
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Natural Conversation Flow",
              body: "Clients speak freely without rigid menus or robotic prompts. Callacy understands legal context and responds the way a professional at your firm would.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Intelligent Routing",
              body: "Each call is automatically routed to the right attorney or team member based on the caller's needs.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Seamless Integration",
              body: "Callacy connects with your existing practice management software, so every call outcome is captured instantly with no manual entry needed.",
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
                desc: "A client calls your firm. Callacy picks up instantly and listens for intent.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Callacy listens, identifies the intent, and selects the right response path in real time.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "A consultation is booked, a message is logged, or the call is transferred to the right person.",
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
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">How Callacy Works</h2>
           <HowItWorksCards items={howItWorks}/>
          </div>
        </section>

        {/* Workflows */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16">Handles the Full Range of Legal Inquiries</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {lawFirmWorkflows.map((workflow, index) => (
                <div key={index} className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-red-500 transition-colors">
                  <div className="w-2 h-2 bg-red-50 dark:bg-red-900/20 rounded-full mb-4"></div>
                  <p className="font-medium">{workflow}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Connects With the Tools You Already Use</h2>
            <p className="text-center text-gray-600 dark:text-gray-300 mb-12">Easy integration with the platforms your law firm already relies on.</p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrations.map((item, index) => (
                <div key={index} className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl flex items-center gap-4 hover:border-gray-400 transition-colors">
                  <div className="text-3xl">{item.logo}</div>
                  <span className="font-medium">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 dark:bg-transparent"
                  >
                    <h3 className="font-medium pr-6">{faq.question}</h3>
                    {expandedFaq === index ? <ChevronUp /> : <ChevronDown />}
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-6 text-gray-600 dark:text-gray-300">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">Your Firm Deserves Better Than a Missed Call</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
              Every unanswered call is a person who needed legal help and didn't get it from you. Let Callacy handle the phones so your attorneys can focus on what they do best.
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