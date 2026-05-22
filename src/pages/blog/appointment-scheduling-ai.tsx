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
  CalendarCheck,
  Bell,
  RefreshCw,
  CheckCircle,
  Mail
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "AI Appointment Scheduling | Book & Manage Meetings via Voice | Callacy",
  "description": "See how Callacy's AI Appointment Scheduling automates booking and calendar management. Callers can schedule, reschedule, or cancel appointments just by talking to our AI.",
  "url": "https://callacy.com/au/blog/appointment-scheduling-ai",
  "datePublished": "2025-01-11",
  "dateModified": "2025-04-12",
  "author": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com" },
  "publisher": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com", "logo": { "@type": "ImageObject", "url": "https://callacy.com/logo.webp" } },
  "image": "https://callacy.com/logo.webp"
};

export default function AppointmentSchedulingAI() {
  return (
    <>
      <title>AI Appointment Scheduling | Book & Manage Meetings via Voice | Callacy</title>
      <meta name="description" content="See how Callacy's AI Appointment Scheduling automates booking and calendar management. Callers can schedule, reschedule, or cancel appointments just by talking to our AI – with instant confirmations and calendar sync, you'll never play phone tag again." />
      <link rel="canonical" href="https://callacy.com/au/blog/appointment-scheduling-ai" />
      <meta property="og:title" content="AI Appointment Scheduling | Book & Manage Meetings via Voice | Callacy" />
      <meta property="og:description" content="Callers can schedule, reschedule, or cancel appointments just by talking to Callacy's AI. Instant confirmations and calendar sync — no more phone tag." />
      <meta property="og:url" content="https://callacy.com/au/blog/appointment-scheduling-ai" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.webp" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="AI Appointment Scheduling | Book & Manage Meetings via Voice | Callacy" />
      <meta name="twitter:description" content="Book, reschedule, or cancel appointments by voice. Callacy's AI handles scheduling 24/7 with instant calendar sync." />
      <meta name="twitter:image" content="https://callacy.com/logo.webp" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-blue-500/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-sm font-medium mb-6">
                <Calendar className="w-4 h-4" />
                Automated Booking
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                AI Appointment Scheduling –{" "}
                <span className="bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  Book Meetings Without Human Help
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Our AI can handle the entire scheduling process in a natural conversation. Whether it's a patient booking a doctor visit, a client scheduling a demo, or a customer reserving a service slot — the AI finds an available time, confirms it, and records it, all on the same call.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-indigo-500 to-blue-500 hover:opacity-90 text-lg px-8 py-6">
                    Automate Your Scheduling
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </a>
              </div>
              
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Calendar sync</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> Auto confirmations</span>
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
                The Power of{" "}
                <span className="bg-gradient-to-r from-indigo-500 to-blue-500 bg-clip-text text-transparent">
                  AI Appointment Scheduling
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Scheduling appointments often takes multiple calls or emails — but not with Callacy. No need for human receptionists flipping through calendars or customers waiting on hold to find out availability. It's like having a 24/7 super-efficient receptionist who never double-books or forgets to send a confirmation.
              </p>
            </motion.div>

            <div className="p-6 bg-gradient-to-r from-indigo-500/10 via-blue-500/10 to-cyan-500/10 rounded-2xl border border-indigo-500/20">
              <p className="text-center text-lg">
                And if the caller needs to change their appointment later? They can just call back and tell the AI — it will handle <span className="text-indigo-600 dark:text-indigo-400 font-medium">rescheduling or cancellations with equal ease</span>.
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
                How Callacy's AI Scheduling Works
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: "1", title: "Calendar Integration", desc: "Connects to Google Calendar, Outlook, EHR — checks free/busy in real time", icon: Calendar },
                { step: "2", title: "Natural Time Selection", desc: "AI proposes times or understands caller preferences conversationally", icon: MessageSquare },
                { step: "3", title: "Auto Confirmations", desc: "Sends text/email confirmations and reminder messages automatically", icon: Mail },
                { step: "4", title: "Reschedule & Cancel", desc: "Handles changes just as easily — no back-and-forth needed", icon: RefreshCw }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mb-2">Step {item.step}</div>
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
                A Natural Conversation
              </h2>
            </motion.div>

            <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 max-w-2xl mx-auto">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-sm font-medium">C</div>
                  <div className="flex-1 p-3 bg-slate-100 dark:bg-slate-700 rounded-lg">
                    <p className="text-sm">"I need to see Dr. Smith sometime next week."</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-medium">AI</div>
                  <div className="flex-1 p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                    <p className="text-sm">"Dr. Smith has openings on Tuesday at 10 AM or Wednesday at 3 PM. Which do you prefer?"</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-sm font-medium">C</div>
                  <div className="flex-1 p-3 bg-slate-100 dark:bg-slate-700 rounded-lg">
                    <p className="text-sm">"Wednesday at 3 sounds good."</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-sm font-medium">AI</div>
                  <div className="flex-1 p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                    <p className="text-sm">"Great, I've booked you for Wednesday at 3 PM with Dr. Smith. I'll send a confirmation to your email on file."</p>
                  </div>
                </div>
              </div>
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
                Benefits of AI-Powered Scheduling
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: TrendingUp, title: "More Bookings", desc: "Clients can book at any time — even 10 PM — capturing appointments you'd otherwise miss" },
                { icon: RefreshCw, title: "No Phone Tag", desc: "One call, done. No back-and-forth to nail down a time" },
                { icon: Users, title: "Staff Efficiency", desc: "Receptionists freed for complex tasks while AI handles rote scheduling" },
                { icon: CheckCircle, title: "Accuracy", desc: "No double-booking, no typos in contact info, vigilant time zone handling" },
                { icon: Bell, title: "Client Preparation", desc: "AI reminds clients of requirements: 'Please fast 8 hours before your blood test'" },
                { icon: Zap, title: "Integrated Workflows", desc: "Trigger follow-ups, order parts, or capture deposits during the call" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700"
                >
                  <div className="w-12 h-12 mb-4 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-indigo-500" />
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
                <h3 className="font-semibold text-lg mb-3 text-indigo-600 dark:text-indigo-400">Salon Booking</h3>
                <p className="text-muted-foreground">A client calls at 9 PM: "Hi, I'd like to make an appointment for a haircut with Jessie." The AI has Jessie's calendar, sees she's free tomorrow 2 PM and Friday 4 PM. It offers those, client picks Friday 4 PM. AI books it, says "Done! See you Friday at 4. Don't forget to wear a mask per our policy." Also sends a text confirmation. Two days later the client needs to move it — calls, says "I want to reschedule my haircut." AI finds the appointment, offers Monday slots with Jessie. Client rebooks. Everyone's happy, and the salon staff did nothing manually.</p>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-lg mb-3 text-blue-600 dark:text-blue-400">Consulting Firm</h3>
                <p className="text-muted-foreground">Prospects can schedule a sales call. Instead of back-and-forth emails, prospects just call a number, the AI qualifies them ("would you like 30 or 60 minutes? what topic?" collects info) then books on a salesperson's calendar. The salesperson wakes up to find a new meeting on his calendar with details of the prospect's needs. No friction in capturing leads.</p>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <h3 className="font-semibold text-lg mb-3 text-cyan-600 dark:text-cyan-400">Medical Clinic</h3>
                <p className="text-muted-foreground">Patients often call to schedule. They used to have 2 receptionists on phones; now AI does the heavy lifting. Patients actually comment how easy it was: "I just told the system when I wanted to come, and it found a slot." The receptionists now deal with more critical tasks like insurance verification, and are less stressed.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-center mb-8">Explore More Features</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Link href="/au/blog/ai-call-routing">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-indigo-500 transition-colors">AI Call Routing</h3>
                      <p className="text-sm text-muted-foreground">Smartly direct every call</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-indigo-500 transition-colors" />
                  </div>
                </div>
              </Link>
              <Link href="/au/blog/human-takeover">
                <div className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500/50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Headphones className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-indigo-500 transition-colors">Human Takeover</h3>
                      <p className="text-sm text-muted-foreground">Real-time agent intervention</p>
                    </div>
                    <ArrowRight className="w-5 h-5 ml-auto text-muted-foreground group-hover:text-indigo-500 transition-colors" />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-indigo-500 to-blue-500">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Never Play Phone Tag Again
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Let our AI handle your calendar, so you can handle your business. From bookings to reminders, we've got it all on autopilot. Schedule smarter, not harder.
            </p>
            <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
                Try Callacy Free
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
