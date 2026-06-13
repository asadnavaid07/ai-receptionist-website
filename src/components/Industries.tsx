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
 
  ChevronDown,
  Shield,
  Plane,
  ShoppingCart,
  Scale,
  Landmark,
  Hospital,
  Smile,
  Bone,
  Footprints,
  Activity,
  PawPrint,
  CircleDot,
  Droplets,
  CarFront,
} from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import PublicFooter from "./layout/public-footer";
import { fadeInUp, staggerContainer } from "./landing/animations";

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
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black p-8 shadow-sm hover:shadow-lg transition-all"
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
      answer: "AI voice solutions are intelligent systems that use voice AI to handle real business conversations, from answering calls to qualifying leads and supporting customers. They replace manual call workflows with always-on, scalable automation."
    },
    {
      question: "How are AI voice solutions different from traditional IVR systems?",
      answer: "Traditional IVR forces callers through rigid menus and pre-recorded prompts. AI voice solutions understand natural speech, hold genuine two-way conversations, and complete tasks end to end without keypad navigation."
    },
    {
      question: "Are Callacy's AI voice solutions suitable for enterprise use?",
      answer: "Yes. Our platform is built for enterprise-scale operations with low-latency performance, multilingual support, deep analytics, and secure integrations across your existing business stack."
    },
    {
      question: "Can AI voice solutions integrate with my existing tools?",
      answer: "Yes. Callacy connects with leading CRM, telephony, and communication platforms through native integrations and APIs, so call data flows automatically into your existing workflows."
    },
    {
      question: "How quickly can I deploy an AI voice solution?",
      answer: "Most businesses go live within a few days. After connecting your workflows and configuring your agent, you can begin handling real calls almost immediately without long implementation cycles."
    },
    {
      question: "Do AI voice solutions replace human agents entirely?",
      answer: "No, they augment your team. Callacy handles repetitive and high-volume conversations automatically, while smart routing transfers complex or sensitive cases to your human agents when needed."
    },
    {
      question: "Are AI voice solutions secure and compliant?",
      answer: "Yes. Callacy is built with enterprise-grade security standards, encrypted call handling, and configurable compliance controls to meet the requirements of regulated industries."
    }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-black">
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">Frequently Asked Questions About AI Voice Solutions</h2>
         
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

  // Toggle that filters the industry grid. "View All" is the default.
  const [activeCategory, setActiveCategory] = useState<string>("View All");

 const industryCards = [
  {
    title: "Healthcare",
    subtitle: "Patient Experience",
    description:
      "Support patient communication with intelligent voice automation for appointment requests, inquiry handling, follow-ups, and routing urgent calls.",
    icon: Stethoscope,
    href: "/au/industries/healthcare",
    gradient: "from-rose-500 to-pink-600",
    features: ["Appointment booking", "Intake triage", "After-hours", "Follow-ups"],
  },
  {
    title: "Real Estate",
    subtitle: "Sales & Property Management",
    description:
      "Capture buyer and seller inquiries instantly, qualify leads, schedule property viewings, and follow up automatically so no opportunity slips through.",
    icon: Building2,
    href: "/au/industries/real-estate",
    gradient: "from-blue-500 to-indigo-600",
    features: ["Lead qualification", "Inspections", "Maintenance routing", "Follow-ups"],
  },
  {
    title: "Financial Services",
    subtitle: "Advisors & Firms",
    description:
      "Handle client inquiries, appointment scheduling, loan and mortgage queries, and provide professional support for banks, advisors, and financial institutions.",
    icon: Landmark,
    href: "/au/industries/financial-services",
    gradient: "from-emerald-500 to-teal-600",
    features: ["Client onboarding", "Appointment booking", "Secure intake", "Compliance-aware"],
  },
  {
    title: "Legal",
    subtitle: "Law Firms & Intake",
    description:
      "Handle client intake conversations professionally, collect initial case details, schedule consultations, and keep communication flowing.",
    icon: Scale,
    href: "/au/industries/legal",
    gradient: "from-violet-500 to-purple-600",
    features: ["Client intake", "Consultation booking", "Conflict screening", "Call logging"],
  },
  {
    title: "Education",
    subtitle: "Schools & Training",
    description:
      "Help manage student inquiries, admissions communication, program information requests, parent calls, and administrative follow-ups.",
    icon: GraduationCap,
    href: "/au/industries/education",
    gradient: "from-cyan-500 to-sky-600",
    features: ["Enrolment queries", "Fee questions", "Parent comms", "Smart routing"],
  },
  {
    title: "E-commerce & Retail",
    subtitle: "Online Stores",
    description:
      "Automate customer support, handle order inquiries, product information requests, delivery updates, and after-sales service for online stores.",
    icon: ShoppingCart,
    href: "/au/industries/e-commerce",
    gradient: "from-amber-500 to-orange-600",
    features: ["Order inquiries", "Returns & refunds", "Stock questions", "After-hours"],
  },
  {
    title: "Hospitality & Travel",
    subtitle: "Hotels & Travel",
    description:
      "Improve guest experience by automating reservations, booking inquiries, service requests, confirmations, and travel-related customer support.",
    icon: Plane,
    href: "/au/industries/hospital-travel",
    gradient: "from-fuchsia-500 to-pink-600",
    features: ["Reservations", "Booking changes", "Group inquiries", "Itineraries"],
  },
  {
    title: "Tradies",
    subtitle: "Trades & Services",
    description:
      "Manage service requests, quote inquiries, emergency callouts, appointment confirmations, and customer coordination for trades and home services.",
    icon: Wrench,
    href: "/au/industries/tradies",
    gradient: "from-emerald-500 to-teal-600",
    features: ["Emergency callouts", "Job booking", "On-the-spot quotes", "Skill-based routing"],
  },
  {
    title: "Automotive",
    subtitle: "Service & Sales",
    description:
      "Assist with service bookings, test drive requests, customer inquiries, trade-in interest, and parts-related calls.",
    icon: Car,
    href: "/au/industries/automotive",
    gradient: "from-orange-500 to-amber-600",
    features: ["Service bookings", "Parts inquiries", "Rego inspections", "Quote requests"],
  },
  {
    title: "Recruitment & HR",
    subtitle: "Hiring & HR",
    description:
      "Streamline hiring workflows with AI voice conversations that help screen applicants, answer candidate questions, and schedule interviews.",
    icon: Users,
    href: "/au/industries/recruitment-hr",
    gradient: "from-yellow-500 to-orange-600",
    features: ["Candidate screening", "Interview scheduling", "Reference checks", "Follow-ups"],
  },
  {
    title: "Government",
    subtitle: "Public Services",
    description:
      "Provide efficient public service communication, handle citizen inquiries, appointment scheduling, and information requests with professional tone.",
    icon: Globe,
    href: "/au/industries/government",
    gradient: "from-slate-600 to-blue-700",
    features: ["Citizen queries", "Appointment booking", "Department routing", "Info requests"],
  },
  {
    title: "Security",
    subtitle: "Monitoring & Patrol",
    description:
      "Manage alarm responses, service inquiries, quote requests, and customer support for security systems and protection services.",
    icon: Shield,
    href: "/au/industries/security",
    gradient: "from-zinc-700 to-slate-800",
    features: ["Alarm callouts", "Monitoring queries", "Patrol requests", "Scheduling"],
  },
  {
    title: "Medical Clinic",
    subtitle: "Clinics & Practices",
    description:
      "Handle patient inquiries, appointment booking, and follow-ups around the clock so your front desk never misses a call, even at peak times.",
    icon: Hospital,
    href: "/au/industries/medical-clinic",
    gradient: "from-sky-500 to-blue-600",
    features: ["Patient inquiries", "Appointment booking", "Follow-ups", "After-hours"],
  },
  {
    title: "Dental",
    subtitle: "Dental Clinics",
    description:
      "Book check-ups, send reminders, and answer billing and treatment questions with a calm, reassuring voice for nervous patients.",
    icon: Smile,
    href: "/au/industries/dental",
    gradient: "from-teal-500 to-cyan-600",
    features: ["Appointment booking", "Reminders", "Billing queries", "Recalls"],
  },
  {
    title: "Chiropractor",
    subtitle: "Allied Health",
    description:
      "Keep your appointment book full with automated bookings, reminders, and new-patient handling for chiropractic clinics.",
    icon: Bone,
    href: "/au/industries/chiropractor",
    gradient: "from-emerald-500 to-green-600",
    features: ["Bookings", "Reminders", "New patients", "Follow-ups"],
  },
  {
    title: "Podiatrist",
    subtitle: "Allied Health",
    description:
      "Patient calls answered and appointments booked automatically, day or night, with no extra staff required for your podiatry clinic.",
    icon: Footprints,
    href: "/au/industries/podiatrist",
    gradient: "from-indigo-500 to-violet-600",
    features: ["Appointment booking", "Patient calls", "Reminders", "After-hours"],
  },
  {
    title: "Physiotherapist",
    subtitle: "Allied Health",
    description:
      "Book sessions and answer patient calls without interrupting treatment, keeping your physio schedule full around the clock.",
    icon: Activity,
    href: "/au/industries/physiotherapist",
    gradient: "from-cyan-500 to-teal-600",
    features: ["Session booking", "Reminders", "Patient calls", "Rebooking"],
  },
  {
    title: "Vet",
    subtitle: "Veterinary Clinics",
    description:
      "Every call answered and every appointment booked without interrupting care, built for busy veterinary clinics.",
    icon: PawPrint,
    href: "/au/industries/vet",
    gradient: "from-amber-500 to-yellow-600",
    features: ["Appointment booking", "Patient calls", "Reminders", "After-hours"],
  },
  {
    title: "Tire Shop",
    subtitle: "Automotive Services",
    description:
      "Appointment bookings and customer calls handled automatically, so your tyre shop keeps a full calendar without the admin.",
    icon: CircleDot,
    href: "/au/industries/tire-shop",
    gradient: "from-zinc-600 to-slate-700",
    features: ["Bookings", "Customer calls", "Quotes", "Reminders"],
  },
  {
    title: "Car Wash",
    subtitle: "Automotive Services",
    description:
      "Take bookings and answer customer calls automatically, 24/7, so your car wash stays busy without the extra effort.",
    icon: Droplets,
    href: "/au/industries/car-wash",
    gradient: "from-blue-500 to-cyan-600",
    features: ["Bookings", "Customer calls", "Memberships", "Reminders"],
  },
  {
    title: "Mechanic Shop",
    subtitle: "Automotive Services",
    description:
      "Job bookings, customer calls, and follow-ups handled without lifting a finger, built for mechanic shops too busy to answer the phone.",
    icon: Wrench,
    href: "/au/industries/mechanic-shop",
    gradient: "from-orange-500 to-red-600",
    features: ["Job bookings", "Customer calls", "Quotes", "Follow-ups"],
  },
  {
    title: "Car Dealership",
    subtitle: "Automotive Sales",
    description:
      "Qualify leads, book test drives, and handle trade-in and finance inquiries automatically, running for your dealership 24/7.",
    icon: CarFront,
    href: "/au/industries/car-dealership",
    gradient: "from-rose-500 to-orange-600",
    features: ["Lead qualification", "Test drives", "Trade-ins", "Finance queries"],
  },
];

