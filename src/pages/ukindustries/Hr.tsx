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
  Zap,
  CalendarCheck,
  MessageSquare,
  AlertCircle,
  PhoneIncoming,
  PhoneCallIcon,
  Brain,
  BookOpen,
  UserCheck,
} from "lucide-react";
import { useState } from "react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";
import HowItWorksCards from "@/components/Industry/HowItWorksCards";

export default function HrRecruitmentPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Receptionist for HR and Recruitment Agencies | Callacy",
    description:
      "Callacy answers every candidate, client, and contractor call 24/7, qualifies it, and books the next step. Built for UK recruitment and HR agencies.",
    canonical: "https://callacy.com/uk/industries/recruitment-hr",
  });

  const bottleneckCards = [
    {
      icon: User,
      title: "Strong candidates call once and move on",
      description:
        "A skilled candidate who has seen your job board listing and calls to register is not going to try again tomorrow. If they reach voicemail, they are registered with your competitor before your consultant even sees the missed call notification.",
    },
    {
      icon: Phone,
      title: "Client calls during busy periods go to hold",
      description:
        "A hiring manager who cannot reach your agency quickly will not stay loyal out of habit. If they spend more than a few seconds on hold, they are calling another supplier. Callacy means that moment never happens.",
    },
    {
      icon: Clock,
      title: "Consultant time disappears into admin calls",
      description:
        "Confirming interview times, checking contractor availability, answering role enquiries. These calls matter but they do not need your best consultants to handle them. That time belongs in front of clients and senior candidates.",
    },
    {
      icon: Calendar,
      title: "Out-of-hours enquiries pile up unactioned",
      description:
        "Candidates job hunt in the evenings and over weekends. By the time your office opens on Monday, the best ones have already spoken to three other agencies. Callacy captures and qualifies every out-of-hours enquiry so your team starts the day with warm leads, not cold voicemails.",
    },
    {
      icon: AlertTriangle,
      title: "Temporary and contract desks need instant response",
      description:
        "A contractor who cannot make a shift or a client who needs cover by tomorrow morning cannot wait. These situations need an immediate response and Callacy provides exactly that, around the clock.",
    },
    {
      icon: FileText,
      title: "Repeat enquiries slow the whole team down",
      description:
        "Is this vacancy still open? What sectors do you cover? How does the registration process work? These questions come through from candidates and clients every single day. Callacy handles all of them automatically so your consultants are never pulled off more important calls.",
    },
  ];

  const howItWorks = [
    {
      icon: <PhoneCallIcon className="w-6 h-6" />,
      id: 1,
      title: "It answers every incoming call",
      description:
        "Every call is picked up on the first ring with a warm, professional greeting. No hold time, no voicemail, no candidate left thinking your agency is too busy to care.",
    },
    {
      icon: <Brain className="w-6 h-6" />,
      id: 2,
      title: "It understands and responds intelligently",
      description:
        "Callacy identifies what the caller needs, whether that is a new registration, a client vacancy brief, a contractor query, or an urgent same-day cover request, and responds in clear, natural English.",
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      id: 3,
      title: "It books, routes, or captures instantly",
      description:
        "Interview confirmed in your consultant's diary. Vacancy details logged and passed to your team with full context. Or call escalated to the right person immediately. All handled before the caller ends the call.",
    },
  ];

  const recruitmentWorkflows = [
    "New candidate registrations",
    "Client vacancy briefing calls",
    "Interview booking and confirmation",
    "Contractor shift and availability calls",
    "Emergency and same-day cover requests",
    "Role and sector availability queries",
    "CV and application follow-up calls",
    "Right-to-work and compliance queries",
    "Reference and background check coordination",
    "Payroll and timesheet support calls",
    "Executive search and retained assignment calls",
    "Out-of-hours and weekend candidate enquiries",
  ];

  const integrations = [
    { name: "Bullhorn", logo: "📊" },
    { name: "Vincere", logo: "🧩" },
    { name: "JobAdder", logo: "📋" },
    { name: "Salesforce", logo: "☁️" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" },
  ];

  const faqs = [
    {
      question: "Can Callacy capture candidate details and pass them to the right consultant?",
      answer:
        "Yes. Callacy qualifies every candidate call from the outset, capturing their name, sector, availability, and the type of role they are looking for, then passes a clean summary to the relevant consultant. No candidate detail gets lost between the call and the callback.",
    },
    {
      question: "How does Callacy handle emergency staffing calls from clients?",
      answer:
        "When a client calls with a same-day requirement or reports that a placed candidate has not arrived, Callacy flags it as urgent immediately and puts the call through to the right consultant without delay. Emergency cover situations are never left in a queue.",
    },
    {
      question: "Can Callacy manage calls across multiple sector desks simultaneously?",
      answer:
        "Yes. Callacy routes calls based on the structure your agency sets. Whether you run separate permanent, contract, and temporary desks or divide by sector such as healthcare, logistics, or finance, every call reaches the right team automatically regardless of how many calls are coming in at once.",
    },
    {
      question: "What happens when a candidate calls about a role that has already been filled?",
      answer:
        "Callacy is configured with your live vacancies and can handle these conversations professionally without a consultant needing to step in. It captures the candidate's details, notes their areas of interest, and ensures they are followed up when a suitable role comes available.",
    },
    {
      question: "How is candidate and client data protected under UK GDPR?",
      answer:
        "All call records, candidate profiles, and client information are stored with enterprise-grade encryption and processed in full compliance with UK data protection legislation, including the obligations specific to recruitment agencies that process personal data on behalf of hiring organisations.",
    },
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "Round-the-Clock Call Answering",
      description:
        "Candidates, clients, and contractors always reach a professional response at any hour. No voicemail, no missed registration, no placement lost to a slower response.",
    },
    {
      icon: CalendarCheck,
      title: "Interview and Appointment Scheduling",
      description:
        "Callacy books candidate interviews, client briefings, and consultant callbacks directly into your diary without any manual coordination from your team.",
    },
    {
      icon: UserCheck,
      title: "Caller Qualification",
      description:
        "Before your consultant picks up the phone, Callacy has already captured whether the caller is a candidate or client, their sector, the role they are calling about, and their urgency level.",
    },
    {
      icon: AlertCircle,
      title: "Urgent Cover and Placement Escalation",
      description:
        "Same-day cover requests and emergency vacancy calls are identified immediately and routed to the right consultant. No time-critical placement waits in a queue.",
    },
    {
      icon: PhoneIncoming,
      title: "No Hold Times",
      description:
        "Every call is answered the moment it comes in. No candidate rings off and no client calls a competing agency while waiting on hold.",
    },
    {
      icon: Shield,
      title: "GDPR-Compliant Data Handling",
      description:
        "All candidate information, client records, and call data are stored and processed in full compliance with UK data protection law and the specific obligations that apply to recruitment agencies.",
    },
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
            <li className="text-black dark:text-white">HR and Recruitment</li>
          </ol>
        </nav>

        {/* Top Hero Section */}
        <section className="relative py-5">
          <div className="pointer-events-none absolute inset-0" />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            ><div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
              HR and Recruitment
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">AI Receptionist for
                <span className="bg-gradient-to-r from-red-600 to-red-600 bg-clip-text text-transparent"> HR and Recruitment Agencies</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                The best candidates have options and the best clients have expectations. When a call goes unanswered at your agency, both move on fast. Callacy makes sure every call is picked up, every enquiry is handled properly, and your consultants stay focused on the work that actually fills roles.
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
                  <span className="font-medium">24/7 Call Cover</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-6 h-6 text-yellow-500" />
                  <span className="font-medium">Live in Under 48 Hours</span>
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
                Your Agency Is Losing Candidates and Clients to Agencies That Simply Pick Up the Phone
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Recruitment is a people business and the phone is still how most of the important conversations start. When your lines cannot keep up, here is what it costs you.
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

        {/* Feature Showcase 1 — Always Available */}
        <section className="bg-black text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Always available for recruitment agency calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">I'm a nurse looking for community health roles in the South East.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Great, we cover that area. Can I take your name? I'll have one of our healthcare consultants call you back this morning.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Always Available. Always Professional.</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Candidates form their first impression of your agency in the first few seconds of their first call. A professional, attentive response builds confidence straight away. A voicemail box does the opposite. Just as <Link href="/uk/industries/legal" className="text-red-400 underline underline-offset-2 hover:text-red-300">law firms</Link> trust Callacy to handle sensitive client calls with the right level of care, recruitment agencies rely on it to make sure every caller, whether they are a newly redundant professional, a contractor between placements, or a hiring manager with a new brief, is greeted with the kind of response that makes them want to work with your agency and not anyone else.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 2 — Stop Losing Time */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stop Your Best Consultants Getting Buried in Calls That Do Not Need Them</h2>
                <p className="text-gray-400 text-lg leading-relaxed">A senior consultant spending twenty minutes a day answering availability queries and confirming interview times is losing significant billing capacity over the course of a year. The same principle that helps <Link href="/uk/industries/education" className="text-red-400 underline underline-offset-2 hover:text-red-300">schools and universities</Link> keep their admin teams free for the people in front of them applies directly here. Callacy takes ownership of the routine call load completely so your consultants can give their full attention to the relationships and negotiations that generate revenue. Configure it once with your sectors, live roles, and preferred call flow. It handles everything from there.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Stop losing time on routine calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">I'm looking for temporary admin work in Manchester starting next week.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">We have consultants covering that area. Can I take your details and get someone to call you back today to discuss what's available?</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 3 — Message Summaries */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/transcription-accuracy.webp" alt="Message summaries that actually make sense" className="w-full h-72 object-cover rounded-2xl opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">C</span>Caller</p>
                    <p className="text-white text-sm font-medium">The candidate you placed with us hasn't shown up today and we need someone urgently.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">I'm on it. I'll flag this as urgent right now and get one of our consultants to call you back within minutes.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Call Summaries That Actually Make Sense</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Your consultants should not have to decode a string of incomplete messages to work out who needs a callback, what they wanted, and how quickly it needs to happen. Callacy records every relevant detail from each call, the caller's name, whether they are a candidate or a client, the sector and role involved, and the level of urgency. A clear, structured summary arrives with your team alongside the full recording so every conversation starts with context already in place, whether the call came in at 9am or long after the office closed.</p>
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
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-widest">BUILT FOR AGENCIES LIKE YOURS</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Recruitment Agency Needs to Handle Every Call Properly</h2>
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
                    "Around the clock including evenings, weekends, and bank holidays",
                    "Connects within a fraction of a second, no queue",
                    "Manages unlimited simultaneous calls without dropping one",
                    "No absence, no handover gaps, consistent every time",
                    "Considerably lower than a full-time agency receptionist",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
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
                    "Office hours only, voicemail outside contracted times",
                    "Callers hold or ring off during busy periods",
                    "Restricted by how many reception staff are available",
                    "Staff illness and turnover creates unreliable coverage",
                    "Salary, on-costs, training, and management overhead",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <span className="text-red-600 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Best Consultant + Flowchart */}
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
                  Your AI Receptionist Handles Recruitment Calls Like Your Most Productive Consultant
                </h2>

                <div className="space-y-8">
                  {[
                    {
                      title: "Natural Conversation Flow",
                      body: "Callacy understands the language of UK recruitment and responds in a way that feels natural to both candidates and hiring managers. It covers the full range of recruitment terminology across permanent, contract, temporary, and executive search, so every caller feels they have reached someone who knows their industry.",
                      color: "text-blue-600 dark:text-blue-300",
                      bg: "bg-blue-600 dark:bg-blue-500/15",
                      border: "dark:border-blue-500/30",
                      icon: "text-white dark:text-blue-300",
                      glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
                    },
                    {
                      title: "Intelligent Call Routing",
                      body: "New candidate registrations reach the relevant sector desk. Client calls go to your business development team. Contractor and compliance queries reach the right support function. Every call goes exactly where it should without any manual involvement.",
                      color: "text-purple-600 dark:text-purple-300",
                      bg: "bg-purple-600 dark:bg-purple-500/15",
                      border: "dark:border-purple-500/30",
                      icon: "text-white dark:text-purple-300",
                      glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
                    },
                    {
                      title: "Integrates With Your Existing Systems",
                      body: "Callacy works directly alongside the ATS, CRM, and scheduling tools your agency already relies on, whether that is Bullhorn, Vincere, or another platform. No migration required and no new tools for your consultants to get to grips with.",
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
                        desc: "A jobseeker, hiring manager, or contractor dials your agency line.",
                      },
                      {
                        icon: Zap,
                        iconBg: "bg-background text-purple-600",
                        label: "AI Logic",
                        desc: "Callacy determines the purpose of the call and selects the right action.",
                      },
                      {
                        icon: CalendarCheck,
                        iconBg: "bg-background text-green-600",
                        label: "Outcome",
                        desc: "Interview confirmed, vacancy captured, or call routed to the right consultant.",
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">How Callacy Works</h2>
            </motion.div>

            <HowItWorksCards items={howItWorks} />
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
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Every Call a Recruitment Agency Handles</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recruitmentWorkflows.map((workflow, index) => (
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
                Works With the Tools Your Agency Already Uses
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Callacy connects directly with your ATS, CRM, and calendar tools. No new platforms to implement and no changes to how your consultants currently work.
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
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">NEVER MISS A PLACEMENT</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Every Missed Call Is a Placement Your Competitor Just Made
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                The best candidates and the best clients go to the agencies that respond first. Give your recruitment firm a front desk that never misses a call, never loses a lead, and always represents your agency the way your best consultant would.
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
                  <span>ICO Registered</span>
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
