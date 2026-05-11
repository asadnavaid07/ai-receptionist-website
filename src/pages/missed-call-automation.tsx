import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Phone, 
  PhoneOff,
  ArrowRight, 
  Check, 
  Clock,
  Headphones,
  MessageSquare,
  Shield,
  Zap,
  Users,
  Building2,
  Calendar,
  Workflow
} from "lucide-react";
import { useSEO } from "@/lib/seo";
import PublicHeader from "@/components/layout/public-header";

export default function MissedCallAutomation() {
  useSEO({
    title: "Missed Call Automation with AI | Callacy AI",
    description: "Never miss another call. Callacy AI automatically answers missed calls with an AI voice agent and lets humans take over anytime.",
    canonical: "https://callacy.com/missed-call-automation",
  });

  return (
    <>
      <title>Missed Call Automation with AI | Callacy</title>
      <meta name="description" content="Never miss another call. Callacy automatically answers missed calls with AI and lets humans take over anytime." />
      
      <div className="min-h-screen bg-background text-foreground">
           <PublicHeader />
        {/* Hero Section */}
        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-violet-600/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-sm font-medium mb-6">
                <PhoneOff className="w-4 h-4" />
                AI Call Handling
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Missed Call Automation That{" "}
                <span className="bg-gradient-to-r from-purple-500 via-violet-500 to-pink-500 bg-clip-text text-transparent">
                  Never Loses Opportunities
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Missed calls cost businesses real money. Callacy's missed call automation ensures that every call is answered, even when your team is busy or unavailable. Your AI phone answering service and AI receptionist alternative that works 24/7. The best AI call handling solution for Voice AI for businesses.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-purple-500 to-violet-600 hover:opacity-90 text-lg px-8 py-6">
                    Never Miss Another Call
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> No voicemail needed</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Human takeover anytime</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Human First, AI Always Ready */}
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Human First.{" "}
                <span className="bg-gradient-to-r from-purple-500 to-violet-500 bg-clip-text text-transparent">
                  AI Always Ready.
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                With Callacy, you choose how AI inbound calls and AI outbound calls are handled:
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Phone,
                  title: "Your phone rings first",
                  desc: "Calls always come to you before AI takes over",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  icon: Clock,
                  title: "Configurable ring time",
                  desc: "If you don't answer within a set time, AI takes over",
                  color: "from-purple-500 to-violet-500"
                },
                {
                  icon: Headphones,
                  title: "Join anytime",
                  desc: "If you become available, you can jump into the call anytime",
                  color: "from-blue-500 to-cyan-500"
                }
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
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <p className="text-center mt-8 text-lg font-medium text-slate-700 dark:text-slate-300">
              No voicemail. No dead ends.
            </p>
          </div>
        </section>

        {/* How Missed Call Automation Works */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                How Missed Call Automation Works
              </h2>
            </motion.div>

            <div className="space-y-4">
              {[
                { step: "1", text: "Caller dials your business number" },
                { step: "2", text: "Call rings your phone for a configurable time" },
                { step: "3", text: "If unanswered, Callacy's AI answers immediately" },
                { step: "4", text: "The AI handles the conversation" },
                { step: "5", text: "You can join the call live if needed" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white font-bold">
                    {item.step}
                  </div>
                  <p className="font-medium">{item.text}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-purple-500/10 via-violet-600/10 to-pink-500/10 rounded-2xl border border-purple-500/20 text-center">
              <p className="text-lg font-medium text-slate-900 dark:text-white">
                The caller never knows a call was "missed".
              </p>
            </div>
          </div>
        </section>

        {/* Why This Is Different */}
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Why This Is Different From Call Forwarding
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { problem: "Traditional forwarding loses context", icon: PhoneOff },
                { problem: "Voicemail kills conversion", icon: MessageSquare },
                { problem: "You can't take over live", icon: Headphones }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-center"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-red-500/10 flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-red-500" />
                  </div>
                  <p className="font-medium text-slate-900 dark:text-white">{item.problem}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-green-500/10 rounded-2xl border border-green-500/20 text-center">
              <p className="text-lg font-medium text-green-700 dark:text-green-400">
                Callacy keeps full call control, visibility, and transcripts — end to end.
              </p>
            </div>
          </div>
        </section>

        {/* Best For */}
        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Best For
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { icon: Building2, title: "Service businesses" },
                { icon: Users, title: "Sales teams" },
                { icon: Clock, title: "After-hours coverage" },
                { icon: Zap, title: "High call volume environments" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-purple-500/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-purple-500" />
                  </div>
                  <h3 className="font-medium">{item.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Cross-links */}
        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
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
        <section className="py-16 bg-gradient-to-r from-purple-500 to-violet-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Never Miss Another Call
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Join businesses using Callacy's AI phone answering service to capture every opportunity, 24/7.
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
