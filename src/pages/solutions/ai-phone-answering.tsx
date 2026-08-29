import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, Calendar, Clock, PhoneForwarded,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown, Phone, ShieldCheck, Zap,
  BarChart3, Users, Headphones, Star,
  Wrench,
  Building2,
  Car,
} from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import PublicFooter from "@/components/layout/public-footer";
import { useParams, useLocation } from "wouter";
import ProcessSteps from "@/components/Solution/ProcessSteps";
import IndustryCards from "@/components/Solution/IndustryCards";
import { fadeInUp, staggerContainer } from "@/components/landing/animations";
/* ─── Pain Point Card ─── */
function PainCard({ title, description, color, delay }: { title: string; description: string; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="group p-8 rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm hover:shadow-lg transition-all"
    >
      <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-6`}>
        <span className="text-2xl font-black text-white">✕</span>
      </div>
      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm">{description}</p>
    </motion.div>
  );
}

/* ─── Feature Card ─── */
function FeatureCard({ title, description, icon: Icon, gradient, delay }: { title: string; description: string; icon: any; gradient: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="p-8 rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm hover:shadow-lg transition-all group"
    >
      <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
        <Icon size={22} className="text-white" />
      </div>
      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}

/* ─── FAQ Item ─── */
function FAQItem({ question, answer, isOpen, onToggle }: { question: string; answer: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-white dark:bg-black overflow-hidden shadow-sm">
      <button
        onClick={onToggle}
        className="w-full p-6 text-left flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
      >
        <span className="font-bold text-foreground">{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0 ml-4">
          <ChevronDown className="text-primary" size={20} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Per-slug SEO ─── */
// Meta title + description for each slug served by the shared /solution/:slug
// route (which renders this page), per country (US default vs AU). Slug keys MUST
// match the nav hrefs in public-header.tsx (e.g. "invoicing" / "quoting").
type Meta = { title: string; description: string };
const SOLUTION_META: Record<string, { us: Meta; au: Meta }> = {
  "live-call-transfers": {
    us: {
      title: "Smart Live Call Transfers for Business | Callacy",
      description: "Important calls routed to the right person instantly. Callacy transfers live calls based on caller intent so your team only handles what matters.",
    },
    au: {
      title: "Smart Live Call Transfers for Australian Businesses | Callacy",
      description: "Calls routed to the right team member the moment it matters. AI handles the screening so your Australian team only picks up what needs a real person.",
    },
  },
  "call-transcripts": {
    us: {
      title: "Automatic Call Transcripts for Every Business Call | Callacy",
      description: "Every call recorded and transcribed automatically. Search, review, and act on any conversation without taking a single note.",
    },
    au: {
      title: "Automatic Call Transcripts for Australian Businesses | Callacy",
      description: "Every call logged and transcribed in real time. Full conversation history at your fingertips. Built for busy Australian businesses.",
    },
  },
  "automated-email": {
    us: {
      title: "Automated Email Follow-Ups for Business | Callacy",
      description: "Follow-up emails sent automatically after every call, chat, or inquiry. Keep leads warm and customers informed without lifting a finger.",
    },
    au: {
      title: "Automated Email Follow-Ups for Australian Businesses | Callacy",
      description: "Quotes, confirmations and follow-ups sent automatically after every interaction. Keep Australian customers informed without any manual effort.",
    },
  },
  "smart-scheduling": {
    us: {
      title: "Smart AI Scheduling for Business Appointments | Callacy",
      description: "Scheduling made effortless. Callacy finds the best available time, books it, and sends reminders to reduce no-shows automatically.",
    },
    au: {
      title: "Smart AI Scheduling for Australian Businesses | Callacy",
      description: "Jobs and appointments scheduled automatically, reminders sent, no-shows reduced. Keep your Australian business calendar running without the admin.",
    },
  },
  "jobs-manager": {
    us: {
      title: "AI Jobs Manager for Service Businesses | Callacy",
      description: "Track every job request from first call to completion. Callacy keeps your jobs organized, updated, and moving without manual work.",
    },
    au: {
      title: "AI Jobs Manager for Australian Service Businesses | Callacy",
      description: "Every job tracked from first inquiry to completion. Automated updates, zero manual follow-up. Built for Australian trade and service businesses.",
    },
  },
  "invoicing": {
    us: {
      title: "Automated Invoicing for Service Businesses | Callacy",
      description: "Invoices generated and sent automatically after every completed job. Get paid faster without chasing customers or creating invoices manually.",
    },
    au: {
      title: "Automated Invoicing for Australian Service Businesses | Callacy",
      description: "Invoices out the door the moment a job wraps. Get paid faster and stop chasing payments. Built for Australian service businesses.",
    },
  },
  "quoting": {
    us: {
      title: "Instant Automated Quotes for Service Businesses | Callacy",
      description: "Quotes sent to customers automatically based on their job request. Speed up your sales process and win more jobs before competitors respond.",
    },
    au: {
      title: "Instant Automated Quoting for Australian Businesses | Callacy",
      description: "Quotes generated and sent before competitors even pick up the phone. Win more Australian jobs by responding faster, automatically.",
    },
  },
  "multilingual-support": {
    us: {
      title: "Multilingual AI Phone Answering for Businesses | Callacy",
      description: "Serve customers in their own language. Callacy's AI handles calls and chats in multiple languages so you never lose a customer due to a language barrier.",
    },
    au: {
      title: "Multilingual AI Support for Australian Businesses | Callacy",
      description: "Serve every customer in their own language across phone, chat and SMS. Built for the diverse communities that Australian businesses serve every day.",
    },
  },
  "train-your-agent": {
    us: {
      title: "Train Your AI Agent on Your Business | Callacy",
      description: "Teach your AI agent your services, FAQs, pricing, and tone. A fully customized front desk that handles every conversation the way you would.",
    },
    au: {
      title: "Train Your AI Agent for Your Australian Business | Callacy",
      description: "Set your FAQs, services and tone once and your AI handles the rest. A fully customised front desk built around how your Australian business operates.",
    },
  },
  "analytics-dashboard": {
    us: {
      title: "AI Front Office Analytics Dashboard | Callacy",
      description: "See every call, chat, booking, and lead in one dashboard. Track performance, spot trends, and make smarter business decisions with real data.",
    },
    au: {
      title: "AI Analytics Dashboard for Australian Businesses | Callacy",
      description: "Every call, booking, lead and conversion tracked in one place. Make smarter decisions with real data built for your Australian business.",
    },
  },
  "api-integrations": {
    us: {
      title: "API Integrations for the Callacy AI Platform | Callacy",
      description: "Connect Callacy to the tools you already use. Seamless integrations with your CRM, calendar, and business apps via a simple API.",
    },
    au: {
      title: "API Integrations for Australian Businesses | Callacy",
      description: "Plug Callacy into the tools your Australian business already runs on. CRM, calendar, booking apps and more connected via a simple API.",
    },
  },
  "customer-crm": {
    us: {
      title: "Built-In CRM for Small and Medium Businesses | Callacy",
      description: "Every lead and customer automatically saved and organized. Track conversations, follow-ups, and history across every channel without a separate CRM tool.",
    },
    au: {
      title: "AI-Powered CRM for Australian Small Businesses | Callacy",
      description: "Every customer, call and follow-up stored and organised automatically. Full visibility across every channel. No separate CRM needed for your Australian business.",
    },
  },
};

/* ─── Main Page ─── */
export default function AIPhoneAnsweringPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { slug } = useParams();
  const [location] = useLocation();
  const country: "us" | "au" = location.startsWith("/au") ? "au" : "us";
  const entry = slug ? SOLUTION_META[slug] : undefined;
  const meta = entry
    ? entry[country]
    : {
        title:
          country === "au"
            ? "AI Phone Answering for Australian Businesses | Callacy"
            : "AI Phone Answering for Business | Callacy",
        description:
          "Every call answered instantly with a natural AI voice. No missed leads, no voicemail. Your business stays reachable around the clock.",
      };
  useSEO({
    title: meta.title,
    description: meta.description,
    canonical: `https://callacy.com${location}`,
  });

  const painPoints = [
    { title: "Missed Inbound Calls", description: "Each unanswered call is a potential customer handed directly to a competitor. Reliable AI phone answering for small business solves this gap.", color: "bg-gradient-to-br from-rose-500 to-pink-600" },
    { title: "After-Hours Lost Leads", description: "Your customers do not stop calling at 5 PM. Without an always-on AI answering service, those after-hours enquiries simply disappear.", color: "bg-gradient-to-br from-violet-500 to-purple-600" },
    { title: "Receptionist Burnout", description: "High call volumes wear down front-desk teams. Automating routine call handling reduces pressure and lets staff focus on higher-value work.", color: "bg-gradient-to-br from-orange-500 to-amber-600" },
  ];

  const steps = [
    { num: "01", title: "Inbound Call Received", desc: "The AI answers on the first ring. No hold music, no wait time. Every caller gets an immediate response.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Intelligent Interaction", desc: "Conversational AI captures caller intent, answers common questions, and qualifies the lead based on your criteria.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Smart Action Taken", desc: "The agent books an appointment, routes the call to the right team member, or logs the enquiry for follow-up.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Real-time CRM Sync", desc: "Call outcomes and lead data push instantly to your CRM and team dashboard. Zero manual data entry required.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Human-like Voice", description: "Ultra-low latency voices virtually indistinguishable from a trained receptionist, keeping callers at ease throughout the interaction.", icon: Mic2, gradient: "from-rose-500 to-pink-600" },
    { title: "Appointment Booking", description: "Direct integration with Calendly, HubSpot, and custom scheduling tools. No double-booking and no manual follow-up required.", icon: Calendar, gradient: "from-violet-500 to-purple-600" },
    { title: "Round-the-Clock Coverage", description: "Full availability every hour of every day, with no overtime costs, shift handovers, or staffing gaps to manage.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Live Call Handoff", description: "When a caller needs a human touch, the AI transfers seamlessly to the right team member without losing conversation context.", icon: PhoneForwarded, gradient: "from-emerald-500 to-teal-600" },
  ];

  
