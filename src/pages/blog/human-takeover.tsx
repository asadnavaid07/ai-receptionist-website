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
  AlertTriangle,
  Headphones,
  Clock,
  Shield,
  BarChart3,
  Zap,
  Eye,
  MousePointer,
  HeartHandshake,
  Crown
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Human Takeover for AI Calls | Real-Time Agent Intervention | Callacy",
  "description": "Learn about Callacy's Human Takeover feature, allowing live agents to monitor and jump into ongoing AI-handled calls instantly. Combining automation efficiency with human empathy when it counts.",
  "url": "https://callacy.com/au/blog/human-takeover",
  "datePublished": "2025-02-01",
  "dateModified": "2025-04-12",
  "author": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com" },
  "publisher": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com", "logo": { "@type": "ImageObject", "url": "https://callacy.com/logo.webp" } },
  "image": "https://callacy.com/logo.webp"
};

export default function HumanTakeover() {
  return (
    <>
      <title>Human Takeover for AI Calls | Real-Time Agent Intervention | Callacy</title>
      <meta name="description" content="Learn about Callacy's Human Takeover feature, allowing live agents to monitor and jump into ongoing AI-handled calls instantly. We ensure that your AI calls have a human safety net, combining automation efficiency with human empathy when it counts." />
      <link rel="canonical" href="https://callacy.com/au/blog/human-takeover" />
      <meta property="og:title" content="Human Takeover for AI Calls | Real-Time Agent Intervention | Callacy" />
      <meta property="og:description" content="Learn about Callacy's Human Takeover feature, allowing live agents to monitor and jump into ongoing AI-handled calls instantly. AI automation with a human safety net." />
      <meta property="og:url" content="https://callacy.com/au/blog/human-takeover" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Human Takeover for AI Calls | Real-Time Agent Intervention | Callacy" />
      <meta name="twitter:description" content="Live agents can monitor and jump into AI-handled calls instantly. The perfect blend of automation efficiency and human empathy." />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
                <Headphones className="w-4 h-4" />
                Real-Time Agent Intervention
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Human Takeover –{" "}
                <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                  AI Calls With a Human Safety Net
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                The capability for a human agent to assume control of a call that was being handled by an AI agent, while the call is in progress. Think of it like a pilot and co-pilot: the AI is flying the plane, but a human can step in at any moment.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:opacity-90 text-lg px-8 py-6">
                    Enable Human Takeover
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> One-click intervention</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Live call monitoring</span>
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
                <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  Human Takeover?
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Human Takeover refers to the capability for a human agent to assume control of a call being handled by an AI — while the call is still in progress. This is different from AI escalation where the AI decides to transfer; human takeover is often initiated by the human agent or supervisor. Even if a call starts with an AI, it's never "locked" there — a human can seamlessly join without requiring the customer to hang up and call again.
              </p>
            </motion.div>

            <div className="p-6 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-2xl border border-blue-500/20 text-center">
              <p className="text-lg font-medium text-slate-900 dark:text-white">
                Not all systems allow this — some platforms explicitly state that no human can interrupt once the AI has the call. Callacy was built with humans and AI in collaboration.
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
                How Human Takeover Works in Callacy
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Live Call Monitoring", desc: "Dashboard shows ongoing AI calls with real-time transcripts and metadata", icon: Eye },
                { step: "2", title: "Intervene with a Click", desc: "Hit 'Take Over' button to instantly join the call", icon: MousePointer },
                { step: "3", title: "Agent Whisper Mode", desc: "Join to listen or whisper guidance without caller hearing", icon: MessageSquare },
                { step: "4", title: "Return Control to AI", desc: "After handling sensitive portions, hand back to AI if needed", icon: Zap }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-2">Step {item.step}</div>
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
                When to Use Human Takeover
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: BarChart3, title: "Quality Assurance & Training", desc: "Monitor new AI deployments and jump in if the AI goes off track" },
                { icon: Crown, title: "VIP Customers", desc: "Silently monitor high-value client calls for white-glove treatment" },
                { icon: Shield, title: "Regulated Conversations", desc: "Intervene when topics are too sensitive for automation" },
                { icon: AlertTriangle, title: "Angry Customers", desc: "Intercept when sentiment analysis shows rising frustration" },
                { icon: Eye, title: "Demonstrating Oversight", desc: "Show customers that AI is monitored by real professionals" },
                { icon: HeartHandshake, title: "Complex Issues", desc: "Step in when the AI struggles with unusual questions" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-12 h-12 mb-4 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-blue-500" />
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
                A Quick Scenario
              </h2>
            </motion.div>

            <div className="p-8 bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-2xl border border-blue-500/20">
              <div className="max-w-3xl mx-auto">
                <div className="space-y-4 text-muted-foreground">
                  <p>A retail customer calls and the AI is handling an exchange request. The customer then starts venting about a previous bad experience and raises their voice.</p>
                  <p>The AI tries to empathize but the customer is saying <em>"I want to speak to a manager, this is unacceptable!"</em></p>
                  <p>At that moment, a live agent who was monitoring sees the sentiment drop. The agent clicks <strong>"Take Over"</strong> and says:</p>
                  <p className="italic text-foreground">"Hello, this is Sarah, a supervisor here. I understand you've had a frustrating experience and I'm here to help make it right."</p>
                  <p>Sarah already saw from the transcript what the issue is, so she can skip straight to offering a solution. The situation de-escalates.</p>
                  <p className="font-medium text-foreground">The customer's comment: <span className="text-blue-600 dark:text-blue-400">"I was surprised how quickly I got to a manager without even waiting!"</span></p>
                </div>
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
                Why This Is a Game-Changer
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Human takeover turns your AI from a static tool into a dynamic part of your team. It's not AI vs human — it's AI + human working together on the same call. Few things in customer service are worse than an AI that stubbornly won't give you a person. Callacy's approach is the opposite.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-lg mb-2 text-blue-600 dark:text-blue-400">Internal Trust</h3>
                <p className="text-muted-foreground">Your team trusts the AI won't mess up because they can always fix it mid-stream</p>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-lg mb-2 text-cyan-600 dark:text-cyan-400">External Confidence</h3>
                <p className="text-muted-foreground">Customers sense the AI is backed by real people ready to ensure their satisfaction</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-center mb-8">Explore More Features</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/au/blogai-call-escalation">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-blue-500/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <AlertTriangle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-blue-500 transition-colors">AI Call Escalation</h3>
                      <p className="text-sm text-muted-foreground">Intelligent handoff to the right agent</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-blue-500 transition-colors" />
                  </div>
                </div>
              </Link>
              <Link href="/au/blogvoice-based-automation">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-blue-500/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-blue-500 transition-colors">Voice-Based Automation</h3>
                      <p className="text-sm text-muted-foreground">Let your voice drive workflow</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-blue-500 transition-colors" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-blue-500 to-cyan-500">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Harness AI Without Losing the Human Touch
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              With Callacy's Human Takeover, you get the efficiency of automation with the reassurance of live agent control anytime. Empower your agents to be superheroes who swoop in exactly when needed.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Get Started Free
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
