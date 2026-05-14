import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Check, 
  Scale,
  Phone,
  Clock,
  Calendar,
  AlertTriangle,
  MessageSquare,
  FileText,
  Shield,
  Users,
  Gavel
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Law Firm AI Phone Agent | 24/7 Legal Intake Assistant",
  "description": "Transform your legal client intake with AI. Callacy's AI phone agent answers calls 24/7, gathers case details, schedules consults, and ensures urgent legal calls get immediate attention.",
  "url": "https://callacy.com/blog/ai-phone-agent-for-law-firms",
  "datePublished": "2025-01-08",
  "dateModified": "2025-04-12",
  "author": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com" },
  "publisher": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com", "logo": { "@type": "ImageObject", "url": "https://callacy.com/logo.png" } },
  "image": "https://callacy.com/logo.png"
};

export default function AIPhoneAgentForLawFirms() {
  return (
    <>
      <title>Law Firm AI Phone Agent | 24/7 Legal Intake Assistant</title>
      <meta name="description" content="Law firms: transform your client intake and phone screening with AI. Callacy's AI phone agent answers calls 24/7, gathers case details, schedules consults, and ensures urgent legal calls get immediate attention. Never miss a client due to a missed call." />
      <link rel="canonical" href="https://callacy.com/blog/ai-phone-agent-for-law-firms" />
      <meta property="og:title" content="Law Firm AI Phone Agent | 24/7 Legal Intake Assistant" />
      <meta property="og:description" content="Transform your legal client intake with AI. Answer calls 24/7, gather case details, schedule consultations, and never miss a potential client." />
      <meta property="og:url" content="https://callacy.com/blog/ai-phone-agent-for-law-firms" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Law Firm AI Phone Agent | 24/7 Legal Intake Assistant" />
      <meta name="twitter:description" content="AI-powered 24/7 legal intake — gather case details, schedule consultations, and never miss an urgent client call." />
      <meta name="twitter:image" content="https://callacy.com/logo.png" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-blue-600/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-6">
                <Scale className="w-4 h-4" />
                AI for Legal Services
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                AI Phone Agent for Law Firms –{" "}
                <span className="bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  Client Intake Any Time
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Many legal matters are urgent or sensitive – when a prospective client calls, getting a prompt response can be the difference between winning or losing that client. Callacy's AI phone agent acts as a vigilant, knowledgeable intake assistant that works round the clock.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-indigo-500 to-blue-600 hover:opacity-90 text-lg px-8 py-6">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Confidential & Secure</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Setup in 5 minutes</span>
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
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center">
                  <Gavel className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">Industry Overview</h2>
              </div>
              <p className="text-lg text-muted-foreground">
                Law firms, from solo attorneys to large practices, live by their ability to attract and serve clients effectively. However, attorneys are often in court or meetings, and support staff may only be available during business hours. Missed calls or slow follow-ups in the legal world can be costly.
              </p>
              <p className="text-lg text-muted-foreground mt-4">
                For example, a person arrested for DUI at 2 AM will likely hire the lawyer who answers the phone first. Or someone injured in an accident might call down a list from a Google search until they speak to an actual human. A study in legal intake found that response time is one of the top factors in client conversion – firms that respond within minutes have a far higher chance of securing the client than those who take hours or days.
              </p>
            </motion.div>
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Challenges in Law Firm Call Management</h2>
              <p className="text-lg text-muted-foreground">Common obstacles that cost you clients and cases</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Clock,
                  title: "After-Hours and Emergency Calls",
                  desc: "Many high-value cases (criminal defense, personal injury, etc.) originate from calls that happen outside 9-5. Traditional answering services can take messages, but they often lack legal knowledge and can't truly engage the client or give reassurance.",
                  color: "from-indigo-500 to-blue-500"
                },
                {
                  icon: AlertTriangle,
                  title: "Client Anxiety and Urgency",
                  desc: "Callers might be anxious (\"I've been served papers, what do I do?\"). If they can't talk to someone immediately, their anxiety increases and they may question the firm's availability or dedication.",
                  color: "from-red-500 to-rose-500"
                },
                {
                  icon: FileText,
                  title: "Initial Case Screening",
                  desc: "Not every caller is a case you want. Firms need to gather basic info to determine fit (jurisdiction, case type, conflict checks). This can be time-consuming for attorneys or paralegals to do live, especially if many calls are \"not a fit.\"",
                  color: "from-purple-500 to-violet-500"
                },
                {
                  icon: Calendar,
                  title: "Appointment Scheduling and Follow-ups",
                  desc: "Turning an inquiry into a signed client often involves scheduling a consultation ASAP. Coordinating calendars and sending reminders manually is tedious.",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  icon: Shield,
                  title: "Confidentiality",
                  desc: "Like healthcare, legal calls deal with sensitive info. Ensuring the intake process is confidential and professional is paramount for attorney-client privilege.",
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
                      <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">How Callacy Elevates Legal Intake</h2>
              <p className="text-lg text-muted-foreground">Your AI-powered legal intake specialist that never sleeps</p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  icon: Phone,
                  title: "24/7 Live Call Coverage",
                  desc: "Callacy's AI ensures that anytime someone calls your firm – midnight, weekend, holiday – they are greeted and helped. \"Thank you for calling Law Offices of Smith & Doe. How can we assist you today?\" This immediate engagement can hook a potential client and make them feel their case is already being handled.",
                  color: "from-indigo-500 to-blue-500"
                },
                {
                  icon: FileText,
                  title: "Intake Information Gathering",
                  desc: "The AI can walk callers through a structured intake questionnaire. For a personal injury prospect, the AI gently asks: \"I'm sorry to hear you were in an accident. May I get a few details to assist the attorney? What is your name? Date of the incident? Briefly, what happened and what injuries did you suffer?\" It records all this information for the attorney to evaluate.",
                  color: "from-purple-500 to-violet-500"
                },
                {
                  icon: AlertTriangle,
                  title: "Urgency Detection & Escalation",
                  desc: "If a call is truly urgent (someone in jail needing immediate legal help), Callacy can recognize that and escalate immediately – ringing the on-call attorney or sending an SMS alert like \"URGENT: Potential client in custody, needs callback ASAP.\" The client is told \"An attorney will be notified immediately.\"",
                  color: "from-red-500 to-rose-500"
                },
                {
                  icon: Calendar,
                  title: "Scheduling Consultations",
                  desc: "For less urgent matters, the AI can schedule an initial consultation. \"Our attorney offers a free 30-minute consultation. I can schedule that for you. Looking at the calendar, there's an opening tomorrow at 2 PM. Does that work?\" It puts it on the lawyer's calendar and sends the prospect a confirmation text/email.",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  icon: MessageSquare,
                  title: "Answering General Questions",
                  desc: "Prospective clients often ask: \"Do you charge for consultations?\", \"What are your fees?\", \"Have you handled cases like mine?\" The AI can be trained on your approved responses without making guarantees or stepping into legal advice territory.",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  icon: Users,
                  title: "Conflict Checks and Data Entry",
                  desc: "If a client provides names of other parties, the AI logs those for you to run a conflict check later. All details are transcribed and can be piped into your CRM or case management system. By the time you speak to the client, you have their story in front of you.",
                  color: "from-amber-500 to-orange-500"
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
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
              className="mb-12"
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">Use Case: The Nighttime DUI Call</h2>
              <div className="p-8 bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 rounded-2xl border border-indigo-200 dark:border-indigo-800">
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                  John is a criminal defense attorney. At 1:00 AM, a panicked call comes in from someone whose brother was just arrested for DUI. Callacy's AI answers: "Law Offices of John Doe, I'm an assistant. Are you calling about a criminal matter?"
                </p>
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                  The caller says yes, explains the arrest situation. The AI gathers key facts: where the person is jailed, when it happened, and a callback number. It immediately triggers John's on-call alert.
                </p>
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                  John wakes up, sees the summary, and calls the family within minutes. They are amazed by the quick response ("We called a few lawyers and you were the first to get back to us"). They hire John on the spot.
                </p>
                <p className="text-lg font-medium text-indigo-700 dark:text-indigo-300">
                  Outcome: A high-value client was retained because the AI facilitated instant intake and alert, whereas firms without this might have missed the boat.
                </p>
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Benefits for Law Firms</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "More Leads Converted", desc: "More leads converted to clients by capturing clients competitors might miss. The AI is a legal intake specialist who never sleeps." },
                { title: "Less Time Wasted", desc: "Less time wasted on unqualified leads, with a professional image of responsiveness. It can help solo lawyers appear as if they have a full staff." },
                { title: "Improved Satisfaction", desc: "Existing clients can always reach someone, even if it's just to get a status update or leave a message that's properly routed." }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-center"
                >
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <p className="text-center mt-8 text-lg text-slate-700 dark:text-slate-300">
              For larger firms, it can dramatically cut down the volume of routine calls the staff must answer, freeing paralegals and receptionists to focus on existing clients and casework.
            </p>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-indigo-500 to-blue-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Every call to your firm could be a case worth tens of thousands
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Don't let it go unanswered. Try Callacy's AI phone agent or book a demo now. Secure more clients, provide better service, and sleep easy knowing your firm is covered 24/7 by a smart, legal-savvy assistant.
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
