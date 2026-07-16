import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import PublicHeader from "@/components/layout/public-header";
import { 
  Phone, 
  ArrowRight, 
  Headphones, 
  Shield,
  Scale,
  Stethoscope,
  Wrench,
  ShoppingCart,
  PhoneForwarded,
  Users,
  Mic,
  Building2,
  DollarSign,
  Route,
  Calendar,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  MessageSquare,
  HeartPulse,
  Hash,
  BookOpen,
  Newspaper,
  Trophy,
  BookMarked,
  FileText,
  Handshake,
  Bot
} from "lucide-react";
import PublicFooter from "@/components/layout/public-footer";

import { useSEO } from "@/lib/seo";
const blogPosts = [
  {
    slug: "/comparison",
    title: "Callacy vs Competitors: See All Comparisons",
    excerpt: "Every comparison in one place. Callacy priced against Smith.ai, Ruby, Goodcall, Rosie, Avoca, AnswerForce and 10 more — with pricing verified from each provider's own page.",
    icon: Scale,
    color: "from-rose-500 to-red-600",
    category: "Compare",
    readTime: "5 min",
  },
  {
    slug: "/blog/setup-24-7-after-hours-call-dispatching-locksmith",
    title: "How to Set Up 24/7 After-Hours Call Dispatching",
    excerpt: "A step-by-step guide to setting up 24/7 after-hours call dispatching for your locksmith business, so no emergency call goes unanswered.",
    icon: Wrench,
    color: "from-rose-500 to-red-600",
    category: "Blog",
    readTime: "18 min",
  },
  {
    slug: "/blog/best-ai-receptionist-auto-locksmiths-vehicle-lockouts",
    title: "10 Best AI Receptionist Services for Auto Locksmiths",
    excerpt: "The 10 best AI receptionist services for auto locksmiths, ranked for vehicle lockouts, after-hours coverage, and instant call summaries.",
    icon: Wrench,
    color: "from-rose-500 to-red-600",
    category: "Blog",
    readTime: "17 min",
  },
  {
    slug: "/blog/automate-plumbing-answering-service-emergency-calls",
    title: "How to Automate Your Plumbing Answering Service to Capture More Emergency Calls",
    excerpt: "How to automate your plumbing answering service so every emergency call gets captured, booked, and dispatched, day or night.",
    icon: Wrench,
    color: "from-rose-500 to-red-600",
    category: "Blog",
    readTime: "18 min",
  },
  {
    slug: "/blog/inbound-calls-explained",
    title: "Inbound Calls Explained: How Businesses Improve Customer Communication",
    excerpt: "What inbound calls are, why they matter, and how to route, staff, and measure them so every call strengthens customer trust.",
    icon: PhoneForwarded,
    color: "from-rose-500 to-red-600",
    category: "Blog",
    readTime: "16 min",
  },
  {
    slug: "/blog/inbound-call-handling-strategies-better-customer-service",
    title: "13 Inbound Call Handling Strategies for Better Customer Service",
    excerpt: "13 proven inbound call handling strategies to cut wait times, reduce transfers, and turn support calls into loyal customers, fast.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Blog",
    readTime: "18 min",
  },
  {
    slug: "/blog/why-outbound-calling-fails",
    title: "Why Outbound Calling Fails And How AI Voice Agents Improve Results",
    excerpt: "Low answer rates, poor timing, and inconsistent follow-ups hurt outbound calling. Learn how AI voice agents solve these problems and improve campaign results.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Blog",
    readTime: "16 min",
  },
  {
    slug: "/blog/complete-guide-ai-inbound-outbound-calling-system",
    title: "Complete Guide to Building an AI-Powered Inbound and Outbound Calling System",
    excerpt: "Learn how to build an AI-powered inbound and outbound calling system step by step, including the tech stack, real costs, common mistakes, and whether to build it yourself or use a managed platform.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Blog",
    readTime: "18 min",
  },
  {
    slug: "/blog/ai-voice-receptionist-veterinary-client-service",
    title: "AI Voice Receptionists Improve Vet Client Service",
    excerpt: "See how AI voice receptionists reduce hold times, answer after hours, improve retention, and hand sensitive veterinary calls to humans.",
    icon: HeartPulse,
    color: "from-rose-500 to-red-600",
    category: "Blog",
    readTime: "10 min",
  },
  {
    slug: "/blog/ai-voice-receptionist-veterinary-clinics",
    title: "Complete Guide to AI Voice Receptionists for Vet Clinics",
    excerpt: "How AI voice receptionists book visits, triage emergencies, handle grief calls, integrate with PIMS, and protect after-hours veterinary demand.",
    icon: Stethoscope,
    color: "from-rose-500 to-red-600",
    category: "Blog",
    readTime: "12 min",
  },
  {
    slug: "/blog/ai-receptionist-cost-automotive-repair-shop",
    title: "AI Receptionist Cost for Auto Repair Shops (2026 Guide)",
    excerpt: "Real pricing for AI receptionists at auto repair shops, from flat-rate to per-minute plans, plus hidden costs and how to test lead qualification.",
    icon: DollarSign,
    color: "from-rose-500 to-red-600",
    category: "Blog",
    readTime: "11 min",
  },
  {
    slug: "/blog/future-of-ai-automotive-repair-shop",
    title: "Future of AI in the Automotive Repair Shop in 2026: Trends, Use Cases and Real Examples",
    excerpt: "See where AI is actually heading in auto repair shops, from predictive maintenance to diagnostics, parts forecasting, and instant customer communication.",
    icon: Wrench,
    color: "from-rose-500 to-red-600",
    category: "Industry Guides",
    readTime: "13 min",
  },
  {
    slug: "/blog/best-automated-quoting-software-small-business",
    title: "Best Automated Quoting Software for Small Businesses in 2026",
    excerpt: "A practical, no-fluff guide to choosing quoting software for small businesses, by category, with real migration risks and where AI actually helps.",
    icon: DollarSign,
    color: "from-rose-500 to-red-600",
    category: "Compare",
    readTime: "13 min",
  },
  {
    slug: "/blog/ai-automated-business-quotes",
    title: "How to Use AI Software to Set Up Business Automated Quotes",
    excerpt: "A practical guide to automating business quotes with AI, from simple flat-rate pricing to full CPQ systems, plus how phone-based intake fits into the process.",
    icon: DollarSign,
    color: "from-rose-500 to-red-600",
    category: "Phone Resources",
    readTime: "13 min",
  },
  {
    slug: "/blog/ai-auto-shop-receptionist",
    title: "What the Heck Is an AI Auto Shop Receptionist?",
    excerpt: "A clear breakdown of what an AI auto shop receptionist actually does, how it differs from AI estimating tools, real costs, and honest answers to common objections.",
    icon: Wrench,
    color: "from-rose-500 to-red-600",
    category: "Industry Guides",
    readTime: "12 min",
  },
  {
    slug: "/blog/handle-missed-calls-with-patients",
    title: "How Do You Handle Missed Calls When You're With Patients?",
    excerpt: "Real ways clinics and small businesses handle missed calls, from voicemail to call centers to AI receptionists, plus what actually stops you losing bookings.",
    icon: PhoneForwarded,
    color: "from-rose-500 to-red-600",
    category: "Phone Resources",
    readTime: "11 min",
  },
  {
    slug: "/blog/healthcare-automation-improve-systems",
    title: "How Is Automation in Healthcare Being Used to Improve Systems?",
    excerpt: "See how healthcare automation actually works across documentation, admin operations, and patient communication, backed by real data, not just AI hype.",
    icon: Stethoscope,
    color: "from-rose-500 to-red-600",
    category: "Blog",
    readTime: "12 min",
  },
  {
    slug: "/blog/-ai-powered-chatbots-help-businesses",
    title: "AI-Powered Chatbots Help Businesses in 2026",
    excerpt: "Learn how AI chatbots cut response times, lower support costs, and improve customer data, plus where they fall short and when voice AI makes more sense.",
    icon: MessageSquare,
    color: "from-rose-500 to-red-600",
    category: "Phone Resources",
    readTime: "11 min",
  },
  {
    slug: "/blog/ai-agent-lead-qualification",
    title: "How to Build an AI Agent for Lead Qualification (2026 Guide)",
    excerpt: "A step-by-step guide to building an AI agent that qualifies leads, scores them automatically, and syncs straight into your CRM, plus mistakes most teams make.",
    icon: TrendingUp,
    color: "from-rose-500 to-red-600",
    category: "Phone Resources",
    readTime: "12 min",
  },
  {
    slug: "/blog/how-to-set-up-ai-call-center",
    title: "How to Use AI Software to Set Up a Call Center Business",
    excerpt: "Set up an AI call center for your business in an afternoon: the real steps, tools and pricing comparison, compliance basics, and how to avoid a robotic setup.",
    icon: Headphones,
    color: "from-rose-500 to-red-600",
    category: "Phone Resources",
    readTime: "13 min",
  },
  {
    slug: "/blog/ai-receptionist-real-estate-business",
    title: "How an AI Receptionist Helps Your Real Estate Business",
    excerpt: "See how real estate agents use AI receptionists to catch after-hours leads, cut missed calls, and sync intake data straight into their CRM.",
    icon: Building2,
    color: "from-orange-500 to-amber-600",
    category: "Industry Guides",
    readTime: "12 min",
  },
  {
    slug: "/blog/conversion-rate-optimization",
    title: "Conversion Rate Optimization: Strategy, Costs & CRO Tips 2026",
    excerpt: "Everything you need to know about conversion rate optimization in 2026, from the real math behind it to what CRO actually costs, plus the conversion channel most businesses forget to track.",
    icon: TrendingUp,
    color: "from-rose-500 to-red-600",
    category: "Phone Resources",
    readTime: "14 min",
  },
  {
    slug: "/blog/best-ai-chatbot-shopify-customer-support",
    title: "5 Best AI Chatbot for Shopify Customer Support in 2026 (Tested & Ranked)",
    excerpt: "Write vs read actions, the Gorgias double-billing trap, Black Friday pricing, and hallucination risk — the real guide to Shopify AI chatbots in 2026 that other comparison lists skip.",
    icon: ShoppingCart,
    color: "from-rose-500 to-red-600",
    category: "Compare",
    readTime: "16 min",
  },
  {
    slug: "/blog/mistakes-to-avoid-customer-service-outsourcing",
    title: "What to Avoid in a Customer Service Outsourcing Company (2026 Guide)",
    excerpt: "Picking the wrong outsourcing partner costs more than hiring in-house. Here are the 10 red flags to avoid — from hidden attrition costs to SLAs that mean nothing.",
    icon: AlertTriangle,
    color: "from-rose-500 to-red-600",
    category: "Phone Resources",
    readTime: "14 min",
  },
  {
    slug: "/blog/how-much-does-it-cost-to-outsource-customer-service",
    title: "How Much Does It Cost to Outsource Customer Service in 2026?",
    excerpt: "Real 2026 pricing for outsourced customer service models, hidden costs, and how to calculate your actual budget before signing anything.",
    icon: DollarSign,
    color: "from-emerald-500 to-teal-600",
    category: "Blog",
    readTime: "15 min",
  },
  {
    slug: "/blog/legal-answering-service-cost",
    title: "How Much Does a Legal Answering Service Cost? Pricing Guide",
    excerpt: "Real legal answering service pricing for 2026, including hidden fees, per-minute vs flat-rate costs, and comparisons across Callacy, Answering Legal, Smith.ai, Ruby, and more.",
    icon: DollarSign,
    color: "from-rose-500 to-red-600",
    category: "Blog",
    readTime: "14 min",
  },
  {
    slug: "/blog/top-ai-powered-crm-small-businesses-2026",
    title: "Top AI-Powered CRM for Small Businesses in 2026",
    excerpt: "The best AI CRM for small businesses automates lead scoring, follow-ups, and pipeline management without a dedicated sales team. Here are the top picks for 2026.",
    icon: DollarSign,
    color: "from-blue-500 to-indigo-600",
    category: "Compare",
    readTime: "16 min",
  },
  {
    slug: "/blog/how-callacy-handles-hundreds-inbound-calls",
    title: "How Callacy Handles Hundreds of Inbound Calls Without Missing a Single One",
    excerpt: "Most businesses miss 22–62% of inbound calls. Here's exactly how Callacy answers every call simultaneously, 24/7, and why no call ever hits voicemail again.",
    icon: PhoneForwarded,
    color: "from-rose-500 to-red-600",
    category: "Phone Resources",
    readTime: "12 min",
  },
  {
    slug: "/blog/can-ai-send-quotes-invoices-automatically-small-business",
    title: "Can AI Send Quotes and Invoices Automatically for Small Businesses in 2026?",
    excerpt: "AI now handles the entire quote-to-payment cycle for small businesses. Here's exactly how it works, which tools do it best, and how to set it up without an IT team.",
    icon: DollarSign,
    color: "from-emerald-500 to-teal-600",
    category: "Phone Resources",
    readTime: "13 min",
  },
  {
    slug: "/blog/callacy-vs-traditional-receptionist-front-office-comparison",
    title: "Callacy vs Traditional Receptionist: Full Front Office Comparison",
    excerpt: "A traditional receptionist costs $40,000+ a year and works one shift. Here's a full front office comparison of Callacy vs a human receptionist across cost, availability, and performance.",
    icon: DollarSign,
    color: "from-rose-500 to-red-600",
    category: "Compare",
    readTime: "12 min",
  },
  // {
  //   slug: "/blog/ai-quotes-invoices-automatically-small-business",
  //   title: "Can AI Send Quotes and Invoices Automatically for Small Businesses in 2026?",
  //   excerpt: "Yes, AI can generate, send, and follow up on quotes and invoices automatically. Here's exactly how small businesses are using it to save hours and get paid faster in 2026.",
  //   icon: DollarSign,
  //   color: "from-emerald-500 to-teal-600",
  //   category: "Phone Resources",
  //   readTime: "10 min",
  // },
  {
    slug: "/blog/ai-voice-receptionist-for-hvac-in-2026",
    title: "AI Voice Receptionist for HVAC in 2026",
    excerpt: "Compare the best AI voice receptionists for HVAC companies in 2026, including Callacy, Smith.ai, Rosie, Ruby, PATLive, and AnswerConnect.",
    icon: Wrench,
    color: "from-orange-500 to-amber-600",
    category: "Phone Resources",
    readTime: "12 min",
  },
  {
    slug: "/blog/ai-voice-receptionist-hvac-shops",
    title: "AI Voice Receptionist for HVAC Shops: Stop Losing Calls",
    excerpt: "HVAC shops lose real jobs to missed calls every week. See how an AI voice receptionist answers 24/7, books jobs automatically, and handles emergencies the right way.",
    icon: Wrench,
    color: "from-orange-500 to-amber-600",
    category: "Phone Resources",
    readTime: "10 min",
  },
  {
    slug: "/blog/hvac-companies-ai-receptionist-never-miss-call",
    title: "How HVAC Companies Use AI to Never Miss a Call or Job in 2026",
    excerpt: "HVAC companies lose jobs every day to missed calls. Here's how AI receptionists are changing that by answering every call, automatically booking jobs, and handling emergencies 24/7.",
    icon: Wrench,
    color: "from-orange-500 to-amber-600",
    category: "Phone Resources",
    readTime: "7 min",
  }, {
    slug: "/blog/best-ai-receptionist-dental-clinics",
    title: "Best AI Receptionist for Dental Clinics in 2026",
    excerpt: "Find the best AI receptionist for dental clinics in 2026. Compare top platforms, pricing, Dentrix and Open Dental integration, ROI, and the right pick for your US practice.",
    icon: Phone,
    color: "from-blue-500 to-indigo-500",
    category: "Compare",
    readTime: "35 min",
  },
  {
    slug: "/blog/ai-receptionist-plumbing-businesses-san-francisco",
    title: "AI Receptionist for Plumbing Businesses in San Francisco",
    excerpt: "Find the best AI receptionist for plumbing businesses in San Francisco. Capture more emergency calls, book jobs 24/7, integrate with ServiceTitan, and grow your Bay Area plumbing company.",
    icon: Wrench,
    color: "from-blue-500 to-cyan-500",
    category: "Industry Guides",
    readTime: "30 min",
  },
  {
    slug: "/blog/how-to-choose-best-ai-voice-agent-business",
    title: "How to Choose the Best AI Voice Agent for Your Business",
    excerpt: "The complete buyer's framework for how to choose the best AI voice agent for your business in 2026, with platform tiers, pricing, integrations & key features.",
    icon: Mic,
    color: "from-violet-500 to-purple-500",
    category: "Phone Resources",
    readTime: "28 min",
  },
   {
    slug: "/blog/callacy-vs-smith-ai",
    title: "Callacy vs Smith.ai: Compare Features, Pricing & ROI",
    excerpt: "Comparing Callacy vs Smith.ai for your business? Read this unbiased breakdown of features, pricing, lead capture, and ROI before you decide. Written for USA businesses in 2026.",
    icon: Mic,
    color: "from-violet-500 to-purple-500",
    category: "Phone Resources",
    readTime: "28 min",
  },
  {
    slug: "/blog/best-ai-voice-agents-small-business",
    title: "Best AI Voice Agents for Small Businesses ",
    excerpt: "Discover the best AI voice agents in 2026 for customer support, call automation, scheduling, and smarter business communication. Compare platforms, features, and US deployment guidance.",
    icon: Mic,
    color: "from-violet-500 to-purple-500",
    category: "Phone Resources",
    readTime: "26 min",
  },
  {
    slug: "/blog/how-to-build-ai-voice-agent",
    title: "How to Build an AI Voice Agent",
    excerpt: "Learn how to build an AI voice agent step by step. From choosing your tech stack and training intents to deploying phone integrations and optimizing NLP — a complete 2026 guide.",
    icon: Mic,
    color: "from-blue-500 to-indigo-500",
    category: "Blog",
    readTime: "28 min",
  },
  {
    slug: "/blog/ai-voice-agent-vs-traditional-ivr-small-business",
    title: "AI Voice Agent vs Traditional IVR Systems",
    excerpt: "Traditional IVR routes calls. AI voice agents resolve them. Here's what that difference actually means for small businesses losing customers to outdated phone systems in 2026.",
    icon: Phone,
    color: "from-blue-500 to-indigo-500",
    category: "Compare",
    readTime: "10 min",
  },
  {
    slug: "/blog/callacy-vs-avoca",
    title: "Callacy vs Avoca: Which AI Receptionist Is Right for Your Business in 2026",
    excerpt: "Callacy and Avoca are both AI receptionists, but they serve very different businesses. Here's an honest side-by-side comparison to help you choose the right one.",
    icon: Phone,
    color: "from-red-500 to-rose-500",
    category: "Compare",
    readTime: "10 min",
  },
  {
    slug: "/blog/callacy-vs-goodcall-ai-receptionist",
    title: "Callacy vs Goodcall",
    excerpt: "Callacy and Goodcall both promise to handle your business calls with AI. Here's an honest side-by-side breakdown of voice quality, pricing, integrations, and real-world fit.",
    icon: Phone,
    color: "from-red-500 to-rose-500",
    category: "Compare",
    readTime: "12 min",
  },
  {
    slug: "/blog/phone-answering-mistakes-small-businesses",
    title: "10 Phone Answering Mistakes Small Businesses Make in 2026",
    excerpt: "Phone answering mistakes are costing small businesses thousands in lost revenue. Discover the 10 most common call handling errors and exactly how to fix them in 2026.",
    icon: Phone,
    color: "from-red-500 to-rose-500",
    category: "Phone Resources",
    readTime: "8 min",
  },
  {
    slug: "/blog/best-ai-receptionist-small-business-in-2026",
    title: "Best AI Receptionist for Small Business in 2026",
    excerpt: "Find the best AI receptionist for a small business in 2026. Compare pricing, ROI calculations, top US platforms, and reseller profits to choose the right AI voice agent for your company.",
    icon: Phone,
    color: "from-violet-500 to-purple-500",
    category: "Best AI Receptionists",
    readTime: "24 min",
  },
  {
    slug: "/blog/best-ai-phone-answering-service",
    title: "Best AI Phone Answering Service",
    excerpt: "Compare the best AI phone answering services for US businesses in 2026. Explore top providers, pricing, automation features, HIPAA-ready tools, and smart AI voice agents.",
    icon: Phone,
    color: "from-violet-500 to-purple-500",
    category: "Phone Resources",
    readTime: "22 min",
  },
  {
    slug: "/blog/what-is-the-best-ai-answering-service",
    title: "What Is the Best AI Answering Service?",
    excerpt: "Looking for the best AI answering service? Compare top platforms, features, pricing, and free options to find the right fit for your business in 2026.",
    icon: Phone,
    color: "from-violet-500 to-purple-500",
    category: "Phone Resources",
    readTime: "22 min",
    
  },
  {
    slug: "/blog/ai-outbound-calling-software-for-business",
    title: "Top-Rated AI Outbound Calling Software for Business (2026 Guide)",
    excerpt: "Find the best AI outbound calling tools for automating sales conversations and boosting productivity. Compare Retell AI, Bland AI, Synthflow, and more.",
    icon: Phone,
    color: "from-blue-500 to-cyan-500",
    category: "Phone Resources",
    readTime: "20 min",
  },
  {
    slug: "/blog/disadvantages-of-ai",
    title: "What Are the Disadvantages of AI?",
    excerpt: "Discover the 5 biggest disadvantages of AI, from job loss and privacy risks to bias and high costs. Learn how to use AI responsibly in 2026.",
    icon: Shield,
    color: "from-orange-500 to-red-500",
    category: "Phone Resources",
    readTime: "18 min",
    featured: true,
  },
  {
    slug: "/blog/best-ai-phone-call-agent-with-background-noise",
    title: "Best AI Phone Call Agent With Background Noise",
    excerpt: "Discover the best AI phone call agent with background noise cancellation. Compare Retell AI, Vapi, PolyAI, Krisp, and more for crystal-clear business calls.",
    icon: Phone,
    color: "from-violet-500 to-purple-500",
    category: "Compare",
    readTime: "18 min",
    
  },
   {
    slug: "/blog/best-ai-appointment-booking-healthcare",
    title: "Best AI Appointment Booking for Healthcare",
    excerpt: "Discover the best AI appointment booking for healthcare in 2026. Compare HIPAA-compliant platforms, EHR integrations, no-show reduction, and ROI for US medical practices.",
    icon: Phone,
    color: "from-violet-500 to-purple-500",
    category: "Compare",
    readTime: "18 min",

  },
  {
    slug: "/blog/best-ai-scheduling-assistants",
    title: "Best AI Scheduling Assistants in 2026",
    excerpt: "Discover the best AI scheduling assistants for 2026. Compare Motion, Reclaim, Calendly, and Clockwise, including pricing and the right tool for your workflow.",
    icon: Calendar,
    color: "from-blue-500 to-indigo-500",
    category: "Phone Resources",
    readTime: "25 min",
  },
  {
    slug: "/blog/best-ai-agent-for-customer-service",
    title: "Best AI Agent for Customer Service: 2026 Guide for U.S.",
    excerpt: "The best AI agent for customer service depends on your stack & volume. Compare Agentforce, Fin, Sierra & Decagon by resolution rate, pricing & fit for 2026.",
    icon: Users,
    color: "from-emerald-500 to-teal-500",
    category: "Phone Resources",
    readTime: "22 min",
  },
  {
    slug: "/blog/best-ai-receptionist-for-law-firms",
    title: "Best AI Receptionist for Law Firms in 2026 (USA Guide)",
    excerpt: "AI receptionists answer every call 24/7, qualify leads, book consultations, and capture missed cases. See how law firms across the US win with instant intake.",
    icon: Scale,
    color: "from-indigo-500 to-blue-500",
    category: "Phone Resources",
    readTime: "32 min",
  },
  {
    slug: "/blog/how-to-choose-the-best-ai-receptionist-for-home-services",
    title: "How to Choose the Best AI Receptionist for Home Services",
    excerpt: "Looking for an AI receptionist for home services? Learn how AI call answering helps contractors book more jobs, capture leads 24/7, and improve customer response times.",
    icon: Wrench,
    color: "from-orange-500 to-red-500",
    category: "Phone Resources",
    readTime: "35 min",
  },
  {
    slug: "/blog/best-ai-receptionist-tools-startups-in-san-francisco",
    title: "Best AI Receptionist Tools for Startups in San Francisco",
    excerpt: "Stop losing leads to missed calls. Compare the best AI receptionist tools for startups in San Francisco, features, pricing, and integrations that help you scale faster in 2026.",
    icon: Phone,
    color: "from-violet-500 to-purple-500",
    category: "Phone Resources",
    readTime: "20 min",
  },
  {
    slug: "/blog/2am-missed-calls-no-answer",
    title: "2 AM Missed Calls: What Happens When No One Answers?",
    excerpt: "Find out what really happens when a 2 AM call goes unanswered, why it matters for businesses, and how missed calls affect leads, trust, and revenue.",
    icon: Phone,
    color: "from-sky-500 to-blue-500",
    category: "Phone Resources",
    readTime: "25 min",
  },
  {
    slug: "/blog/what-is-the-difference-between-an-ai-receptionist-and-a-chatbot",
    title: "What Is the Difference Between an AI Receptionist and a Chatbot?",
    excerpt: "Discover the real difference between AI receptionists and chatbots, how businesses use them, and why modern companies are investing in AI call handling software and advanced voice AI systems.",
    icon: Mic,
    color: "from-violet-500 to-indigo-500",
    category: "Phone Resources",
    readTime: "18 min",
  },
  {
    slug: "/blog/signs-your-business-needs-ai-receptionist",
    title: "Top 7 Signs Your Business Needs an AI Receptionist Right Now",
    excerpt: "Still missing calls, losing leads, and running your front desk on voicemail? These 7 signs tell you it's time to switch to an AI receptionist and why US businesses are making the move right now.",
    icon: Phone,
    color: "from-red-500 to-rose-600",
    category: "Phone Resources",
    readTime: "24 min",
  },
  {
    slug: "/blog/ai-receptionist-for-dentists",
    title: "AI Receptionist for Dentists in 2026",
    excerpt: "Discover how dental clinics are using AI call handling software and AI receptionists to improve scheduling, reduce missed calls, enhance patient experience, and streamline front-desk operations.",
    icon: Phone,
    color: "from-teal-500 to-emerald-600",
    category: "Industry Guides",
    readTime: "22 min",
  },
 
];

