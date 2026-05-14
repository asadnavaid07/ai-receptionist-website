import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Phone, 
  ArrowRight, 
  Check, 
  MessageSquare,
  Users,
  TrendingUp,
  Zap,
  Headphones,
  Clock,
  Shield,
  BarChart3,
  Target,
  Brain,
  Route,
  UserCheck,
  Database
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "AI Call Routing | Intelligent Call Distribution by Callacy",
  "description": "Discover Callacy's AI Call Routing feature. Our system listens to what callers need and automatically directs them to the right department, agent, or solution.",
  "url": "https://callacy.com/blog/ai-call-routing",
  "datePublished": "2025-01-12",
  "dateModified": "2025-04-12",
  "author": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com" },
  "publisher": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com", "logo": { "@type": "ImageObject", "url": "https://callacy.com/logo.png" } },
  "image": "https://callacy.com/logo.png"
};

export default function AICallRouting() {
  return (
    <>
      <title>AI Call Routing | Intelligent Call Distribution by Callacy</title>
      <meta name="description" content="Discover Callacy's AI Call Routing feature. Our system listens to what callers need and automatically directs them to the right department, agent, or solution. Reduce transfers and wait times with AI that routes calls based on intent, context, and custom rules." />
      <link rel="canonical" href="https://callacy.com/blog/ai-call-routing" />
      <meta property="og:title" content="AI Call Routing | Intelligent Call Distribution by Callacy" />
      <meta property="og:description" content="Callacy's AI Call Routing automatically directs callers to the right department based on intent, context, and custom rules. Reduce transfers and wait times." />
      <meta property="og:url" content="https://callacy.com/blog/ai-call-routing" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="AI Call Routing | Intelligent Call Distribution by Callacy" />
      <meta name="twitter:description" content="AI that listens to what callers need and automatically routes them to the right team — no IVR menus required." />
      <meta name="twitter:image" content="https://callacy.com/logo.png" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-emerald-500/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 text-sm font-medium mb-6">
                <Route className="w-4 h-4" />
                Intelligent Call Distribution
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                AI Call Routing –{" "}
                <span className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  Smartly Direct Every Call
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                The next-gen evolution of call routing. Instead of "Press 1 for sales, 2 for support..." our AI uses natural language understanding to determine why a person is calling and sends them to the best destination — without complex menus.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-green-500 to-emerald-500 hover:opacity-90 text-lg px-8 py-6">
                    Try Smart Routing
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Natural language</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Zero button presses</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                What is{" "}
                <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
                  AI Call Routing?
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Traditional call routing relies on IVR menus or simple rules. AI call routing uses natural language understanding to determine why a person is calling and then sends the call to the best destination — a human agent, voicemail, or automated solution — without making the caller navigate complex menus.
              </p>
            </motion.div>

            <div className="p-6 bg-gradient-to-r from-green-500/10 via-emerald-500/10 to-teal-500/10 rounded-2xl border border-green-500/20">
              <p className="text-center text-lg">
                <span className="font-semibold">Example:</span> Callacy greets with "How can I help you today?" The caller says, "I have a question about my bill." The AI interprets this as a billing inquiry and <span className="text-green-600 dark:text-green-400 font-medium">automatically routes to the billing specialist team</span> — no menus, no button pressing.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                How Callacy's AI Routing Works
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Intent Recognition", desc: "NLP analyzes caller's words to identify intents like 'tech support', 'new order', 'complaint'", icon: Brain },
                { step: "2", title: "Contextual Data Use", desc: "Factors in caller ID, time of day, CRM data, and recent interactions", icon: Database },
                { step: "3", title: "Multi-step Conversations", desc: "If unclear, AI asks clarifying questions conversationally", icon: MessageSquare },
                { step: "4", title: "Smart Destination", desc: "Routes to automation, self-service, or the perfect human agent", icon: Target }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm text-green-600 dark:text-green-400 font-medium mb-2">Step {item.step}</div>
                  <h3 className="font-medium text-slate-900 dark:text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Benefits of AI Call Routing
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Clock, title: "Shorter Call Times", desc: "No lengthy menus or misdirected calls — callers just say what they need" },
                { icon: UserCheck, title: "Personalized Journeys", desc: "VIP customers get priority queues, leads go straight to sales" },
                { icon: TrendingUp, title: "Operational Efficiency", desc: "Skills-based routing improves first-call resolution" },
                { icon: BarChart3, title: "Data-Driven Insights", desc: "See what people are calling about most and optimize accordingly" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-green-500/10 flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-green-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Use Case Examples
              </h2>
            </motion.div>

            <div className="space-y-6">
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-lg mb-3 text-green-600 dark:text-green-400">Bank – Lost Credit Card</h3>
                <p className="text-muted-foreground">A customer calls and the AI asks how to assist. The customer says, "I lost my credit card." The AI recognizes this as a card lost/stolen intent. Instead of sending to general customer service, it routes straight to the Card Loss Hotline: "I'm so sorry to hear that. I'll connect you to our Card Services team to report it lost." Compare that to a normal IVR: maybe "Press 5 for lost or stolen card" — if the person even listened carefully.</p>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-lg mb-3 text-emerald-600 dark:text-emerald-400">Retail – Billing Dispute</h3>
                <p className="text-muted-foreground">Caller says, "I have a charge on my bill I don't understand." AI catches "charge on bill" as likely billing support. But also, since it hears uncertainty about a charge, maybe it's a dispute scenario. It could route directly to the billing dispute team rather than generic billing. The caller in one sentence got to the specialized help. This level of nuance is hard to achieve with IVR without dozens of submenus.</p>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-lg mb-3 text-teal-600 dark:text-teal-400">24/7 Intelligent Routing</h3>
                <p className="text-muted-foreground">Even if no agents are online (after hours), AI can route appropriately — maybe billing calls route to an automated pay-by-phone system, while urgent technical support calls route to an on-call technician. The caller just expresses what they need; AI handles sorting and delivering the message.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                AI Routing vs Standard IVR
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-red-200 dark:border-red-800">
                <h3 className="font-semibold text-lg mb-3 text-red-600 dark:text-red-400">Traditional IVR</h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• "Press 1 for sales, 2 for support..."</li>
                  <li>• Callers listen to 6+ options</li>
                  <li>• Wrong button = bounced around</li>
                  <li>• No context passed to agents</li>
                  <li>• Frustrated customers</li>
                </ul>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-green-200 dark:border-green-800">
                <h3 className="font-semibold text-lg mb-3 text-green-600 dark:text-green-400">Callacy AI Routing</h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• "How can I help you today?"</li>
                  <li>• Callers speak naturally</li>
                  <li>• AI understands intent instantly</li>
                  <li>• Full context passed to agents</li>
                  <li>• Delighted customers</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-center mb-8">Explore More Features</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/blog/ai-call-escalation">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-green-500/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-green-500 transition-colors">AI Call Escalation</h3>
                      <p className="text-sm text-muted-foreground">Seamless handoff to humans</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-green-500 transition-colors" />
                  </div>
                </div>
              </Link>
              <Link href="/blog/appointment-scheduling-ai">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-green-500/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-green-500 transition-colors">AI Appointment Scheduling</h3>
                      <p className="text-sm text-muted-foreground">Book meetings via voice</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-green-500 transition-colors" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-green-500 to-emerald-500">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Stop Sending Callers Through Maze-Like Menus
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Upgrade to AI Call Routing with Callacy. It's like giving your phone line a brain — one that gets your customers where they need to go, fast. Delight your callers with an effortless experience.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Try Callacy Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </section>
        <PublicFooter/>
      </div>
    </>
  );
}