// Group the industry cards above into the four browse categories.
const industryCategories = [
  { title: "Home Services", icon: Wrench, names: ["Tradies", "Security"] },
  { title: "Healthcare", icon: Stethoscope, names: ["Healthcare", "Medical Clinic", "Dental", "Chiropractor", "Podiatrist", "Physiotherapist", "Vet"] },
  { title: "Professional Services", icon: Briefcase, names: ["Real Estate", "Financial Services", "Legal", "Education", "Recruitment & HR", "Government"] },
  { title: "Retail & Hospitality", icon: ShoppingCart, names: ["E-commerce & Retail", "Hospitality & Travel", "Automotive", "Tire Shop", "Car Wash", "Mechanic Shop", "Car Dealership"] },
];

  const features = [
    { title: "Human-Like Voice Conversations", description: "Natural, responsive AI voice interactions designed to feel smooth, conversational, and professional across inbound and outbound calls.", icon: Mic2, color: "text-rose-500", bg: "bg-rose-500/10" },
    { title: "Always Available", description: "Your business stays responsive day and night, including weekends, holidays, and peak inquiry periods.", icon: Clock, color: "text-violet-500", bg: "bg-violet-500/10" },
    { title: "Intelligent Call Routing", description: "When a human needs to step in, Callacy routes conversations seamlessly to the right person or department..", icon: Workflow, color: "text-blue-500", bg: "bg-blue-500/10" },
    { title: "CRM Connectivity", description: "Keep customer interactions in sync in real time across your preferred CRM, sales, and operational tools.", icon: Database, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { title: "Multilingual Communication", description: "Support customers, leads, and teams across regions with voice agents capable of handling conversations in multiple languages.", icon: Globe, color: "text-orange-500", bg: "bg-orange-500/10" },
    { title: "Actionable Analytics", description: "Access conversation insights, transcripts, trends, performance metrics, and customer interaction visibility in one place.", icon: BarChart3, color: "text-cyan-500", bg: "bg-cyan-500/10" },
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
    { step: "01", title: "Connect Your Systems", desc: "Integrate your CRM, communication tools, workflows, and customer data sources to keep conversations connected.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { step: "02", title: "Configure Your AI Agent", desc: "Define your business goals, conversation flows, knowledge base, escalation logic, and preferred customer experience.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { step: "03", title: "Launch Automated Conversations", desc: "Handle incoming calls, outbound outreach, bookings, qualification, routing, and support interactions automatically.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { step: "04", title: "Monitor and Optimize", desc: "Track performance, review conversations, improve workflows, and refine outcomes using real-time analytics.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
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
              <li className="text-foreground">Industries</li>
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
                AI Voice Automation Built for {" "}
                  <span className="bg-gradient-to-r from-rose-500 via-primary to-orange-500 bg-clip-text text-transparent">
                   Industry-Specific Workflows
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-lg">
                  Every business handles conversations differently. That’s why Callacy delivers AI voice solutions designed to adapt to industry-specific workflows, customer expectations, and operational needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all hover:scale-105 active:scale-95 text-center">
                    Start Free Trial
                  </a>
                 
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm text-muted-foreground font-medium">
                  <div className="flex items-center gap-2"><Zap size={16} className="text-rose-500" /> 24/7 Call Handling</div>
                  <div className="flex items-center gap-2"><Workflow size={16} className="text-violet-500" /> CRM Integrations</div>
                  <div className="flex items-center gap-2"><Users size={16} className="text-blue-500" /> Human Handoff</div>
                       <div className="flex items-center gap-2"><Workflow size={16} className="text-violet-500" /> 80+ Languages</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-border/60 bg-white dark:bg-black">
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
                  <div className="p-8 space-y-6 bg-slate-50 dark:bg-black/50">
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
                  className="absolute -right-6 top-1/4 p-4 rounded-2xl bg-white dark:bg-black border border-border/60 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <BarChart3 className="text-emerald-500" size={18} />
                    <span className="text-xs font-bold text-foreground uppercase tracking-tight">ROI UP 42%</span>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -left-10 bottom-1/4 p-4 rounded-2xl bg-white dark:bg-black border border-border/60 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <Globe className="text-violet-500" size={18} />
                    <span className="text-xs font-bold text-foreground uppercase tracking-tight">80+ LANGUAGES</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* Industries Grid */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-sm font-medium mb-4">
                  Our Industries
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
                  AI Voice Solutions for {" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Every Industry
                  </span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
             Callacy AI voice platform is built for industries, helping businesses automate conversations with context, speed, and consistency.
                </p>
              </div>
              {/* Category toggles — "View All" is the default */}
              <div className="mb-12 flex flex-wrap justify-center gap-3">
                {["View All", ...industryCategories.map((c) => c.title)].map((label) => {
                  const active = activeCategory === label;
                  return (
                    <button
                      key={label}
                      onClick={() => setActiveCategory(label)}
                      className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-all ${
                        active
                          ? "bg-red-600 text-white border-transparent shadow-lg shadow-violet-500/20"
                          : "bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-violet-400"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <motion.div
                key={activeCategory}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {(activeCategory === "View All"
                  ? industryCards
                  : industryCards.filter((c) =>
                      industryCategories
                        .find((cat) => cat.title === activeCategory)
                        ?.names.includes(c.title)
                    )
                ).map((industry) => (
                  <motion.div
                    key={industry.title}
                    variants={fadeInUp}
                    whileHover={{ y: -8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <Link href={industry.href} className="block h-full">
                      <div className="h-full relative group cursor-pointer">
                        <div
                          className={`absolute -inset-2 bg-gradient-to-r ${industry.gradient} rounded-[2rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
                        />

                        <div className="h-full relative rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-black overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                          <div className={`h-2 w-full bg-gradient-to-r ${industry.gradient}`} />

                          <div className="p-8">
                            <div className="flex items-center gap-4 mb-6">
                              <div
                                className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${industry.gradient} text-white`}
                              >
                                <industry.icon className="w-6 h-6" />
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                                  {industry.title}
                                </h3>
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                                  {industry.subtitle}
                                </p>
                              </div>
                            </div>

                            <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed">
                              {industry.description}
                            </p>

                            <div className="flex flex-wrap gap-2">
                              {industry.features.map((feature, fIndex) => (
                                <span
                                  key={fIndex}
                                  className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/5"
                                >
                                  {feature}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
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
                  Why Industry Teams Choose {" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Callacy
                  </span>
                </h2>
                <p>Callacy helps organizations modernize communication without sacrificing customer experience.</p>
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
          <section className="py-32 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8 relative">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-24">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4">
                  How It Works
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                  How Callacy AI Works for{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Your Industry
                  </span>
                </h2>
                <p className="text-muted-foreground">Deploy an industry-trained AI voice agent in four simple steps.</p>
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
                  AI Industry Use{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Cases
                  </span>
                </h2>
                <p className="text-muted-foreground">Real-world tasks our AI agents handle across every industry, every day.</p>
              </div>
              <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
                {[
                  { label: "Appointment Scheduling", color: "text-rose-500 bg-rose-500/10" },
                  { label: "Lead Qualification", color: "text-violet-500 bg-violet-500/10" },
                  { label: "Customer Inquiry Handling", color: "text-blue-500 bg-blue-500/10" },
                  { label: "Service Dispatch Coordination", color: "text-emerald-500 bg-emerald-500/10" },
                  { label: "Booking Management", color: "text-orange-500 bg-orange-500/10" },
                  { label: "Consultation Scheduling", color: "text-cyan-500 bg-cyan-500/10" },
                  { label: "Candidate Screening", color: "text-fuchsia-500 bg-fuchsia-500/10" },
                  { label: "Follow-Up Calls", color: "text-yellow-600 bg-yellow-500/10" },
                    { label: "After-Hours Call Handling", color: "text-yellow-600 bg-yellow-500/10" },
                      { label: "Internal Call Routing", color: "text-yellow-600 bg-yellow-500/10" },
                        { label: "FAQ Automation", color: "text-yellow-600 bg-yellow-500/10" },
                          { label: "Customer Status Updates", color: "text-yellow-600 bg-yellow-500/10" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl border border-border/60 bg-white dark:bg-black hover:shadow-md transition-all cursor-default"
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
        <PublicFooter/>
      </div>
    </>
  );
}