const categories = [
  { name: "All", icon: Sparkles, description: "Everything we publish" },
  { name: "Industry Guides", icon: BookOpen, description: "Tailored for your profession" },
  { name: "Blog", icon: Newspaper, description: "Tips and updates" },
  { name: "Best AI Receptionists", icon: Trophy, description: "10 services tested and compared" },
  { name: "Compare", icon: Scale, description: "vs. alternatives" },
  { name: "Glossary", icon: BookMarked, description: "Learn the terms" },
  { name: "Phone Resources", icon: FileText, description: "Scripts, checklists & guides" },
  { name: "Partner Program", icon: Handshake, description: "Resell AI voice agents" },
  { name: "For AI Agents", icon: Bot, description: "MCP integration guide" },
  // Not a filter — links out to the area-code directory.
  { name: "Area Codes", icon: Hash, description: "Find a local number" }
];

/** Article count per chip. "All" and the Area Codes link are handled separately. */
const categoryCounts: Record<string, number> = blogPosts.reduce((acc, post) => {
  acc[post.category] = (acc[post.category] ?? 0) + 1;
  return acc;
}, {} as Record<string, number>);

const categoryColors: Record<string, string> = {
  // Chip categories (white-menu naming)
  "Industry Guides": "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
  "Blog": "bg-primary/10 text-primary border-primary/20",
  "Best AI Receptionists": "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  "Compare": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  "Glossary": "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
  "Phone Resources": "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  "Partner Program": "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
  "For AI Agents": "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  // Topic categories that still tag posts but have no chip
  "Customer Service": "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
  "Pricing": "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  "Technology": "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20"
};

