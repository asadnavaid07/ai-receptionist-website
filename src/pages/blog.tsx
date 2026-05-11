import { useState } from "react";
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
  TrendingUp
} from "lucide-react";

const blogPosts = [
  {
    slug: "/voice-workflow-automation",
    title: "Voice Workflow Automation: Turn Phone Calls Into Actions",
    excerpt: "Most AI phone systems stop at conversation. Callacy goes further — triggering real business actions automatically.",
    icon: GitBranch,
    color: "from-red-700 to-red-800",
    category: "Product",
    readTime: "5 min",
    featured: true
  },
  {
    slug: "/missed-call-automation",
    title: "Missed Call Automation: Never Lose Another Opportunity",
    excerpt: "Your AI receptionist alternative that works 24/7. Ensure every call is answered, even when your team is unavailable.",
    icon: Headphones,
    color: "from-purple-500 to-violet-500",
    category: "Solutions",
    readTime: "4 min"
  },
  {
    slug: "/white-label-ai-calling",
    title: "White-Label AI Calling Platform for Agencies",
    excerpt: "Launch your own AI calling platform without building infrastructure. Resell AI voice agents with full control.",
    icon: Shield,
    color: "from-blue-500 to-cyan-500",
    category: "Partners",
    readTime: "6 min"
  },
  {
    slug: "/blog/callacy-vs-retell-ai",
    title: "Callacy vs Retell AI: Choosing the Right AI Phone Agent",
    excerpt: "Compare voice workflows, missed-call handling, white-label support, and human takeover features.",
    icon: Scale,
    color: "from-emerald-500 to-teal-500",
    category: "Comparison",
    readTime: "8 min"
  },
  {
    slug: "/blog/callacy-vs-bland-ai",
    title: "Callacy vs Bland AI: Flexible Automation vs Enterprise-Only",
    excerpt: "See how Callacy compares to Bland AI on customizability, white-label features, and live agent takeover.",
    icon: Scale,
    color: "from-amber-500 to-orange-500",
    category: "Comparison",
    readTime: "7 min"
  },
  {
    slug: "/blog/callacy-vs-vapi",
    title: "Callacy vs Vapi: No-Code Phone AI vs Developer-Centric API",
    excerpt: "Learn how Callacy's full-featured, no-code voice automation compares to Vapi's developer-focused approach.",
    icon: Scale,
    color: "from-indigo-500 to-purple-500",
    category: "Comparison",
    readTime: "7 min"
  },
  {
    slug: "/blog/callacy-vs-synthflow",
    title: "Callacy vs Synthflow: Intelligent Call Automation Head-to-Head",
    excerpt: "Compare workflow builders, call handling features, integration flexibility, and human handoff capabilities.",
    icon: Scale,
    color: "from-rose-500 to-pink-500",
    category: "Comparison",
    readTime: "8 min"
  },
  {
    slug: "/blog/ai-phone-agent-for-tradies",
    title: "AI Phone Agent for Tradies: Never Miss a Job Again",
    excerpt: "For plumbers, electricians, and trades — capture every call while you're on the job site.",
    icon: Wrench,
    color: "from-orange-500 to-amber-500",
    category: "Industry",
    readTime: "6 min"
  },
  {
    slug: "/blog/ai-phone-agent-for-healthcare",
    title: "AI Phone Agent for Healthcare: Caring Communication 24/7",
    excerpt: "Schedule appointments, answer patient FAQs, handle after-hours calls with HIPAA-compliant AI.",
    icon: Stethoscope,
    color: "from-teal-500 to-cyan-500",
    category: "Industry",
    readTime: "7 min"
  },
  {
    slug: "/blog/ai-phone-agent-for-law-firms",
    title: "AI Phone Agent for Law Firms: Client Intake Any Time",
    excerpt: "Transform your legal intake with 24/7 AI that gathers case details and schedules consults.",
    icon: Scale,
    color: "from-indigo-500 to-blue-500",
    category: "Industry",
    readTime: "6 min"
  },
  {
    slug: "/blog/ai-phone-agent-for-ecommerce",
    title: "AI Phone Agent for eCommerce: Better Customer Service",
    excerpt: "Handle order status calls, returns, FAQs, and more with human-like AI phone support.",
    icon: ShoppingCart,
    color: "from-violet-500 to-purple-500",
    category: "Industry",
    readTime: "5 min"
  },
  {
    slug: "/blog/ai-call-escalation",
    title: "AI Call Escalation: Intelligent Handoff to Humans",
    excerpt: "Ensure complex calls get smoothly transferred to the right human agent with preserved context.",
    icon: PhoneForwarded,
    color: "from-amber-500 to-orange-500",
    category: "Features",
    readTime: "5 min"
  },
  {
    slug: "/blog/human-takeover",
    title: "Human Takeover: Real-Time Agent Intervention",
    excerpt: "Live agents can monitor and jump into ongoing AI-handled calls instantly when needed.",
    icon: Users,
    color: "from-blue-500 to-cyan-500",
    category: "Features",
    readTime: "5 min"
  },
  {
    slug: "/blog/voice-based-automation",
    title: "Voice-Based Automation: Hands-Free Workflow",
    excerpt: "AI agents that take action — from updating CRM records to sending emails during calls.",
    icon: Mic,
    color: "from-purple-500 to-violet-500",
    category: "Features",
    readTime: "6 min"
  },
  {
    slug: "/blog/white-label-calling",
    title: "White Label Calling: Launch Your Own AI Agent Platform",
    excerpt: "Offer AI phone services under your own brand with built-in billing and client management.",
    icon: Building2,
    color: "from-pink-500 to-rose-500",
    category: "Features",
    readTime: "7 min"
  },
  {
    slug: "/blog/ai-call-routing",
    title: "AI Call Routing: Intelligent Call Distribution",
    excerpt: "Automatically direct callers to the right department based on intent, context, and custom rules.",
    icon: Route,
    color: "from-green-500 to-emerald-500",
    category: "Features",
    readTime: "5 min"
  },
  {
    slug: "/blog/appointment-scheduling-ai",
    title: "AI Appointment Scheduling: Book Meetings via Voice",
    excerpt: "Callers can schedule, reschedule, or cancel appointments just by talking to your AI.",
    icon: Calendar,
    color: "from-indigo-500 to-blue-500",
    category: "Features",
    readTime: "5 min"
  },
  {
    slug: "/blog/live-human-call-jump-in",
    title: "Live Human Call Jump-In: Seamless AI-to-Human Handoff",
    excerpt: "Keep the human touch in every AI call. Seamlessly transfer customers from AI to live agents in real time.",
    icon: Users,
    color: "from-emerald-500 to-teal-500",
    category: "Features",
    readTime: "6 min"
  },
  {
    slug: "/blog/smart-voicemail-fallback",
    title: "Smart Voicemail Fallback: Never Miss a Call",
    excerpt: "Turn missed calls into opportunities. Our AI steps in to greet callers, transcribe messages, and trigger follow-ups.",
    icon: Phone,
    color: "from-violet-500 to-purple-500",
    category: "Features",
    readTime: "6 min"
  },{
  slug: "/blog/the-anatomy-of-an-ai-phone-agent",
  title:"The Anatomy of an AI Phone Agent: A Complete Overview",
  excerpt: "Discover how AI phone agents work, from voice recognition to natural language processing.",
  icon: Mic,
  color: "from-blue-500 to-indigo-500",
  category: "Features",
  readTime: "8 min"
  },
  {
    slug: "/blog/how-ai-phone-agents-handle-multiple-calls",
    title: "How AI Phone Agents Handle Multiple Calls at the Same Time",
    excerpt: "Discover the technology behind AI phone agents that can handle thousands of simultaneous conversations using cloud infrastructure and auto-scaling.",
    icon: Users,
    color: "from-violet-500 to-purple-500",
    category: "Features",
    readTime: "12 min"
  },
  {
    slug: "/blog/ai-receptionist",
    title: "What Is an AI Receptionist and Why Is It a Game Changer",
    excerpt: "Discover how AI receptionists transform business communication with 24/7 call handling, automated booking, and cost-effective customer service.",
    icon: Headphones,
    color: "from-purple-500 to-violet-500",
    category: "Solutions",
    readTime: "8 min"
  },
  {
    slug: "/blog/stop-outbound-calls-spam-ai-phone-agents",
    title: "How to Stop Outbound Calls From Being Labeled as Spam Using AI Phone Agents",
    excerpt: "Learn how to prevent outbound calls from being labeled as spam using AI phone agents. Discover proven strategies for voice workflow automation and compliant calling systems.",
    icon: Shield,
    color: "from-red-500 to-orange-500",
    category: "Solutions",
    readTime: "12 min"
  },
  {
    slug: "/blog/agentic-ai-handling-calls-without-human-help",
    title: "Agentic AI Is Here and It Is Handling Calls Without Human Help",
    excerpt: "Discover how agentic AI is revolutionizing call handling in 2026. Learn about autonomous AI phone agents that can reason through complex problems and execute multi-step workflows without human intervention.",
    icon: Headphones,
    color: "from-purple-500 to-violet-500",
    category: "Technology",
    readTime: "12 min"
  },
  {
    slug: "/blog/ai-phone-agents-ultimate-guide-scaling-business-calls",
    title: "AI Phone Agents: The Ultimate Guide to Scaling Business Calls Without Losing the Human Feel",
    excerpt: "Discover how AI phone agents help businesses scale communication without sacrificing the human touch. Learn about inbound/outbound campaigns, voice workflow automation, and implementation strategies.",
    icon: Headphones,
    color: "from-blue-500 to-cyan-500",
    category: "Guide",
    readTime: "15 min"
  },
  {
    slug: "/blog/ai-receptionists-vs-human-employees-business-growth",
    title: "AI Receptionists vs Human Employees: Which Is More Effective for Business Growth?",
    excerpt: "Compare AI receptionists and human employees for business growth. Learn about availability, cost efficiency, customer experience, and the winning hybrid strategy for modern businesses.",
    icon: Scale,
    color: "from-blue-500 to-violet-500",
    category: "Comparison",
    readTime: "12 min"
  },
  {
    slug: "/blog/healthcare-legal-real-estate-automate-appointments-callacy-ai",
    title: "How Healthcare, Legal and Real Estate Businesses Automate Appointments With Callacy AI",
    excerpt: "Discover how healthcare clinics, law firms, and real estate agencies automate appointments using Callacy AI. Learn about AI phone agent platforms, voice workflow automation, and real-world applications.",
    icon: Calendar,
    color: "from-green-500 to-teal-500",
    category: "Industry",
    readTime: "15 min"
  },
  {
    slug: "/blog/types-of-ai-agents-and-how-to-choose",
    title: "What Types of AI Agents Exist and How to Select the Right One for Your Business",
    excerpt: "Learn what types of AI agents exist including AI phone agents, AI voice agents, AI receptionist software, and AI call automation platforms. Discover how to choose the right AI system for inbound and outbound business communication.",
    icon: TrendingUp,
    color: "from-red-500 to-rose-500",
    category: "Industry",
    readTime: "12 min",
    featured: true
  },
  {
    slug: "/blog/how-voice-ai-powers-smarter-call-management-for-receptionists",
    title: "How Voice AI Improves Call Management for Receptionists Now",
    excerpt: "Discover how Voice AI improves call management for receptionists using AI Receptionists, voice automation, and AI phone agents to handle calls efficiently AI",
    icon: Phone,
    color: "from-blue-500 via-purple-500 to-indigo-500",
    category: "Technology",
    readTime: "15 min",
    
  },
  {
    slug: "/blog/50k-custom-build-or-97-white-label-the-real-ai-voice-agent-math-for-agencies",
    title: "$50K vs $97: Real AI Voice Agent Math for Agencies",
    excerpt: "Compare $50K custom AI voice agents vs $97 white label solutions. Discover real costs, ROI, and which model helps agencies scale faster and profit.",
    icon: DollarSign,
    color: "from-green-500 via-emerald-500 to-blue-500",
    category: "Business",
    readTime: "25 min",
    
  },
  {
    slug: "/blog/ai-agents-in-modern-customer-support",
    title: "The Role of AI Agents in Modern Customer Support",
    excerpt: "Discover how AI agents are reshaping modern customer support, from voice automation to 24/7 service. Learn benefits, use cases, mistakes to avoid, and what to do next.",
    icon: Headphones,
    color: "from-purple-500 to-violet-500",
   category: "Technology",
    readTime: "15 min",
   
  },
  {
    slug: "/blog/ai-call-monitoring-quality-call-automation-platforms",
    title: "How AI Call Monitoring Ensures Quality in Call Automation Platforms",
    excerpt: "Discover how AI call monitoring drives quality, compliance, and customer trust in modern call automation platforms. Real examples, tips, and what to look for.",
    icon: Headphones,
    color: "from-indigo-500 to-purple-500",
    category: "Technology",
    readTime: "18 min"
  },
  {
    slug: "/blog/callacy-ai-intelligent-phone-workflows",
    title: "How Callacy-AI Call Systems Manage Intelligent Phone Workflows",
    excerpt: "Explore how Callacy-AI call systems manage smart phone workflows, handle conversations 24/7, qualify leads instantly, and cut repetitive front-desk work.",
    icon: Phone,
    color: "from-red-500 to-rose-500",
    category: "Technology",
    readTime: "15 min"
  },
  {
    slug: "/blog/the-ultimate-white-label-voice-ai-checklist-25-features-agencies-must-demand-in-2026",
    title: "The Ultimate White Label Voice AI Checklist: 25 Features Agencies Must Demand in 2026",
    excerpt: "Discover 25 must-have features in a white label voice AI solution for 2026. A complete checklist for agencies to choose scalable, smart, and profitable AI tools.",
     icon: Phone,
    color: "from-green-500 via-emerald-500 to-blue-500",
   category: "Technology",
    readTime: "25 min"
  },
  {
    slug: "/blog/how-to-sell-ai-voice-agents-to-local-businesses-a-complete-2026-playbook",
    title: "How to Sell AI Voice Agents to Local Businesses: A Complete 2026 Playbook",
    excerpt: "A complete playbook for selling AI voice agents to local businesses in 2026. Learn proven strategies, objection handling, pricing models, and how to close faster.",
    icon: TrendingUp,
    color: "from-red-500 via-rose-500 to-orange-500",
    category: "Business",
    readTime: "20 min"
  },
  {
    slug: "/blog/answering-service-cost-vs-ai-phone-agents-2026-pricing-compared",
    title: "Answering Service Cost vs AI Phone Agents 2026 Pricing Compared",
    excerpt: "Compare answering service costs vs AI phone agents in 2026. See pricing, scalability, and which option gives agencies better ROI.",
    icon: DollarSign,
    color: "from-blue-500 via-indigo-500 to-violet-500",
    category: "Business",
    readTime: "18 min"
  }
];

