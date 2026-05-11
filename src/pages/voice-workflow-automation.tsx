import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Phone, 
  Zap, 
  ArrowRight, 
  Check, 
  Workflow, 
  MessageSquare,
  Bell,
  Calendar,
  TrendingUp,
  AlertTriangle,
  Headphones,
  Clock,
  Shield,
  BarChart3
} from "lucide-react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";

export default function VoiceWorkflowAutomation() {
  useSEO({
    title: "Voice Workflow Automation Platform | Callacy AI",
    description: "Automate phone calls with AI that understands intent and triggers workflows. Callacy AI turns conversations into actions — bookings, quotes, escalations — not just responses.",
    canonical: "https://callacy.com/voice-workflow-automation",
  });

  return (
    <>
      <title>Voice Workflow Automation Platform | Callacy</title>
      <meta name="description" content="Automate phone calls with AI that understands intent and triggers workflows. Callacy turns conversations into actions, not just responses." />
      
      <div className="min-h-screen bg-background text-foreground">
           <PublicHeader />
        {/* Hero Section */}
        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-rose-600/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Workflow className="w-4 h-4" />
                AI Call Automation Platform
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Voice Workflow Automation That{" "}
                <span className="bg-gradient-to-r from-primary via-rose-500 to-pink-500 bg-clip-text text-transparent">
                  Turns Calls Into Actions
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Most AI phone systems stop at conversation. Callacy goes further. Our AI call automation platform listens to phone calls, understands intent, and triggers real business actions automatically — without scripts, IVRs, or manual follow-ups. The leading AI phone agent and Voice AI for businesses.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-primary to-rose-600 hover:opacity-90 text-lg px-8 py-6">
                    Start Automating Phone Call Workflows
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> No credit card required</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Setup in 5 minutes</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* From Conversation to Outcome */}
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                From Conversation to Outcome —{" "}
                <span className="bg-gradient-to-r from-primary to-rose-500 bg-clip-text text-transparent">
                  Automatically
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                When callers speak, Callacy doesn't just respond. It decides and acts. Handle AI inbound calls and AI outbound calls with intelligent automation.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: AlertTriangle,
                  trigger: "A caller says 'I want to cancel'",
                  action: "Support ticket created + manager notified",
                  color: "from-amber-500 to-orange-500"
                },
                {
                  icon: TrendingUp,
                  trigger: "A high-intent lead is detected",
                  action: "Sales team alerted instantly",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  icon: Bell,
                  trigger: "Urgent or angry sentiment detected",
                  action: "Call escalated in real time",
                  color: "from-red-500 to-rose-500"
                },
                {
                  icon: Calendar,
                  trigger: "Booking intent confirmed",
                  action: "Appointment scheduled automatically",
                  color: "from-blue-500 to-cyan-500"
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white mb-1">{item.trigger}</p>
                      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                        <ArrowRight className="w-4 h-4 text-primary" />
                        <span>{item.action}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="text-center mt-8 text-lg font-medium text-slate-700 dark:text-slate-300">
              This is workflow automation powered by voice.
            </p>
          </div>
        </section>

        {/* How Voice Workflows Work */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                How Voice Workflows Work in Callacy
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Caller speaks naturally", icon: MessageSquare },
                { step: "2", title: "Callacy detects intent, urgency, and sentiment", icon: Zap },
                { step: "3", title: "Business rules and workflows are triggered", icon: Workflow },
                { step: "4", title: "Actions are logged, tracked, and visible instantly", icon: BarChart3 }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary to-rose-600 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm text-primary font-medium mb-2">Step {item.step}</div>
                  <p className="font-medium text-slate-900 dark:text-white">{item.title}</p>
                </motion.div>
              ))}
            </div>

            <p className="text-center mt-8 text-muted-foreground">
              No rigid call trees. No keyword hacks.
            </p>
          </div>
        </section>

        {/* Why Voice Workflows Matter */}
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Why Voice Workflows Matter
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: TrendingUp, title: "Businesses pay for outcomes", desc: "Not conversations" },
                { icon: Clock, title: "Manual call handling", desc: "Doesn't scale" },
                { icon: Phone, title: "Missed calls", desc: "= Lost revenue" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-gradient-to-r from-primary/10 via-rose-600/10 to-pink-500/10 rounded-2xl border border-primary/20 text-center">
              <p className="text-lg font-medium text-slate-900 dark:text-white">
                Callacy ensures every call results in action, even when no one is available.
              </p>
            </div>
          </div>
        </section>

        {/* Cross-links */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-center mb-8">Explore More</h2>
            <div className="grid md:grid-cols-2 gap-6">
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
              <Link href="/white-label-ai-calling">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-primary transition-colors">White-Label AI Calling</h3>
                      <p className="text-sm text-muted-foreground">Launch your own AI calling platform.</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-r from-primary to-rose-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Start Automating Phone Call Workflows
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Join businesses using Callacy's AI call automation platform to turn every phone conversation into real outcomes.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Get Started Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
