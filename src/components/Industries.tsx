import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Phone, 
  ArrowRight, 
  Check, 
  Shield,
  Building2,
  Globe,
  Palette,
  Users,
  BarChart3,
  Settings,
  Zap,
  CreditCard,
  Headphones,
  Workflow
} from "lucide-react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";

export default function WhiteLabelAiCalling() {
  useSEO({
    title: "White Label AI Calling Platform for Agencies | Callacy AI",
    description: "Launch your own white-label AI calling platform. Resell AI phone agents under your brand with full billing, client management, and branding control.",
    canonical: "https://callacy.com/white-label-ai-calling",
  });

  return (
    <>
      <title>White Label AI Calling Platform for Agencies | Callacy</title>
      <meta name="description" content="Launch your own white-label AI calling platform. Resell AI call agents with full control, billing, and branding." />
      
      <div className="min-h-screen bg-background text-foreground">
           <PublicHeader />
        {/* Hero Section */}
        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-cyan-600/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
                <Shield className="w-4 h-4" />
                White Label AI Call Platform
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                White-Label AI Calling Platform{" "}
                <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                  for Agencies
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Callacy is built for agencies and resellers who want to launch their own white label AI call platform — without building infrastructure. You sell. Callacy powers everything. The ultimate Voice AI SaaS platform and multi-tenant AI call software for AI calling for agencies. Resell AI voice agents with full control.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:opacity-90 text-lg px-8 py-6">
                    Become a Callacy Partner
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Your brand, your clients</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Full control over pricing</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Launch Your Own Platform */}
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Launch Your Own{" "}
                <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  AI Calling Platform
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                With Callacy, agencies can resell AI voice agents under their own brand:
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Globe, title: "Use their own domain", color: "from-blue-500 to-cyan-500" },
                { icon: Palette, title: "Apply custom branding", color: "from-purple-500 to-violet-500" },
                { icon: Settings, title: "Create and manage AI call agents", color: "from-green-500 to-emerald-500" },
                { icon: Users, title: "Sell to direct and managed clients", color: "from-orange-500 to-amber-500" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-center"
                >
                  <div className={`w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-semibold">{item.title}</h3>
                </motion.div>
              ))}
            </div>

            <p className="text-center mt-8 text-lg font-medium text-slate-700 dark:text-slate-300">
              All from a single multi-tenant AI call software platform.
            </p>
          </div>
        </section>

        {/* Built for Resale and Scale */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Built for Resale and Scale
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: CreditCard, title: "Usage-based credits", desc: "Pay for what you use, charge what you want" },
                { icon: BarChart3, title: "Client-level reporting", desc: "Full visibility into each client's usage" },
                { icon: Settings, title: "Centralised agent management", desc: "Manage all agents from one dashboard" },
                { icon: Zap, title: "Transparent usage visibility", desc: "Real-time tracking and analytics" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-blue-500/10 via-cyan-600/10 to-teal-500/10 rounded-2xl border border-blue-500/20 text-center">
              <p className="text-lg font-medium text-slate-900 dark:text-white">
                You control pricing. You control margins.
              </p>
            </div>
          </div>
        </section>

        {/* Why Agencies Choose Callacy */}
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Why Agencies Choose Callacy
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Building2, text: "No infrastructure to build" },
                { icon: Phone, text: "No telephony complexity" },
                { icon: Settings, text: "No AI prompt engineering required" },
                { icon: Shield, text: "Enterprise-grade reliability" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-green-500/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-green-500" />
                  </div>
                  <p className="font-medium">{item.text}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl border border-green-500/20 text-center">
              <p className="text-xl font-bold text-slate-900 dark:text-white">
                Callacy becomes your backend.
              </p>
            </div>
          </div>
        </section>

        {/* Cross-links */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-center mb-8">Explore More</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/voice-workflow-automation">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-rose-500 flex items-center justify-center">
                      <Workflow className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-primary transition-colors">Voice Workflow Automation</h3>
                      <p className="text-sm text-muted-foreground">Turn calls into actions automatically.</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </Link>
              <Link href="/missed-call-automation">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                      <Headphones className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-primary transition-colors">Missed Call Automation</h3>
                      <p className="text-sm text-muted-foreground">Never miss a call — human first, AI always.</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Results That{" "}
                <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  Speak for Themselves
                </span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { value: "40%", label: "MORE INSPECTIONS" },
                { value: "3x", label: "FASTER LEAD RESPONSE" },
                { value: "62%", label: "DROP IN BOUNCES" },
                { value: "24/7", label: "LEAD COVERAGE" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-center"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-blue-500 mb-2">{item.value}</div>
                  <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="max-w-4xl mx-auto">
                <div className="p-8 bg-gradient-to-r from-blue-500/5 via-cyan-600/5 to-teal-500/5 rounded-2xl border border-blue-500/20">
                  <blockquote className="text-lg sm:text-xl text-slate-700 dark:text-slate-300 mb-6 italic">
                    "Our lead response time used to be measured in hours. Now it's seconds. We've booked roughly 40% more inspections since we switched."
                  </blockquote>
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-500" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-slate-900 dark:text-white">Marcus Johnson</p>
                      <p className="text-sm text-muted-foreground">Sales Director, Premier Realty</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Agency Tools Integration Section */}
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Plugs Into the{" "}
                <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  Tools Your Agency Already Runs On
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Callacy connects with the CRMs, calendars, and platforms real estate agencies actually use day to day.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "CRMS",
                  items: ["VaultRE", "Rex", "Eagle", "LockedOn", "AgentBox", "MRI Software", "Box+Dice", "Console Cloud"],
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  title: "CALENDARS", 
                  items: ["Google Calendar", "Outlook", "Apple Calendar", "Office 365"],
                  color: "from-purple-500 to-violet-500"
                },
                {
                  title: "LISTINGS & TOOLS",
                  items: ["REA portal feeds", "Domain feeds", "DocuSign", "Inspect Real Estate", "realtair"],
                  color: "from-green-500 to-emerald-500"
                },
                {
                  title: "COMMS",
                  items: ["SMS", "WhatsApp", "Email", "Slack"],
                  color: "from-orange-500 to-amber-500"
                }
              ].map((category, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <h3 className={`font-bold text-lg mb-4 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                    {category.title}
                  </h3>
                  <div className="space-y-2">
                    {category.items.map((item, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                        {item}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground">
                Running something custom? Connect via API, webhooks, or Zapier in under ten minutes.
              </p>
            </div>
          </div>
        </section>

        {/* Four Steps. Zero Friction. Section */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Four Steps.{" "}
                <span className="text-red-600">
                  Zero Friction.
                </span>
              </h2>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                No rigid scripts. No "press 1 for sales." Just natural conversations that
                move deals along at enterprise scale.
              </p>
            </motion.div>

            <div className="relative">
              {/* Connecting line for desktop */}
              <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-gray-700 z-0"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                {[
                  {
                    id: 1,
                    title: "Identify Intent",
                    description: "Callacy works out who they are within seconds. Buyer, vendor, tenant, or cold lead."
                  },
                  {
                    id: 2,
                    title: "Trigger Workflow", 
                    description: "The right workflow fires automatically. Inspection booked, ticket raised, or agent alerted."
                  },
                  {
                    id: 3,
                    title: "Sync Data",
                    description: "Everything pushes straight into your CRM and calendar. Your team sees it instantly."
                  },
                  {
                    id: 4,
                    title: "Smart Follow-up",
                    description: "No lead is left cold. Automated SMS or email follow-ups are triggered based on the call outcome."
                  }
                ].map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex flex-col items-center text-center p-6"
                  >
                    <div className="relative flex items-center justify-center w-16 h-16 mb-6 rounded-xl bg-slate-800 border-2 border-gray-700 z-10">
                      <span className="text-xl font-bold text-white">{step.id}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-400">{step.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Questions.{" "}
                <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  Answered.
                </span>
              </h2>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm font-medium">
                ENTERPRISE FAQ
              </span>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-4">
              {[
                {
                  question: "Can Callacy pull property details from our listings?",
                  answer: "Yes. Callacy integrates directly with REA, Domain, and major listing platforms to access property details, availability, and specifications in real-time during calls."
                },
                {
                  question: "Will it tell the difference between a buyer enquiry and a rental enquiry?",
                  answer: "Absolutely. Callacy uses natural language processing to identify caller intent within seconds, automatically routing buyer enquiries to sales workflows and rental enquiries to property management teams."
                },
                {
                  question: "What happens if a hot vendor lead rings in?",
                  answer: "High-value vendor leads are immediately flagged and escalated to your senior agents or designated team members. The system can send instant SMS alerts and create priority follow-up tasks in your CRM."
                },
                {
                  question: "How does Callacy handle after-hours calls?",
                  answer: "Callacy operates 24/7, capturing every lead regardless of time. After-hours calls are logged, qualified, and queued for immediate follow-up when your team returns, with detailed transcripts and action items."
                },
                {
                  question: "Can we customize the AI agent's voice and personality?",
                  answer: "Yes. You can customize voice tone, speaking style, greeting scripts, and conversation flows to match your brand voice and specific business requirements."
                }
              ].map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
                >
                  <details className="group">
                    <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                      <h3 className="font-semibold text-lg text-left pr-4">{faq.question}</h3>
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center group-open:rotate-180 transition-transform">
                        <ArrowRight className="w-4 h-4 text-blue-500" />
                      </div>
                    </summary>
                    <div className="px-6 pb-6">
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  </details>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-r from-blue-500 to-cyan-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Become a Callacy Partner
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Launch your own white-label AI calling platform and start reselling AI voice agents today.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
