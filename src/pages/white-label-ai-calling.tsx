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
