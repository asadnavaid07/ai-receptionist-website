import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Phone, 
  ArrowRight, 
  Check, 
  MessageSquare,
  Voicemail,
  Clock,
  Shield,
  Zap,
  PhoneCall,
  Bell,
  FileText,
  Calendar,
  Building2,
  PhoneOutgoing,
  Headphones,
  TrendingUp
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Smart Voicemail Fallback - Never Miss a Call | Callacy",
  "description": "Turn missed calls into opportunities with Callacy's Smart Voicemail Fallback. When your team can't answer, our AI voice agent instantly steps in to greet callers, transcribe their message, and trigger follow-ups.",
  "url": "https://callacy.com/au/blog/smart-voicemail-fallback",
  "datePublished": "2025-02-25",
  "dateModified": "2025-04-12",
  "author": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com" },
  "publisher": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com", "logo": { "@type": "ImageObject", "url": "https://callacy.com/logo.webp" } },
  "image": "https://callacy.com/logo.webp"
};

export default function SmartVoicemailFallback() {
  return (
    <>
      <title>Smart Voicemail Fallback - Never Miss a Call | Callacy</title>
      <meta name="description" content="Turn missed calls into opportunities with Callacy's Smart Voicemail Fallback. When your team can't answer, our AI voice agent instantly steps in to greet callers, transcribe their message, and trigger follow-ups. Provide 24/7 responsiveness and ensure no customer inquiry slips through the cracks, even after hours." />
      <link rel="canonical" href="https://callacy.com/au/blog/smart-voicemail-fallback" />
      <meta property="og:title" content="Smart Voicemail Fallback - Never Miss a Call | Callacy" />
      <meta property="og:description" content="Turn missed calls into opportunities. Callacy's AI voice agent instantly greets callers, transcribes their message, and triggers follow-ups when your team can't answer." />
      <meta property="og:url" content="https://callacy.com/au/blog/smart-voicemail-fallback" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Smart Voicemail Fallback - Never Miss a Call | Callacy" />
      <meta name="twitter:description" content="Your AI receptionist answers, engages, and captures every missed call 24/7 — turning lost leads into real opportunities." />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-purple-500/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-sm font-medium mb-6">
                <Voicemail className="w-4 h-4" />
                AI-Powered Voicemail
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Smart Voicemail Fallback –{" "}
                <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Never Miss a Call
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Never lose a lead just because you missed a call. Smart Voicemail Fallback is Callacy's AI-powered safety net that catches every call your team can't answer. Unlike a dull voicemail box, this intelligent agent actively engages the caller and captures their needs.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-violet-500 to-purple-500 hover:opacity-90 text-lg px-8 py-6">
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
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> 24/7 AI answering</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Instant transcription</span>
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
                Why Smart Voicemail{" "}
                <span className="bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">
                  Matters
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                If people think they're being sent to voicemail, 80% will hang up rather than leave a message. Callacy's smart fallback makes sure that even when you're unavailable, callers are greeted warmly, their concerns are captured, and follow-up is guaranteed.
              </p>
            </motion.div>

            <div className="p-6 bg-gradient-to-r from-violet-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl border border-violet-500/20 text-center">
              <p className="text-lg font-medium text-slate-900 dark:text-white">
                Every missed call is potentially a missed customer. Callacy's Smart Voicemail Fallback makes sure that never happens by turning your voicemail into an active customer engagement tool.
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

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { 
                  icon: Clock, 
                  title: "24/7 AI Answering Service", 
                  desc: "Your virtual agent is always on call. If it's after hours or your lines are busy, the AI instantly answers with a friendly, branded greeting." 
                },
                { 
                  icon: MessageSquare, 
                  title: "Interactive Voicemail with Options", 
                  desc: "This isn't a passive 'leave a message' system. The AI can converse with the caller to determine what they need, offer to take a message, schedule a callback, or provide basic info on the spot." 
                },
                { 
                  icon: FileText, 
                  title: "Instant Transcription & Alerts", 
                  desc: "Every voice message left with the AI is immediately transcribed to text and logged. Callacy tags the message with key details like urgency or topic and alerts your team in real time." 
                },
                { 
                  icon: Zap, 
                  title: "Integrated Follow-Up", 
                  desc: "Smart Voicemail Fallback doesn't just capture information — it kicks off the next steps. It can automatically create a ticket or contact record in your CRM with the call transcript." 
                },
                { 
                  icon: TrendingUp, 
                  title: "Never Miss Opportunities", 
                  desc: "By engaging callers instead of sending them to an old-school voicemail, you maintain trust and capture opportunities. A missed call might be a new customer or an urgent request." 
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
                  <div className="w-12 h-12 mb-4 rounded-xl bg-violet-500/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-violet-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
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
                Use Cases
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { 
                  icon: Clock, 
                  title: "After-Hours Inquiries", 
                  desc: "Your office closes at 6 PM, but customers often call in the evening. With Smart Voicemail Fallback, an AI receptionist will answer at 8 PM with a personalized greeting. It can collect the caller's issue and even let them schedule a callback for the next morning." 
                },
                { 
                  icon: Headphones, 
                  title: "All Agents Busy (No Hold Needed)", 
                  desc: "During a midday rush, every rep is tied up. Instead of forcing the next caller to wait on hold or vanish into voicemail, the AI steps in after a few rings. 75% of customers prefer a scheduled callback over waiting on hold." 
                },
                { 
                  icon: PhoneOutgoing, 
                  title: "Outbound Call Follow-Up", 
                  desc: "Smart Voicemail Fallback works for your outbound calls too. If your sales team or AI dialer reaches a customer's voicemail, it can automatically drop a tailored voice message instead of the generic 'please call us back.'" 
                },
                { 
                  icon: Building2, 
                  title: "Small Business Virtual Receptionist", 
                  desc: "For small businesses without a full-time receptionist, this feature is a game-changer. Every call that can't be answered in person still gets a polite, informative response. It's like having a virtual receptionist who never takes a break." 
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
                  <div className="w-12 h-12 mb-4 rounded-xl bg-purple-500/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-purple-500" />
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
              <div className="p-8 bg-gradient-to-r from-violet-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl border border-violet-500/20">
                <Voicemail className="w-16 h-16 mx-auto mb-6 text-violet-500" />
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Never Miss Another Opportunity
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                  Enjoy peace of mind knowing no call will ever go unanswered — your AI has you covered 24/7. See how capturing every caller's message can boost your business.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="bg-gradient-to-r from-violet-500 to-purple-500 hover:opacity-90">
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
