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
  Calendar,
  Mail,
  Database,
  Settings,
  Workflow,
  CheckCircle
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Voice-Based Automation | Hands-Free Workflow via Callacy",
  "description": "Explore Callacy's Voice-Based Automation features. Our AI agents not only talk – they take action. From updating CRM records to sending emails during a call, see how spoken requests trigger automated workflows.",
  "url": "https://callacy.com/au/blog/voice-based-automation",
  "datePublished": "2025-02-10",
  "dateModified": "2025-04-12",
  "author": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com" },
  "publisher": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com", "logo": { "@type": "ImageObject", "url": "https://callacy.com/logo.webp" } },
  "image": "https://callacy.com/logo.webp"
};

export default function VoiceBasedAutomation() {
  return (
    <>
      <title>Voice-Based Automation | Hands-Free Workflow via Callacy</title>
      <meta name="description" content="Explore Callacy's Voice-Based Automation features. Our AI agents not only talk – they take action. From updating CRM records to sending emails during a call, see how spoken requests trigger automated workflows that save time and improve service." />
      <link rel="canonical" href="https://callacy.com/au/blog/voice-based-automation" />
      <meta property="og:title" content="Voice-Based Automation | Hands-Free Workflow via Callacy" />
      <meta property="og:description" content="Callacy's AI agents don't just talk – they take action. From CRM updates to sending emails during a call, spoken requests trigger automated workflows that save time." />
      <meta property="og:url" content="https://callacy.com/au/blog/voice-based-automation" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Voice-Based Automation | Hands-Free Workflow via Callacy" />
      <meta name="twitter:description" content="AI agents that take real action during calls — book appointments, update CRMs, send emails, and more, all triggered by voice." />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-violet-500/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-sm font-medium mb-6">
                <Zap className="w-4 h-4" />
                Hands-Free Workflow
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Voice-Based Automation –{" "}
                <span className="bg-gradient-to-r from-purple-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                  Let Your Voice Drive Workflow
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                With Callacy, when a customer speaks to our AI, it's not just having a conversation — the AI can execute actions in real time. Book appointments, create tickets, modify orders, send follow-ups, log data — all initiated by voice.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-purple-500 to-violet-500 hover:opacity-90 text-lg px-8 py-6">
                    Automate with Voice
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> 250+ integrations</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Real-time actions</span>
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
                <span className="bg-gradient-to-r from-purple-500 to-violet-500 bg-clip-text text-transparent">
                  Voice-Based Automation?
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                It's the ability for spoken interactions to trigger automated tasks and processes. The AI agent doesn't just answer questions — it can do things: book appointments, create support tickets, modify orders, send follow-up messages, log data into systems, and more. This transforms a phone call from a static Q&A into a dynamic workflow.
              </p>
            </motion.div>

            <div className="p-6 bg-gradient-to-r from-purple-500/10 via-violet-500/10 to-fuchsia-500/10 rounded-2xl border border-purple-500/20">
              <p className="text-center text-lg">
                <span className="font-semibold">Example:</span> If a caller says, "I need to reschedule my appointment from Monday to Wednesday," the AI can interface with the calendar system and actually reschedule the appointment during the call, confirming the new slot immediately. <span className="text-purple-600 dark:text-purple-400 font-medium">No human needed, no call-back needed.</span>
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
                How Callacy Enables Voice-Driven Workflows
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "System Integration", desc: "Connect to 250+ apps — CRM, scheduling, databases, email, and more", icon: Database },
                { step: "2", title: "Natural Language Understanding", desc: "AI extracts intent and details from natural conversation", icon: MessageSquare },
                { step: "3", title: "Workflow Automation Engine", desc: "Define rules: when user says X, perform action Y", icon: Workflow },
                { step: "4", title: "Confirmation & Error Handling", desc: "AI confirms actions and handles exceptions gracefully", icon: CheckCircle }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-500 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm text-purple-600 dark:text-purple-400 font-medium mb-2">Step {item.step}</div>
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
                What Can Voice Automation Do?
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Calendar, title: "Book Appointments", desc: "Create calendar events and send invites automatically" },
                { icon: Mail, title: "Send Emails & SMS", desc: "Trigger confirmations and follow-ups during the call" },
                { icon: Database, title: "Update CRM Records", desc: "Log leads into Salesforce, HubSpot, and more" },
                { icon: Settings, title: "Create Support Tickets", desc: "Open cases in Zendesk, Freshdesk automatically" },
                { icon: Workflow, title: "Trigger Zapier Workflows", desc: "Connect to thousands of apps via automation" },
                { icon: CheckCircle, title: "Process Orders", desc: "Modify orders, initiate returns, check status" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-12 h-12 mb-4 rounded-xl bg-purple-500/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-purple-500" />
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
                Benefits of Voice-Based Automation
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Clock, title: "Speed & Convenience", desc: "Tasks done by end of call — no waiting for follow-ups" },
                { icon: BarChart3, title: "Full Audit Trail", desc: "Every action logged and trackable for compliance" },
                { icon: TrendingUp, title: "Reduced Errors", desc: "AI captures info accurately during conversation" },
                { icon: Users, title: "Streamlined Processes", desc: "Combine multiple steps into one interaction" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-purple-500/10 flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-purple-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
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
                Use Case Examples
              </h2>
            </motion.div>

            <div className="space-y-6">
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-lg mb-3 text-purple-600 dark:text-purple-400">Insurance Company</h3>
                <p className="text-muted-foreground">A policyholder calls: "I want to file a claim for a fender bender." The AI collects incident details, policy number, and initiates the claim in the backend, then emails the caller a claim number and next steps. A process that once required a 15-minute agent call is done in 5 minutes with the AI, and it's all correctly documented.</p>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-lg mb-3 text-violet-600 dark:text-violet-400">Tech Support</h3>
                <p className="text-muted-foreground">A user calls about a software bug. The AI logs the bug report: "I've created a ticket #12345 for the issue you described. Our team will investigate, and you'll receive an update via email." The AI also attaches the call summary to the ticket for the support engineer to review.</p>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-lg mb-3 text-fuchsia-600 dark:text-fuchsia-400">Retail Newsletter</h3>
                <p className="text-muted-foreground">A caller asks to be added to the newsletter. The AI confirms their email and adds them to the MailChimp list instantly: "You're all set! Check your inbox for a welcome message." What could have been a forgotten note or a manual entry is now done automatically.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-center mb-8">Explore More Features</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/blog/appointment-scheduling-ai">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-purple-500/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-purple-500 transition-colors">AI Appointment Scheduling</h3>
                      <p className="text-sm text-muted-foreground">Book meetings without human help</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-purple-500 transition-colors" />
                  </div>
                </div>
              </Link>
              <Link href="/blog/white-label-calling">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-purple-500/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-purple-500 transition-colors">White Label Calling</h3>
                      <p className="text-sm text-muted-foreground">Your brand, our AI technology</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-purple-500 transition-colors" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-purple-500 to-violet-500">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Turn Conversations Into Outcomes
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Imagine an assistant who not only talks to your customers, but actually gets things done for them on the spot. That's Callacy's voice-based automation. Make your customer interactions more than talk — make them action.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Try Callacy Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
