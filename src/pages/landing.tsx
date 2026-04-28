import { useState, useEffect, useRef } from "react";
import { type CountryPricingConfig, COUNTRY_CONFIGS, ALL_COUNTRY_CODES, COUNTRY_ROUTES } from "@/lib/country-pricing";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  Zap,
  Building2,
  Stethoscope,
  Scale,
  Wrench,
  Play,
  Check,
  ArrowRight,
  Clock,
  Globe,
  Shield,
  Sparkles,
  MessageSquare,
  Calendar,
  Webhook,
  GitBranch,
  Plug,
  Star,
  TrendingUp,
  Landmark,
  CheckCircle2,
  GraduationCap,
  ShoppingCart,
  Plane,
  UtensilsCrossed,
  Car,
  Heart,
  Users,
  Search,
  AlertTriangle,
  UserCheck,
  Headphones,
  BellRing,
  Ticket,
  Brain,
} from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import { ConversationDemo, ConversationDemoHandle } from "@/components/conversation-demo";
import { VibeBuilderWidgetDemo, VibeBuilderWidgetDemoHandle } from "@/components/vibe-builder-widget-demo";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const FAQ_CATEGORIES = [
  {
    label: "AI Calling",
    icon: "📞",
    items: [
      {
        question: "How does Callacy handle inbound calls?",
        answer: "Callacy answers every inbound call instantly with a natural-sounding AI voice agent. It understands caller intent, collects information, books appointments, answers FAQs, and routes complex calls to a live agent — all without hold music or IVR menus.",
      },
      {
        question: "How natural does the AI voice sound?",
        answer: "Our AI agents use state-of-the-art voice synthesis technology. Callers often can't tell they're speaking with an AI. The voices are natural, responsive, and handle complex conversations with appropriate pauses and intonations.",
      },
      {
        question: "What happens if the AI can't handle a call?",
        answer: "You can configure fallback options including transferring to a live agent, taking a voicemail, or scheduling a callback. The AI recognises when it needs human assistance and handles the transition smoothly — preserving full context for the agent.",
      },
      {
        question: "Can a human agent jump into a live call?",
        answer: "Yes. Callacy's Live Human Takeover lets authorised team members listen in and take over any active AI call in real time. The AI hands off seamlessly with no disruption to the caller experience.",
      },
      {
        question: "Can I keep my existing phone number?",
        answer: "Yes. You can port your existing business number to Callacy or use call forwarding. We also provide new local and toll-free numbers if you prefer.",
      },
    ],
  },
  {
    label: "Automation",
    icon: "⚙️",
    items: [
      {
        question: "What is the Automation Engine?",
        answer: "The Callacy Automation Engine is an event-driven workflow system that runs actions automatically based on triggers. When a call ends, a form is submitted, or a condition is met, the engine fires rules — sending follow-ups, updating records, triggering outbound calls, and more — without any manual effort.",
      },
      {
        question: "What is Custom Workflow Automation?",
        answer: "Custom Workflow Automation lets you build multi-step business workflows using natural language. Just describe what you want — 'Call all leads from last week every Monday at 9 AM, then send a follow-up SMS if no answer' — and Callacy compiles it into a live, executable workflow. No coding required.",
      },
      {
        question: "How does the Smart Prompt Generator work?",
        answer: "The Smart Prompt Generator analyses your business type, industry, and goals, then auto-generates a fully structured AI agent prompt for you. It uses a 9-section architecture covering persona, tasks, tone, escalation rules, and more — so your agent is production-ready out of the box.",
      },
      {
        question: "Can workflows be scheduled to run automatically?",
        answer: "Yes. Callacy's NL Workflow Scheduler supports one-time scheduled runs and recurring schedules (daily, weekdays, weekly, monthly) with full timezone support. Workflows fire automatically in the background — no manual triggering needed.",
      },
      {
        question: "What is the AI Business Assistant?",
        answer: "The AI Business Assistant is a chat-based interface inside your dashboard that helps you set up and manage your business using plain language. Ask it to create agents, configure workflows, update pricing, draft prompts, or pull reports — it handles the work for you using tool-calling AI.",
      },
    ],
  },
  {
    label: "Business Features",
    icon: "💼",
    items: [
      {
        question: "How does Automated Appointment Booking work?",
        answer: "Callacy's AI agent can book, reschedule, and cancel appointments during live phone calls. It checks real-time availability, confirms slots with callers verbally, and syncs directly to your calendar — no human needed. Callers simply say when they're available and the AI handles the rest.",
      },
      {
        question: "What is the Quote Automation feature?",
        answer: "Quote Automation lets your AI agent generate accurate price quotes during a call. The agent gathers job details from the caller, applies your pricing rules, and delivers a quote verbally — or sends it via SMS or email immediately after the call. Quotes can be approved, revised, or converted to invoices automatically.",
      },
      {
        question: "How does Invoice Automation work?",
        answer: "Callacy can automatically generate and send invoices after a job is completed, a quote is accepted, or a trigger condition is met. Invoices are created from your pricing rules, branded with your business details, and dispatched via email with a payment link — reducing manual admin to zero.",
      },
      {
        question: "What is the Pricing Engine?",
        answer: "The Pricing Engine stores your service rates, labour costs, and business rules in a structured format your AI agent can access in real time during calls. It supports tiered pricing, conditional rates, add-ons, and discounts — so your AI always quotes accurately based on your actual pricing.",
      },
      {
        question: "Can Callacy handle CRM and customer management?",
        answer: "Yes. Callacy includes a built-in CRM that tracks every customer interaction, call history, quotes, invoices, and appointments. Customer records are created and updated automatically from call data, so your team always has full context without manual data entry.",
      },
    ],
  },
  {
    label: "Pricing & Setup",
    icon: "🚀",
    items: [
      {
        question: "How long does setup take?",
        answer: "Most businesses are up and running within 30 minutes. Create your AI agent using the Smart Prompt Generator, connect your phone number, and configure your workflows. Templates for common industries speed up the process even further.",
      },
      {
        question: "Is there a free trial?",
        answer: "Yes. Every new account starts with free trial minutes so you can experience Callacy's full call quality before committing. No credit card required to start.",
      },
      {
        question: "How does billing work for calls?",
        answer: "Callacy uses a minute-first billing model. You're charged per minute of actual call time. Subscription plans include a monthly minute allocation, and additional minutes are billed at a per-minute rate. There are no setup fees or per-call charges on top.",
      },
      {
        question: "Is my data secure?",
        answer: "Absolutely. We use enterprise-grade AES-256-GCM encryption for all stored credentials, and all calls and transcripts are secured in transit and at rest. HIPAA-compliant options are available for healthcare providers. You have full control over data retention policies.",
      },
      {
        question: "Do you support white-label and agency accounts?",
        answer: "Yes. Callacy is built for agencies. You can white-label the entire platform with your own branding, manage multiple client accounts from a single dashboard, set custom pricing for your clients, and offer the full Callacy feature set under your own brand.",
      },
    ],
  },
];