/**
 * Industry facet over the blog.
 *
 * Each group lists the posts covering that line of work. Posts keep their own
 * `category` and still appear in the content-type sections below — this is a
 * second way to browse the same articles, not a recategorisation. Slugs are
 * validated against `blogPosts` at render, so a typo drops the card rather
 * than crashing the page.
 */
const INDUSTRY_POST_GROUPS: { name: string; slugs: string[] }[] = [
  {
    name: "Trades & Services",
    slugs: [
      "/blog/ai-receptionist-plumbing-businesses-san-francisco",
      "/blog/automate-plumbing-answering-service-emergency-calls",
      "/blog/ai-voice-receptionist-for-hvac-in-2026",
      "/blog/ai-voice-receptionist-hvac-shops",
      "/blog/hvac-companies-ai-receptionist-never-miss-call",
      "/blog/setup-24-7-after-hours-call-dispatching-locksmith",
      "/blog/best-ai-receptionist-auto-locksmiths-vehicle-lockouts",
      "/blog/how-to-choose-the-best-ai-receptionist-for-home-services",
    ],
  },
  {
    name: "Automotive",
    slugs: [
      "/blog/future-of-ai-automotive-repair-shop",
      "/blog/ai-auto-shop-receptionist",
      "/blog/ai-receptionist-cost-automotive-repair-shop",
    ],
  },
  {
    name: "Medical & Wellness",
    slugs: [
      "/blog/ai-receptionist-for-dentists",
      "/blog/best-ai-receptionist-dental-clinics",
      "/blog/ai-voice-receptionist-veterinary-client-service",
      "/blog/ai-voice-receptionist-veterinary-clinics",
      "/blog/healthcare-automation-improve-systems",
      "/blog/handle-missed-calls-with-patients",
      "/blog/best-ai-appointment-booking-healthcare",
    ],
  },
  {
    name: "Professional Services",
    slugs: [
      "/blog/ai-receptionist-real-estate-business",
      "/blog/best-ai-receptionist-for-law-firms",
      "/blog/legal-answering-service-cost",
    ],
  },
];

