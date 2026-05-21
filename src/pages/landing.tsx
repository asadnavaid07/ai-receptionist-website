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
import { FaTwitter, FaLinkedin, FaGithub, FaTiktok, FaInstagram, FaFacebook } from "react-icons/fa";
import { ConversationDemo, ConversationDemoHandle } from "@/components/conversation-demo";
import { VibeBuilderWidgetDemo, VibeBuilderWidgetDemoHandle } from "@/components/vibe-builder-widget-demo";
import PublicHeader from "@/components/layout/public-header";
import HeroComponent from "@/components/Hero";
import PublicFooter from "@/components/layout/public-footer";
import TryItNow from "@/components/TryitNow";
import ConversationAction from "@/components/ConversationAction";
import JustDescribeIt from "@/components/JustDescribeit";
import HowitWorks from "@/components/HowItWorks";
import IndustryTemplate from "@/components/IndustryTemplate";
import Compaign from "@/components/CompaignSection";
import FromIdeaToProduction from "@/components/FromIdeaToProduction";
import BuiltForEveryIndustries from "@/components/BuiltForEveryIndustry";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialSection";
import FAQSection from "@/components/FAQSection";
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
        question: "How does Callacy handle incoming calls?",
        answer: "Every call gets picked up on the first ring by a natural-sounding voice agent. It works out what the caller actually wants, gathers the details, books appointments, answers common questions, and only loops in a human when the conversation genuinely needs one. No hold music, no IVR maze.",
      },
      {
        question: "How natural does the voice actually sound?",
        answer: "Most callers don't realize they're talking to AI for the first minute or two, and many never do. Try the live demo above and judge for yourself — it's literally the same engine that's on the phones.",
      },
      {
        question: "What happens if the AI can't handle something?",
        answer: "It does the smart thing — it escalates. Either to a teammate by SMS or email with a full call summary, or by transferring the call live to whoever's available. Nothing gets dropped.",
      },
      {
        question: "Can a human jump into a live call?",
        answer: "Yes. Any team member can take over mid-call without the caller missing a beat. The AI hands off cleanly and stays around in case it's needed again.",
      },
      {
        question: "Can I keep my existing phone number?",
        answer: "Yes. Port your number across, or use a fresh one Callacy provides. Whatever works for your setup.",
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
const usFAQ_CATEGORIES = [
  {
    label: "AI Calling",
    icon: "📞",
    items: [
      {
        question: "How does Callacy handle incoming calls?",
        answer: "The moment your line rings, Callacy picks up. It greets the caller in a natural voice, listens carefully, works out what they actually need, and takes the right action, booking, answering, routing, or escalating. There is no hold music, no press-one-for-this, no maze. Just a conversation that goes somewhere useful.",
      },
      {
        question: "How natural does the voice actually sound?",
        answer: "Natural enough that most callers never think to ask. Callacy voices are built on real human speech patterns. The tone adjusts based on context. It responds the way a sharp, experienced receptionist would, not the way a recorded script reads. The fastest way to know is to use the live demo at the top of this page. You will hear it in under 30 seconds.",
      },
      {
        question: "What happens if the AI cannot handle something?",
        answer: "It recognizes the limit and escalates cleanly. The call transfers to a live person on your team, with full context already shared, so nobody starts cold. The caller never experiences a jarring handoff or a moment of silence.",
      },
      {
        question: "Can a human jump into a live call?",
        answer: " Yes, at any point. Your team can monitor active calls and step in whenever they want. The caller does not notice a thing. Callacy holds its position until someone takes over.",
      },
      {
        question: "Can I keep my existing phone number?",
        answer: "Yes. Port your current business number across in a few minutes, or use the free number that comes with every plan. Either way, you are live and answering fast.",
      },{
        question: "Is this only for large businesses? ",
        answer: "Not at all. Callacy works just as well for a solo operator running a handful of calls a day as it does for an enterprise team fielding thousands. The setup is the same. The price scales with your actual usage",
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
const USFAQ_ITEMS = usFAQ_CATEGORIES.flatMap(cat => cat.items);
export default function Landing({ countryConfig }: { countryConfig?: CountryPricingConfig } = {}) {
  const [email, setEmail] = useState("");
  const [activeFaqCategory, setActiveFaqCategory] = useState(0);
  const demoRef = useRef<ConversationDemoHandle>(null);
  const vibeBuilderRef = useRef<VibeBuilderWidgetDemoHandle>(null);
  const [customAgent, setCustomAgent] = useState<{ demoToken: string; agentName: string } | null>(null);

  const pricing = countryConfig ?? COUNTRY_CONFIGS.us;
  const isUS = countryConfig?.country === 'us';

  useEffect(() => {
    const isCountryPage = !!countryConfig;

    document.title = isCountryPage
      ? countryConfig!.pageTitle
      : "AI Receptionist for Businesses | Human-Like Voice AI | Callacy";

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
      : "Callacy AI receptionist handles business calls with human-like voice AI, helping teams automate conversations, capture opportunities, and stay available 24/7.";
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
      <PublicHeader countryconfig={countryConfig} />
      <div className='w-full '>
        
     <HeroComponent
          onBuildWebsite={(url) => vibeBuilderRef.current?.open(url)}
          countryConfig={countryConfig}
          eyebrow={isUS ? "Our AI receptionist is always Ready" : undefined}
          headline={isUS ? "The AI Receptionist That Answers Every Call Like a Human" : undefined}
          description={isUS ? "Callacy is an affordable AI receptionist and virtual answering service that picks up every business call in a natural human voice, books appointments, and runs on autopilot." : undefined}
        />
      </div>
      {/* <div className="w-full bg-black">
        <TryItNow
          description={isUS ? "People expect a robotic voice on the other end. What they get with Callacy is a conversation that feels completely real. Pick an industry below, tap the mic, and hear exactly how it sounds before you commit to anything. No sign-up. No pitch. Just 30 seconds to decide for yourself." : undefined}
          rightColumn={isUS ? (
            <ConversationDemo
              countryConfig={countryConfig}
              ref={demoRef}
              onBuildWebsite={(url) => vibeBuilderRef.current?.open(url)}
              customDemoToken={customAgent?.demoToken}
            />
          ) : undefined}
        />
      </div> */}
      {/* <div className='bg-black pt-10 w-full'>
        <ConversationAction/>
      </div> */}
      {/* <JustDescribeIt/>
      <HowitWorks />
      <div className='w-full bg-black pt-20'>

      <IndustryTemplate/></div> */}
      {/* <Compaign/>
      <FromIdeaToProduction/>
      <BuiltForEveryIndustries/>
      <PricingSection/>
      <TestimonialsSection/>
      <FAQSection/> */}
      <main id="main-content">
      {/* Hero Section */}
      <section id="hero" aria-label="Callacy AI – AI Phone Agent Platform for Business" className="relative  flex items-center justify-center pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-700/10 via-red-800/5 to-background" />
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
          
          {/* Live AI Demo directly in hero */}
         
          {!isUS && (
            <div
              id="demo-section"
              className=" w-full"
            >
              <ConversationDemo
                countryConfig={countryConfig}
                ref={demoRef}
                onBuildWebsite={(url) => vibeBuilderRef.current?.open(url)}
                customDemoToken={customAgent?.demoToken}
              />
            </div>
          )}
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
              {isUS
                ? "Ordinary phone tools stop when the call ends. Callacy keeps going. Every call is processed in real context, the words, the tone, the intent, and the right action fires while the caller is still on the line. Nobody on your team has to chase anything down. Nobody has to remember to follow up. The work is already done before anyone hangs up."
                : "Callacy actually does something about what it hears. Every call gets understood in context, and the right action fires the moment it's needed. No human chasing required."}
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
              {(isUS ? [
                { icon: AlertTriangle, trigger: "Hints at canceling", action: "A ticket opens, and the right person on your team gets a heads-up before the call even ends.", color: "from-amber-500 to-orange-500", emoji: "🟠" },
                { icon: TrendingUp, trigger: "Sounds like a high-value lead", action: "Your sales team gets an instant alert so they can step in at exactly the right moment.", color: "from-green-500 to-emerald-500", emoji: "🟢" },
                { icon: BellRing, trigger: "Gets frustrated or urgent", action: "The call escalates live. A human takes over with full context, no awkward handoff.", color: "from-red-500 to-rose-500", emoji: "🔴" },
                { icon: Calendar, trigger: "Wants to book something", action: "The appointment is added straight to your calendar. Confirmed, locked in, done.", color: "from-blue-500 to-cyan-500", emoji: "🔵" },
                { icon: Headphones, trigger: "Calls when no one is around", action: "Callacy steps in seamlessly. A human can always jump in. It is just never required.", color: "from-gray-400 to-gray-500", emoji: "⚪" },
                { icon: Ticket, trigger: "Reports a problem", action: "The details are logged, and a follow-up is automatically sent through the appropriate channel.", color: "from-purple-500 to-violet-500", emoji: "🟣" },
              ] : [
                { icon: AlertTriangle, trigger: "Hints at canceling", action: "Opens a ticket and pings a manager", color: "from-amber-500 to-orange-500", emoji: "🟠" },
                { icon: TrendingUp, trigger: "Sounds like a high-value lead", action: "Alerts the sales team instantly", color: "from-green-500 to-emerald-500", emoji: "🟢" },
                { icon: BellRing, trigger: "Gets frustrated or urgent", action: "Escalates the call right then and there", color: "from-red-500 to-rose-500", emoji: "🔴" },
                { icon: Calendar, trigger: "Wants to book something", action: "Drops the appointment straight into your calendar", color: "from-blue-500 to-cyan-500", emoji: "🔵" },
                { icon: Headphones, trigger: "Calls when no one's around", action: "Steps in seamlessly, a human can jump in any time", color: "from-gray-400 to-gray-500", emoji: "⚪" },
                { icon: Ticket, trigger: "Reports a problem", action: "Logs the details and sends a follow-up by SMS or email", color: "from-purple-500 to-violet-500", emoji: "🟣" },
              ]).map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(0.1 * i, 0.2) }}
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
              <p className="text-slate-500 dark:text-slate-400 text-lg mb-2">{isUS ? "This is not a basic phone menu bolted onto a business line. It is a voice engine that runs your entire call workflow throughout the conversation." : "This isn't a chatbot bolted onto a phone line. It's an autonomous voice engine that runs your workflows while the call is still happening."}</p>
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
                <p className="text-sm text-muted-foreground">{isUS ? "Every call automatically triggers the next action. Bookings, tickets, and alerts are all handled as soon as intent is clear." : "Turn ordinary phone calls into automated follow-throughs. Bookings, tickets, alerts, the lot."}</p>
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
                <p className="text-sm text-muted-foreground">{isUS ? "When your team is unavailable, your virtual receptionist steps in. Nothing slips past a weekend, midnight, or lunch break" : "Human first, AI is always on standby. Nothing slips past midnight, weekends, or lunch breaks."}</p>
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
                <p className="text-sm text-muted-foreground">{isUS ? "Launch your own branded voice platform built on top of ours. Ready to deploy, ready to resell." : "Spin up your own branded voice platform on top of ours, ready to resell."}</p>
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
                  Describe It
                </span>
                <br />Callacy  Does the Rest.
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
               {isUS?"You already know what you want your business to do. Write it down the way you would explain it to a new hire over coffee. Callacy reads it, pulls out every step and condition, and compiles it into a real working automation in under 60 seconds. No flowcharts. No developers. No back-and-forth.":"   Type a workflow the way you'd explain it to a teammate over coffee. Callacy reads it, compiles it into a real multi-step automation, and runs it on autopilot. Real calls, real schedules, real follow-ups."

               }
            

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
                    "Every Monday at 9 AM, call all leads from last week who didn't book. Remind them of our offer, and if they're interested, book them in. If no one picks up, send a follow-up SMS two hours later"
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
            <div className="text-center mb-16">
              <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-3">How it works</p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">From idea to autopilot in <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">4 steps</span></h3>
            </div>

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
   {isUS &&
    [
  {
    step: "01",
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Describe in Plain English",
    desc: "Write your workflow like you are explaining it to someone on your team. No code, no diagrams, no technical knowledge needed. Just say what you want to happen and when.",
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
    title: "Callacy Compiles the Plan",
    desc: "The system reads your instruction, extracts every task, timing, condition, and contact involved, and stitches it all into a structured automation in seconds.",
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
    title: "Auto-Schedules and Runs",
    desc: " One-time or recurring. Daily, weekly, or on a specific date. It runs on whatever schedule your business needs, adjusted automatically for your timezone.",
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
    title: "Real Calls, Real Actions",
    desc: "Your agent places actual outbound calls, locks in appointments, sends follow-ups, and keeps your records current. Hands stay off the wheel the entire time.",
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
))
   }
             {!isUS && [
                 {
    step: "01",
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Describe in Plain English",
    desc: "Write your workflow like you're explaining it to a colleague. No code, no diagrams, just sentences.",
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
    title: "Callacy Compiles the Plan",
    desc: "The system pulls out the tasks, timings, logic, and people involved, and stitches them into a structured plan in seconds.",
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
    desc: "One-time or recurring. Daily, weekly, or on a specific date, running in whatever timezone your business lives in.",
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
    title: "Real Calls, Real Actions",
    desc: "The agent places real outbound calls, books appointments, sends follow-ups, and updates your CRM. Hands stay off the wheel.",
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
              {!isUS && [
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
               {isUS && [
  { icon: "📞", label: "Real outbound calls" },
  { icon: "🔁", label: "Recurring schedules" },
  { icon: "📅", label: "Calendar booking" },
  { icon: "💬", label: "Follow-up messaging" },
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
            Ready-Made Flows for the Way Your{" "}
              <span className="bg-gradient-to-r from-red-700 via-red-800 to-rose-700 bg-clip-text text-transparent">
               Business Actually Works
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {isUS
                ? "No blank page, no guesswork. Every template here was built around how real businesses actually run their calls. Pick the one closest to your setup, adjust the voice to match your brand, and go live in minutes, not weeks.."
                : "Skip the blank page. Pick a template built around how real businesses take calls, then tweak it to sound like you. Live in minutes, not weeks."}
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
              {!isUS &&[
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
               {isUS && [
                { icon: Calendar, title: "Appointment Booking", desc: "Smart scheduling with calendar sync", color: "from-red-500 to-red-600" },
                { icon: Zap, title: "Lead Qualification", desc: "Score and route every prospect the moment they call", color: "from-orange-500 to-amber-600" },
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
                  <div className="_anim-shadow flex items-center gap-3 p-3 bg-gradient-to-r from-red-700 to-red-800 rounded-xl text-white">
                    <Play className="w-5 h-5" />
                    <span className="font-medium">Incoming Call</span>
                    <span className="ml-auto text-xs bg-white/20 px-2 py-1 rounded">Trigger</span>
                  </div>

                  <div className="flex justify-center">
                    <div className="_anim-scaley w-0.5 h-6 bg-gradient-to-b from-red-700 to-red-800" />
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
              {!isUS && [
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
                {isUS && [
                { icon: MessageSquare, title: "Customer Support", desc: "Intelligent issue handling that resolves before it escalates", color: "from-emerald-500 to-green-600" },
                { icon: Shield, title: "Payment Recovery", desc: " Sensitive, empathetic conversations that actually convert", color: "from-rose-700 to-red-800" },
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
                    {isUS
                      ? " Every incoming call gets handled by an agent who knows your business, answers your most common questions, follows your exact process, and only escalates what genuinely needs a person. Queue times go down. Resolution rates go up."
                      : "Seamlessly integrate Knowledgebase Q&A customer support with specific processes, eliminating queue time and achieving partial or complete automation of your most voluminous use cases."}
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
                    {isUS
                      ? "Callacy reaches out so your team does not have to. Re-engagement calls, appointment reminders, follow-up sequences, intelligent, natural-sounding, and completely automated. No robocalls. No scripts that feel like scripts."
                      : "End Robocalls. Take an automated, yet humanized and intelligent approach for SMS, chat and phone calling for always-on or specific campaigns."}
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
                    {isUS
                      ? "Works with any carrier and plugs into the tools your team already uses, so nothing needs to be rebuilt from scratch."
                      : "APIs are available to connect your IVR with our Virtual PBX, supporting any carrier, as well as text for SMS and WhatsApp."}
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
              {isUS ? " No IT team. No setup calls. No waiting. Four steps and your AI receptionist is live on your actual business phone line, whether you are a two-person shop or a company fielding thousands of calls a month." : "Four simple steps to deploy your AI voice agent. No coding required."}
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
                    {isUS && "MIN Build Your Agent Choose an industry template or start with a blank canvas. Write the instructions in plain English, pick a voice that sounds like your brand, and tune the personality until it feels right. Done before the coffee is ready. Industry Templates Custom Prompts Voice Selection."
}
                    {!isUS &&

                    "Start from an industry template, tune the personality, and pick a voice that fits the brand. Done."
                    } 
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
                <div className="_anim-pulse-scale w-16 h-16 rounded-full bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-900">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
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
                <div className="_anim-pulse-scale-2 w-16 h-16 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-900">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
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
                    {isUS && "Have a real conversation with your agent before any customer does. Run through 30-plus edge cases automatically. Hear the voice. Check the responses. Only move forward when it sounds exactly right. Live Preview Edge Case Testing Voice Samples."}
                    {!isUS &&

                      "Run real simulated calls through our testing suite. 30+ edge cases checked automatically, with live previews and voice samples."
                    }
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
                    {isUS && "Your agent goes live on your phone line, web presence, and API connections simultaneously. Keep your existing number or use the free one included in your plan. Phone Calls Web Widget API"

                    }
                    {!isUS &&

                    "One click to go live on phone, web, SMS, and API. Instant global availability."
                    }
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
                <div className="_anim-pulse-scale-3 w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-900">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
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
                <div className="_anim-pulse-scale-4 w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-xl border-4 border-white dark:border-slate-900">
                  <span className="text-2xl font-bold text-white">4</span>
                </div>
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
                  {isUS &&

                    "Handle ten thousand concurrent calls without touching a single setting. Watch sentiment scores, call outcomes, and workflow completions in real time. The dashboard tells you what is working and where to improve. Live Dashboard Call Analytics Auto-Optimization"
                    }
                    {!isUS && "Handle thousands of concurrent calls. Watch sentiment scores, call summaries, and workflow outcomes in real time, with optimization tips that improve performance as you grow."
 }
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
            <motion.h3 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-white">
              Built for the Way Your Industry{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                Actually Takes Calls
              </span>
            </motion.h3>
            <motion.p variants={fadeInUp} className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              {isUS ? "A patient calling about a prescription is not the same conversation as a homeowner calling about a leaking pipe at midnight. Callacy knows the difference. The voice, the tone, the questions it asks, and the way it routes every call, all of it configured around how your specific industry actually talks to people on the phone." : "Different industries, different conversations, same intelligent voice underneath. See how Callacy adapts to your work environment."}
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
                description: isUS ? "Patient Experience Callacy handles patient scheduling, answers intake questions, routes prescription refill requests, and covers every after-hours call with HIPAA-compliant logging built in as standard. Your front desk gets to focus on the patients standing right in front of them. Intelligent scheduling, patient intake triage, prescription refills, HIPAA-compliant logging." : "Handles patient conversations end-to-end, from booking to follow-up, with HIPAA-compliant logging baked in.",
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
                description: isUS ? "Property Management Qualifies every buyer and seller lead from the first ring, books property showings automatically, and handles tenant and maintenance requests while your agents are out on site or in meetings. No lead sits unanswered. Lead pre-qualification, Automated showings, Maintenance requests, Multi-property sync" : "Qualifies leads, schedules showings, fields tenant requests — keeping your pipeline moving while you're in meetings.",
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
                description: isUS ? "Lending and Services Manages loan inquiries, sends payment reminder calls, and handles sensitive collections conversations with the right tone, intelligent escalation built in, and a complete audit trail on every single call. Loan pre-screening, Payment reminders, Fraud alert checks, and complete audit trails." : "Compliant conversations around inquiries, payments, and collections — with intelligent exception handling and full audit trails.",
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
            <motion.h3 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              {isUS ? (
                <>Start Free.{" "}<span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Scale Only When It Is Earning.</span></>
              ) : (
                <>Honest Pricing{" "}<span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">No Per-Minute Surprises</span></>
              )}
            </motion.h3>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {isUS
                ? "Whether you are a small business owner tired of missing calls after hours or an enterprise team managing high call volumes across multiple locations, Callacy has a plan built around your actual needs. Every new account starts with one full month free, capped at 90 minutes, no credit card required. Flat monthly rates. Transparent overage pricing. No surprise charges at the end of the month."
                : <span>Start with a <span className="text-primary font-semibold">1 month free</span>, scale only when it's earning. Every new account gets one month free (capped at 90 minutes).</span>}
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
                description: "For occasional use, no commitment.",
                features: [`1 month free`, `Pay ${pricing.payg.overageLabel} after trial`, "3 AI agents", "2 concurrent calls", "1 free phone number", "Basic analytics", "Email support", "Quote, Invoice & Appointment Automation"],
                popular: false,
              },
              {
                name: "Starter",
                price: pricing.starter.price,
                period: pricing.starter.period,
                description: "For small businesses that miss too many calls.",
                features: ["500 minutes/month", "3 AI agents", "2 concurrent calls", "1 free phone number", "2 NL Workflow Automations/month", "Basic analytics", "Email support", `${pricing.starter.overageRate} overage`, "Quote, Invoice & Appointment Automation"],
                popular: false,
              },
              {
                name: "Professional",
                price: pricing.professional.price,
                period: pricing.professional.period,
                description: "For growing teams handling real call volume.",
                features: ["1,800 minutes/month", "10 AI agents", "5 concurrent calls", "1 free phone number", "5 NL Workflow Automations/month", "Advanced analytics", "Priority support", "CRM integrations", `${pricing.professional.overageRate} overage`, "Quote, Invoice & Appointment Automation"],
                popular: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                period: "",
                description: "For organizations that need everything, unlimited.",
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
            <h3 className="text-3xl sm:text-4xl font-bold mb-4">
              Real Results from{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                Real Businesses
              </span>
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {isUS ? "Hundreds of businesses have already made the switch. Here is what changed." : "Join hundreds of businesses already transforming their customer communications."}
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
                    {isUS &&  "Callacy has completely changed how we handle patient calls. We stopped losing appointment requests, and the front desk can finally focus on the people standing in front of them. It is basically a receptionist that never takes a break.” Dr. Sarah Chen, Medical Director, Wellness Medical Group, 40% increase in bookings"

                    }
                    {isUS && 

                      "Callacy has completely changed how we handle patient calls. We don't lose appointment requests anymore, and the front desk can actually focus on the patients standing in front of them. It's basically a receptionist that never takes a break."
                    }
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
                quote: "Our lead response time used to be measured in hours. Now it's measured in seconds. We've booked 40% more showings since switching.",
                name: "Marcus Johnson",
                initials: "MJ",
                title: "Broker",
                company: "Premier Realty",
                metric: "40% more showings",
                color: "from-orange-500 to-amber-500",
              },
              {
                quote: "After-hours calls used to either go to voicemail or wake somebody up. Emergencies get routed straight through now, and the routine stuff is handled without anyone losing sleep.",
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
            <motion.h3 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Everything You Were Going{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                to Ask Anyway
              </span>
            </motion.h3>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Quick answers on calling, automation, business features, and getting started.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {!isUS &&FAQ_CATEGORIES.map((cat, idx) => (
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
               {isUS && usFAQ_CATEGORIES.map((cat, idx) => (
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
                {!isUS && FAQ_CATEGORIES[activeFaqCategory].items.map((faq, index) => (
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
                {isUS && usFAQ_CATEGORIES[activeFaqCategory].items.map((faq, index) => (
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
            <h3 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Stop{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                Missing Calls?
              </span>
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              {isUS
                ? "Every call your business misses today is a customer who made a quiet decision to try someone else. Callacy makes sure that does not happen tomorrow or any day after that. Set up your AI receptionist in the time it takes to make a coffee, hear the voice before you commit to anything, and go live the same day."
                : "Thousands of businesses already have. Drop your email below, and we'll have your AI receptionist live in the time it takes to make a coffee."}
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
      <PublicFooter/>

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
