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
    title: "AI Receptionist for Financial Services | Callacy",
    description: "Every client and prospective investor enquiry answered, qualified, and routed to the right adviser automatically, 24/7.",
    canonical: "https://callacy.com/uk/industries/financial-services",
  });
  const formattedSlug = slug
    ?.split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const bottleneckCards = [
    {
      icon: Clock,
      title: "After-hours enquiries go unanswered",
      description: "Clients review their finances in the evenings. They check their pension after the kids are in bed. They call about an inheritance on a Sunday morning. When your office is closed and your phones go to voicemail, that conversation happens with a competitor instead."
    },
    {
      icon: Calendar,
      title: "Advisers spend billable time booking their own calls",
      description: "A financial adviser arranging their own consultation schedule over the phone is an expensive use of expertise. Callacy handles all scheduling directly, freeing your team to focus entirely on the clients in front of them."
    },
    {
      icon: Phone,
      title: "High-intent callers hit hold and move on",
      description: "A client ready to discuss a pension transfer or a significant investment does not wait on hold. Within seconds of hitting a queue, they are dialling the next firm. Callacy answers before that thought even forms."
    },
    {
      icon: FileText,
      title: "Routine questions drain the wrong people",
      description: "What is your minimum investment threshold? Do you charge a flat fee or percentage? Are you whole of the market? These questions come through constantly. Callacy answers all of them so your regulated advisers are only pulled in when their expertise is genuinely needed."
    },
    {
      icon: User,
      title: "Market events create call surges your team cannot absorb",
      description: "A rate change, a Budget announcement, or a volatile market session sends call volumes through the roof. Callacy scales to handle any volume without a single enquiry being dropped."
    },
    {
      icon: AlertTriangle,
      title: "Time-sensitive clients are not being reached fast enough",
      description: "A client whose fixed-rate bond is maturing, whose tax year deadline is approaching, or who has just received a large settlement needs a prompt response. Callacy spots the urgency and routes those calls immediately."
    }
  ];

  const howItWorks = [
  {
    id: 1,
    icon: <PhoneIncoming className="w-7 h-7" strokeWidth={1.8} />,
    title: "It Answers Every Incoming Call",
    description:
      "Every call is picked up on the first ring with a professional, composed greeting. No hold time, no voicemail, no client left wondering if anyone is managing their account."
  },
  {
    id: 2,
    icon: <MessageSquare className="w-7 h-7" strokeWidth={1.8} />,
    title: "It Understands and Responds Intelligently",
    description:
      "Callacy identifies what the caller needs, whether that is a new enquiry, an existing client review, or a time-sensitive financial matter, and responds in clear, measured English appropriate to the situation."
  },
  {
    id: 3,
    icon: <CalendarCheck className="w-7 h-7" strokeWidth={1.8} />,
    title: "It Books, Routes, or Captures Instantly",
    description:
      "Consultation added to the right adviser's diary. Enquiry details logged and passed to your team. Or call escalated to the right person immediately. Everything handled before the caller hangs up."
  }
];

  const educationWorkflows = [
    "New client and investment enquiries",
    "Financial planning consultation bookings",
    "ISA, SIPP, and pension enquiries",
    "Inheritance tax and estate planning calls",
    "Mortgage and protection product queries",
    "Portfolio review and adviser callback scheduling",
    "Fee, charges, and service level questions",
    "Existing client account and policy queries",
    "Urgent matter and time-sensitive escalation",
    "Compliance and regulatory information requests",
    "Referral partner and introducer calls",
    "Out-of-hours and weekend enquiry cover"
  ];

  const integrations = [
    { name: "Salesforce", logo: "💼" },
    { name: "HubSpot", logo: "📊" },
    { name: "Intelliflo", logo: "📈" },
    { name: "Xplan", logo: "🗂️" },
    { name: "Google Calendar", logo: "📅" },
    { name: "Zapier", logo: "⚡" }
  ];

  const faqs = [
    {
      question: "Can Callacy book consultations directly into our CRM?",
      answer: "Yes. Callacy integrates with Intelliflo, Salesforce, HubSpot, and other leading platforms used by UK financial services firms to schedule consultations, portfolio reviews, and adviser callbacks directly into your existing diary. No manual input needed from your team."
    },
    {
      question: "How does Callacy handle high-priority callers?",
      answer: "When a caller signals urgency, such as a maturing bond, an approaching tax deadline, or a significant life event like receiving an inheritance, Callacy flags the call immediately and routes it to the right adviser. High-intent and time-sensitive callers never sit in a queue."
    },
    {
      question: "Is client data kept secure?",
      answer: "Yes. All caller information, call recordings, and enquiry summaries are stored with enterprise-grade encryption and processed in full compliance with UK GDPR. Callacy is built to meet the data security standards expected of FCA-regulated businesses."
    },
    {
      question: "What happens to calls received after office hours?",
      answer: "Callacy has no closing time. Every out-of-hours call receives the same professional response as one taken at midday on a Wednesday. Full enquiry details are captured, summarised, and ready for your advisers when the office opens."
    },
    {
      question: "Can calls be routed to specific advisers or teams?",
      answer: "Yes. Callacy routes calls according to the rules your firm sets, by service area, client type, named adviser, or seniority level. New business enquiries, existing client calls, and complex regulated matters each reach exactly the right person without any manual transfers."
    }
  ];

  const businessNeeds = [
    {
      icon: Clock,
      title: "24/7 Call Answering",
      description: "Every client, prospect, and referral partner always reaches a professional response. No answerphone, no missed opportunity, no matter the time."
    },
    {
      icon: CalendarCheck,
      title: "Consultation and Review Scheduling",
      description: "Callacy books financial planning sessions, portfolio reviews, and adviser callbacks directly into your diary with no manual coordination required."
    },
    {
      icon: MessageSquare,
      title: "Enquiry Qualification",
      description: "Captures the nature of the financial matter, the client's goals, their approximate asset base, and their timeline before your adviser picks up the phone."
    },
    {
      icon: Shield,
      title: "Urgent Caller Escalation",
      description: "Time-sensitive clients are identified and routed to the right adviser straight away. No urgent matter sits in a queue."
    },
    {
      icon: PhoneIncoming,
      title: "Zero Hold Times",
      description: "Every call is answered the moment it comes in. No client waits on hold and no prospect moves to a competing firm while sitting in a queue."
    },
    {
      icon: AlertCircle,
      title: "GDPR-Compliant Data Handling",
      description: "All client details, call recordings, and financial enquiry notes are stored and processed in full compliance with UK data protection law."
    }
  ];

  return (
    <>

      <PublicHeader />
      <div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">
  <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 mt-2" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 dark:text-gray-400">
            <li><a href="/uk" className="hover:text-red-600 transition-colors">Home</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li><a href="/uk/industries" className="hover:text-red-600 transition-colors">Industries</a></li>
            <li className="text-gray-400 dark:text-gray-600">›</li>
            <li className="text-black dark:text-white">Financial Services</li>
          </ol>
        </nav>
        {/* Top Hero Section */}
        <section className="relative py-16">
          <div className="pointer-events-none absolute inset-0"  />
          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            > <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-6">
                <Phone className="w-3.5 h-3.5" />
                Financial Services
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-black dark:text-white mb-6">AI Receptionist for{" "}
                <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">  Financial Services</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Your clients are making decisions about their money, their retirement, and their financial future. When they call and reach voicemail, they do not wait. Callacy answers every call, qualifies every enquiry, and connects the right caller to the right adviser before the moment passes.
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
                  <span className="font-medium">FCA Aware</span>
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
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <p className="text-red-500 text-sm font-medium mb-4">THE BOTTLENECK</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold  mb-8">
                Your Phone Lines Are Losing You Clients You Already Paid to Attract
              </h1>
              <p>Financial clients move quickly when they are motivated and slowly when they are not. If your phones are not keeping up, here is exactly where the business is walking out the door:</p>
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
                <img src="/USIndustriesFeatures/answer-calls-anytime.webp" alt="Answer every financial services call day or night" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">I have just retired and want to talk to someone about my pension pot.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Of course. Can I take your name? I will book you in with one of our advisers at a time that suits you.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-widest mb-2">Always available for financial services calls</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Always Available. Always Professional.</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Financial clients are not calling for a chat. They are calling because something in their financial life needs attention, and they want to feel confident that the firm they chose is ready for them. Callacy makes sure that confidence is never shaken. Every call is answered with the kind of composed, knowledgeable tone that reflects well on your firm, whether your advisers are in client meetings, at a compliance review, or away for the bank holiday. As a call handling solution trusted across professional services, from <Link href='/uk/industries/legal' className='text-primary'>law firms </Link>to financial advisory practices, Callacy keeps your firm reachable and your reputation intact around the clock.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature Showcase 2 */}
        <section className="bg-black text-white py-20 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-widest mb-2">Stop losing time on routine calls</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Stop Your Advisers Fielding Calls That Should Never Reach Them</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Your advisers are at their most valuable when they are giving advice, not answering phones. Much like <Link href='/uk/industries/education' className='text-primary'>schools and universities</Link> that use Callacy to keep admin teams free for the people in front of them, financial firms benefit from the same principle: routine calls are handled automatically, your team involved only when it counts. Configure it once with your service offering, fee structure, and call handling preferences. It runs from there with no ongoing input needed from your team.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative rounded-2xl overflow-hidden">
                <img src="/USIndustriesFeatures/automate-routine-calls.webp" alt="Automate routine financial services phone calls" className="w-full h-72 object-cover rounded-2xl opacity-70" />
                <div className="absolute inset-0 flex flex-col justify-center gap-4 p-6 pt-10">
                  <div className="bg-gray-900/90 rounded-xl p-4 max-w-xs">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">I want to know more about your ISA options for this tax year.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">Happy to help with that. Shall I book a call with one of our advisers, or would you like me to send across some information first?</p>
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
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-gray-300 text-xs">P</span>Caller</p>
                    <p className="text-white text-sm font-medium">My mother has just passed and I need advice on managing the estate. It is quite urgent.</p>
                  </div>
                  <div className="bg-white dark:bg-black rounded-xl p-4 max-w-xs self-end shadow-xl border-b-4 border-red-500">
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-red-600 flex items-center justify-center text-white text-xs">C</span>Callacy AI</p>
                    <p className="text-gray-900 dark:text-white text-sm">I am very sorry for your loss. I will flag this as a priority and make sure one of our advisers calls you back today.</p>
                  </div>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-widest mb-2">Message summaries that actually make sense</p>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Call Summaries That Actually Make Sense</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Your advisers should not be starting their day working through a list of vague voicemails trying to piece together who called and why. Whether the call came in at 6pm or over the weekend, Callacy captures every relevant detail, the caller's name, the nature of their enquiry, any urgency indicators, and what they need to happen next. A clear written summary lands with your team alongside the full call recording so your advisers walk into every callback already prepared.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Business Needs */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything Your Financial Services Firm Needs to Handle Every Call Properly</h2>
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

        {/* Comparison */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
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
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">See why financial services firms are switching to Callacy's AI receptionist instead of relying on traditional front desk teams.</p>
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
                    <span className="text-white">Callacy AI</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">24/7 including evenings, weekends, and bank holidays</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Answers within a fraction of a second, no hold time</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Handles unlimited simultaneous calls at any volume</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">No absence, no gaps in cover, consistent every call</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Considerably lower than a full-time financial receptionist</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-green-600 font-medium">Trained on UK financial services terminology</span>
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
                    <span className="text-white">Traditional Team</span>
                  </h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Office hours only, calls go to voicemail after close</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Callers wait on hold or abandon the call entirely</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Limited by the number of reception staff on duty</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Staff leave and illness creates unpredictable gaps</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Salary, employment costs, training, and overhead</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-red-600 font-medium">Knowledge varies significantly by individual</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* AI Receptionist Check Blocks + Flowchart */}
        <section className="py-20 bg-white dark:bg-[#050000]">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-12 items-start">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-red-600 dark:text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">
          Intelligent Call Flow
        </p>

        <h2 className="text-3xl sm:text-4xl font-bold text-black dark:text-white mb-8">
          Your AI Receptionist Handles Financial Services Calls Like Your Most Trusted Client-Facing Staff Member
        </h2>

        <div className="space-y-8">
          {[
            {
              title: "Natural Conversation Flow",
              body: "Callacy understands how financial clients speak and what they need to hear. It is comfortable with UK financial terminology across all service areas, from ISAs and SIPPs to inheritance tax planning, mortgage advice, and wealth management, so every conversation feels informed and reassuring rather than scripted.",
              color: "text-blue-600 dark:text-blue-300",
              bg: "bg-blue-600 dark:bg-blue-500/15",
              border: "dark:border-blue-500/30",
              icon: "text-white dark:text-blue-300",
              glow: "dark:shadow-[0_0_20px_rgba(59,130,246,0.25)]",
            },
            {
              title: "Intelligent Call Routing",
              body: "New enquiries go to your business development team. Existing client calls go to their named adviser. Urgent matters reach the right senior contact immediately. Every call is directed correctly without a single manual transfer.",
              color: "text-purple-600 dark:text-purple-300",
              bg: "bg-purple-600 dark:bg-purple-500/15",
              border: "dark:border-purple-500/30",
              icon: "text-white dark:text-purple-300",
              glow: "dark:shadow-[0_0_20px_rgba(168,85,247,0.25)]",
            },
            {
              title: "Works With Your Existing Setup",
              body: "Callacy connects directly with the CRM, calendar, and practice management tools your firm already uses. No disruption to existing workflows and no new platforms for your team to learn.",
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
                desc: "A client, prospect, or referral partner rings your firm.",
              },
              {
                icon: Zap,
                iconBg: "bg-background text-purple-600",
                label: "AI Logic",
                desc: "Callacy identifies the nature of the enquiry and the appropriate action.",
              },
              {
                icon: CalendarCheck,
                iconBg: "bg-background text-green-600",
                label: "Outcome",
                desc: "Consultation booked, enquiry captured, or call routed to the right adviser.",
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

        {/* Financial Services Workflows */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built for Every Call a Financial Services Firm Receives</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {educationWorkflows.map((workflow, index) => (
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
                Works With the Tools Your Firm Already Uses
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Callacy connects with your existing CRM, calendar, and financial planning software. No complicated setup and no disruption to how your team currently works.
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
              <p className="text-gray-600 dark:text-gray-300">Common questions from financial services firms exploring our AI receptionist service.</p>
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

        {/* Bottom CTA Section */}
        <section className="py-20 bg-white dark:bg-black text-black dark:text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6">
                Every Missed Call Is a Client Conversation That Happened Somewhere Else
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Your clients expect professionalism at every touchpoint. Give your financial services firm a front desk that is always ready, always informed, and always representing your firm the way your clients expect.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="border-black text-black dark:text-white hover:bg-black hover:text-white px-8 py-4">
                    Start  Free Trial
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
                  <span>FCA Aware</span>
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