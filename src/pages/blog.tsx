import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import PublicHeader from "@/components/layout/public-header";
import {
  Phone,
  ArrowRight,
  GitBranch,
  Headphones,
  Shield,
  Clock,
  Scale,
  Stethoscope,
  Users,
  Mic,
  Building2,
  DollarSign,
  Calendar,
  Sparkles,
  TrendingUp,
  Wind,
  Search,
  Wrench,
  Siren,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import PublicFooter from "@/components/layout/public-footer";

import { useSEO } from "@/lib/seo";
import { CARD_TINTS } from "@/components/resources/directory-card";
import BlogPostCard from "@/components/blog/BlogPostCard";
import { BlogCardSkeletons } from "@/components/blog/BlogSkeletons";
import { listAllBlogs, blogPath, FALLBACK_BLOG_IMAGE, type BlogRegion } from "@/lib/blogApi";

type BlogListPost = {
  slug: string;
  title: string;
  excerpt: string;
  icon: LucideIcon;
  color: string;
  category: string;
  readTime?: string;
  date?: string;
  image?: string;
  featured?: boolean;
};

const NO_POSTS: BlogListPost[] = [];

/** Hand-written AU catalogue. */
const auBlogPosts: BlogListPost[] = [{
    slug: "/au/blog/best-ai-receptionist-tradies",
    title: "Best AI Receptionist for Tradies in Australia (2026 Guide)",
    excerpt: "Compare AiDial, Callacy AI, Virtual HQ, OfficeHQ and Oracle CMS. See pricing, features and which call answering service suits your trade business in 2026.",
    icon: Wrench,
    color: "from-rose-500 to-red-600",
    category: "Comparison",
    readTime: "8 min",
  },{
    slug: "/au/blog/ai-receptionist-small-business",
    title: "AI Receptionist Australia: The 2026 Buyer's Guide for Small Businesses",
    excerpt: "27% of tradie calls go unanswered. Learn what an AI receptionist does, what it costs in AUD, and how to choose the right one for your small business in 2026.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Guide",
    readTime: "11 min",
  },{
    slug: "/au/blog/best-ai-for-business-integration-australia",
    title: "Best AI for Business Integration in Australia",
    excerpt: "Learn how Australian businesses are using AI integration tools to improve operations, automate tasks, and boost business efficiency in 2026.",
    icon: Sparkles,
    color: "from-violet-500 to-indigo-500",
    category: "Technology",
    readTime: "14 min",
  },{
    slug: "/au/blog/qualify-emergency-leads-without-answering",
    title: "Qualify Emergency Call-Outs 24/7 Automatically",
    excerpt: "Missing emergency call-outs or wasting time on bad leads? Discover how smart automation filters and qualifies urgent jobs 24/7 without picking up the phone.",
    icon: Siren,
    color: "from-rose-500 to-red-600",
    category: "Tradies",
    readTime: "19 min",
  },{
    slug: "/au/blog/voice-ai-tradies-emergency-callouts",
    title: "How Voice AI Helps Tradies Respond to Emergency Call-Outs Fast",
    excerpt: "Discover how local tradies use Voice AI to answer emergency call-outs in seconds, capture missed calls 24/7, and instantly book high-paying jobs.",
    icon: Wrench,
    color: "from-rose-500 to-red-600",
    category: "Tradies",
    readTime: "16 min",
  },{
    slug: "/au/blog/ai-communication-platform-scales-inbound-outbound",
    title: "AI Communication Platform Scales Inbound and Outbound Calls",
    excerpt: "Growing call volume shouldn't mean growing headcount. See how one AI communication platform handles inbound and outbound conversations without fragmented tools.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Communication Platform",
    readTime: "16 min",
  },{
    slug: "/au/blog/gas-fitters-voice-ai-after-hours-calls",
    title: "How Gas Fitters Use Voice AI to Capture After-Hours Calls 24/7",
    excerpt: "Gas leaks and no-heat calls don't wait for business hours. See how AU gas fitters use voice AI to answer every after-hours call and lock in more jobs.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Tradies",
    readTime: "16 min",
  },{
    slug: "/au/blog/auto-filter-unqualified-outbound-leads-ai",
    title: "How to Auto-Filter Unqualified Outbound Leads Using AI",
    excerpt: "Stop wasting rep hours on dead-end calls. Learn 6 practical ways Australian businesses use AI to auto-filter unqualified outbound leads before they reach sales.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Outbound Calling",
    readTime: "15 min",
  },{
    slug: "/au/blog/ai-automation-stops-bad-outbound-leads",
    title: "How AI Automation Stops Bad Outbound Leads",
    excerpt: "See how AI outbound calling filters bad leads, automates follow-ups, and cuts admin work, so Australian sales teams spend less time chasing dead ends.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Outbound Calling",
    readTime: "18 min",
  },{
    slug: "/au/blog/why-outbound-calls-fail-inbound-ai-fixes-it",
    title: "Why 80% of Outbound Calls Fail (And What to Fix First)",
    excerpt: "Outbound calling has structural problems most businesses can't out-script. See why inbound AI is the higher-ROI fix, and how to actually set it up.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Inbound Calling",
    readTime: "17 min",
  },{
    slug: "/au/blog/automating-outbound-ai-call-workflows-lead-follow-up",
    title: "Automating Outbound AI Calls for High-Volume Lead Follow-Up",
    excerpt: "A practical guide to automating outbound AI call workflows at scale, covering the dialer layer, duplicate calls, lead state, and Australian compliance.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Outbound Calling",
    readTime: "18 min",
  },{
    slug: "/au/blog/how-ai-voice-assistants-work-government-sector",
    title: "How AI Voice Assistants Work in Government Sector",
    excerpt: "A plain-English breakdown of how AI voice assistants actually work for government and council services, including latency, accessibility, and trust.",
    icon: Building2,
    color: "from-rose-500 to-red-600",
    category: "Government",
    readTime: "17 min",
  }, {
    slug: "/au/blog/inbound-vs-outbound-ai-calling-small-business-guide",
    title: "Inbound vs Outbound AI Calling: Small Business Guide 2026",
    excerpt: "Understand the real difference between inbound and outbound AI calling, why outbound is harder, and how to choose the right setup.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "AI Calling",
    readTime: "18 min",
  }, {
    slug: "/au/blog/hvac-technicians-scheduling-ai-booking",
    title: "Why HVAC Technicians Waste Hours Scheduling Jobs",
    excerpt: "See why HVAC scheduling breaks down, why technicians take the blame for office mistakes, and how fixing call intake with AI solves it.",
    icon: Wind,
    color: "from-rose-500 to-red-600",
    category: "HVAC",
    readTime: "18 min",
  }, {
    slug: "/au/blog/ai-voice-agents-government-citizen-support",
    title: "AI Voice Agents for Government: Citizen Support in 2026",
    excerpt: "See how AI voice agents help Australian government agencies and councils handle citizen calls, risks, trust, and provider evaluation.",
    icon: Building2,
    color: "from-rose-500 to-red-600",
    category: "Government",
    readTime: "18 min",
  }, {
    slug: "/au/blog/automate-hvac-booking-emergency-calls",
    title: "How to Automate HVAC Booking and Emergency Calls",
    excerpt: "A practical guide to automating HVAC call answering in Melbourne, covering emergency triage, booking, maintenance, and ROI.",
    icon: Wind,
    color: "from-rose-500 to-red-600",
    category: "HVAC",
    readTime: "18 min",
  }, {
    slug: "/au/blog/why-ecommerce-customers-love-ai-receptionists",
    title: "Why Ecommerce Customers Actually Love AI Receptionists",
    excerpt: "See why online shoppers prefer AI receptionists over waiting on hold and how better phone handling lifts ecommerce sales.",
    icon: ShoppingCart,
    color: "from-rose-500 to-red-600",
    category: "Ecommerce",
    readTime: "17 min",
  }, {
    slug: "/au/blog/ai-voice-agent-roofing-inbound-outbound-calls",
    title: "AI Voice Agents for Roofers: Emergency Calls and Outbound Quotes",
    excerpt: "See how an AI voice agent handles emergency roofing calls and automated outbound quote follow-ups.",
    icon: Wrench,
    color: "from-rose-500 to-red-600",
    category: "Roofing",
    readTime: "18 min",
  }, {
    slug: "/au/blog/ai-job-management-for-aussie-tradies",
    title: "The Future of AI Job Management for Aussie Tradies",
    excerpt: "See how AI job management helps tradies with quoting, scheduling, invoicing, and missed calls.",
    icon: Wrench,
    color: "from-rose-500 to-red-600",
    category: "Tradies",
    readTime: "16 min",
  }, {
    slug: "/au/blog/quote-followups-ai-australian-tradies",
    title: "Stop Wasting 5 Hours on Follow-Ups: AI for Tradies in 2026",
    excerpt: "See how AI helps tradies quote faster, never miss a call, and close more jobs with less admin.",
    icon: Wrench,
    color: "from-rose-500 to-red-600",
    category: "Tradies",
    readTime: "17 min",
  }, {
    slug: "/au/blog/answering-service-alternative-under-30-per-month",
    title: "Cheap Answering Service Alternatives: Under $30/Month",
    excerpt: "Compare Ruby, Callacy AI, and other affordable options for setting up automated call answering for less than $30 a month.",
    icon: DollarSign,
    color: "from-emerald-500 to-teal-600",
    category: "Pricing",
    readTime: "16 min",
  }, {
    slug: "/au/blog/cheapest-call-answering-service-small-business",
    title: "Cheapest Call Answering Service for Small Businesses",
    excerpt: "Compare AI, live human, and virtual assistant answering services in Australia and work out which one is actually cheapest for your real call volume.",
    icon: DollarSign,
    color: "from-emerald-500 to-teal-600",
    category: "Pricing",
    readTime: "13 min",
  }, {
    slug: "/au/blog/johnni-ai-alternatives-call-answering-service",
    title: "5 Best Johnni AI Alternatives for Call Answering Service",
    excerpt: "Comparing Johnni AI alternatives for call answering in Australia? See pricing, features, and real pros and cons for Callacy AI, Nexwin, Sophiie, AiDial, and Hooroo.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Comparison",
    readTime: "17 min",
  }, {
    slug: "/au/blog/ai-receptionist-financial-services",
    title: "AI Receptionist for Financial Services",
    excerpt: "See how an AI receptionist qualifies calls, books consultations, and flags urgent clients for Australian financial advisers.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Financial Services",
    readTime: "12 min",
  }, {
    slug: "/au/blog/virtual-receptionist-cost",
    title: "Virtual Receptionist Cost (2026 Pricing Guide)",
    excerpt: "Compare virtual receptionist pricing models, real 2026 AU costs, and the hidden expenses most pricing guides skip.",
    icon: DollarSign,
    color: "from-emerald-500 to-teal-600",
    category: "Pricing",
    readTime: "13 min",
  }, {
    slug: "/au/blog/ai-receptionist-australia-answers-every-call",
    title: "AI Receptionist in Australia: Answers Every Call, Around the Clock",
    excerpt: "See how an AI receptionist works, what it costs versus a human hire, and why Australian businesses are using it to stop losing calls and jobs after hours.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Guide",
    readTime: "12 min",
  },
  {
    slug: "/au/blog/best-ai-practice-management-setup-solo-law-firm",
    title: "Best AI-Powered Practice Management Setup for a Solo Law Firm in 2026",
    excerpt: "Clio plus Xero with AI on top beats a custom build for a solo law firm. Trust accounting, automatic time capture, the client portal, and the build-your-own trap — covered in full.",
    icon: Scale,
    color: "from-rose-500 to-red-600",
    category: "Legal",
    readTime: "15 min",
  },
  {
    slug: "/au/blog/how-to-choose-best-ai-receptionist-for-hr",
    title: "How To Choose The Best AI Receptionist for HR",
    excerpt: "Compare the best AI receptionists for HR departments — candidate screening, interview scheduling, ATS integration, pricing, and how to pick the right platform for your team size.",
    icon: Users,
    color: "from-indigo-500 to-blue-500",
    category: "Guide",
    readTime: "16 min",
  },
  {
    slug: "/au/blog/best-ai-receptionists-australia",
    title: "The Best AI Receptionist Platforms in Australia Compared for 2026",
    excerpt: "Compare the best AI receptionist platforms in Australia for 2026. See pricing in AUD, features, integrations, pros, cons, and which platform fits your business.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Comparison",
    readTime: "16 min",
  },
  {
    slug: "/au/blog/ai-voice-agents-small-business-never-miss-call-examples",
    title: "10 Real Examples of How AI Voice Agents Help Small Businesses Never Miss a Call",
    excerpt: "62% of Australian small business calls go unanswered. See 10 real examples of AI voice agents recovering lost revenue 24/7 across trades, dental, legal, real estate, hospitality, and more.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Guide",
    readTime: "14 min",
  },
  {
    slug: "/au/blog/best-ai-virtual-receptionist-hvac-australia",
    title: "7 Best AI Virtual Receptionists for HVAC Businesses in Australia",
    excerpt: "Australia's HVAC industry is worth $13.1B with 7,383 businesses competing for the same calls. Here are the 7 best AI virtual receptionists for Australian HVAC businesses, ranked by emergency handling, pricing, and 24/7 lead capture.",
    icon: Wind,
    color: "from-sky-500 to-blue-600",
    category: "Comparison",
    readTime: "14 min",
  },
  {
    slug: "/au/blog/costly-mistakes-ai-call-handling-small-business-australia",
    title: "10 Most Costly Mistakes Small Businesses Make When Setting Up AI Call Handling",
    excerpt: "Most Australian small businesses set up AI call handling incorrectly and lose customers because of it. Here are the 10 most expensive mistakes and exactly how to fix each one before they cost you bookings.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Guide",
    readTime: "14 min",
  },
  {
    slug: "/au/blog/best-ai-answer-calls-book-jobs-air-conditioning-australia",
    title: "Best AI to Answer Calls and Book Jobs for Air Conditioning Companies in Australia",
    excerpt: "Australian AC companies miss 27–74% of calls during summer peaks. See how Callacy answers every call 24/7, books jobs in real time, escalates emergencies, and handles heatwave surges without voicemail.",
    icon: Phone,
    color: "from-sky-500 to-blue-600",
    category: "Guide",
    readTime: "13 min",
  },
  {
    slug: "/au/blog/how-callacy-automates-front-desk-tradies-australia",
    title: "How Callacy Automates the Entire Front Desk for Tradies in Australia",
    excerpt: "Australian tradies miss 27–45% of inbound calls while on job sites. See how Callacy answers every call 24/7, books jobs in real time, sends SMS confirmations, and runs the entire front desk automatically.",
    icon: Phone,
    color: "from-amber-500 to-orange-600",
    category: "Guide",
    readTime: "14 min",
  },
  {
    slug: "/au/blog/callacy-vs-nexwin-ai-receptionist-australia",
    title: "Callacy vs Nexwin: Which AI Receptionist Is Best in Australia?",
    excerpt: "Callacy starts at $89/month across 11 industries. Nexwin starts at $249/month with unlimited minutes and website chat. An honest comparison of pricing, features, and which Australian business each one suits best.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Comparison",
    readTime: "11 min",
  },
  {
    slug: "/au/blog/callacy-vs-vozi",
    title: "Callacy vs Vozi: Which AI Receptionist Is Best in Australia?",
    excerpt: "Compare Callacy and Vozi AI receptionists. Explore pricing, features, voice quality, industry coverage, and which suits Australian businesses best.",
    icon: Phone,
    color: "from-red-500 to-rose-500",
    category: "Guide",
    readTime: "12 min",
  },
  {
    slug: "/au/blog/ai-outbound-calling-home-service-businesses-australia",
    title: "AI Outbound Calling for Home Service Businesses in Australia",
    excerpt: "Australian home service businesses lose $8 billion a year to missed calls and unfollowed quotes. Here's how AI-driven outbound calling helps plumbers, electricians, and HVAC businesses automatically recover revenue.",
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Guide",
    readTime: "13 min",
  },
  {
    slug: "/au/blog/ai-receptionist-vs-virtual-assistant-australia",
    title: "AI Receptionist vs Virtual Assistant: 7 Key Differences",
    excerpt: "AI receptionist vs virtual assistant: two different tools for two different problems. See the 7 key differences in cost, availability, and function, and find out which one your Australian business actually needs.",
    icon: Phone,
    color: "from-blue-500 to-indigo-500",
    category: "Comparison",
    readTime: "12 min",
  },
  {
    slug: "/au/blog/ai-receptionist-medical-clinics-australia",
    title: "AI Receptionist for Medical Clinics Australia: Appointment Booking 24/7",
    excerpt: "Australian medical clinics miss 23% of calls during business hours and far more after 6 PM. See how AI receptionists handle appointment booking 24/7, what it costs, and what the Privacy Act requires.",
    icon: Phone,
    color: "from-emerald-500 to-teal-500",
    category: "Guide",
    readTime: "11 min",
  },
  {
    slug: "/au/blog/how-to-customize-ai-receptionist-for-your-business",
    title: "How to Customize an AI Receptionist for Your Business",
    excerpt: "Most businesses never get full value from their AI receptionist because they skip customization. Here's exactly how to set it up for lead capture, bookings, and real revenue growth.",
    icon: Phone,
    color: "from-red-500 to-rose-500",
    category: "Guide",
    readTime: "16 min",
  },
  {
    slug: "/au/blog/top-ai-receptionist-sydney",
    title: "Top AI Receptionist in Sydney",
    excerpt: "Compare the top AI receptionists in Sydney for 2026. Discover the best AI voice agents, features, pricing, and solutions for Australian businesses.",
    icon: Phone,
    color: "from-blue-500 to-indigo-500",
    category: "Guide",
    readTime: "20 min",
  },
  {
    slug: "/au/blog/ai-receptionist-medical-practice-sydney",
    title: "AI Receptionist for Medical Practice in Sydney",
    excerpt: "Sydney clinics are rebuilding the front desk with AI-powered reception. See how it handles calls, bookings & after-hours patient access without missing care.",
    icon: Stethoscope,
    color: "from-teal-500 to-cyan-500",
    category: "Healthcare",
    readTime: "30 min",
  },
  {
    slug: "/au/blog/best-ai-receptionist-services-in-melbourne",
    title: "Best AI Receptionist Services in Melbourne",
    excerpt: "Discover the best AI receptionist services in Melbourne. Compare pricing, features, and top providers to find the right AI answering solution for your Australian business.",
    icon: Phone,
    color: "from-emerald-500 to-teal-500",
    category: "Guide",
    readTime: "20 min",
  },
  {
    slug: "/au/blog/stop-outbound-calls-spam-ai-phone-agents",
    title: "How to Stop Outbound Calls From Being Labeled as Spam Using AI Phone Agents",
    excerpt: "Learn how to prevent outbound calls from being labeled as spam using AI phone agents. Discover proven strategies for voice workflow automation and compliant calling systems.",
    icon: Shield,
    color: "from-red-500 to-orange-500",
    category: "Solutions",
    readTime: "12 min",
     featured: true

  },
  {
  slug: "/au/blog/the-anatomy-of-an-ai-phone-agent",
  title:"The Anatomy of an AI Phone Agent: A Complete Overview",
  excerpt: "Discover how AI phone agents work, from voice recognition to natural language processing.",
  icon: Mic,
  color: "from-blue-500 to-indigo-500",
  category: "Features",
  readTime: "8 min"
  },
  {
    slug: "/au/blog/how-ai-phone-agents-handle-multiple-calls",
    title: "How AI Phone Agents Handle Multiple Calls at the Same Time",
    excerpt: "Discover the technology behind AI phone agents that can handle thousands of simultaneous conversations using cloud infrastructure and auto-scaling.",
    icon: Users,
    color: "from-violet-500 to-purple-500",
    category: "Features",
    readTime: "12 min"
  },

  {
    slug: "/au/blog/agentic-ai-handling-calls-without-human-help",
    title: "Agentic AI Is Here and It Is Handling Calls Without Human Help",
    excerpt: "Discover how agentic AI is revolutionizing call handling in 2026. Learn about autonomous AI phone agents that can reason through complex problems and execute multi-step workflows without human intervention.",
    icon: Headphones,
    color: "from-purple-500 to-violet-500",
    category: "Technology",
    readTime: "12 min"
  },
  {
    slug: "/au/blog/ai-phone-agents-ultimate-guide-scaling-business-calls",
    title: "AI Phone Agents: The Ultimate Guide to Scaling Business Calls Without Losing the Human Feel",
    excerpt: "Discover how AI phone agents help businesses scale communication without sacrificing the human touch. Learn about inbound/outbound campaigns, voice workflow automation, and implementation strategies.",
    icon: Headphones,
    color: "from-blue-500 to-cyan-500",
    category: "Guide",
    readTime: "15 min"
  },
  {
    slug: "/au/blog/ai-receptionists-vs-human-employees-business-growth",
    title: "AI Receptionists vs Human Employees: Which Is More Effective for Business Growth?",
    excerpt: "Compare AI receptionists and human employees for business growth. Learn about availability, cost efficiency, customer experience, and the winning hybrid strategy for modern businesses.",
    icon: Scale,
    color: "from-blue-500 to-violet-500",
    category: "Comparison",
    readTime: "12 min"
  },
  {
    slug: "/au/blog/healthcare-legal-real-estate-automate-appointments-callacy-ai",
    title: "How Healthcare, Legal and Real Estate Businesses Automate Appointments With Callacy AI",
    excerpt: "Discover how healthcare clinics, law firms, and real estate agencies automate appointments using Callacy AI. Learn about AI phone agent platforms, voice workflow automation, and real-world applications.",
    icon: Calendar,
    color: "from-green-500 to-teal-500",
    category: "Industry",
    readTime: "15 min"
  },
  {
    slug: "/au/blog/types-of-ai-agents-and-how-to-choose",
    title: "What Types of AI Agents Exist and How to Select the Right One for Your Business",
    excerpt: "Learn what types of AI agents exist including AI phone agents, AI voice agents, AI receptionist software, and AI call automation platforms. Discover how to choose the right AI system for inbound and outbound business communication.",
    icon: TrendingUp,
    color: "from-red-500 to-rose-500",
    category: "Industry",
    readTime: "12 min",
   
  },
  {
    slug: "/au/blog/how-voice-ai-powers-smarter-call-management-for-receptionists",
    title: "How Voice AI Improves Call Management for Receptionists Now",
    excerpt: "Discover how Voice AI improves call management for receptionists using AI Receptionists, voice automation, and AI phone agents to handle calls efficiently AI",
    icon: Phone,
    color: "from-blue-500 via-purple-500 to-indigo-500",
    category: "Technology",
    readTime: "15 min",
    
  },
  {
    slug: "/au/blog/50k-custom-build-or-97-white-label-the-real-ai-voice-agent-math-for-agencies",
    title: "$50K vs $97: Real AI Voice Agent Math for Agencies",
    excerpt: "Compare $50K custom AI voice agents vs $97 white label solutions. Discover real costs, ROI, and which model helps agencies scale faster and profit.",
    icon: DollarSign,
    color: "from-green-500 via-emerald-500 to-blue-500",
    category: "Business",
    readTime: "25 min",
    
  },
  {
    slug: "/au/blog/ai-agents-customer-service",
    title: "The Role of AI Agents in Modern Customer Support",
    excerpt: "Discover how AI agents are reshaping modern customer support, from voice automation to 24/7 service. Learn benefits, use cases, mistakes to avoid, and what to do next.",
    icon: Headphones,
    color: "from-purple-500 to-violet-500",
   category: "Technology",
    readTime: "15 min",
   
  },
  {
    slug: "/au/blog/ai-call-monitoring-quality-call-automation-platforms",
    title: "How AI Call Monitoring Ensures Quality in Call Automation Platforms",
    excerpt: "Discover how AI call monitoring drives quality, compliance, and customer trust in modern call automation platforms. Real examples, tips, and what to look for.",
    icon: Headphones,
    color: "from-indigo-500 to-purple-500",
    category: "Technology",
    readTime: "18 min"
  },
  {
    slug: "/au/blog/callacy-ai-intelligent-phone-workflows",
    title: "How Callacy-AI Call Systems Manage Intelligent Phone Workflows",
    excerpt: "Explore how Callacy-AI call systems manage smart phone workflows, handle conversations 24/7, qualify leads instantly, and cut repetitive front-desk work.",
    icon: Phone,
    color: "from-red-500 to-rose-500",
    category: "Technology",
    readTime: "15 min"
  },
  {
    slug: "/au/blog/the-ultimate-white-label-voice-ai-checklist-25-features-agencies-must-demand-in-2026",
    title: "The Ultimate White Label Voice AI Checklist: 25 Features Agencies Must Demand in 2026",
    excerpt: "Discover 25 must-have features in a white label voice AI solution for 2026. A complete checklist for agencies to choose scalable, smart, and profitable AI tools.",
     icon: Phone,
    color: "from-green-500 via-emerald-500 to-blue-500",
   category: "Technology",
    readTime: "25 min"
  },
  {
    slug: "/au/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook",
    title: "How to Sell AI Voice Agents to Local Businesses: A Complete 2026 Playbook",
    excerpt: "A complete playbook for selling AI voice agents to local businesses in 2026. Learn proven strategies, objection handling, pricing models, and how to close faster.",
    icon: TrendingUp,
    color: "from-red-500 via-rose-500 to-orange-500",
    category: "Business",
    readTime: "20 min"
  },
  {
    slug: "/au/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared",
    title: "Answering Service Cost vs AI Phone Agents 2026 Pricing Compared",
    excerpt: "Compare answering service costs vs AI phone agents in 2026. See pricing, scalability, and which option gives agencies better ROI.",
    icon: DollarSign,
    color: "from-blue-500 via-indigo-500 to-violet-500",
    category: "Business",
    readTime: "18 min"
  },
  {
    slug: "/au/blog/traditional-systems-vs-callacy-ai-solutions",
    title: "Traditional Systems vs Callacy AI Solutions",
    excerpt: "Compare Traditional Systems vs Callacy AI Solutions to see how AI receptionist and AI answering services improve support, scalability, lead capture, and efficiency worldwide.",
    icon: Scale,
    color: "from-blue-500 via-cyan-500 to-teal-500",
    category: "Comparison",
    readTime: "18 min"
  },
  {
    slug: "/au/blog/how-to-build-ai-receptionists",
    title: "How to Build AI Receptionists",
    excerpt: "Learn how to build AI receptionists step by step. Discover tools, features, costs, and best practices to launch a smart AI answering service for your business.",
    icon: Headphones,
    color: "from-violet-500 via-purple-500 to-pink-500",
    category: "Guide",
    readTime: "15 min"
  },
  {
    slug: "/au/blog/how-ai-receptionists-help-hospitals-urgent-care-centers",
    title: "How AI Receptionists Can Help Hospitals and Urgent Care Centers",
    excerpt: "See how hospitals and urgent care centers use AI receptionists to reduce call overload, improve scheduling, and deliver faster patient support.",
    icon: Stethoscope,
    color: "from-teal-500 to-cyan-500",
    category: "Industry",
    readTime: "18 min"
  },
  {
    slug: "/au/blog/how-to-learn-ai-workflow-automation",
    title: "How to Learn AI Workflow Automation",
    excerpt: "Learn AI workflow automation from scratch in 2026. Discover the best tools, step-by-step roadmap, practical projects, and career opportunities in this complete beginner's guide",
    icon: Headphones,
    color: "from-purple-500 to-violet-500",
    category: "Technology",
    readTime: "12 min"
  },
  {
    slug: "/au/blog/best-ai-receptionist-for-small-business",
    title: "Best AI Receptionist for Small Business",
    excerpt: "Looking for the best AI receptionist for a small business? Explore top AI receptionist solutions, pricing, features, and benefits for businesses in Australia and the US.",
    icon: Phone,
    color: "from-blue-500 to-indigo-500",
    category: "Guide",
    readTime: "20 min"
  }, {
    slug: "/au/blog/how-ai-receptionists-help-hospitals-urgent-care-centers",
    title: "Smarter Patient Communication With AI Receptionists",
    excerpt: "See how hospitals and urgent care centers use AI receptionists to reduce call overload, improve scheduling, and deliver faster patient support.",
    icon: Headphones,
    color: "from-purple-500 to-violet-500",
    category: "Technology",
    readTime: "10 min"
  },
  {
    slug: "/au/blog/best-ai-phone-answering-service",
    title: "Best AI Phone Answering Service in 2026",
    excerpt: "Looking for the best AI phone answering service? Compare the top 9 tools with real pricing, features, and pros and cons to pick the right one for your business.",
    icon: Phone,
    color: "from-indigo-500 to-violet-500",
    category: "Comparison",
    readTime: "22 min"
  },
  {
    slug: "/au/blog/what-is-an-ai-voice-agent",
    title: "What Is an AI Voice Agent?",
    excerpt: "An AI voice agent answers calls, understands speech, and books appointments 24/7. Discover how it works, what it costs, and the best platforms in 2026.",
    icon: Mic,
    color: "from-blue-500 to-cyan-500",
    category: "Guide",
    readTime: "20 min"
  },
  {
    slug: "/au/blog/ai-powered-scheduling-software",
    title: "What is AI-Powered Scheduling Software?",
    excerpt: "Beyond basic calendars. Explore how AI-powered scheduling optimizes resource allocation, predicts peak booking times, and scales team productivity.",
    icon: Calendar,
    color: "from-teal-500 to-emerald-500",
    category: "Guide",
    readTime: "15 min"
  },
  {
    slug: "/au/blog/ai-call-automation-in-australia",
    title: "AI Call Automation in Australia",
    excerpt: "Find out how AI call automation is reshaping customer communication for businesses across Australia in 2026. From healthcare to real estate, discover how AI is transforming the way Australians do business.",
    icon: Phone,
    color: "from-green-500 to-emerald-500",
    category: "Guide",
    readTime: "18 min"
  },{
    slug: "/au/blog/best-ai-phone-agent-services-for-small-businesses",
    title: "Best AI Phone Agent Services for Small Businesses",
    excerpt: "Compare the best AI phone agent services for small businesses in 2026. Find affordable, scalable platforms with CRM integration and 24/7 call automation.",
    icon: Phone,
    color: "from-green-500 to-emerald-500",
    category: "Guide",
    readTime: "18 min"
  },
  {
    slug: "/au/blog/ai-receptionists-work-in-australia",
    title: "How AI Receptionists Work in Australia",
    excerpt: "Learn how AI receptionists work in Australia. Discover the technology, real workflows, top platforms, workforce impact, and what every Australian business needs to know in 2026.",
    icon: Phone,
    color: "from-blue-500 via-indigo-500 to-violet-500",
    category: "Guide",
    readTime: "25 min"
  },
  {
    slug: "/au/blog/top-ai-voice-solutions-for-customer-service-australia",
    title: "Top AI Voice Solutions for Customer Service in Australia",
    excerpt: "Answer every call instantly, 24/7. The top AI voice solutions for customer service in Australia compared — features, pricing & Privacy Act compliance.",
    icon: Mic,
    color: "from-teal-500 to-cyan-500",
    category: "Guide",
    readTime: "26 min"
  },
  {
    slug: "/au/blog/best-ai-receptionist-for-real-estate-agents",
    title: "Best AI Receptionist for Real Estate Agents",
    excerpt: "Never miss a property lead again. The best AI receptionist for real estate agents qualifies callers, books inspections & integrates with your CRM. 2026 guide for NSW agencies.",
    icon: Building2,
    color: "from-violet-500 to-purple-500",
    category: "Guide",
    readTime: "24 min"
  },
  {
    slug: "/au/blog/top-ai-receptionist-software-for-hr-departments",
    title: "Top AI Receptionist Software for HR Departments",
    excerpt: "Discover the top AI receptionist software for HR departments and learn how AI is improving recruitment, employee communication, and HR efficiency.",
    icon: Users,
    color: "from-indigo-500 to-blue-500",
    category: "Guide",
    readTime: "38 min"
  },
  {
    slug: "/au/blog/best-ai-solutions-for-hospitality",
    title: "Best AI Solutions Transforming Hospitality",
    excerpt: "Explore the top AI technologies redefining hospitality in 2026 with smarter guest communication, automated operations, faster bookings, and personalised customer experiences.",
    icon: Building2,
    color: "from-amber-500 to-orange-500",
    category: "Industry",
    readTime: "30 min"
  },
  {
    slug: "/au/blog/ai-receptionist-for-restaurants-australia",
    title: "AI Receptionist for Restaurants in Australia",
    excerpt: "Discover how an AI receptionist helps Australian restaurants handle bookings, takeaway calls and FAQs around the clock. See what it answers, costs and delivers.",
    icon: Phone,
    color: "from-orange-500 to-red-500",
    category: "Guide",
    readTime: "18 min"
  },
  {
    slug: "/au/blog/how-does-an-ai-receptionist-work",
    title: "How Does an AI Receptionist Work?",
    excerpt: "See exactly how an AI receptionist works, from answering calls to booking appointments and supporting Australian businesses 24/7, explained step by step.",
    icon: Phone,
    color: "from-blue-500 to-indigo-500",
    category: "Guide",
    readTime: "20 min"
  },
  {
    slug: "/au/blog/best-ai-receptionist-in-australia",
    title: "Best AI Receptionist in Australia: 2026 Pricing Guide",
    excerpt: "Compare the best AI receptionist plans in Australia, from A$129/month. See real pricing, ROI, industry use cases, and what to check before you sign up.",
    icon: Phone,
    color: "from-blue-500 to-cyan-500",
    category: "Guide",
    readTime: "9 min"
  },
  {
    slug: "/au/blog/best-ai-answering-service-law-firms-australia",
    title: "Best AI Answering Service for Law Firms in Australia",
    excerpt: "Discover the best AI answering service for law firms in Australia. Compare top platforms, real costs, and how to choose the right fit for your legal practice.",
    icon: Phone,
    color: "from-indigo-500 to-purple-500",
    category: "Guide",
    readTime: "22 min"
  },
  {
    slug: "/au/blog/why-businesses-switching-ai-receptionists-2026",
    title: "Why Australian Businesses Are Switching to AI Receptionists in 2026",
    excerpt: "Australian businesses from Sydney are ditching traditional front desks for AI receptionists. Discover why the switch is accelerating in 2026 and what it means for your business.",
    icon: Phone,
    color: "from-blue-500 to-violet-500",
    category: "Guide",
    readTime: "20 min"
  },
  {
    slug: "/au/blog/best-virtual-answering-services-small-businesses",
    title: "Best Virtual Answering Services for Small Businesses",
    excerpt: "Looking for the best virtual answering services for small businesses? Compare top providers, AI vs human options, pricing & key features for Australian businesses in 2026.",
    icon: Phone,
    color: "from-blue-500 to-cyan-500",
    category: "Guide",
    readTime: "30 min"
  }, {
    slug: "/au/blog/ai-receptionist-medical-clinics-australia",
    title: "AI Receptionist for Medical Clinics Australia | 24/7 Appointment Booking",
    excerpt: "Australian medical clinics miss 23% of calls during business hours and far more after 6 PM. See how AI receptionists handle appointment booking 24/7, what it costs vs a human receptionist, and what the Privacy Act requires before you deploy one",
    icon: Phone,
    color: "from-blue-500 to-cyan-500",
    category: "Guide",
    readTime: "30 min"
  },

];

const categories = [
  { name: "All", icon: Sparkles },
  { name: "Product", icon: GitBranch },
  { name: "Solutions", icon: TrendingUp },
  { name: "Partners", icon: Shield },
  { name: "Comparison", icon: Scale },
  { name: "Pricing", icon: DollarSign },
  { name: "Industry", icon: Building2 },
  { name: "Features", icon: Mic },
  { name: "Technology", icon: Headphones },
  { name: "Guide", icon: ArrowRight }
];

const categoryColors: Record<string, string> = {
  "Product": "bg-primary/10 text-primary border-primary/20",
  "Solutions": "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  "Partners": "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  "Comparison": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  "Pricing": "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  "Industry": "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
  "Features": "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
  "Technology": "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  "Guide": "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
};

/** A region's live articles from the SEO Automation API, as list cards. */
async function loadApiPosts(region: BlogRegion): Promise<BlogListPost[]> {
  return (await listAllBlogs(region)).map((a) => ({
    slug: `${blogPath(region)}/${a.slug}`,
    title: a.title,
    excerpt: a.excerpt ?? a.meta.description,
    icon: Phone,
    color: "from-rose-500 to-red-600",
    category: "Guide",
    date: a.publishedAt.slice(0, 10),
    image: a.image?.url ?? FALLBACK_BLOG_IMAGE,
  }));
}

/** Regions served by this page. The US list is pages/blog-index.tsx. */
type RegionalBlog = Exclude<BlogRegion, "">;

const REGION_NAME: Record<RegionalBlog, string> = { au: "Australian", ca: "Canadian", nz: "New Zealand", uk: "UK" };

/**
 * Regional blog list (/au/blog, /ca/blog, /nz/blog, /uk/blog). API articles
 * come first; AU also keeps its hand-written catalogue underneath.
 */
export default function Blog({ region = "au" }: { region?: RegionalBlog }) {
  const blogPosts = region === "au" ? auBlogPosts : NO_POSTS;
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [apiPosts, setApiPosts] = useState<BlogListPost[]>([]);
  const [apiLoading, setApiLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setApiPosts([]);
    setApiLoading(true);
    loadApiPosts(region)
      .then((posts) => { if (!cancelled) setApiPosts(posts); })
      .catch(() => { /* API down: the static catalogue still renders */ })
      .finally(() => { if (!cancelled) setApiLoading(false); });
    return () => { cancelled = true; };
  }, [region]);

  // API posts (newest first) go above the hand-written catalogue. A slug that
  // already exists as a static page keeps its static entry.
  const staticSlugs = new Set(blogPosts.map((p) => p.slug));
  const allPosts = [...apiPosts.filter((p) => !staticSlugs.has(p.slug)), ...blogPosts];

  const q = query.trim().toLowerCase();
  const filteredPosts = allPosts.filter((post) => {
    const catOk = activeCategory === "All" || post.category === activeCategory;
    const queryOk =
      q === "" ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q);
    return catOk && queryOk;
  });

  // The featured card only makes sense on the unfiltered "All" view with no
  // active search — hide it once the reader narrows the list.
  const isBrowsing = activeCategory === "All" && q === "";
  const featuredPost = isBrowsing ? allPosts.find((post) => post.featured) : undefined;
  const regularPosts = filteredPosts.filter((post) => !post.featured);
  const featTint = CARD_TINTS[3]; // rose — the brand accent, for the featured card
  useSEO({
    title: region === "au" ? "Blog | AI Phone Agent Insights & Resources | Callacy" : `Blog | AI Phone Agent Insights for ${REGION_NAME[region]} Businesses | Callacy`,
    description: "Expert insights on AI voice automation, call handling strategies, platform comparisons, and industry guides. Learn how to transform your business communication with AI phone agents.",
    canonical: `https://callacy.com${blogPath(region)}`,
  });

  return (
    <>

      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />

      <meta name="twitter:image" content="https://callacy.com/logo.webp" />
    <div className="min-h-screen bg-background text-foreground">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl" />
      </div>

      <PublicHeader />

      <main className="relative pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Insights & Resources
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
              The Callacy{" "}
              <span className="bg-gradient-to-r from-primary via-rose-500 to-pink-500 bg-clip-text text-transparent">
                Blog
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Expert insights on AI voice automation, call handling strategies, and building the future of business communication.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mx-auto mb-6 max-w-md"
          >
            <label className="relative block">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-primary/50 focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-black"
              />
            </label>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap justify-center gap-2 mb-12"
          >
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat.name
                    ? "bg-gradient-to-r from-primary to-rose-500 text-white shadow-lg shadow-primary/25"
                    : "bg-white dark:bg-black text-muted-foreground hover:text-foreground border border-slate-200 dark:border-slate-700 hover:border-primary/50"
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.name}
              </button>
            ))}
          </motion.div>

          {featuredPost && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <Link href={featuredPost.slug}>
                <article className="group relative block rounded-3xl p-px transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(225,29,72,0.35)]">
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-br via-border/60 to-border/60 ${featTint.border}`}
                  />
                  <div className="relative overflow-hidden rounded-[23px] bg-card p-6 md:p-8">
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl ${featTint.blob}`}
                    />
                    <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
                      <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ring-1 ring-inset transition-transform duration-300 group-hover:scale-105 ${featTint.chip}`}>
                        <featuredPost.icon className={`h-8 w-8 ${featTint.icon}`} />
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="rounded-full bg-gradient-to-r from-primary to-rose-500 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                            Featured
                          </span>
                          <span className="rounded-full border border-border/60 bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                            {featuredPost.category}
                          </span>
                        </div>
                        <h2 className="mt-4 font-serif text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
                          {featuredPost.title}
                        </h2>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                          {featuredPost.excerpt}
                        </p>
                        <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4">
                          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="h-3.5 w-3.5" />
                            {featuredPost.readTime ?? "Quick"} read
                          </span>
                          <span className="flex items-center gap-2 text-sm font-semibold text-primary">
                            Read full article
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-muted transition-colors duration-300 group-hover:bg-primary">
                              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-all duration-300 group-hover:translate-x-px group-hover:text-white" />
                            </span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start"
            >
              {/* API articles land at the top of the grid, so hold their place while they load. */}
              {apiLoading && isBrowsing && <BlogCardSkeletons />}
              {regularPosts.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <BlogPostCard
                    slug={post.slug}
                    title={post.title}
                    excerpt={post.excerpt}
                    category={post.category}
                    readTime={post.readTime}
                    icon={post.icon}
                    color={post.color}
                    date={post.date}
                    image={post.image}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {regularPosts.length === 0 && !apiLoading && (
            <p className="py-16 text-center text-sm text-muted-foreground">
              No articles match{query ? ` “${query}”` : ""}
              {activeCategory !== "All" ? ` in ${activeCategory}` : ""}.
            </p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-20 relative overflow-hidden rounded-3xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-rose-500 to-pink-600" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCAyLTRzMiAyIDIgNC0yIDQtMiA0LTItMi0yLTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
            <div className="relative px-8 py-16 md:py-20 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6 backdrop-blur-sm">
                <Sparkles className="w-4 h-4" />
                Start your AI journey
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Transform Your Business Calls?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
                Join thousands of businesses using Callacy's AI phone agents to automate call handling and drive real outcomes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-xl">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
                <Link href="/docs">
                  <Button size="lg" variant="outline" className="border-white/50 bg-white/20 !text-black hover:bg-white/30 backdrop-blur-sm">
                    View Documentation
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

     <PublicFooter/>
    </div>
    </>
  );
}
