import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  PhoneCall,
  UserCheck,
  Headphones,
  Calendar,
  Mic2,
  ShieldCheck,
  Zap,
  Globe,
  BarChart3,
  Workflow,
  Clock,
  ArrowRight,
  ChevronRight,
  Database,
  Building2,
  Stethoscope,
  Briefcase,
  Wrench,
  Car,
  GraduationCap,
  Waves,
  Users,
  Check,
  ChevronDown,
} from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import PublicFooter from "./layout/public-footer";

/* ─── Inline SolutionCard ─── */
interface SolutionCardProps {
  title: string;
  description: string;
  icon: any;
  href: string;
  index: number;
  gradient: string;
}

function SolutionCard({ title, description, icon: Icon, href, index, gradient }: SolutionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-slate-800 p-8 shadow-sm hover:shadow-lg transition-all"
    >
      <div>
        <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} shadow-lg`}>
          <Icon size={24} className="text-white" />
        </div>
        <h3 className="mb-3 text-xl font-bold text-foreground">{title}</h3>
        <p className="mb-6 text-muted-foreground leading-relaxed">{description}</p>
      </div>
      <a href={href} className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:gap-3">
        Learn More
        <ArrowRight size={16} />
      </a>
    </motion.div>
  );
}

/* ─── Inline ComparisonTable ─── */
function ComparisonTable() {
  const rows = [
    { feature: "Availability", traditional: "Business Hours Only", callacy: "24/7/365 Anywhere" },
    { feature: "Simultaneous Calls", traditional: "Limited by Staff", callacy: "Infinite Scaling" },
    { feature: "Lead Sync", traditional: "Manual Entry/CSV", callacy: "Real-time CRM Integration" },
    { feature: "Response Time", traditional: "Minutes to Days", callacy: "Instant (Zero Latency)" },
    { feature: "Cost per Interaction", traditional: "$5.00 - $15.00+", callacy: "$0.12 - $0.45" },
    { feature: "Multilingual Support", traditional: "Language Specific Staff", callacy: "80+ Languages Native" },
    { feature: "Emotional Consistency", traditional: "Varies by Mood/Stress", callacy: "Always Professional" },
    { feature: "Analytics depth", traditional: "Basic call logs", callacy: "Deep sentiment & transcript AI" },
  ];

  return (
    <div className="mt-16 overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-slate-800 shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border/50 bg-slate-50 dark:bg-slate-900/50">
              <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
              <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Traditional Systems</th>
              <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Callacy AI Agents</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                <td className="p-6 text-foreground font-medium">{row.feature}</td>
                <td className="p-6 text-muted-foreground">{row.traditional}</td>
                <td className="p-6 text-foreground font-semibold">
                  <span className="flex items-center gap-2">
                    <Check className="text-green-500 flex-shrink-0" size={16} />
                    {row.callacy}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─── Inline FAQSection ─── */
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border/50 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-2 text-left"
      >
        <span className="text-lg font-medium text-foreground">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-muted-foreground flex-shrink-0 ml-4"
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="pb-4 pt-2 text-muted-foreground leading-relaxed">{answer}</p>
      </motion.div>
    </div>
  );
}

function FAQSection() {
const faqs = [
  {
    question: "What are AI voice solutions?",
    answer:
      "AI voice solutions are intelligent systems that use voice AI to handle real business conversations, from answering calls to qualifying leads and supporting customers. They replace manual call workflows with always-on, scalable automation.",
  },
  {
    question: "How are AI voice solutions different from traditional IVR systems?",
    answer:
      "Traditional IVR forces callers through rigid menus and pre-recorded prompts. AI voice solutions understand natural speech, hold genuine two-way conversations, and complete tasks end-to-end without keypad navigation.",
  },
  {
    question: "Are Callacy's AI voice solutions suitable for enterprise use?",
    answer:
      "Yes. Our platform is built for enterprise-scale operations with low-latency performance, multilingual support, deep analytics, and secure integrations across your existing business stack.",
  },
  {
    question: "Can AI voice solutions integrate with my existing tools?",
    answer:
      "Yes. Callacy connects with leading CRM, telephony, and communication platforms through native integrations and APIs, so call data flows automatically into your existing workflows.",
  },
  {
    question: "How quickly can I deploy an AI voice solution?",
    answer:
      "Most businesses go live within a few days. After connecting your workflows and configuring your agent, you can begin handling real calls almost immediately without long implementation cycles.",
  },
  {
    question: "Do AI voice solutions replace human agents entirely?",
    answer:
      "No, they augment your team. Callacy handles repetitive and high-volume conversations automatically, while smart routing transfers complex or sensitive cases to your human agents when needed.",
  },
  {
    question: "Are AI voice solutions secure and compliant?",
    answer:
      "Yes. Callacy is built with enterprise-grade security standards, encrypted call handling, and configurable compliance controls to meet the requirements of regulated industries.",
  },
];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">Common Questions</h2>
          <p className="text-muted-foreground">Everything you need to know about our AI voice solutions.</p>
        </div>
        <div className="space-y-2">
          {faqs.map((faq, idx) => (
            <FAQItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Main Industries Page ─── */
export default function IndustriesPage() {
  useSEO({
    title: "AI Voice Solutions for Every Industry | Callacy AI",
    description: "Automate inbound calls, outbound outreach, lead qualification, and customer support with intelligent AI voice agents. Built for modern business communication.",
    canonical: "https://callacy.com/au/industries",
  });

  const solutions = [
    { title: "AI Phone Answering", description: "Never miss another inbound business call. Our AI voice agents answer instantly, accurately capture caller intent, and deliver consistent 24/7 coverage without staffing limitations", icon: PhoneCall, href: "/solutions/ai-phone-answering", gradient: "from-rose-500 to-pink-600" },
    { title: "AI Outbound Calling", description: "Run sales outreach, follow-up sequences, and full outbound campaigns through natural-sounding voice agents that move every prospect through your pipeline efficiently.", icon: Mic2, href: "/solutions/ai-outbound-calling", gradient: "from-violet-500 to-purple-600" },
    { title: "AI Lead Qualification", description: "Automatically screen, score, and route incoming leads based on your specific business criteria, so your sales team only spends time on opportunities ready to convert.", icon: UserCheck, href: "/solutions/ai-lead-qualification", gradient: "from-blue-500 to-indigo-600" },
    { title: "AI Call Center", description: "Scale customer conversations with enterprise-grade call centre automation that handles unlimited simultaneous calls, intelligent routing, and full quality oversight.", icon: Headphones, href: "/solutions/ai-call-center", gradient: "from-emerald-500 to-teal-600" },
    { title: "AI Virtual Receptionist", description: "Deliver professional reception for modern businesses with AI agents that greet callers, manage appointments, and route enquiries with a consistent brand-aligned tone.", icon: Calendar, href: "/solutions/ai-virtual-receptionist", gradient: "from-orange-500 to-amber-600" },
    { title: "AI Appointment Scheduling", description: "Automate complex booking and scheduling flows through fluid voice conversations that check availability, confirm slots, and sync directly with your calendar systems.", icon: Clock, href: "/solutions/ai-appointment-scheduling", gradient: "from-cyan-500 to-sky-600" },
  ];

  const features = [
    { title: "Human-like Voice", description: "Low-latency, natural-sounding neural voices with emotional intelligence that callers genuinely engage with.", icon: Mic2, color: "text-rose-500", bg: "bg-rose-500/10" },
    { title: "24/7 Availability", description: "Global coverage without the cost of overnight shifts, holiday cover, or regional staffing requirements.", icon: Clock, color: "text-violet-500", bg: "bg-violet-500/10" },
    { title: "Smart Routing", description: "Intelligent handoff to your human agents the moment a conversation requires deeper context or escalation.", icon: Workflow, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "CRM Sync", description: "Bi-directional integration with your existing sales, marketing, and support stack, with zero manual data entry.", icon: Database, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { title: "Multilingual", description: "Native-level fluency in over eighty languages and regional dialects, ready for any market you operate in.", icon: Globe, color: "text-orange-500", bg: "bg-orange-500/10" },
    { title: "Deep Analytics", description: "Automatic transcripts, sentiment scoring, and conversion tracking on every call, surfaced inside a single dashboard.", icon: BarChart3, color: "text-cyan-500", bg: "bg-cyan-500/10" },
  ];

  const industries = [
    { name: "Real Estate", icon: Building2, gradient: "from-blue-500 to-indigo-600" },
    { name: "Healthcare", icon: Stethoscope, gradient: "from-rose-500 to-pink-600" },
    { name: "Legal", icon: Briefcase, gradient: "from-violet-500 to-purple-600" },
    { name: "Home Services", icon: Wrench, gradient: "from-orange-500 to-amber-600" },
    { name: "Automotive", icon: Car, gradient: "from-emerald-500 to-teal-600" },
    { name: "Education", icon: GraduationCap, gradient: "from-cyan-500 to-sky-600" },
    { name: "Hospitality", icon: Waves, gradient: "from-fuchsia-500 to-pink-600" },
    { name: "Recruitment", icon: Users, gradient: "from-yellow-500 to-orange-600" },
  ];

  const steps = [
    { step: "01", title: "Connect Workflows", desc: " Integrate Callacy with your CRM, telephony, and communication channels through our API or native applications.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { step: "02", title: "Configure Agents", desc: "Define each agent's personality, primary goal, conversation flow, and knowledge base using our intuitive designer interface.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { step: "03", title: "Automate Conversations", desc: "Launch your AI voice agents to handle inbound queries, run outbound outreach, or operate in both directions simultaneously.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { step: "04", title: "Capture Outcomes", desc: "Review every conversation, sentiment signal, and outcome instantly logged back into your CRM for actionable reporting.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  return (
    <>
      <title>AI Voice Solutions for Every Industry | Callacy AI</title>
      <meta name="description" content="Automate inbound calls, outbound outreach, lead qualification, and customer support with intelligent AI voice agents." />

      <div className="min-h-screen bg-background text-foreground">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl" />
        </div>

        <PublicHeader />

        <main className="relative pt-20">
          {/* Breadcrumb */}
          <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <ol className="flex items-center space-x-2 text-xs font-medium text-muted-foreground uppercase tracking-widest">
              <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
              <ChevronRight size={12} />
              <li className="text-foreground">Solutions</li>
            </ol>
          </nav>

          {/* Hero Section */}
          <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary mb-6 uppercase tracking-wider">
                  <ShieldCheck size={14} />
                  Now Enterprise Ready
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:leading-[1.1] mb-6 text-foreground">
                  AI Voice Automation Built for{" "} 
                  <span className="bg-gradient-to-r from-rose-500 via-primary to-orange-500 bg-clip-text text-transparent">
                   Industry-Specific Workflows
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-lg">
                 Automate inbound calls, outbound outreach, lead qualification, customer support, and every business conversation with intelligent, low-latency AI voice agents engineered to perform at enterprise scale.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all hover:scale-105 active:scale-95 text-center">
                    Start Free Trial
                  </a>
                  {/* <a href="/Book-Demo" className="rounded-full border border-border px-8 py-4 text-sm font-bold text-foreground transition-all hover:bg-slate-50 dark:hover:bg-slate-800 text-center">
                    Book Demo
                  </a> */}
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-muted-foreground font-medium">
                  <div className="flex items-center gap-2"><Zap size={16} className="text-rose-500" /> 24/7 Automation</div>
                  <div className="flex items-center gap-2"><Workflow size={16} className="text-violet-500" /> CRM Integrations</div>
                  <div className="flex items-center gap-2"><Users size={16} className="text-blue-500" /> Human Handoff</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-border/60 bg-white dark:bg-slate-800">
                  <div className="bg-slate-100 dark:bg-slate-900 p-4 border-b border-border/50 flex items-center gap-2">
                    <div className="flex gap-1.5 leading-none">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    </div>
                    <div className="mx-auto text-[10px] text-muted-foreground font-mono tracking-wider bg-slate-200 dark:bg-slate-700 px-3 py-1 rounded-full uppercase">
                      Callacy.ai/dashboard/voice-analytics
                    </div>
                  </div>
                  <div className="p-8 space-y-6 bg-slate-50 dark:bg-slate-800/50">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl border border-border/50 bg-white dark:bg-slate-700">
                        <div className="text-xs text-muted-foreground mb-1 font-medium">AVG LATENCY</div>
                        <div className="text-2xl font-bold text-foreground">450ms</div>
                      </div>
                      <div className="p-4 rounded-xl border border-border/50 bg-white dark:bg-slate-700">
                        <div className="text-xs text-muted-foreground mb-1 font-medium">SENTIMENT</div>
                        <div className="text-2xl font-bold text-green-500">Positive</div>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-600 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "75%" }}
                          transition={{ delay: 1, duration: 1 }}
                          className="h-full bg-gradient-to-r from-rose-500 to-primary"
                        />
                      </div>
                      <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
                        <span>VOICE PROCESSING</span>
                        <span>10.4K ACTIVE AGENTS</span>
                      </div>
                    </div>
                    <div className="p-4 rounded-xl border border-primary/20 bg-primary/5">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-rose-500 to-primary flex items-center justify-center">
                          <PhoneCall size={14} className="text-white" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-foreground leading-none">Incoming Lead Qualified</div>
                          <div className="text-[10px] text-muted-foreground mt-1">Real Estate Agent #042 • 2m 14s</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -right-6 top-1/4 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-border/60 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <BarChart3 className="text-emerald-500" size={18} />
                    <span className="text-xs font-bold text-foreground uppercase tracking-tight">ROI UP 42%</span>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -left-10 bottom-1/4 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-border/60 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <Globe className="text-violet-500" size={18} />
                    <span className="text-xs font-bold text-foreground uppercase tracking-tight">80+ LANGUAGES</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </section>
           <section className="w-full bg-white py-20 px-6">
  <div className="max-w-5xl mx-auto text-center">
    
    <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-8">
      <span className="bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 bg-clip-text text-transparent">
       One Voice Platform
      </span>{" "}
      <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-400 bg-clip-text text-transparent">
         Every Business Conversation
      </span>
    </h2>

    <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-4xl mx-auto">
    Every modern business runs on conversations: leads to qualify, appointments to book, customers to support, and follow-ups to close. Yet most teams still rely on limited staff, fixed hours, and rigid scripts to manage them. Callacy changes the model entirely. Our AI voice solutions are purpose-built to handle real business calls with the speed, consistency, and accuracy your operations demand. Whether you need a single agent to answer after-hours calls or a fully automated call centre across multiple regions, the platform scales to fit. Explore each of our solutions below to see exactly how we help businesses replace bottlenecks with always-on automation.
    </p>

   

  </div>
</section>
          {/* Solutions Grid */}
          <section className="py-24 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-sm font-medium mb-4">
                  Our Solutions
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
                  Explore{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Callacy AI
                  </span>{" "}
                  Voice Solutions
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                 A comprehensive voice automation suite designed to transform how your business communicates with leads, customers, and prospects across every channel and time zone.</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {solutions.map((solution, idx) => (
                  <SolutionCard
                    key={idx}
                    title={solution.title}
                    description={solution.description}
                    icon={solution.icon}
                    href={solution.href}
                    index={idx}
                    gradient={solution.gradient}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Why Choose Callacy */}
          <section className="py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="mx-auto max-w-7xl">
              <div className="mb-20">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
                  Why Callacy
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-foreground mb-2">
                  Why Businesses Choose{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Callacy AI
                  </span>
                </h2>
                <p className="text-md"> Built for teams that need AI voice solutions to perform reliably in production, not just demo well</p>
                <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mt-4" />
              </div>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className={`flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-lg ${feature.bg}`}>
                      <feature.icon size={20} className={feature.color} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className="py-32 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8 relative">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-24">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4">
                  How It Works
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                  How Callacy AI Voice{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Solutions Work
                  </span>
                </h2>
                <p className="text-muted-foreground"> Deploy high-performance voice agents in four straightforward steps, with no engineering bottlenecks or long implementation cycle.</p>
              </div>
              <div className="grid gap-8 lg:grid-cols-4 relative z-10">
                {steps.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 }}
                    className="flex flex-col items-center text-center group"
                  >
                    <div className={`mb-8 flex h-16 w-16 items-center justify-center rounded-full ${item.bg} border ${item.border} transition-all duration-500 shadow-md group-hover:shadow-lg`}>
                      <span className={`text-sm font-mono font-bold ${item.color}`}>{item.step}</span>
                    </div>
                    <h3 className={`text-lg font-bold mb-3 ${item.color}`}>{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed px-4">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Use Case Grid */}
          <section className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-20">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
                  Use Cases
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">
                  Built for Every{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Business Conversation
                  </span>
                </h2>
                <p className="text-muted-foreground">Versatile AI voice agents designed to support any department, workflow, or operational requirement your business runs on.</p>
              </div>
              <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
                {[
                  { label: "Inbound Answering", color: "text-rose-500 bg-rose-500/10" },
                  { label: "Outbound Sales", color: "text-violet-500 bg-violet-500/10" },
                  { label: "Appointment Booking", color: "text-blue-500 bg-blue-500/10" },
                  { label: "Lead Qualification", color: "text-emerald-500 bg-emerald-500/10" },
                  { label: "Customer Support", color: "text-orange-500 bg-orange-500/10" },
                  { label: "After-hours Coverage", color: "text-cyan-500 bg-cyan-500/10" },
                  { label: "Follow-up Automation", color: "text-fuchsia-500 bg-fuchsia-500/10" },
                  { label: "Overflow Call Handling", color: "text-yellow-600 bg-yellow-500/10" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl border border-border/60 bg-white dark:bg-slate-800 hover:shadow-md transition-all cursor-default"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`h-2 w-2 rounded-full flex-shrink-0 ${item.color.split(" ")[1]}`} />
                      <span className={`text-sm font-semibold ${item.color.split(" ")[0]}`}>{item.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Industries cross-linking */}
          {/* <section className="py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "40px 40px" }} />
            <div className="mx-auto max-w-7xl relative z-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                <div>
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white/80 text-sm font-medium mb-4">
                    Industries
                  </span>
                  <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
                    Solutions for{" "}
                    <span className="bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">
                      Every Industry
                    </span>
                  </h2>
                  <p className="text-white/60 max-w-xl">
                    Custom-tailored AI voice infrastructures designed for the specific terminology and requirements of your niche.
                  </p>
                </div>
                <a href="/industries" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20">
                  Explore Industry Solutions
                  <ArrowRight size={18} />
                </a>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {industries.map((industry, idx) => (
                  <a
                    key={idx}
                    href={`/industries/${industry.name.toLowerCase().replace(" ", "-")}`}
                    className="flex flex-col items-center justify-center p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-center group"
                  >
                    <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${industry.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                      <industry.icon size={22} className="text-white" />
                    </div>
                    <span className="text-sm font-bold text-white">{industry.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </section> */}

          {/* Comparison Section */}
          {/* <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="text-center mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-sm font-medium mb-4">
                Comparison
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Traditional Systems vs{" "}
                <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Callacy AI
                </span>
              </h2>
              <p className="mt-4 text-muted-foreground">See how modern AI compares to standard telephony and staffing models.</p>
            </div>
            <ComparisonTable />
          </section> */}

          {/* FAQ Section */}
          <FAQSection />

          {/* Final CTA */}
          <section className="mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-rose-600 via-primary to-orange-500 px-6 py-24 text-center sm:px-12 sm:py-32">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "40px 40px" }} />
              <div className="relative z-10 mx-auto max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                  Transform Business Communication with AI
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Discover AI voice solutions built for sales, support, lead management, and customer conversations. Scale your communication today.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Start Free Trial
                  </a>
                  <a href="/Book-Demo" className="rounded-full border border-white/20 bg-white/10 px-10 py-5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20">
                    Book Demo
                  </a>
                </div>
              </div>
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            </div>
          </section>
        </main>

        {/* Footer */}
        {/* <footer className="py-16 border-t border-border/50 mt-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <img src="/logo.webp" alt="Callacy AI" className="w-9 h-9 rounded-xl object-cover" />
                  <span className="text-xl font-bold bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Callacy AI</span>
                </div>
                <p className="text-sm text-muted-foreground mb-4">AI-powered voice agents that transform your business communications.</p>
                <div className="flex gap-4">
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><FaTwitter className="w-5 h-5" /></a>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><FaLinkedin className="w-5 h-5" /></a>
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><FaGithub className="w-5 h-5" /></a>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-4">Product</h4>
                <ul className="space-y-2">
                  <li><Link href="/voice-workflow-automation" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Voice Workflow Automation</Link></li>
                  <li><Link href="/missed-call-automation" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Missed Call Automation</Link></li>
                  <li><Link href="/white-label-ai-calling" className="text-sm text-muted-foreground hover:text-foreground transition-colors">White Label AI Calling</Link></li>
                  <li><Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</Link></li>
                  <li><Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">API Docs</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-4">Company</h4>
                <ul className="space-y-2">
                  <li><Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link></li>
                  <li><Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Blog</Link></li>
                  <li><Link href="/careers" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Careers</Link></li>
                  <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-4">Legal</h4>
                <ul className="space-y-2">
                  <li><Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link></li>
                  <li><Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link></li>
                  <li><Link href="/security" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Security</Link></li>
                  <li><Link href="/gdpr" className="text-sm text-muted-foreground hover:text-foreground transition-colors">GDPR</Link></li>
                  <li><Link href="/cookies" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Cookie Policy</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-border/50 pt-8 text-center">
              <p className="text-sm text-muted-foreground">© 2026 Callacy AI. All rights reserved.</p>
            </div>
          </div>
        </footer> */}
        <PublicFooter/>
      </div>
    </>
  );
}
