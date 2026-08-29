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
  Brain
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import { useParams } from "wouter";
import HowItWorksCards from "@/components/Industry/HowItWorksCards";
export default function NewLanding() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);
const { slug } = useParams();
  useSEO({
    title: "Virtual Receptionist for Hospitality & Travel in Australia | Callacy",
    description: "Bookings made, guest inquiries answered and follow-ups sent automatically. A virtual receptionist built for Australian hotels and travel businesses, 24/7.",
    canonical: "https://callacy.com/au/industries/hospital-travel",
  });
 const formattedSlug = slug
  ?.split("-")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");
 const bottleneckCards = [
  {
    icon: Clock,
    title: "Patient and traveler calls going unanswered after hours",
    description:
      "A patient with an urgent query at 10 PM, or a traveler trying to confirm their itinerary before a morning departure, will move on to whoever picks up first. Your virtual receptionist for hospital and travel stays on duty when your staff cannot."
  },
  {
    icon: Calendar,
    title: "Appointments lost to back-and-forth scheduling",
    description:
      "Booking a consultation or a travel package should not take multiple calls. Callacy handles the entire scheduling conversation and locks appointments directly into your calendar without a single manual step."
  },
  {
    icon: Phone,
    title: "Callers dropping off during hold times",
    description:
      "Whether someone is calling to book a hospital admission slot or a group travel package, they are not prepared to wait. An unanswered or delayed call is a lost relationship before it even starts."
  },
  {
    icon: FileText,
    title: "Staff fielding the same questions on repeat",
    description:
      "Ward visiting hours, travel visa requirements, consultation fees, and clinic locations deserve fast answers, not the attention of your senior team. Your answering service for hospital and travel handles these automatically."
  },
  {
    icon: User,
    title: "Intake processes slowing down new client onboarding",
    description:
      "Gathering patient history before admission or collecting travel preferences before a discovery call takes time when done manually. Callacy gathers all key details upfront, so your team walks into every interaction fully prepared."
  },
  {
    icon: AlertTriangle,
    title: "Urgent calls getting buried in a general queue",
    description:
      "A time-sensitive medical matter or a travel emergency cannot wait in a queue. Callacy identifies urgency instantly and escalates priority calls to the right person without delay."
  }
];
const howItWorks = [
  {
    id: 1,
    icon: <PhoneCall className="w-7 h-7" />,
    title: "A Call Comes In",
    description:
      "Callacy answers instantly with a professional greeting tailored to your hospital or travel brand. No hold. No voicemail.",
  },
  {
    id: 2,
    icon: <Brain className="w-7 h-7" />,
    title: "AI Understands the Intent",
    description:
      "It recognizes whether the caller is a new enquiry, a returning patient or client, or an urgent matter and responds accordingly.",
  },
  {
    id: 3,
    icon: <CalendarCheck className="w-7 h-7" />,
    title: "The Right Action Happens",
    description:
      "Consultation booked, lead captured in your CRM, or the call transferred to the right person with full context ready to go.",
  },
];

 const healthcareWorkflows = [
  "Initial consultation booking and rescheduling",
  "Travel package inquiries and itinerary questions",
  "New patient screening and intake",
  "Group travel coordination and quote requests",
  "Ward visiting hours and hospital location directions",
  "Visa, documentation, and travel advisory queries",
  "Existing client follow-up routing",
  "Treatment fee and travel package pricing inquiries",
  "After-hours message capture",
  "Travel emergency and medical escalation handling",
  "Document submission guidance",
  "Referral and specialist routing",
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
    question: "Does Callacy understand medical and travel terminology?",
    answer:
      "Yes. Callacy is trained on real-world hospital and travel conversations, not just generic scripts. It handles clinical terminology, common patient queries, destination-specific travel questions, and the kinds of inquiries your front desk fields every single day."
  },
  {
    question: "Can it qualify new patients and travelers before booking them in?",
    answer:
      "Absolutely. Callacy gathers the information your team needs before a consultation or discovery call. For hospitals, this means medical history basics and the nature of the presenting concern. For travel clients, it captures destination interests, group size, travel dates, and budget range."
  },
  {
    question: "What happens if a call needs a real person?",
    answer:
      "Callacy recognizes when a situation requires a human and transfers the call immediately. The receiving team member gets a full summary of the conversation, so nothing needs to be repeated by the caller."
  },
  {
    question: "How does Callacy handle confidential patient and traveler information?",
    answer:
      "Callacy is built with data security at its core. Patient information is handled in line with healthcare privacy requirements, and traveler data is stored and transmitted responsibly. Sensitive details never leave the system without appropriate controls in place."
  },
  {
    question: "Can routing rules be set differently for different departments or consultants?",
    answer:
      "Yes. You have full control over how calls are routed. Different rules can be configured for each ward, department, travel specialist, or team member based on their availability, role, and the nature of incoming inquiries."
  },
  {
    question: "How long does setup take?",
    answer:
      "Most hospital and travel businesses are up and running within a few business days. Callacy's onboarding team configures the system around your specific workflows, so it feels like a natural extension of your front desk from day one."
  }
];

 const businessNeeds = [
  {
    icon: Clock,
    title: "Round-the-Clock Answering",
    description:
      "Every call is picked up the moment it comes in, day or night, with no voicemail and no hold queue."
  },
  {
    icon: CalendarCheck,
    title: "Live Appointment Booking",
    description:
      "Consultations and travel planning sessions are scheduled directly into your calendar with zero back-and-forth."
  },
  {
    icon: MessageSquare,
    title: "New Client Intake",
    description:
      "Patient details and traveler preferences are collected before the call reaches your team, so no one has to start from scratch."
  },
  {
    icon: Shield,
    title: "Secure by Design",
    description:
      "Built to handle sensitive patient information and travel documentation with the discretion and security they require."
  },
  {
    icon: PhoneIncoming,
    title: "Urgent Matter Escalation",
    description:
      "Medical emergencies and time-sensitive travel disruptions are flagged and escalated without a moment's delay."
  },
  {
    icon: AlertCircle,
    title: "Smart Call Routing",
    description:
      "Callers are automatically directed to the right department or consultant based on the nature of their enquiry."
  }
];

  return (
    <>

      <PublicHeader />
        <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">
        
        {/* Top Hero Section */}
                {/* Breadcrumb */}
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/au" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/au/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Hospital & Travel</li>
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
                Hospital & Travel
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">
                AI Receptionist for <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Hospital & Travel</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Patients need answers at midnight. Travelers call the moment a flight changes. Callacy makes sure someone always picks up, books the appointment, and keeps your business moving without adding a single person to your payroll.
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

        {/* Hero Section with Bottleneck */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className=" text-sm font-medium mb-4">THE PROBLEM</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-8">
               Your Front Desk Cannot Handle It All
              </h1>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
               Whether you run a busy hospital ward or a travel consultancy, your reception team carries an overwhelming load every single day. These are the pressure points holding your operations back.
              </p>
            </motion.div>

            {/* Problem Cards Grid */}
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
              
          {/* Feature 1 — Answer Calls Anytime */}
          <section className="bg-black dark:bg-transparent text-white py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                  <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer guest calls any time of day" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                  <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                    <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">G</span>Guest</p>
                      <p className="text-white text-sm font-medium">Do you have a table for four this Saturday night, around 7?</p>
                    </div>
                    <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                      <p className="text-gray-900 dark:text-white text-sm">We do, 7 PM for four on Saturday is available. I've booked it in and a confirmation text is on its way.</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">ALWAYS ON</p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Answer every guest, day or night</h2>
                  <p className="text-gray-400 text-lg leading-relaxed">Guests call during service, late at night, and from other time zones, exactly when your team is flat out or off the clock. Callacy answers every call: taking reservations, confirming bookings, and handling questions about hours, location, and availability. No guest hits a ring-out, and your floor and front-of-house staff stay focused on the people in front of them.</p>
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
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stop taking notes.<br />Start filling tables and rooms.</h2>
                  <p className="text-gray-400 text-lg leading-relaxed">Callacy doesn't just answer, it works. It captures every detail a booking needs, party size, date and time, room type, special requests, and drops it straight into your reservation or booking system. Dinner reservations, room enquiries, event bookings, the AI knows what to ask and confirms it cleanly before your team ever steps in.</p>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                  <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine guest enquiries" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                  <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                    <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">G</span>Guest</p>
                      <p className="text-white text-sm font-medium">Can I move my Friday booking to Saturday and add two more people?</p>
                    </div>
                    <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                      <p className="text-gray-900 dark:text-white text-sm">Done, your booking is now Saturday for six. You'll get an updated confirmation shortly.</p>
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
                  <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Accurate guest call records" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                  <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                    <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">G</span>Guest</p>
                      <p className="text-white text-sm font-medium">We have a severe nut allergy at our table and need the kitchen to know before we arrive.</p>
                    </div>
                    <div className="bg-white dark:bg-white/[0.06] rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                      <p className="text-gray-900 dark:text-white text-sm">Understood, that's important. I'm flagging a severe nut allergy on your booking and notifying the kitchen so they're prepared before you arrive.</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">ZERO GUESSWORK</p>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Every detail, captured exactly as it was said</h2>
                  <p className="text-gray-400 text-lg leading-relaxed">No more decoding rushed voicemails or scribbled booking slips. Every call Callacy handles comes with a clean, accurate record: guest name, contact number, party details, special requests, and anything urgent, delivered straight to your team. Your floor and front-desk staff start every shift already knowing the full picture.</p>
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Answering Service Should Be</h2>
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
         <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 bg-clip-text text-transparent">Callacy vs. In-House Reception</span>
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
                  <h3 className="text-2xl font-bold text-green-700">
                  <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">Callacy AI</span>
                </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Around the clock availability</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Pickup under one second</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Unlimited capacity, no drop-off</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Same quality on every call</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">A fraction of a full-time hire</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Trained on medical and travel terminology</span>
                  </div>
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
                  <h3 className="text-2xl font-bold text-red-700">
                  <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">In-House Team</span>
                </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Office hours only</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Variable, often with hold time</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Limited by staff numbers</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Varies by staff and workload</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Full salary, super, and leave</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Varies by individual</span>
                  </div>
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
          Your AI Hospitality & Travel Agent
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          Your AI Receptionist Handles Every Call Professionally
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Natural Conversation Flow",
              body: "Patients and travelers speak naturally and the AI understands context, clinical terminology, and travel language without scripts or robotic prompts.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Intelligent Routing",
              body: "New enquiries go to the right consultant, existing clients reach their account manager, and urgent matters get escalated — all routed automatically based on intent.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Seamless Integration",
              body: "Connects directly with your existing CRM, calendar, and practice management tools so every call outcome is captured instantly with no manual data entry required.",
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
                desc: "A patient or traveler calls your business. Callacy picks up instantly and listens.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Callacy understands the intent and decides the right action using natural conversational language.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "An appointment is booked, a lead is captured in your CRM, or the call is routed to the correct team with full context attached.",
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Three Steps. Zero Missed Calls.</h2>
            </motion.div>

            <HowItWorksCards items={howItWorks}/>
          </div>
        </section>

        {/* Built for Hospital & Travel Workflows */}
        <section className="py-20 bg-white dark:bg-transparent text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Handles the Full Range of Hospital & Travel Inquiries</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {healthcareWorkflows.map((workflow, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-gray-600 transition-colors"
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
                Connects With the Tools You Already Use
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Callacy integrates directly with the platforms your hospital or travel business runs on.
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
                  className="p-6 border border-gray-200 dark:border-gray-700 rounded-2xl hover:border-gray-600 transition-colors flex items-center gap-4"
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
                  className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-100 dark:bg-transparent transition-colors"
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
                Your Hospital or Travel Business Deserves Better Than a Missed Call
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Every unanswered call is a patient or traveler who moved on. Let Callacy handle the phones, so your team can focus on delivering the care and experiences that matter.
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
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span>HIPAA Ready</span>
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
      </div>
    </>
  );
}