import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Languages, MessageCircle, Repeat, Database,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown,
  Key,
  Home,
  Building2,
  Mic,
  Phone,
  Bot,
  MessageSquareText,
  PhoneCall,
  PhoneForwarded,
  PhoneOutgoing,
} from "lucide-react";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import PublicFooter from "@/components/layout/public-footer";
import ProcessSteps from "@/components/Solution/ProcessSteps";
import IndustryCards from "@/components/Solution/IndustryCards";
import { fadeInUp, staggerContainer } from "@/components/landing/animations";

/* ─── Pain Point Card ─── */
function PainCard({ title, description, color, delay }: { title: string; description: string; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="group p-8 rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm hover:shadow-lg transition-all"
    >
      <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-6`}>
        <span className="text-2xl font-black text-white">✕</span>
      </div>
      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm">{description}</p>
    </motion.div>
  );
}

/* ─── Feature Card ─── */
function FeatureCard({ title, description, icon: Icon, gradient, delay }: { title: string; description: string; icon: any; gradient: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="p-8 rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm hover:shadow-lg transition-all group"
    >
      <div className={`h-12 w-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
        <Icon size={22} className="text-white" />
      </div>
      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}

/* ─── FAQ Item ─── */
function FAQItem({ question, answer, isOpen, onToggle }: { question: string; answer: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-white dark:bg-black overflow-hidden shadow-sm">
      <button
        onClick={onToggle}
        className="w-full p-6 text-left flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
      >
        <span className="font-bold text-foreground">{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0 ml-4">
          <ChevronDown className="text-primary" size={20} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Main Page ─── */
export default function AIMultilingualSupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Multilingual AI Phone Answering for Businesses | Callacy",
    description: "Serve customers in their own language. Callacy's AI handles calls and chats in multiple languages so you never lose a customer due to a language barrier.",
    canonical: "https://callacy.com/solutions/multilingual-ai-support",
  });

  const painPoints = [
    {
      title: "Callers Who Hang Up Mid-Sentence",
      description: "When someone struggles to explain what they need and senses nobody on the line understands them, they don't wait to be transferred. They hang up and try the next business on their list, and you never even know the lead existed.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "Bilingual Staff Is Hard to Find and Harder to Keep",
      description: "Hiring someone fluent in the languages your customers actually speak shrinks your hiring pool and usually means paying a premium. If that person is out sick or leaves, you're back to square one.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      title: "Inconsistent Service From Language to Language",
      description: "English-speaking callers might get a smooth, on-brand experience while everyone else gets passed around, placed on hold, or handed off to a translation app. Customers notice the difference, even if they're too polite to say so.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
    {
      title: "Every Caller You Can't Understand Is a Lead Lost",
      description: "Most businesses don't realize how much revenue slips away in translation. It rarely shows up as a complaint; it just shows up as a missed booking and a call to your competitor instead.",
      color: "bg-gradient-to-br from-blue-500 to-cyan-600",
    },
  ];

  const steps = [
    { num: "01", title: "Call or Message Comes In", desc: "Whether it's a phone call, a text, or a web chat, the conversation starts the second a customer reaches out, on whatever channel they already prefer.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Language Is Detected Instantly", desc: "There's no button to press or option to select. Callacy recognizes the caller's language within the first few words and responds in that language right away.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "The Conversation Happens Naturally", desc: "Questions get answered, appointments get booked, and details get collected in a back-and-forth that feels like talking to someone who speaks the caller's language fluently, not a script being read aloud.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Everything Lands in Your CRM, Translated", desc: "No matter what language the conversation happened in, you get a clear, accurate summary in the language you work in. Nothing gets lost on your end, either.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Real-Time Language Detection", description: "No IVR menus, no manual selection. Callacy identifies the caller's language from the first thing they say and switches automatically every time.", icon: Languages, gradient: "from-rose-500 to-pink-600" },
    { title: "Natural Voices, Not Translated Scripts", description: "Each language is handled with its own natural phrasing and tone, not a stiff, literal translation that sounds like it came out of a dictionary.", icon: Mic, gradient: "from-violet-500 to-purple-600" },
    { title: "Mid-Conversation Language Switching", description: "If a caller starts in one language and slips into another, or a second person joins the call speaking a different language, Callacy follows along without losing the thread.", icon: Repeat, gradient: "from-blue-500 to-indigo-600" },
    { title: "One Dashboard, Every Language", description: "Call recordings, transcripts, and summaries are translated and organized in one place, so reviewing a conversation that happened in Mandarin takes the same five seconds as one in English.", icon: Database, gradient: "from-emerald-500 to-teal-600" },
    { title: "Built to Communicate, Not Just Translate", description: "There's a real difference between an AI that translates word-for-word and one that actually understands what's being asked. Callacy is built for the second kind.", icon: MessageCircle, gradient: "from-amber-500 to-orange-600" },
    { title: "Translated CRM Sync", description: "No matter what language the conversation happened in, a clear, accurate summary lands in your CRM in the language you work in.", icon: Database, gradient: "from-cyan-500 to-blue-600" },
    { title: "Dozens of Languages Covered", description: "From Spanish and Mandarin to Arabic, Vietnamese, Tagalog, and Portuguese, with new languages added regularly as your customer base grows.", icon: CheckCircle, gradient: "from-fuchsia-500 to-pink-600" },
    { title: "A Real Support Team", description: "When something needs a human touch, you're talking to a real person who actually knows your account.", icon: PhoneCall, gradient: "from-slate-500 to-slate-700" },
  ];

  const useCases = [
  {
    title: "Locksmith",
    description:
      "Lockouts don't wait for someone to find the right interpreter. When a stressed caller can't explain their address or what kind of lock they're standing in front of, Callacy is already having that conversation in their language, then sending your nearest tech everything they need before they even arrive.",
    gradient: "from-rose-500 to-pink-600",
    icon: Key,
    slug: "/industries/locksmith",
  },
  {
    title: "Real Estate",
    description:
      "Buyers and renters reach out about a listing without first checking which language your office answers in. Callacy fields inquiries, answers questions about the property, and books a showing in whatever language the caller is comfortable using, so a strong lead never goes cold because no one is available to translate.",
    gradient: "from-blue-500 to-indigo-600",
    icon: Building2,
    slug: "/industries/real-estate",
  },
  {
    title: "Roofing",
    description:
      "After a storm, the phone doesn't stop ringing, and not every homeowner calling about a leak speaks English as a first language. Callacy walks them through the basics, gathers what your crew needs to know, and gets the job on the schedule, no matter what language the call came in.",
    gradient: "from-emerald-500 to-teal-600",
    icon: Home,
    slug: "/industries/roofing",
  },
];

  const comparisonRows = [
    { feature: "Response Time", ai: "Instant, first ring", human: "Often delayed while the right staff member is found" },
    { feature: "Languages Covered", ai: "Dozens, simultaneously", human: "Limited to whoever you've hired" },
    { feature: "Operational Cost", ai: "Flat, predictable", human: "Premium pay for multilingual hires" },
    { feature: "Availability", ai: "24/7/365", human: "Limited to shifts and schedules" },
    { feature: "Consistency", ai: "Same quality in every language", human: "Varies by individual fluency" },
    { feature: "CRM Sync", ai: "Automatic and translated", human: "Manual entry, prone to delays" },
  ];

  const faqs = [
    { question: "How many languages can Callacy actually handle?", answer: "Dozens, including Spanish, Mandarin, Arabic, Vietnamese, Tagalog, Portuguese, and more, with new languages added regularly. If you have a specific language your customers need, ask your onboarding team, and they'll confirm it's covered." },
    { question: "Will my customers know they're talking to an AI?", answer: "The voices are natural and conversational in every language, not robotic. Most callers don't clock that they're speaking with an AI at all. What they notice is that someone answered immediately and understood them the first time." },
    { question: "Can it switch languages in the middle of a call?", answer: "Yes. If a caller changes languages partway through, or a second person joins the conversation speaking a different language, Callacy adapts without asking the caller to repeat themselves." },
    { question: "Does supporting more languages make it less accurate?", answer: "No. Each language is handled with its own training and voice model, so adding Spanish or Vietnamese doesn't dilute its ability to understand English, or vice versa." },
    { question: "Can it still transfer the call to a real person if needed?", answer: "Absolutely. If a caller needs a human, Callacy hands off the call along with a full summary of what was discussed, in whatever language your team works in." },
  ];

  const integrations = ["HubSpot", "Salesforce", "Zapier", "GoHighLevel", "Calendly", "Segment"];

  return (
    <>

      <div className="min-h-screen bg-background text-foreground">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <PublicHeader />

        <main className="relative pt-20">
          {/* Breadcrumb */}
          <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <ol className="flex items-center space-x-2 text-xs font-medium text-muted-foreground uppercase tracking-widest">
              <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
              <ChevronRight size={12} />
              <li><a href="/solutions" className="hover:text-foreground transition-colors">Solutions</a></li>
              <ChevronRight size={12} />
              <li className="text-foreground">Multilingual AI Support</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Phone size={14} />
                  AI Voice Solution
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                  Never Let a Language Barrier Cost You a{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Customer
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Your customers don't all speak the same language, but they expect the same level of service every time they reach out. Callacy's AI answers calls and messages in the caller's own language the moment they start talking, so nobody gets put on hold while you scramble to find someone who can help them.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> 24/7 Availability</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> CRM Integrations</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> No Setup Fee</div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ─── PAIN POINTS ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm font-medium mb-4">
                  The Problem
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Every Caller Who Can't Be Understood Is a{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Lead You Never Get to Convert
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Most businesses don't realize how much revenue slips away in translation. It rarely shows up as a complaint; it just shows up as a missed booking and a call to your competitor instead.</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {painPoints.map((p, i) => (
                  <PainCard key={i} title={p.title} description={p.description} color={p.color} delay={i * 0.1} />
                ))}
              </div>
            </div>
          </section>

          {/* ─── HOW IT WORKS ─── */}
          <section className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-24">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4">
                  How It Works
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Multilingual Conversations,{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Handled Automatically
                  </span>
                </h2>
                <p className="text-muted-foreground">No language menus. No "press 2 for Spanish." The AI figures out what's needed and gets to work.</p>
              </div>
              <ProcessSteps steps={steps}/>
            </div>
          </section>

          {/* ─── FEATURES ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400 text-sm font-medium mb-4">
                  Features
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Built to Communicate,{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Not Just Translate
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">There's a real difference between an AI that translates word-for-word and one that actually understands what's being asked. Callacy is built for the second kind.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((f, i) => (
                  <FeatureCard key={i} title={f.title} description={f.description} icon={f.icon} gradient={f.gradient} delay={i * 0.1} />
                ))}
              </div>
            </div>
          </section>

          {/* ─── USE CASES ─── */}
          <section className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-20">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
                  Use Cases
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Built for the Industries Where{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Every Caller Counts
                  </span>
                </h2>
                <p className="text-muted-foreground">A missed call doesn't just cost a sale. In these industries, it can cost a job that someone urgently needed done.</p>
              </div>
             <IndustryCards
  items={useCases}
  fadeInUp={fadeInUp}
  staggerContainer={staggerContainer}
/>
            </div>
          </section>

          {/* ─── COMPARISON ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-sm font-medium mb-4">
                  Comparison
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Callacy Multilingual AI vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Bilingual Human Staff
                  </span>
                </h2>
                <p className="text-muted-foreground">The practical difference between an AI that covers every language and a team limited to who you've hired.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Callacy Multilingual AI</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Bilingual Human Staff</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                      {comparisonRows.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                          <td className="p-6 text-foreground font-medium">{row.feature}</td>
                          <td className="p-6 text-foreground font-semibold">
                            <span className="flex items-center gap-2">
                              <CheckCircle className="text-emerald-500 flex-shrink-0" size={16} />
                              {row.ai}
                            </span>
                          </td>
                          <td className="p-6 text-muted-foreground">{row.human}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* ─── INTEGRATIONS ─── */}
          <section className="py-20 px-4 sm:px-6 lg:px-8 border-y border-border/50">
            <div className="mx-auto max-w-7xl text-center">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4">Works With the Tools Your Team Already Relies On</p>
              <p className="text-muted-foreground mb-10">Connect directly with the platforms your team already relies on.</p>
              <div className="flex flex-wrap justify-center gap-10 md:gap-16 opacity-50 hover:opacity-80 transition-opacity">
                {integrations.map((brand) => (
                  <div key={brand} className="text-xl font-black text-foreground italic">{brand}</div>
                ))}
              </div>
            </div>
          </section>

          {/* ─── RESULTS ─── */}
          <section className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
                  Results
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Real Numbers From Businesses{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Going Multilingual
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">These are the kinds of numbers businesses see after letting AI handle every language.</p>
              </div>
              <div className="grid sm:grid-cols-4 gap-6">
                {[
                  { stat: "99.9%", label: "Call Answer Rate", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "<1s", label: "Average Response Time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "40+", label: "Languages Recognized Automatically", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "3x", label: "Higher Conversion From Non-English-Speaking Callers", color: "text-emerald-500", bg: "bg-emerald-500/10" },
                ].map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={`p-8 rounded-3xl border border-border/60 ${s.bg} text-center`}
                  >
                    <div className={`text-4xl font-black mb-2 ${s.color}`}>{s.stat}</div>
                    <div className="text-sm font-medium text-muted-foreground">{s.label}</div>
                  </motion.div>
                ))}
              </div>
              <p className="text-center text-sm text-muted-foreground mt-12">
                Trusted by thousands of growing businesses, from legal practices to retailers to trade services.
              </p>
            </div>
          </section>

          {/* ─── FAQ ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-600 dark:text-fuchsia-400 text-sm font-medium mb-4">
                  FAQ
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Frequently Asked{" "}
                  <span className="bg-gradient-to-r from-fuchsia-500 to-pink-600 bg-clip-text text-transparent">
                    Questions
                  </span>
                </h2>
              </div>
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <FAQItem
                    key={i}
                    question={faq.question}
                    answer={faq.answer}
                    isOpen={openFaq === i}
                    onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ─── INTERNAL LINKS ─── */}
          <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {[
    {
      title: "AI Customer Support",
      href: "/solutions/ai-customer-support",
      color: "from-rose-500 to-pink-600",
      icon: Bot,
    },
    {
      title: "AI Workflow Automation",
      href: "/solutions/ai-workflow-automation",
      color: "from-violet-500 to-purple-600",
      icon: PhoneOutgoing,
    },
    {
      title: "AI Text Messaging",
      href: "/solutions/ai-text-messaging",
      color: "from-blue-500 to-cyan-600",
      icon: MessageSquareText,
    },
    {
      title: "Live Call Transfers",
      href: "/solutions/live-call-transfers",
      color: "from-emerald-500 to-teal-600",
      icon: PhoneForwarded,
    },
  ].map((link, i) => {
    const Icon = link.icon;

    return (
      <a
        key={i}
        href={link.href}
        className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 p-5 shadow-sm hover:shadow-md hover:scale-[1.02] hover:-translate-y-0.5 transition-all duration-300"
      >
        <div
          className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${link.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        />

        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
        />

        <div className="relative flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${link.color} shadow-lg`}
            >
              <Icon className="w-5 h-5 text-white" />
            </div>

            <span className="font-semibold text-slate-900 dark:text-white leading-snug">
              {link.title}
            </span>
          </div>

          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
        </div>
      </a>
    );
  })}
</div>
          </section>

          {/* ─── FINAL CTA ─── */}
          <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-rose-600 via-primary to-orange-500 px-6 py-24 text-center sm:px-12 sm:py-32">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "40px 40px" }} />
              <div className="relative z-10 mx-auto max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">
                  Stop Losing Customers to a Language Barrier
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join the businesses using Callacy to answer every call, in every language, without ever putting a customer on hold to find someone who can help them.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Start Free Trial
                  </a>
                </div>
              </div>
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            </div>
          </section>
        </main>

        <PublicFooter />
      </div>
    </>
  );
}