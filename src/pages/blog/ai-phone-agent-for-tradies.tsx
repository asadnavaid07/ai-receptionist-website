import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Check, 
  Wrench,
  Phone,
  Clock,
  Calendar,
  AlertTriangle,
  MessageSquare,
  DollarSign,
  Globe,
  Bell,
  Hammer
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import PublicFooter from "@/components/layout/public-footer";

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "AI Phone Assistant for Tradies | Never Miss a Job Call",
  "description": "For plumbers, electricians, and tradies: Callacy's AI phone assistant answers every call, books jobs, and handles customer inquiries while you work. Keep your trade booming 24/7.",
  "url": "https://callacy.com/blog/ai-phone-agent-for-tradies",
  "datePublished": "2025-01-09",
  "dateModified": "2025-04-12",
  "author": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com" },
  "publisher": { "@type": "Organization", "name": "Callacy", "url": "https://callacy.com", "logo": { "@type": "ImageObject", "url": "https://callacy.com/logo.png" } },
  "image": "https://callacy.com/logo.png"
};

export default function AIPhoneAgentForTradies() {
  return (
    <>
      <title>AI Phone Assistant for Tradies | Never Miss a Job Call</title>
      <meta name="description" content="For plumbers, electricians, and tradies: Discover how Callacy's AI phone assistant answers every call, books jobs, and handles customer inquiries while you work. No more missed calls or lost business – keep your trade booming 24/7." />
      <link rel="canonical" href="https://callacy.com/blog/ai-phone-agent-for-tradies" />
      <meta property="og:title" content="AI Phone Assistant for Tradies | Never Miss a Job Call" />
      <meta property="og:description" content="For plumbers, electricians, and tradies — Callacy's AI answers every call, books jobs, and handles inquiries while you work on site." />
      <meta property="og:url" content="https://callacy.com/blog/ai-phone-agent-for-tradies" />
      <meta property="og:type" content="article" />
      <meta property="og:image" content="https://callacy.com/logo.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="AI Phone Assistant for Tradies | Never Miss a Job Call" />
      <meta name="twitter:description" content="Tradies: stop losing jobs to missed calls. AI answers for you, books the work, and keeps customers happy while you're on site." />
      <meta name="twitter:image" content="https://callacy.com/logo.png" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      
      <div className="min-h-screen bg-background text-foreground">
        <PublicHeader />

        <section className="relative pt-24 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-amber-600/5 to-background" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-sm font-medium mb-6">
                <Wrench className="w-4 h-4" />
                AI for Trades & Contractors
              </span>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                AI Phone Agent for Tradies –{" "}
                <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                  Keeping Contractors Connected
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Plumbers, electricians, builders, HVAC technicians, landscapers – you rely heavily on incoming calls for new jobs. Callacy's AI phone agent acts as your virtual receptionist, ensuring every call is addressed promptly and professionally while you work.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-gradient-to-r from-orange-500 to-amber-600 hover:opacity-90 text-lg px-8 py-6">
                    Start Free Trial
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

        <section className="py-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
                  <Hammer className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">Industry Overview</h2>
              </div>
              <p className="text-lg text-muted-foreground">
                Whether it's an emergency plumbing call at midnight or a routine request for a quote, customers expect someone to pick up the phone. The reality: tradies are often knee-deep in a job, on a roof, under a sink, or driving between sites. Answering the phone isn't always possible.
              </p>
              <p className="text-lg text-muted-foreground mt-4">
                Unfortunately, a missed call can mean a lost customer. In the home services industry, response time is critical because clients will move to the next provider if they don't get a quick answer – especially for urgent issues like leaks or AC outages. When an HVAC company doesn't answer during a heatwave, customers aren't waiting; they're calling a competitor.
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Challenges for Tradies</h2>
              <p className="text-lg text-muted-foreground">Common phone call problems that cost you jobs and money</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: Wrench,
                  title: "Can't Answer on the Job",
                  desc: "If you're a solo tradesperson or a small team, you don't have dedicated office staff. When you're using both hands to fix something or are with a client, you can't drop everything to answer a new call.",
                  color: "from-orange-500 to-amber-500"
                },
                {
                  icon: Clock,
                  title: "Emergencies and After-Hours",
                  desc: "Many trades (plumbing, electrical) have emergency calls outside regular hours. If you don't offer 24/7 availability, you might be losing high-value jobs. But you also can't be awake and on-call all night every night.",
                  color: "from-red-500 to-rose-500"
                },
                {
                  icon: Calendar,
                  title: "Managing Appointments and Quotes",
                  desc: "Scheduling jobs, giving basic quotes or info – these often require a follow-up call when you're free, potentially delaying service to the customer. In the time it takes to get back to them, they might have called someone else.",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  icon: MessageSquare,
                  title: "Filtering Inquiries",
                  desc: "Not every call is a real job – some are solicitation or minor questions. As a busy tradie, time spent on the phone screening calls or answering simple queries is time lost actually working billable hours.",
                  color: "from-purple-500 to-violet-500"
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">How Callacy Helps Tradies Thrive</h2>
              <p className="text-lg text-muted-foreground">Your AI-powered virtual receptionist that never takes a break</p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  icon: Phone,
                  title: "Always-On Answering Service",
                  desc: "Callacy's AI phone agent answers calls instantly on your behalf, using a friendly greeting that represents your business. For example, \"Thanks for calling Speedy Plumbing Services. How can we help you today?\". This happens whether you're on another call, on a job, or it's 11 PM. Customers hear a responsive \"person\" instead of endless rings or voicemail, immediately increasing their confidence.",
                  color: "from-orange-500 to-amber-500"
                },
                {
                  icon: AlertTriangle,
                  title: "Emergency Call Handling",
                  desc: "If someone calls with an emergency (\"My basement is flooding!\"), the AI can recognize urgency through keywords or tone and trigger an alert. Callacy can be configured to escalate emergency calls – by pinging you on your mobile or connecting the call to you. If you truly can't respond, the AI can at least assure the customer help is on the way or gather details and schedule the earliest possible visit.",
                  color: "from-red-500 to-rose-500"
                },
                {
                  icon: Calendar,
                  title: "Job Booking & Scheduling",
                  desc: "Callacy can access your calendar to schedule appointments. Let's say a client calls for an AC maintenance job. The AI can say, \"We can book a service visit for you. I see an opening tomorrow at 3 PM or Friday at 10 AM. Which works best?\" Upon the caller's choice, the AI confirms the booking and captures their address and contact info. When you're done with your current work, you simply see that you have a new job booked – no phone tag required.",
                  color: "from-blue-500 to-cyan-500"
                },
                {
                  icon: DollarSign,
                  title: "Answering FAQs and Providing Estimates",
                  desc: "Many callers have similar questions: \"How much do you charge to unclog a drain?\" or \"Do you offer free quotes?\" Callacy's AI can be pre-loaded with answers to common questions and even provide rough estimates. For example, it might respond, \"For a standard drain unclogging, our starting price is $X, but final quotes are provided on-site.\"",
                  color: "from-green-500 to-emerald-500"
                },
                {
                  icon: Globe,
                  title: "Multi-Lingual Support",
                  desc: "If you operate in an area with diverse languages, Callacy can greet and converse in over 40+ languages. A customer might speak Spanish; the AI can automatically respond in kind, making your service accessible to a broader client base without needing bilingual staff.",
                  color: "from-purple-500 to-violet-500"
                },
                {
                  icon: Bell,
                  title: "Client Updates & Notifications",
                  desc: "Callacy can also proactively call or text customers to update them – reminding a client of tomorrow's appointment, or even calling a list of past customers to offer seasonal maintenance. This kind of follow-up usually doesn't happen when you're busy, but the AI can handle it and generate repeat business for you.",
                  color: "from-amber-500 to-yellow-500"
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">Use Case: The Busy Electrician</h2>
              <div className="p-8 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 rounded-2xl border border-orange-200 dark:border-orange-800">
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                  Tom is an electrician working on a wiring installation. He typically misses several calls a day. After setting up Callacy, an incoming call from a new customer is now answered by the AI: "Hello, you've reached Lightning Electric. How can I assist?"
                </p>
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                  The customer says their power is out in part of their house. The AI collects their address and details of the issue. It then says, "I'm checking our electrician's schedule... we can send someone out today by 4 PM. Shall I book that?" The customer agrees.
                </p>
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-4">
                  Tom gets a notification on his phone about the 4 PM job, with the address and issue. He didn't have to stop his current work to secure this new job.
                </p>
                <p className="text-lg font-medium text-orange-700 dark:text-orange-300">
                  Result: Tom served two clients in the time he used to serve one, doubling productivity, with Callacy handling the coordination seamlessly.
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
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">Benefits for Tradies</h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Time = Money", desc: "By capturing every call and automating customer intake, Callacy ensures you're not losing revenue because you were under a sink or on a ladder." },
                { title: "Professional Image", desc: "Clients get immediate service and clear information, which sets you apart from competitors who might let calls go to voicemail or sound disorganized." },
                { title: "Reduced No-Shows", desc: "By booking jobs and sending reminders automatically, Callacy reduces no-shows and keeps your schedule full." }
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
              It's like having a diligent office assistant for a fraction of the cost.
            </p>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-orange-500 to-amber-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              You work hard on every job – let Callacy work hard on the phone for you
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Start a free trial or schedule a demo of Callacy's AI phone agent for your trade business today. Never miss another call, and watch your bookings (and your reputation) grow as a result.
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
