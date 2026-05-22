import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Phone, 
  ArrowRight, 
  Check, 
  MessageSquare,
  Users,
  Heart,
  Headphones,
  Clock,
  Shield,
  Zap,
  PhoneCall,
  AlertCircle,
  Briefcase,
  GraduationCap,
  UserCheck,
  HandHeart
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Live Human Call Jump-In - Seamless AI-to-Human Handoff | Callacy",
  "description": "Keep the human touch in every AI call with Callacy's Live Human Call Jump-In feature. Seamlessly transfer customers from AI to live agents in real time whenever personal service is needed.",
  "url": "https://callacy.com/au/blog/live-human-call-jump-in",
  "datePublished": "2025-02-20",
  "dateModified": "2025-04-12",
  "author": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com" },
  "publisher": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com", "logo": { "@type": "ImageObject", "url": "https://callacy.com/logo.webp" } },
  "image": "https://callacy.com/logo.webp"
};

export default function LiveHumanCallJumpIn() {
  return (
    <>
      <title>Live Human Call Jump-In - Seamless AI-to-Human Handoff | Callacy</title>
      <meta name="description" content="Keep the human touch in every AI call with Callacy's Live Human Call Jump-In feature. Seamlessly transfer customers from AI to live agents in real time whenever personal service is needed, ensuring no conversation falls through the cracks." />
      <link rel="canonical" href="https://callacy.com/au/blog/live-human-call-jump-in" />
      <meta property="og:title" content="Live Human Call Jump-In - Seamless AI-to-Human Handoff | Callacy" />
      <meta property="og:description" content="Keep the human touch in every AI call. Seamlessly transfer customers from AI to live agents in real time whenever personal service is needed." />
      <meta property="og:url" content="https://callacy.com/au/blog/live-human-call-jump-in" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Live Human Call Jump-In - Seamless AI-to-Human Handoff | Callacy" />
      <meta name="twitter:description" content="Live agents can seamlessly join AI-handled calls in real time. No more customer frustration — human backup is always one click away." />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-teal-500/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-6">
                <Users className="w-4 h-4" />
                Seamless AI-to-Human Handoff
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Live Human Call Jump-In –{" "}
                <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                  When AI Isn't Enough
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                This feature lets your agents seamlessly join an ongoing AI-handled call in real time, so customers never feel stranded with a bot. No more frustration or repeating issues — the moment human empathy is needed, Callacy brings a live agent on the line.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90 text-lg px-8 py-6">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
                <Link href="/docs">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                    Book a Demo
                  </Button>
                </Link>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Instant human backup</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Seamless context handoff</span>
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
                The Ultimate{" "}
                <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  Safety Net
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                It's the ultimate safety net that blends AI efficiency with human warmth, because 88% of consumers believe companies should always offer an option to speak with a live person.
              </p>
            </motion.div>

            <div className="p-6 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-2xl border border-emerald-500/20 text-center">
              <p className="text-lg font-medium text-slate-900 dark:text-white">
                Don't let your customers get stuck yelling "I need a person!" into the phone. With Live Human Call Jump-In, every caller has an immediate outlet to human help when it matters most.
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
                Key Benefits
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { 
                  icon: Zap, 
                  title: "Instant Human Backup", 
                  desc: "Empower callers to reach a person right away. If an issue becomes complex or emotional, a live agent can step in within seconds, delivering personal support at the critical moment. Customers feel heard and valued instead of stuck in an automated loop." 
                },
                { 
                  icon: MessageSquare, 
                  title: "Seamless Handoff with Context", 
                  desc: "The handoff from AI to human is frictionless. Agents see real-time call transcripts and AI-collected details before they speak, so they're up to speed from the first 'hello.' The customer never has to repeat their story, and your team looks ultra-prepared." 
                },
                { 
                  icon: Heart, 
                  title: "Boosted Trust & Satisfaction", 
                  desc: "By proving to users that a human is always available on demand, you build trust. Callers know your AI isn't a dead end — it's a smart front line. This hybrid approach keeps satisfaction high and frustration low, combining 24/7 AI service with the human touch." 
                },
                { 
                  icon: UserCheck, 
                  title: "Higher First-Call Resolution", 
                  desc: "Complex or sensitive inquiries get resolved on the spot. AI handles the routine questions, but the instant a situation calls for empathy or advanced troubleshooting, the agent takes over. The result is fewer call escalations and faster resolutions, all in one call." 
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-12 h-12 mb-4 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-emerald-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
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
                Real-World Use Cases
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { 
                  icon: Clock, 
                  title: "Urgent Escalation After Hours", 
                  desc: "A customer calls late at night, anxious about an urgent issue. The AI virtual agent greets them and gathers basic info. Sensing the caller's stress (or upon the customer's request), it immediately alerts an on-call rep. The human agent jumps in live to resolve the crisis, giving the caller peace of mind." 
                },
                { 
                  icon: Headphones, 
                  title: "Complex Support Scenarios", 
                  desc: "A client with a complicated problem starts with the AI assistant. When the conversation goes beyond the AI's knowledge base, Callacy signals a technician to join. The technician takes over seamlessly with full context, solving the issue without the customer ever hanging up or calling back." 
                },
                { 
                  icon: Briefcase, 
                  title: "High-Value Sales Calls", 
                  desc: "Your AI can handle general inquiries, but for a VIP prospect it knows to loop in a human. For example, if a call involves a lucrative sales opportunity or a key account, a live sales representative can quietly monitor and jump in at the perfect moment to close the deal personally." 
                },
                { 
                  icon: GraduationCap, 
                  title: "Training and Quality Assurance", 
                  desc: "Even when the AI is doing well, supervisors can listen in and jump into calls if needed. This is great for training new AI workflows or agents — a manager can join to guide the conversation if the AI goes off script, ensuring the customer experience never suffers." 
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-12 h-12 mb-4 rounded-xl bg-teal-500/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-teal-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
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
              className="text-center"
            >
              <div className="p-8 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 rounded-2xl border border-emerald-500/20">
                <HandHeart className="w-16 h-16 mx-auto mb-6 text-emerald-500" />
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Ready to Add a Human Touch?
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                  With Live Human Call Jump-In, every caller has an immediate outlet to human help when it matters most. See how Callacy keeps your AI customer service friendly, flexible, and truly human-centric.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:opacity-90">
                      Start Free Trial
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </a>
                  <Link href="/docs">
                    <Button size="lg" variant="outline">
                      Book a Demo
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        <PublicFooter/>
      </div>
    </>
  );
}