const FAQ_ITEMS = FAQ_CATEGORIES.flatMap(cat => cat.items);

export default function Landing({ countryConfig }: { countryConfig?: CountryPricingConfig } = {}) {
  const [email, setEmail] = useState("");
  const [activeFaqCategory, setActiveFaqCategory] = useState(0);
  const demoRef = useRef<ConversationDemoHandle>(null);
  const vibeBuilderRef = useRef<VibeBuilderWidgetDemoHandle>(null);
  const [customAgent, setCustomAgent] = useState<{ demoToken: string; agentName: string } | null>(null);

  const pricing = countryConfig ?? COUNTRY_CONFIGS.us;

  useEffect(() => {
    const isCountryPage = !!countryConfig;

    document.title = isCountryPage
      ? countryConfig!.pageTitle
      : "Callacy AI – AI Phone Agents for Business | Inbound & Outbound Call Automation";

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const desc = isCountryPage
      ? countryConfig!.metaDescription
      : "Callacy AI is the leading AI phone agent platform. Automate inbound and outbound calls 24/7 — book appointments, qualify leads, follow up, and escalate. No scripts. No IVRs. Just intelligent voice AI that converts.";
    setMeta("description", desc);
    setMeta("og:title", isCountryPage ? countryConfig!.pageTitle : "Callacy AI – AI Phone Agents for Business | Call Automation Platform", true);
    setMeta("og:description", isCountryPage ? countryConfig!.ogDescription : "Automate inbound and outbound calls 24/7. Book appointments, qualify leads, and convert callers with AI that understands intent and takes real action — no scripts, no IVRs.", true);
    const canonicalUrl = isCountryPage
      ? `https://callacy.com/${countryConfig!.country}`
      : "https://callacy.com/";
    setMeta("og:url", canonicalUrl, true);
    setMeta("twitter:title", isCountryPage ? countryConfig!.pageTitle : "Callacy AI – AI Phone Agents for Business");
    setMeta("twitter:description", isCountryPage ? countryConfig!.metaDescription : "Automate inbound and outbound calls 24/7. Book appointments, qualify leads, and convert callers with AI that understands intent and takes action.");

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // hreflang for country pages — helps Google route the right page to the right region
    const existingHreflangs = document.querySelectorAll('link[rel="alternate"][hreflang]');
    existingHreflangs.forEach(el => el.parentNode?.removeChild(el));
    if (isCountryPage) {
      ALL_COUNTRY_CODES.forEach(code => {
        const link = document.createElement("link");
        link.setAttribute("rel", "alternate");
        link.setAttribute("hreflang", COUNTRY_CONFIGS[code].currency === "GBP" ? "en-GB"
          : COUNTRY_CONFIGS[code].currency === "AUD" ? "en-AU"
          : COUNTRY_CONFIGS[code].currency === "NZD" ? "en-NZ"
          : COUNTRY_CONFIGS[code].currency === "CAD" ? "en-CA"
          : "en-US");
        link.setAttribute("href", `https://callacy.com${COUNTRY_ROUTES[code]}`);
        document.head.appendChild(link);
      });
      const xDefault = document.createElement("link");
      xDefault.setAttribute("rel", "alternate");
      xDefault.setAttribute("hreflang", "x-default");
      xDefault.setAttribute("href", "https://callacy.com/");
      document.head.appendChild(xDefault);
    }

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        "name": item.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.answer,
        },
      })),
    };
    const existingFaqScript = document.getElementById("faq-schema");
    if (existingFaqScript) existingFaqScript.remove();
    const faqScript = document.createElement("script");
    faqScript.id = "faq-schema";
    faqScript.type = "application/ld+json";
    faqScript.text = JSON.stringify(faqSchema);
    document.head.appendChild(faqScript);

    return () => {
      const s = document.getElementById("faq-schema");
      if (s) s.remove();
    };
  }, []);

  // Prevent mobile pull-to-refresh while vibe builder is open, animation is running, or demo call is active
  useEffect(() => {
    let lockCount = 0;
    const applyLock = () => { document.body.style.overscrollBehavior = 'none'; };
    const removeLock = () => { document.body.style.overscrollBehavior = ''; };
    const onLock = () => { lockCount++; applyLock(); };
    const onUnlock = () => { lockCount = Math.max(0, lockCount - 1); if (lockCount === 0) removeLock(); };
    window.addEventListener('callacy:scrollLock', onLock);
    window.addEventListener('callacy:scrollUnlock', onUnlock);
    return () => {
      window.removeEventListener('callacy:scrollLock', onLock);
      window.removeEventListener('callacy:scrollUnlock', onUnlock);
      removeLock();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <nav aria-label="Main navigation" className="fixed top-0 left-0 right-0 z-50 glassmorphism border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="Callacy logo" width="36" height="36" fetchPriority="high" className="w-9 h-9 rounded-xl object-cover" />
              <span className="text-xl font-bold bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                Callacy
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#workflows" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">Workflows</a>
              <a href="#nl-workflow" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-how-it-works">How It Works</a>
              <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-pricing">Pricing</a>
              <Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-blog">Blog</Link>
              <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="link-docs">Docs</Link>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              {window.location.hostname === 'callacy.com' ? (
                <a href="https://app.callacy.com/login" className="hidden sm:block">
                  <Button variant="ghost" data-testid="button-login">Log In</Button>
                </a>
              ) : (
                <a href="https://app.callacy.com/login" className="hidden sm:block">
                  <Button variant="ghost" data-testid="button-login">Log In</Button>
                </a>
              )}
              {window.location.hostname === 'callacy.com' ? (
                <a href="https://app.callacy.com/signup">
                  <Button className="bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90 text-sm px-3 sm:px-4" data-testid="button-signup">
                    <span className="sm:hidden">Start Free</span>
                    <span className="hidden sm:inline">Start Free Trial</span>
                  </Button>
                </a>
              ) : (
                <a href="https://app.callacy.com/signup">
                  <Button className="bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90 text-sm px-3 sm:px-4" data-testid="button-signup">
                    <span className="sm:hidden">Start Free</span>
                    <span className="hidden sm:inline">Start Free Trial</span>
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main id="main-content">
      {/* Hero Section */}
      <section id="hero" aria-label="Callacy AI – AI Phone Agent Platform for Business" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-700/10 via-red-800/5 to-background" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 text-amber-600 text-sm font-bold mb-8 animate-pulse">
              <Zap className="w-4 h-4" />
              REVOLUTIONARY AI BREAKTHROUGH
            </span>
            
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-6" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              <span className="block">The World's First Truly</span>
              <span className="block bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
                Intelligent
              </span>
              <span className="block">Phone AI That Thinks, Speaks & Acts</span>
            </h1>
            
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
              Callacy goes beyond answering calls. It understands intent, takes action, and turns conversations into real business outcomes — automatically. The leading AI phone agent platform.
            </p>
            
            <p className="text-sm sm:text-base text-muted-foreground max-w-3xl mx-auto mb-10">
              Handle inbound and outbound calls 24/7 with our AI call automation platform. Book appointments, qualify leads, escalate issues, and notify your team — with Voice AI for businesses that converts at <span className="text-primary font-bold">12x higher rates</span> than human agents, without scripts or rigid IVRs. The AI phone answering service and AI receptionist alternative you've been waiting for.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <a href="https://app.callacy.com/signup">
                <Button size="lg" className="bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90 text-lg px-8 py-6 shadow-lg shadow-red-700/25" data-testid="button-hero-trial">
                  Start Dominating Today
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6"
                data-testid="button-watch-demo"
                onClick={() => {
                  document.getElementById("demo-section")?.scrollIntoView({ behavior: "smooth" });
                  setTimeout(() => demoRef.current?.start(), 400);
                }}
              >
                <Play className="w-5 h-5 mr-2" />
                See It In Action
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /><span className="text-primary font-semibold">1 month free</span><span className="text-muted-foreground text-xs font-normal">(capped at 90 min)</span></span>
              <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Setup in 5 minutes</span>
              <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> No credit card required</span>
            </div>
          </motion.div>
          
          {/* Live AI Demo directly in hero */}
          <motion.div
            id="demo-section"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 w-full"
          >
            <ConversationDemo
              ref={demoRef}
              onBuildWebsite={(url) => vibeBuilderRef.current?.open(url)}
              customDemoToken={customAgent?.demoToken}
            />
          </motion.div>
        </div>
      </section>

      {/* Voice → Action Section - The Differentiator */}
      <section id="features" aria-label="From Conversation to Action – Callacy AI Core Features" className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-rose-600/5 dark:bg-rose-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-red-700/10 to-red-800/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Callacy is Classy..!!
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
              From Conversation to Action —{" "}
              <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
                Automatically
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Callacy doesn't just talk to callers. It listens, understands intent, and triggers real workflows across your business in real time. The AI call agent platform that handles AI inbound calls and AI outbound calls with intelligent AI call handling.
            </p>
          </motion.div>

          {/* Action Examples */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-12"
          >
            <p className="text-center text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider mb-8 font-medium">
              When a caller speaks, Callacy can:
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { 
                  icon: AlertTriangle, 
                  trigger: "Detect cancellation intent", 
                  action: "Create a support ticket + notify a manager",
                  color: "from-amber-500 to-orange-500"
                },
                { 
                  icon: TrendingUp, 
                  trigger: "Identify high-value leads", 
                  action: "Alert sales instantly",
                  color: "from-green-500 to-emerald-500"
                },
                { 
                  icon: BellRing, 
                  trigger: "Detect urgency or frustration", 
                  action: "Escalate the call immediately",
                  color: "from-red-500 to-rose-500"
                },
                { 
                  icon: Calendar, 
                  trigger: "Confirm booking intent", 
                  action: "Schedule an appointment automatically",
                  color: "from-blue-500 to-cyan-500"
                },
                { 
                  icon: Headphones, 
                  trigger: "Missed human pickup", 
                  action: "AI takes over seamlessly, human can join anytime",
                  color: "from-purple-500 to-violet-500"
                },
                { 
                  icon: Ticket, 
                  trigger: "Issue reported", 
                  action: "Log details + send follow-up via email/SMS",
                  color: "from-pink-500 to-rose-500"
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="group relative p-5 rounded-2xl bg-white dark:bg-white/5 backdrop-blur-sm border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity`} />
                  <div className="relative flex items-start gap-4">
                    <div className={`flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-900 dark:text-white font-medium mb-1">{item.trigger}</p>
                      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                        <ArrowRight className="w-3 h-3 flex-shrink-0 text-primary" />
                        <span>{item.action}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Reinforcement Line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <div className="inline-block p-6 rounded-2xl bg-gradient-to-r from-red-700/5 via-red-800/5 to-pink-500/5 dark:from-red-700/10 dark:via-red-800/10 dark:to-pink-500/10 border border-primary/20">
              <p className="text-slate-500 dark:text-slate-400 text-lg mb-2">This is not a chatbot on the phone.</p>
              <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Callacy is an{" "}
                <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
                  autonomous voice workflow engine
                </span>.
              </p>
            </div>
          </motion.div>

          {/* Core Capabilities Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-12 grid md:grid-cols-3 gap-4"
          >
            <Link href="/voice-workflow-automation">
              <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-all cursor-pointer group hover:shadow-lg">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center">
                    <GitBranch className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold group-hover:text-primary transition-colors">Voice Workflow Automation</h3>
                </div>
                <p className="text-sm text-muted-foreground">Turn phone calls into automated actions</p>
                <div className="mt-3 flex items-center text-sm text-primary font-medium">
                  Learn more <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
            <Link href="/missed-call-automation">
              <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-all cursor-pointer group hover:shadow-lg">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                    <Headphones className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold group-hover:text-primary transition-colors">Missed Call Automation</h3>
                </div>
                <p className="text-sm text-muted-foreground">Human first, AI always ready</p>
                <div className="mt-3 flex items-center text-sm text-primary font-medium">
                  Learn more <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
            <Link href="/white-label-ai-calling">
              <div className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-all cursor-pointer group hover:shadow-lg">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold group-hover:text-primary transition-colors">White-Label AI Calling</h3>
                </div>
                <p className="text-sm text-muted-foreground">Launch your own AI calling platform</p>
                <div className="mt-3 flex items-center text-sm text-primary font-medium">
                  Learn more <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* NL Workflow Automation — Redesigned */}
      <section id="nl-workflow" aria-label="Natural Language Workflow Automation – Build AI Workflows in Plain English" className="py-32 relative overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-red-50/50 to-rose-50/30 dark:from-slate-950 dark:via-red-950/20 dark:to-slate-950" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-700/25 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-700/15 to-transparent" />
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 left-0 w-[550px] h-[550px] bg-red-600/8 rounded-full blur-[130px]" />
          <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-rose-500/6 rounded-full blur-[110px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[250px] bg-red-700/4 rounded-full blur-[90px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── Hero: two-column ── */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center mb-28">

            {/* Left — text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-700/10 border border-red-700/25 text-red-700 dark:text-red-400 text-sm font-semibold mb-7">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                Natural Language Workflow Automation
              </div>

              <h2 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-foreground leading-[1.08] mb-6">
                Just{" "}
                <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                  Describe It.
                </span>
                <br />AI Does the Rest.
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
                Type a workflow in plain English. Callacy compiles it into a live, multi-step business workflow — real phone calls, scheduled execution, follow-ups, all running on autopilot.
              </p>

              {/* Stats row */}
              <div className="flex flex-wrap gap-6 mb-10">
                {[
                  { value: "100%", label: "No-code" },
                  { value: "< 60s", label: "To compile" },
                ].map((s) => (
                  <div key={s.label} className="flex flex-col">
                    <span className="text-2xl font-extrabold text-foreground leading-none">{s.value}</span>
                    <span className="text-xs text-muted-foreground mt-1 uppercase tracking-wide font-medium">{s.label}</span>
                  </div>
                ))}
              </div>

              <a href="https://app.callacy.com/signup">
                <Button size="lg" className="bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90 text-white text-base px-8 py-5 shadow-xl shadow-red-700/25 rounded-xl">
                  Build Your First Workflow Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
              <p className="text-muted-foreground text-sm mt-4">No credit card needed.</p>
            </motion.div>

            {/* Right — dark terminal card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/20 border border-white/10 bg-slate-900 ring-1 ring-white/5">
                {/* Window bar */}
                <div className="flex items-center gap-2 px-5 py-3.5 bg-slate-800/80 border-b border-white/8">
                  <span className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="ml-3 text-xs text-slate-400 font-mono tracking-wide">NL Workflow Builder</span>
                  <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    live
                  </span>
                </div>

                {/* Input block */}
                <div className="px-6 pt-5 pb-4">
                  <p className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-3">Your instruction</p>
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-light">
                    "Every Monday at 9 AM, call all leads from last week who didn't book, remind them of our offer, and if they're interested — book them in. If no answer, send a follow-up SMS 2 hours later."
                  </p>
                </div>

                {/* Compiling bar */}
                <div className="mx-6 mb-4 flex items-center gap-3">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-600/50 to-transparent" />
                  <div className="flex items-center gap-1.5 text-xs text-red-400 font-mono font-semibold">
                    <Zap className="w-3.5 h-3.5" />
                    AI Compiling…
                  </div>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-600/50 to-transparent" />
                </div>

                {/* Compiled steps */}
                <div className="px-6 pb-6 space-y-2">
                  <p className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-3">Compiled workflow — 5 steps</p>
                  {[
                    { icon: "🗓️", step: "Schedule", desc: "Every Monday 09:00 AM — recurring", color: "text-blue-400" },
                    { icon: "🔍", step: "Filter", desc: "Leads from last 7 days, no booking", color: "text-violet-400" },
                    { icon: "📞", step: "Call", desc: "Outbound AI call — re-engagement", color: "text-amber-400" },
                    { icon: "📅", step: "Book", desc: "If interested → auto-book calendar", color: "text-emerald-400" },
                    { icon: "💬", step: "SMS", desc: "No answer → follow-up in 2 hours", color: "text-pink-400" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-slate-800/60 border border-white/6 group hover:border-white/12 transition-colors">
                      <span className="text-sm w-6 text-center shrink-0">{item.icon}</span>
                      <span className={`text-xs font-bold w-14 shrink-0 font-mono ${item.color}`}>{item.step}</span>
                      <span className="text-xs text-slate-400">{item.desc}</span>
                      <span className="ml-auto w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── How it works — Redesigned ── */}
          <div className="mb-24">
            {/* Section header */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-3">How it works</p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">From idea to autopilot in <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">4 steps</span></h3>
            </motion.div>

            {/* Steps grid */}
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 relative items-stretch"
            >
              {/* Desktop flow rail */}
              <div className="hidden lg:block absolute top-[28px] left-[calc(25%-12px)] right-[calc(25%-12px)] h-px bg-gradient-to-r from-blue-400 via-violet-400 via-amber-500 to-emerald-500 opacity-25 z-0" />

              {[
                {
                  step: "01",
                  icon: <MessageSquare className="w-6 h-6" />,
                  title: "Describe in Plain English",
                  desc: "Write your workflow like you'd explain it to a colleague. No code, no flowcharts — just natural language.",
                  gradient: "from-blue-500 to-indigo-600",
                  shadow: "shadow-blue-500/30",
                  glow: "group-hover:shadow-blue-500/20",
                  ring: "ring-blue-200 dark:ring-blue-900/60",
                  label: "bg-blue-50 dark:bg-blue-950/40 border-blue-200/80 dark:border-blue-800/50",
                  tag: "text-blue-600 dark:text-blue-400",
                },
                {
                  step: "02",
                  icon: <Brain className="w-6 h-6" />,
                  title: "AI Compiles the Plan",
                  desc: "Our AI extracts tasks, schedules, entities, and logic — then builds a structured execution plan in seconds.",
                  gradient: "from-violet-500 to-purple-600",
                  shadow: "shadow-violet-500/30",
                  glow: "group-hover:shadow-violet-500/20",
                  ring: "ring-violet-200 dark:ring-violet-900/60",
                  label: "bg-violet-50 dark:bg-violet-950/40 border-violet-200/80 dark:border-violet-800/50",
                  tag: "text-violet-600 dark:text-violet-400",
                },
                {
                  step: "03",
                  icon: <Clock className="w-6 h-6" />,
                  title: "Auto-Schedules & Runs",
                  desc: "One-time or recurring — your workflow fires automatically in any timezone, on your exact schedule. Daily, weekly, or a specific date and time.",
                  gradient: "from-amber-500 to-orange-500",
                  shadow: "shadow-amber-500/30",
                  glow: "group-hover:shadow-amber-500/20",
                  ring: "ring-amber-200 dark:ring-amber-900/60",
                  label: "bg-amber-50 dark:bg-amber-950/40 border-amber-200/80 dark:border-amber-800/50",
                  tag: "text-amber-600 dark:text-amber-400",
                },
                {
                  step: "04",
                  icon: <Phone className="w-6 h-6" />,
                  title: "Real Calls & Actions",
                  desc: "AI agents place real outbound calls, book appointments, send follow-ups, and update your CRM — hands-free.",
                  gradient: "from-emerald-500 to-teal-500",
                  shadow: "shadow-emerald-500/30",
                  glow: "group-hover:shadow-emerald-500/20",
                  ring: "ring-emerald-200 dark:ring-emerald-900/60",
                  label: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200/80 dark:border-emerald-800/50",
                  tag: "text-emerald-600 dark:text-emerald-400",
                },
              ].map((card, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="relative flex flex-col items-center text-center group z-10 h-full"
                >
                  {/* Big numbered badge */}
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white text-xl font-black mb-6 shadow-xl ${card.shadow} ring-4 ring-white dark:ring-slate-950 relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-2xl`}>
                    {card.step}
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`w-full flex-1 rounded-2xl border p-6 ${card.label} shadow-md group-hover:shadow-xl ${card.glow} transition-all duration-300 overflow-hidden relative`}
                  >
                    {/* Faint ghost number */}
                    <span className={`absolute -bottom-3 -right-2 text-8xl font-black leading-none select-none opacity-[0.07] ${card.tag} pointer-events-none`}>
                      {card.step}
                    </span>

                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white mx-auto mb-4 shadow-lg relative z-10`}>
                      {card.icon}
                    </div>

                    <p className={`text-[10px] font-extrabold uppercase tracking-widest mb-2 ${card.tag}`}>Step {card.step}</p>
                    <h3 className="font-bold text-foreground text-base mb-2 leading-snug">{card.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed relative z-10">{card.desc}</p>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── Feature pills ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <ul role="list" aria-label="Natural Language Workflow Automation features" className="flex flex-wrap justify-center gap-3 list-none p-0 m-0">
              {[
                { icon: "📞", label: "Real outbound calls" },
                { icon: "🔁", label: "Recurring schedules" },
                { icon: "📅", label: "Calendar booking" },
                { icon: "💬", label: "SMS follow-ups" },
                { icon: "🔍", label: "Lead filtering" },
                { icon: "🔄", label: "CRM sync" },
                { icon: "🧠", label: "Multi-step logic" },
                { icon: "🌍", label: "Timezone aware" },
                { icon: "✨", label: "Zero code required" },
                { icon: "⚡", label: "Sub-60s compile" },
              ].map((tag) => (
                <li key={tag.label} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-foreground/75 bg-white dark:bg-slate-900 border border-border hover:border-red-700/40 hover:text-red-700 shadow-sm transition-all duration-200">
                  <span aria-hidden="true">{tag.icon}</span>
                  {tag.label}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </section>

      {/* Contact Flows Infographic */}
      <section id="workflows" className="py-24 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-rose-50/30 to-slate-50 dark:from-slate-900 dark:via-rose-900/10 dark:to-slate-900" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-red-700/10 via-transparent to-transparent rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Industry-Ready Templates
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Build Humanized{" "}
              <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
                AI Contact Flows
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose from pre-built industry templates and deploy intelligent agents in minutes. No coding required.
            </p>
          </motion.div>

          {/* Central Flow Diagram with Surrounding Use Cases */}
          <div className="grid lg:grid-cols-3 gap-8 items-center mb-16">
            {/* Left Column - Use Cases */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {[
                { icon: Calendar, title: "Appointment Booking", desc: "Smart scheduling with calendar sync", color: "from-red-500 to-red-600" },
                { icon: Zap, title: "Lead Qualification", desc: "Score and route prospects instantly", color: "from-orange-500 to-amber-600" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="flex items-center gap-4 p-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg cursor-pointer group"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Center - Interactive Flow Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded-3xl p-8 border-2 border-primary/20 shadow-2xl">
                {/* Flow Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground">Callacy AI Agent Template</span>
                </div>

                {/* Flow Nodes */}
                <div className="space-y-4">
                  {/* Start Node */}
                  <motion.div
                    animate={{ boxShadow: ["0 0 0 0 rgba(59, 130, 246, 0)", "0 0 0 8px rgba(59, 130, 246, 0.2)", "0 0 0 0 rgba(59, 130, 246, 0)"] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="flex items-center gap-3 p-3 bg-gradient-to-r from-red-700 to-red-800 rounded-xl text-white"
                  >
                    <Play className="w-5 h-5" />
                    <span className="font-medium">Incoming Call</span>
                    <span className="ml-auto text-xs bg-white/20 px-2 py-1 rounded">Trigger</span>
                  </motion.div>

                  <div className="flex justify-center">
                    <motion.div
                      animate={{ scaleY: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="w-0.5 h-6 bg-gradient-to-b from-red-700 to-red-800"
                    />
                  </div>

                  {/* AI Response Node */}
                  <div className="flex items-center gap-3 p-3 bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-700 rounded-xl">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center">
                      <MessageSquare className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <span className="font-medium text-sm">AI Greeting</span>
                      <p className="text-xs text-muted-foreground">Natural language response</p>
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <div className="w-0.5 h-6 bg-gradient-to-b from-rose-500 to-red-500" />
                  </div>

                  {/* Decision Node */}
                  <div className="flex items-center gap-3 p-3 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-700 rounded-xl">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <GitBranch className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <span className="font-medium text-sm">Intent Detection</span>
                      <p className="text-xs text-muted-foreground">Route by customer intent</p>
                    </div>
                  </div>

                  {/* Branch Paths */}
                  <div className="grid grid-cols-2 gap-3">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="p-2 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-lg text-center"
                    >
                      <Check className="w-4 h-4 text-green-600 mx-auto mb-1" />
                      <span className="text-xs font-medium text-green-600">Book Appt</span>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="p-2 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 rounded-lg text-center"
                    >
                      <Phone className="w-4 h-4 text-red-600 mx-auto mb-1" />
                      <span className="text-xs font-medium text-red-600">Transfer</span>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-red-700/20 to-red-800/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-pink-500/20 to-orange-500/20 rounded-full blur-2xl" />
            </motion.div>

            {/* Right Column - Use Cases */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {[
                { icon: MessageSquare, title: "Customer Support", desc: "AI-powered issue resolution", color: "from-emerald-500 to-green-600" },
                { icon: Shield, title: "Payment Recovery", desc: "Empathetic debt collection", color: "from-rose-700 to-red-800" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02, x: -5 }}
                  className="flex items-center gap-4 p-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg cursor-pointer group"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{item.title}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Node Types Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3 mb-16"
          >
            {[
              { label: "Message", color: "bg-red-500" },
              { label: "Listen", color: "bg-orange-500" },
              { label: "Decision", color: "bg-amber-500" },
              { label: "API Call", color: "bg-emerald-500" },
              { label: "Transfer", color: "bg-sky-500" },
              { label: "Collect Data", color: "bg-violet-500" },
              { label: "End Call", color: "bg-slate-500" },
            ].map((node, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1, y: -2 }}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm"
              >
                <div className={`w-3 h-3 rounded-full ${node.color}`} />
                <span className="text-sm font-medium">{node.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeInUp}>
              <Card className="h-full bg-white/80 dark:bg-slate-800/80 backdrop-blur border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center mb-4">
                    <PhoneIncoming className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">Inbound Campaigns</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Seamlessly integrate Knowledgebase Q&A customer support with specific processes, eliminating queue time and achieving partial or complete automation of your most voluminous use cases.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div variants={fadeInUp}>
              <Card className="h-full bg-white/80 dark:bg-slate-800/80 backdrop-blur border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-500 flex items-center justify-center mb-4">
                    <PhoneOutgoing className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">Outbound Campaigns</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    End Robocalls. Take an automated, yet humanized and intelligent approach for SMS, chat and phone calling for always-on or specific campaigns.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div variants={fadeInUp}>
              <Card className="h-full bg-white/80 dark:bg-slate-800/80 backdrop-blur border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center mb-4">
                    <Plug className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">Integrations</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    APIs are available to connect your IVR with our Virtual PBX, supporting any carrier, as well as text for SMS and WhatsApp.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works - Vertical Timeline */}
      <section id="how-it-works" className="py-24 bg-gradient-to-b from-background via-red-700/5 to-background overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.span variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Clock className="w-4 h-4" />
              Go Live in Under 10 Minutes
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              From Idea to{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                Production
              </span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Four simple steps to deploy your AI voice agent. No coding required.
            </motion.p>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Central Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-red-700 to-red-800 -translate-x-1/2 hidden md:block" />
            
            {/* Step 1: Build */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative flex flex-col md:flex-row items-center gap-8 mb-16"
            >
              <div className="flex-1 md:text-right order-2 md:order-1">
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all">
                  <div className="flex items-center gap-3 mb-4 md:justify-end">
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 text-xs font-bold rounded-full">5 MIN</span>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center shadow-lg">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">1. Build Your Agent</h3>
                  <p className="text-muted-foreground mb-4">
                    Select from industry-specific templates and customize your agent's personality and responses.
                  </p>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">Industry Templates</span>
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">Custom Prompts</span>
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">Voice Selection</span>
                  </div>
                </div>
              </div>
              
              {/* Timeline Node */}
              <div className="relative z-10 order-1 md:order-2">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-900"
                >
                  <span className="text-2xl font-bold text-white">1</span>
                </motion.div>
              </div>
              
              <div className="flex-1 order-3 hidden md:block" />
            </motion.div>

            {/* Step 2: Test */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative flex flex-col md:flex-row items-center gap-8 mb-16"
            >
              <div className="flex-1 hidden md:block" />
              
              {/* Timeline Node */}
              <div className="relative z-10">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-900"
                >
                  <span className="text-2xl font-bold text-white">2</span>
                </motion.div>
              </div>
              
              <div className="flex-1">
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-lg">
                      <MessageSquare className="w-6 h-6 text-white" />
                    </div>
                    <span className="px-3 py-1 bg-rose-100 dark:bg-rose-900/30 text-rose-600 text-xs font-bold rounded-full">INSTANT</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">2. Test Conversations</h3>
                  <p className="text-muted-foreground mb-4">
                    Simulate real calls with our AI testing suite. Validate 30+ edge cases automatically.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">Live Preview</span>
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">Edge Case Testing</span>
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">Voice Samples</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Step 3: Deploy */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative flex flex-col md:flex-row items-center gap-8 mb-16"
            >
              <div className="flex-1 md:text-right order-2 md:order-1">
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all">
                  <div className="flex items-center gap-3 mb-4 md:justify-end">
                    <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 text-xs font-bold rounded-full">1 CLICK</span>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">3. Deploy Everywhere</h3>
                  <p className="text-muted-foreground mb-4">
                    One click to go live on phone, web, SMS, and API. Instant global availability.
                  </p>
                  <div className="flex flex-wrap gap-2 md:justify-end">
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">Phone Calls</span>
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">Web Widget</span>
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">SMS & API</span>
                  </div>
                </div>
              </div>
              
              {/* Timeline Node */}
              <div className="relative z-10 order-1 md:order-2">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-900"
                >
                  <span className="text-2xl font-bold text-white">3</span>
                </motion.div>
              </div>
              
              <div className="flex-1 order-3 hidden md:block" />
            </motion.div>

            {/* Step 4: Scale */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative flex flex-col md:flex-row items-center gap-8"
            >
              <div className="flex-1 hidden md:block" />
              
              {/* Timeline Node */}
              <div className="relative z-10">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 1.5 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-900"
                >
                  <span className="text-2xl font-bold text-white">4</span>
                </motion.div>
              </div>
              
              <div className="flex-1">
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg">
                      <Globe className="w-6 h-6 text-white" />
                    </div>
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 text-xs font-bold rounded-full">UNLIMITED</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">4. Scale & Monitor</h3>
                  <p className="text-muted-foreground mb-4">
                    Handle 10,000+ concurrent calls. Real-time analytics, sentiment tracking, and AI-powered insights.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">Live Dashboard</span>
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">Call Analytics</span>
                    <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">Auto-Optimization</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats Strip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          >
            <div className="p-6 bg-white/80 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-bold text-primary mb-1">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime SLA</div>
            </div>
            <div className="p-6 bg-white/80 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-bold text-primary mb-1">&lt;1s</div>
              <div className="text-sm text-muted-foreground">Response Time</div>
            </div>
            <div className="p-6 bg-white/80 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-bold text-primary mb-1">10M+</div>
              <div className="text-sm text-muted-foreground">Calls Handled</div>
            </div>
            <div className="p-6 bg-white/80 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-bold text-primary mb-1">12x</div>
              <div className="text-sm text-muted-foreground">ROI Improvement</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Industries Section - Real-World Applications */}
      <section id="industries" className="py-24 relative overflow-hidden">
        {/* Light gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-700/10 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-rose-500/5 via-transparent to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
              Built for{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                Every Industry
              </span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              See how autonomous AI agents deliver measurable business value across industries
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Stethoscope,
                title: "Healthcare",
                subtitle: "Patient Experience",
                description: "AI agents that handle patient communication end-to-end, from appointment scheduling to follow-ups, with HIPAA-compliant logging.",
                color: "rose",
                features: [
                  "Intelligent scheduling",
                  "Patient intake triage",
                  "Prescription refills",
                  "HIPAA-compliant logging"
                ]
              },
              {
                icon: Building2,
                title: "Real Estate",
                subtitle: "Property Management",
                description: "Autonomous lead qualification, showing scheduling, and tenant communication that keeps your pipeline flowing 24/7.",
                color: "amber",
                features: [
                  "Lead pre-qualification",
                  "Automated showings",
                  "Maintenance requests",
                  "Multi-property sync"
                ]
              },
              {
                icon: Landmark,
                title: "Financial",
                subtitle: "Lending & Services",
                description: "Compliant AI agents that handle customer inquiries, payment processing, and collections with intelligent exception handling.",
                color: "blue",
                features: [
                  "Loan pre-screening",
                  "Payment reminders",
                  "Fraud alert checks",
                  "Complete audit trails"
                ]
              },
            ].map((industry, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="h-full relative group">
                  {/* Decorative background element */}
                  <div className={`absolute -inset-2 bg-gradient-to-r ${
                    industry.color === 'rose' ? 'from-rose-500/20 to-orange-500/20' : 
                    industry.color === 'amber' ? 'from-amber-500/20 to-yellow-500/20' : 
                    'from-blue-500/20 to-cyan-500/20'
                  } rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="h-full relative rounded-3xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500">
                    {/* Header accent */}
                    <div className={`h-2 w-full bg-gradient-to-r ${
                      industry.color === 'rose' ? 'from-rose-500 to-orange-500' : 
                      industry.color === 'amber' ? 'from-amber-500 to-yellow-500' : 
                      'from-blue-500 to-cyan-500'
                    }`} />
                    
                    <div className="p-8">
                      {/* Icon & Title Area */}
                      <div className="flex items-center gap-4 mb-6">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                          industry.color === 'rose' ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-600' : 
                          industry.color === 'amber' ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-600' : 
                          'bg-blue-50 dark:bg-blue-500/10 text-blue-600'
                        }`}>
                          <industry.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{industry.title}</h3>
                          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{industry.subtitle}</p>
                        </div>
                      </div>
                      
                      {/* Description */}
                      <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed">
                        {industry.description}
                      </p>
                      
                      {/* Feature Pills */}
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
              </motion.div>
            ))}
          </motion.div>

          {/* Secondary Industries Grid */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {[
              { icon: GraduationCap, title: "Education", description: "Find courses, scholarships, career guidance", color: "from-emerald-500 to-emerald-600" },
              { icon: ShoppingCart, title: "E-commerce", description: "Product search, price comparison, order tracking", color: "from-purple-500 to-purple-600" },
              { icon: Scale, title: "Legal", description: "Document drafting, lawyer consultation, compliance", color: "from-red-500 to-red-600" },
              { icon: Plane, title: "Travel", description: "Flight bookings, hotel reservations, itinerary planning", color: "from-cyan-500 to-cyan-600" },
              { icon: UtensilsCrossed, title: "Food & Dining", description: "Restaurant bookings, meal planning, nutrition advice", color: "from-pink-500 to-pink-600" },
              { icon: Car, title: "Automotive", description: "Vehicle purchase, insurance, maintenance scheduling", color: "from-yellow-500 to-orange-500" },
              { icon: Heart, title: "Fitness & Wellness", description: "Workout plans, diet tracking, wellness coaching", color: "from-teal-500 to-teal-600" },
              { icon: Users, title: "Job Search", description: "Job matching, resume building, interview prep", color: "from-indigo-500 to-indigo-600" },
              { icon: Globe, title: "Government Services", description: "License renewals, document filing, benefit claims", color: "from-green-500 to-emerald-600" },
              { icon: Wrench, title: "Home Services", description: "Book repairs, technician dispatch, 24/7 emergency support", color: "from-orange-500 to-amber-600" },
              { icon: Search, title: "Market Research", description: "Survey automation, data collection, insights analysis", color: "from-blue-500 to-indigo-600" },
              { icon: Shield, title: "Security", description: "Threat monitoring, incident reporting, safety protocols", color: "from-slate-500 to-slate-600" },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="group relative p-5 rounded-2xl bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-primary/30 transition-all duration-300 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0 shadow-lg shadow-black/10`}>
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{item.title} Agent</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" aria-label="Callacy AI Pricing Plans" className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Simple,{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                Transparent Pricing
              </span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Start with a <span className="text-primary font-semibold">1 month free</span>, no credit card required. Scale as you grow.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-4 inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-5 py-2 text-sm font-medium text-primary">
              <Check className="w-4 h-4 text-green-500" />
              Every new account gets 1 month free
              <span className="text-xs font-normal text-primary/60">· capped at 90 min</span>
            </motion.div>
          </motion.div>

          {countryConfig && (
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="text-sm text-muted-foreground">
                Prices shown in <span className="font-semibold text-foreground">{countryConfig.currency}</span> · {countryConfig.taxNote}
              </span>
              <span className="text-xs bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full font-medium">
                {countryConfig.countryName}
              </span>
            </div>
          )}

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
          >
            {[
              {
                name: "Pay As You Go",
                price: pricing.payg.price,
                period: pricing.payg.period,
                description: "No commitment, pay per use",
                features: [`1 month free`, `Pay ${pricing.payg.overageLabel} after trial`, "3 AI agents", "2 concurrent calls", "1 free phone number", "Basic analytics", "Email support", "Quote, Invoice & Appointment Automation"],
                popular: false,
              },
              {
                name: "Starter",
                price: pricing.starter.price,
                period: pricing.starter.period,
                description: "Perfect for small businesses",
                features: ["500 minutes/month", "3 AI agents", "2 concurrent calls", "1 free phone number", "2 NL Workflow Automations/month", "Basic analytics", "Email support", `${pricing.starter.overageRate} overage`, "Quote, Invoice & Appointment Automation"],
                popular: false,
              },
              {
                name: "Professional",
                price: pricing.professional.price,
                period: pricing.professional.period,
                description: "For growing teams",
                features: ["1,800 minutes/month", "10 AI agents", "5 concurrent calls", "1 free phone number", "5 NL Workflow Automations/month", "Advanced analytics", "Priority support", "CRM integrations", `${pricing.professional.overageRate} overage`, "Quote, Invoice & Appointment Automation"],
                popular: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "",
                description: "For large organizations",
                features: ["Unlimited minutes", "Unlimited agents", "Unlimited concurrent calls", "1 free phone number", "Unlimited NL Workflow Automations", "White-label option", "Dedicated support", "SLA guarantee", "Quote, Invoice & Appointment Automation"],
                popular: false,
              },
            ].map((plan, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className={`h-full relative ${plan.popular ? "border-primary bg-primary/5" : "bg-card/50 border-border/50"}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-gradient-to-r from-red-700 to-red-800 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground">{plan.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-primary" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`w-full ${plan.popular ? "bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90" : ""}`}
                      variant={plan.popular ? "default" : "outline"}
                      data-testid={`button-pricing-${plan.name.toLowerCase()}`}
                      onClick={() => { window.location.href = "https://app.callacy.com/signup"; }}
                    >
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-8">
            <Link href={countryConfig ? `/pricing?country=${countryConfig.country}` : "/pricing"}>
              <Button variant="link" className="text-primary" data-testid="link-full-pricing">
                See Full Pricing Details <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-red-700/5 to-slate-50 dark:from-slate-900 dark:via-red-700/5 dark:to-slate-900" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400 text-sm font-medium mb-6">
              <Star className="w-4 h-4 fill-current" />
              Trusted by 500+ Businesses
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Real Results from{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                Real Businesses
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join hundreds of businesses already transforming their customer communications.
            </p>
          </motion.div>

          {/* Featured Testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="relative bg-gradient-to-br from-red-700/10 via-red-800/10 to-pink-500/10 rounded-3xl p-8 md:p-12 border border-primary/20">
              <div className="absolute top-6 right-8 text-8xl text-primary/10 font-serif">"</div>
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center text-white text-3xl font-bold shadow-xl flex-shrink-0">
                  SC
                </div>
                <div className="flex-1 text-center md:text-left">
                  <p className="text-xl md:text-2xl font-medium mb-6 leading-relaxed">
                    "Callacy AI has transformed how we handle patient calls. We never miss an appointment request now, and our staff can focus on in-person care. It's like having a 24/7 receptionist that never takes a break."
                  </p>
                  <div className="flex items-center justify-center md:justify-start gap-4">
                    <div>
                      <div className="font-bold text-lg">Dr. Sarah Chen</div>
                      <div className="text-muted-foreground">Medical Director, Wellness Medical Group</div>
                    </div>
                    <div className="hidden md:flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-5 h-5 text-yellow-500 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-green-500 text-white text-sm font-medium rounded-full shadow-lg">
                40% increase in bookings
              </div>
            </div>
          </motion.div>

          {/* Other Testimonials */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-6"
          >
            {[
              {
                quote: "Our lead response time went from hours to seconds. We've seen a 40% increase in booked showings since implementing Callacy AI.",
                name: "Marcus Johnson",
                initials: "MJ",
                title: "Broker",
                company: "Premier Realty",
                metric: "40% more showings",
                color: "from-orange-500 to-amber-500",
              },
              {
                quote: "The AI handles our after-hours calls perfectly. Emergency calls get routed immediately, and routine inquiries are handled without waking anyone up.",
                name: "Linda Martinez",
                initials: "LM",
                title: "Owner",
                company: "QuickFix Plumbing",
                metric: "24/7 coverage",
                color: "from-red-700 to-red-800",
              },
            ].map((testimonial, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full bg-white/80 dark:bg-slate-800/80 backdrop-blur border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold shadow-lg flex-shrink-0`}>
                        {testimonial.initials}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-semibold">{testimonial.name}</div>
                            <div className="text-sm text-muted-foreground">{testimonial.title}, {testimonial.company}</div>
                          </div>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className="w-4 h-4 text-yellow-500 fill-current" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">"{testimonial.quote}"</p>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm font-medium rounded-full">
                      <TrendingUp className="w-4 h-4" />
                      {testimonial.metric}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" aria-label="Frequently Asked Questions about Callacy AI" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-0 w-72 h-72 bg-red-700/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-red-800/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-14"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-700/10 border border-red-700/20 text-red-700 dark:text-red-400 text-sm font-medium mb-5">
              <span>Got Questions?</span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                Questions
              </span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to know about Callacy's AI calling, automation, and business features.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {FAQ_CATEGORIES.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveFaqCategory(idx)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                    activeFaqCategory === idx
                      ? "bg-gradient-to-r from-red-700 to-red-800 text-white border-transparent shadow-lg shadow-red-900/20"
                      : "bg-background border-border text-muted-foreground hover:text-foreground hover:border-red-700/40"
                  }`}
                >
                  <span>{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Active Category Questions */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
              <Accordion type="single" collapsible className="w-full" defaultValue="cat-item-0">
                {FAQ_CATEGORIES[activeFaqCategory].items.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`cat-item-${index}`}
                    className="border-b border-border last:border-0"
                  >
                    <AccordionTrigger className="text-left hover:no-underline px-6 py-5 hover:bg-muted/30 transition-colors font-medium">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground px-6 pb-5 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Bottom stats row */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { value: "20+", label: "Platform Features" },
                { value: "30 min", label: "Avg. Setup Time" },
                { value: "24/7", label: "AI Call Coverage" },
                { value: "100%", label: "White-label Ready" },
              ].map((stat, i) => (
                <div key={i} className="text-center p-4 rounded-xl bg-muted/30 border border-border">
                  <div className="text-2xl font-bold bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent mb-1">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" aria-label="Get started with Callacy AI for free" className="py-24 bg-gradient-to-br from-red-700/20 via-red-800/10 to-background relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose-600/20 rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Transform Your{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                Phone Calls?
              </span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of businesses already using Callacy AI to automate their phone communications.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-background/50"
                data-testid="input-cta-email"
              />
              <Button
                className="bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90 whitespace-nowrap"
                data-testid="button-get-started"
                onClick={() => { window.location.href = email ? `https://app.callacy.com/signup?email=${encodeURIComponent(email)}` : "https://app.callacy.com/signup"; }}
              >
                Get Started Free
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground mt-4">
              1 month free · No credit card required. <span className="text-xs opacity-60">(Trial capped at 90 min)</span>
            </p>
          </motion.div>
        </div>
      </section>

      </main>

      {/* Footer */}
      <footer role="contentinfo" aria-label="Callacy AI site footer" className="py-16 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/logo.png" alt="Callacy AI logo" width="36" height="36" loading="lazy" className="w-9 h-9 rounded-xl object-cover" />
                <span className="text-xl font-bold bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                  Callacy AI
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                AI-powered voice agents that transform your business communications.
              </p>
              <div className="flex gap-4">
                <a href="https://twitter.com/callacyai" aria-label="Callacy AI on Twitter" rel="noopener noreferrer" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-twitter">
                  <FaTwitter className="w-5 h-5" aria-hidden="true" />
                </a>
                <a href="https://www.linkedin.com/company/callacy" aria-label="Callacy AI on LinkedIn" rel="noopener noreferrer" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-linkedin">
                  <FaLinkedin className="w-5 h-5" aria-hidden="true" />
                </a>
                <a href="https://github.com/callacyai" aria-label="Callacy AI on GitHub" rel="noopener noreferrer" target="_blank" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-github">
                  <FaGithub className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>
            
            <nav aria-label="Product navigation">
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2" role="list">
                <li><Link href="/voice-workflow-automation" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Voice Workflow Automation</Link></li>
                <li><Link href="/missed-call-automation" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Missed Call Automation</Link></li>
                <li><Link href="/white-label-ai-calling" className="text-sm text-muted-foreground hover:text-foreground transition-colors">White Label AI Calling</Link></li>
                <li><a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-pricing">Pricing</a></li>
                <li><Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-api">API Docs</Link></li>
              </ul>
            </nav>
            
            <nav aria-label="Company navigation">
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2" role="list">
                <li><Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-about">About</Link></li>
                <li><Link href="/blog" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-blog">Blog</Link></li>
                <li><Link href="/careers" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-careers">Careers</Link></li>
                <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-contact">Contact</Link></li>
              </ul>
            </nav>
            
            <nav aria-label="Legal navigation">
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2" role="list">
                <li><Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-privacy">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-terms">Terms of Service</Link></li>
                <li><Link href="/security" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-security">Security</Link></li>
                <li><Link href="/gdpr" className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-testid="footer-link-gdpr">GDPR</Link></li>
              </ul>
            </nav>
          </div>
          
          <div className="border-t border-border/50 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2026 Callacy AI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Demo Vibe Builder — unauthenticated floating widget */}
      <VibeBuilderWidgetDemo
        ref={vibeBuilderRef}
        onCallAgent={(demoToken, agentName) => {
          setCustomAgent({ demoToken, agentName });
          // Scroll to the demo section — use 'start' so it's predictable on mobile.
          // Small delay lets the vibe builder fade finish before we scroll.
          setTimeout(() => {
            document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 200);
        }}
      />
    </div>
  );
}