const categories = [
  { name: "All", icon: Sparkles },
  { name: "Product", icon: GitBranch },
  { name: "Solutions", icon: TrendingUp },
  { name: "Partners", icon: Shield },
  { name: "Comparison", icon: Scale },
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
  "Industry": "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20",
  "Features": "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
  "Technology": "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  "Guide": "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
};

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  
  const filteredPosts = activeCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);
  
  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <>
      <title>Blog | AI Phone Agent Insights & Resources | Callacy</title>
      <meta name="description" content="Expert insights on AI voice automation, call handling strategies, platform comparisons, and industry guides. Learn how to transform your business communication with AI phone agents." />
      <link rel="canonical" href="https://callacy.com/blog" />
      <meta property="og:title" content="Blog | AI Phone Agent Insights & Resources | Callacy" />
      <meta property="og:description" content="Expert insights on AI voice automation, call handling strategies, and building the future of business communication." />
      <meta property="og:url" content="https://callacy.com/blog" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://callacy.com/logo.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Blog | AI Phone Agent Insights & Resources | Callacy" />
      <meta name="twitter:description" content="Expert insights on AI voice automation, call handling strategies, and the future of business communication." />
      <meta name="twitter:image" content="https://callacy.com/logo.png" />
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-foreground">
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
                    : "bg-white dark:bg-slate-800 text-muted-foreground hover:text-foreground border border-slate-200 dark:border-slate-700 hover:border-primary/50"
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.name}
              </button>
            ))}
          </motion.div>

          {activeCategory === "All" && featuredPost && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <Link href={featuredPost.slug}>
                <article className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-rose-500 to-pink-600 p-1 cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-rose-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative bg-white dark:bg-slate-900 rounded-[22px] p-8 md:p-12">
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      <div className={`flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br ${featuredPost.color} flex items-center justify-center shadow-xl`}>
                        <featuredPost.icon className="w-10 h-10 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <span className="px-3 py-1 rounded-full bg-gradient-to-r from-primary to-rose-500 text-white text-xs font-semibold uppercase tracking-wider">
                            Featured
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${categoryColors[featuredPost.category]}`}>
                            {featuredPost.category}
                          </span>
                          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            {featuredPost.readTime} read
                          </span>
                        </div>
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 group-hover:text-primary transition-colors">
                          {featuredPost.title}
                        </h2>
                        <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
                          {featuredPost.excerpt}
                        </p>
                        <div className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                          Read full article
                          <ArrowRight className="w-5 h-5" />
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
              {regularPosts.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link href={post.slug}>
                    <article className="group h-full relative overflow-hidden rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 hover:border-primary/30 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 flex flex-col">
                      <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${post.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                      <div className="p-6 flex flex-col flex-1 h-full">
                        <div className="flex items-center justify-between gap-4 mb-4">
                          <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${post.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                            <post.icon className="w-6 h-6 text-white" />
                          </div>
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${categoryColors[post.category]}`}>
                            {post.category}
                          </span>
                        </div>
                        <h2 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                          {post.title}
                        </h2>
                        <p className="text-sm text-muted-foreground mb-4 flex-1 line-clamp-3 leading-relaxed">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700/50">
                          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Clock className="w-3.5 h-3.5" />
                            {post.readTime} read
                          </span>
                          <span className="flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
                            Read
                            <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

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

      <footer className="relative border-t border-slate-200 dark:border-slate-800 py-12 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-rose-600 flex items-center justify-center">
                <Phone className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                &copy; {new Date().getFullYear()} Callacy AI. All rights reserved.
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/docs" className="hover:text-foreground transition-colors">Documentation</Link>
              <Link href="/#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
              <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}