/** Accent per card, cycled by index. Each drives the border wash, the corner
 *  glow, and the icon chip so a card reads as one colour. All are shown at
 *  rest; hover only adds lift and moves the arrow. */
const CARD_TINTS = [
  { border: "from-sky-500/70",     blob: "bg-sky-500/25",     chip: "bg-sky-500/10 ring-sky-500/20",         icon: "text-sky-600 dark:text-sky-400" },
  { border: "from-amber-500/70",   blob: "bg-amber-500/25",   chip: "bg-amber-500/10 ring-amber-500/20",     icon: "text-amber-600 dark:text-amber-400" },
  { border: "from-violet-500/70",  blob: "bg-violet-500/25",  chip: "bg-violet-500/10 ring-violet-500/20",   icon: "text-violet-600 dark:text-violet-400" },
  { border: "from-rose-500/70",    blob: "bg-rose-500/25",    chip: "bg-rose-500/10 ring-rose-500/20",       icon: "text-rose-600 dark:text-rose-400" },
  { border: "from-emerald-500/70", blob: "bg-emerald-500/25", chip: "bg-emerald-500/10 ring-emerald-500/20", icon: "text-emerald-600 dark:text-emerald-400" },
  { border: "from-blue-500/70",    blob: "bg-blue-500/25",    chip: "bg-blue-500/10 ring-blue-500/20",       icon: "text-blue-600 dark:text-blue-400" },
];