const useCases = [
  {
    title: "Real Estate",
    slug: "/au/industries/real-estate",
    description:
      "Capture every property enquiry the moment it comes in. The AI qualifies buyers and renters, books inspection times, and routes hot leads to the right agent around the clock, with no opportunity slipping through after hours.",
    gradient: "from-rose-500 to-pink-600",
    icon: Building2,
  },
  {
    title: "Tradies",
    slug: "/au/industries/tradies",
    description:
      "Whether it is plumbing, electrical, or roofing, tradespeople cannot always pick up on site. An AI answering service handles inbound job requests, captures caller details, and schedules callbacks so no work order gets missed.",
    gradient: "from-blue-500 to-indigo-600",
    icon: Wrench,
  },
  {
    title: "Automotive",
    slug: "/au/industries/automotive",
    description:
      "From dealerships to service workshops, the AI manages booking requests, service reminders, and parts enquiries around the clock, keeping your bays full and customers informed without tying up your service desk.",
    gradient: "from-emerald-500 to-teal-600",
    icon: Car,
  },
];

  const comparisonRows = [
    { feature: "Response Time", ai: "Instant (1st Ring)", human: "20–45 seconds average" },
    { feature: "Operational Cost", ai: "$0.50 per call", human: "$15–$25 per hour" },
    { feature: "Availability", ai: "24/7/365", human: "Standard business hours only" },
    { feature: "Simultaneous Calls", ai: "1,000+ Concurrent", human: "One call at a time" },
    { feature: "Brand Consistency", ai: "100% Aligned Every Call", human: "Varies by mood and training" },
    { feature: "CRM Sync", ai: "Real-time and Automatic", human: "Manual entry, prone to delays" },
  ];

  const faqs = [
    { question: "What is an AI phone answering service?", answer: "An AI phone answering service is a voice automation system powered by natural language processing. It handles inbound calls the way a trained human receptionist would, answering questions, qualifying callers, and taking action around the clock and without wait times. Businesses evaluating AI phone answering service cost typically find it delivers substantial savings over comparable human staffing." },
    { question: "How much does an AI phone answering service cost?", answer: "Callacy charges on a per-call basis at a fraction of what traditional receptionist staffing costs. There is no setup fee to get started, and pricing scales with your call volume, meaning small businesses with lower call traffic pay proportionally less. Contact us for a tailored quote based on your average monthly call volume." },
    { question: "Is this the right fit for a small business?", answer: "Absolutely. An AI phone answering service for small business is one of the highest-impact automation investments available today. You get 24/7 coverage, consistent caller experiences, and lead capture after hours without hiring additional staff or paying shift premiums." },
    { question: "Can the AI transfer calls back to me?", answer: "Yes. The live handoff feature lets the AI escalate to a human team member whenever a caller needs fall outside automated handling. The transfer is seamless and the agent retains full context from the conversation so your team never has to ask the caller to repeat themselves." },
    { question: "How quickly can I get started?", answer: "Most businesses are fully operational within a single session. You configure your business rules, connect your CRM, and the AI is ready to handle calls. No technical background is required and our onboarding team is available to assist." },
  ];

  const integrations = ["HubSpot", "Salesforce", "Zapier", "GoHighLevel", "Calendly", "Segment"];

  return (
    <>

      <div className="min-h-screen bg-background text-foreground">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <PublicHeader />

        <main className="relative pt-20"><div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">
          {/* Breadcrumb */}
          <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <ol className="flex items-center space-x-2 text-xs font-medium text-muted-foreground uppercase tracking-widest">
              <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
              <ChevronRight size={12} />
              <li><a href="/au/solutions" className="hover:text-foreground transition-colors">Solutions</a></li>
              <ChevronRight size={12} />
              <li className="text-foreground">{slug}</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Phone size={14} />
                  AI Voice Solution
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                  Never Miss an{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    {slug?.replace(/-/g, " ")} Opportunity
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Transform your inbound calls into a 24/7 revenue engine. Our AI answers instantly, qualifies every lead, and books appointments without the overhead of a full-time receptionist.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                  {/* <a href="/Book-Demo" className="rounded-full border border-border px-8 py-4 text-sm font-bold text-foreground transition-all hover:bg-slate-50 dark:hover:bg-slate-800 text-center">
                    Book Demo
                  </a> */}
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> 24/7 Availability</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> CRM Integrations</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> No Setup Fee</div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ─── PAIN POINTS ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm font-medium mb-4">
                  The Problem
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Every Missed Call Is a{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Missed Revenue Opportunity
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Traditional phone setups are failing modern customer expectations and quietly draining your bottom line every single day.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {painPoints.map((p, i) => (
                  <PainCard key={i} title={p.title} description={p.description} color={p.color} delay={i * 0.1} />
                ))}
              </div>
            </div>
          </section>

          {/* ─── HOW IT WORKS ─── */}
          <section className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-24">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4">
                  How It Works
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  A New Standard for{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Call Handling
                  </span>
                </h2>
                <p className="text-muted-foreground">Deploy AI that understands your business rules and caller intent, fully operational in minutes.</p>
              </div>
              <ProcessSteps steps={steps}/>
            </div>
          </section>

          {/* ─── FEATURES ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-sm font-medium mb-4">
                  Features
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Enterprise-Grade{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Call Automation
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to run a reliable, scalable AI phone answering service built for businesses of any size.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((f, i) => (
                  <FeatureCard key={i} title={f.title} description={f.description} icon={f.icon} gradient={f.gradient} delay={i * 0.1} />
                ))}
              </div>
            </div>
          </section>

          {/* ─── USE CASES ─── */}
          <section className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-20">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
                  Use Cases
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Tailored for{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Your Industry
                  </span>
                </h2>
                <p className="text-muted-foreground">Custom-fit AI phone answering for the sectors where every call counts and missed enquiries cost real money.</p>
              </div>
             <IndustryCards
               items={useCases}
               fadeInUp={fadeInUp}
               staggerContainer={staggerContainer}
             /> 
            </div>
          </section>

          {/* ─── COMPARISON ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-sm font-medium mb-4">
                  Comparison
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  AI Answering vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Human Receptionists
                  </span>
                </h2>
                <p className="text-muted-foreground">See the operational difference between an always-on AI phone answering service and a traditional staffing model.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Callacy AI Answering</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Human Receptionist</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      {comparisonRows.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                          <td className="p-6 text-foreground font-medium">{row.feature}</td>
                          <td className="p-6 text-foreground font-semibold">
                            <span className="flex items-center gap-2">
                              <CheckCircle className="text-emerald-500 flex-shrink-0" size={16} />
                              {row.ai}
                            </span>
                          </td>
                          <td className="p-6 text-muted-foreground">{row.human}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* ─── INTEGRATIONS ─── */}
          <section className="py-20 px-4 sm:px-6 lg:px-8 border-y border-border/50">
            <div className="mx-auto max-w-7xl text-center">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-10">Plug directly into the tools your team already uses</p>
              <div className="flex flex-wrap justify-center gap-10 md:gap-16 opacity-50 hover:opacity-80 transition-opacity">
                {integrations.map((brand) => (
                  <div key={brand} className="text-xl font-black text-foreground italic">{brand}</div>
                ))}
              </div>
            </div>
          </section>

          {/* ─── SOCIAL PROOF ─── */}
          <section className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
                  Results
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Proven{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Business Impact
                  </span>
                </h2>
                <p className="text-muted-foreground">Real numbers from businesses that made the switch to automated AI phone answering.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { stat: "99.9%", label: "Call Answer Rate", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "< 1s", label: "Average Response Time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "42%", label: "More Leads Captured", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "78%", label: "Cost Reduction vs. Staff", color: "text-emerald-500", bg: "bg-emerald-500/10" },
                ].map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`p-8 rounded-3xl border border-border/60 ${s.bg} text-center`}
                  >
                    <div className={`text-4xl font-black mb-2 ${s.color}`}>{s.stat}</div>
                    <div className="text-sm font-medium text-muted-foreground">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ─── FAQ ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-600 dark:text-fuchsia-400 text-sm font-medium mb-4">
                  FAQ
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-fuchsia-500 to-pink-600 bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
              </div>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <FAQItem
                    key={i}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openFaq === i}
                    onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ─── INTERNAL LINKS ─── */}
          <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <h3 className="text-xl font-bold text-foreground mb-8 text-center">Explore More AI Voice Solutions</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "AI Outbound Calling", href: "/au/solutions/ai-outbound-calling", color: "text-violet-600" },
                  { title: "AI Lead Qualification", href: "/au/solutions/ai-lead-qualification", color: "text-blue-600" },
                  { title: "AI Call Center", href: "/au/solutions/ai-call-center", color: "text-emerald-600" },
                  { title: "AI Appointment Scheduling", href: "/solutions/ai-appointment-scheduling", color: "text-orange-600" },
                ].map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    className="p-6 rounded-2xl border border-border/60 bg-white dark:bg-black hover:shadow-md transition-all flex items-center justify-between group"
                  >
                    <span className={`font-bold text-sm ${link.color}`}>{link.title}</span>
                    <ArrowRight className={`${link.color} group-hover:translate-x-1 transition-transform`} size={16} />
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* ─── FINAL CTA ─── */}
          <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-zinc-950 via-black to-zinc-800 px-6 py-24 text-center sm:px-12 sm:py-32">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "40px 40px" }} />
              <div className="relative z-10 mx-auto max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">
                  Start Automating Inbound Calls Today
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join over 1,500 businesses using Callacy to answer every call, capture every lead, and book more appointments on autopilot.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Start Free Trial
                  </a>
                 
                </div>
              </div>
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            </div>
          </section>
       </div> </main>

        <PublicFooter/>
      </div>
    </>
  );
}