/**
 * One card in either directory grid.
 *
 * Gradient-border shell: the 1px padding reveals the layer beneath, which
 * washes to the accent colour on hover — same idiom the category chips used.
 */
function DirectoryCard({
  href,
  icon: Icon,
  title,
  description,
  meta,
  tint,
  headingClass,
}: {
  href: string;
  icon: typeof Wrench;
  title: string;
  description: string;
  meta: string;
  tint: (typeof CARD_TINTS)[number];
  headingClass?: string;
}) {
  return (
    <Link
      href={href}
      className="group relative block rounded-2xl p-px transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-16px_rgba(15,23,42,0.35)]"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br via-border/60 to-border/60 ${tint.border}`}
      />

      <div className="relative flex h-full flex-col overflow-hidden rounded-[15px] bg-card p-5">
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full blur-2xl ${tint.blob}`}
        />

        <div className="relative flex items-center gap-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset transition-transform duration-300 group-hover:scale-110 ${tint.chip}`}
          >
            <Icon className={`h-4 w-4 ${tint.icon}`} />
          </span>
          <h3 className={headingClass ?? "text-sm font-semibold leading-snug tracking-tight"}>
            {title}
          </h3>
        </div>

        <p className="relative mt-3 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>

        <div className="relative mt-auto pt-5">
          <div className="flex items-center justify-between border-t border-border/60 pt-3">
            <span className="text-[11px] font-medium text-muted-foreground">{meta}</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted transition-colors duration-300 group-hover:bg-primary">
              <ArrowRight className="h-3 w-3 text-muted-foreground transition-all duration-300 group-hover:translate-x-px group-hover:text-white" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Blog() {
  useSEO({
    title: "Tips and Guides for Small Businesses I Blogs",
    description:
      "Guides, tips, and real-world insights on AI phone answering, front office automation, and growing your small business without missing a call.",
    canonical: "https://callacy.com/blog",
  });

  // Sections follow the order of `categories`; "All" is not a section and
  // "Area Codes" links out rather than tagging posts. "Industry Guides" is
  // superseded by the industry facet above. Categories with no posts yet
  // (Glossary, Partner Program, For AI Agents) drop out here.
  const sections = categories
    .filter((cat) => !["All", "Area Codes", "Industry Guides"].includes(cat.name))
    .map((cat) => ({ ...cat, posts: blogPosts.filter((p) => p.category === cat.name) }))
    .filter((section) => section.posts.length > 0);

  const postsBySlug = new Map(blogPosts.map((p) => [p.slug, p]));
  const industryGroups = INDUSTRY_POST_GROUPS.map((group) => ({
    name: group.name,
    posts: group.slugs.flatMap((slug) => postsBySlug.get(slug) ?? []),
  })).filter((group) => group.posts.length > 0);

  return (
    <>
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />

      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        {/* pt clears the h-20 fixed nav */}
        <main className="mx-auto max-w-7xl px-6 pb-24 pt-32 lg:px-8">
          {/* ── Hero ───────────────────────────────────────────────────────── */}
          <div className="relative isolate">
            {/* Ambient wash. Sits above the page background but below the copy,
                so it reads as a glow rather than a panel. Clipped to the hero so
                the negative offsets can't push the page into horizontal scroll. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute -top-16 left-1/3 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />
              <div className="absolute -right-16 top-0 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative max-w-3xl"
            >
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1.5 backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  Insights &amp; Resources
                </span>
              </div>

              <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                The Callacy{" "}
                <span className="bg-gradient-to-r from-primary via-rose-500 to-pink-500 bg-clip-text text-transparent">
                  Blog
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Expert insights on AI voice automation, call handling strategies, and building
                the future of business communication.
              </p>

              {/* Stats */}
              <div className="mt-10 flex flex-wrap gap-3">
                <div className="flex items-baseline gap-2 rounded-2xl border border-border/70 bg-card/50 px-4 py-2.5 backdrop-blur-sm">
                  <span className="font-serif text-2xl font-semibold tabular-nums">
                    {industryGroups.length + sections.length}
                  </span>
                  <span className="text-xs text-muted-foreground">Categories</span>
                </div>
                <div className="flex items-baseline gap-2 rounded-2xl border border-border/70 bg-card/50 px-4 py-2.5 backdrop-blur-sm">
                  <span className="font-serif text-2xl font-semibold tabular-nums">
                    {blogPosts.length}
                  </span>
                  <span className="text-xs text-muted-foreground">Guides</span>
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-border/70 bg-card/50 px-4 py-2.5 backdrop-blur-sm">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-xs text-muted-foreground">Updated weekly</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── Industry facet ─────────────────────────────────────────────── */}
          {industryGroups.map((group) => (
            <section key={group.name} className="mt-12 scroll-mt-24">
              <div className="mb-5 flex items-baseline gap-3">
                <h2 className="whitespace-nowrap font-serif text-lg font-semibold tracking-tight">
                  {group.name}
                </h2>
                <span className="whitespace-nowrap text-xs text-muted-foreground">
                  {group.posts.length} {group.posts.length === 1 ? "guide" : "guides"}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-border/70" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {group.posts.map((post, i) => (
                  <DirectoryCard
                    key={post.slug}
                    href={post.slug}
                    icon={post.icon}
                    title={post.title}
                    description={post.excerpt}
                    meta={`${post.readTime} read`}
                    tint={CARD_TINTS[i % CARD_TINTS.length]}
                    headingClass="text-sm font-semibold leading-snug tracking-tight line-clamp-2"
                  />
                ))}
              </div>
            </section>
          ))}

          {/* ── Category sections ──────────────────────────────────────────── */}
          {sections.map((section) => (
            <section key={section.name} className="mt-16 scroll-mt-24">
              <div className="mb-5 flex items-baseline gap-3">
                <h2 className="whitespace-nowrap font-serif text-lg font-semibold tracking-tight">
                  {section.name}
                </h2>
                <span className="whitespace-nowrap text-xs text-muted-foreground">
                  {section.posts.length} {section.posts.length === 1 ? "guide" : "guides"}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-border/70" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {section.posts.map((post, i) => (
                  <DirectoryCard
                    key={post.slug}
                    href={post.slug}
                    icon={post.icon}
                    title={post.title}
                    description={post.excerpt}
                    meta={`${post.readTime} read`}
                    tint={CARD_TINTS[i % CARD_TINTS.length]}
                    headingClass="text-sm font-semibold leading-snug tracking-tight line-clamp-2"
                  />
                ))}
              </div>
            </section>
          ))}

          {/* ── Area codes: a directory link-out, not a post category ───────── */}
          <section className="mt-16">
            <div className="mb-5 flex items-baseline gap-3">
              <h2 className="whitespace-nowrap font-serif text-lg font-semibold tracking-tight">
                Area Codes
              </h2>
              <span aria-hidden="true" className="h-px flex-1 bg-border/70" />
            </div>
            <Link
              href="/area-code"
              className="group flex items-center justify-between rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(15,23,42,0.25)]"
            >
              <div className="flex items-start gap-3">
                <Hash className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <h3 className="text-sm font-semibold tracking-tight">Find a local number</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Browse the full area-code directory to claim a local presence anywhere.
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </section>

          {/* ── CTA ────────────────────────────────────────────────────────── */}
          <div className="mt-20 overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-rose-500 to-pink-600 p-10 text-center md:p-14">
            <h2 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
              Ready to Transform Your Business Calls?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-white/80 sm:text-base">
              Join thousands of businesses using Callacy's AI phone agents to automate call
              handling and drive real outcomes.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-white text-primary shadow-xl hover:bg-white/90">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <Link href="/docs">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/50 bg-white/20 !text-black backdrop-blur-sm hover:bg-white/30"
                >
                  View Documentation
                </Button>
              </Link>
            </div>
          </div>
        </main>

        <PublicFooter />
      </div>
    </>
  );
}
