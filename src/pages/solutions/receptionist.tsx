import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, Calendar, Clock, PhoneForwarded,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown, Phone, ShieldCheck, Zap,
  BarChart3, Users, Headphones, Star,
  Home,
  Car,
  Wrench,
} from "lucide-react";
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import PublicHeader from "@/components/layout/public-header";
import { useSEO } from "@/lib/seo";
import PublicFooter from "@/components/layout/public-footer";
import { useParams } from "wouter";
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
export default function CustomerCRMPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { slug } = useParams();
  useSEO({
    title: `AI Receptionist for Australian Businesses | Answer Every Call | Callacy`,
    description: "Callacy gives your business a smart AI Receptionist that answers calls instantly, books appointments, and captures leads 24/7. No missed calls, no missed revenue.",
    canonical: `https://callacy.com/au/solutions/customer-crm`,
  });

  const painPoints = [
    { title: "Calls That Go to Voicemail", description: "A caller who hits voicemail rarely leaves a message. They hang up and try someone else. An AI Receptionist picks up every single time, so that choice is never made for you.", color: "bg-gradient-to-br from-rose-500 to-pink-600" },
    { title: "Leads Lost After Hours", description: "Your competitors are not closing at 5 PM, and neither are your potential customers. Without round-the-clock coverage, every evening and weekend call is revenue you will never see.", color: "bg-gradient-to-br from-violet-500 to-purple-600" },
    { title: "A Front Desk Stretched Too Far", description: "Receptionists are great people doing a hard job. But when call volume spikes, things get missed. An AI Receptionist handles overflow so your team can do their best work.", color: "bg-gradient-to-br from-orange-500 to-amber-600" },
  ];

  const steps = [
    { num: "01", title: "Picks Up Instantly", desc: "The moment a call comes in, your AI Receptionist answers. No hold music, no rings going to waste, no caller left waiting.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Understands What the Caller Needs", desc: "It listens carefully, asks the right follow-up questions, and determines whether the caller wants to book, get information, or speak to someone on your team.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Takes the Right Action", desc: "It books the appointment, answers the question, or transfers the caller to the right person. Every outcome is handled cleanly, without any back-and-forth.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Logs Everything Automatically", desc: "Call notes, lead details, and booking confirmations go straight to your CRM the moment the call ends. Nothing falls through the cracks.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "A Voice That Sounds Like a Person", description: "Callacy does not sound like a phone tree. The voice is natural, warm, and professional, so callers stay on the line and get what they called for.", icon: Mic2, gradient: "from-rose-500 to-pink-600" },
    { title: "Books Appointments Without You", description: "Callacy connects directly with Calendly, HubSpot, and other scheduling platforms. Appointments are confirmed during the call, with no back-and-forth required on your end.", icon: Calendar, gradient: "from-violet-500 to-purple-600" },
    { title: "On Call Every Hour of Every Day", description: "No shift changes, no public holidays, no sick days. Your AI Receptionist is available around the clock and handles as many calls as come in at the same time.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Hands Off to a Human When It Matters", description: "When a caller needs a real person, Callacy transfers them to a live agent with the full call context already shared. The handoff is clean, and the caller never has to repeat themselves.", icon: PhoneForwarded, gradient: "from-emerald-500 to-teal-600" },
  ];

  const useCases = [
    {
      title: "Real Estate",
      slug: "/au/industries/real-estate",
      description:
        "A buyer calling about a listing on a Saturday evening does not want to leave a voicemail. Callacy answers, qualifies the inquiry, and locks in an inspection time while the interest is still hot. Your agents wake up to a full calendar instead of a list of missed calls.",
      gradient: "from-rose-500 to-pink-600",
      icon: Home,
    },
    {
      title: "Tradies",
      slug: "/au/industries/tradies",
      description:
        "You are on a roof or under a sink when the next job calls. Callacy takes down the details, gets the caller's contact information, and schedules the callback for when you are free. No job slips because you were already on one.",
      gradient: "from-blue-500 to-indigo-600",
      icon: Wrench,
    },
    {
      title: "Automotive",
      slug: "/au/industries/automotive",
      description:
        "A busy service desk cannot always break away to take a booking call. Callacy manages service inquiries, confirms available times, and keeps your workshop booked out so your team can stay focused on the cars in front of them.",
      gradient: "from-emerald-500 to-teal-600",
      icon: Car,
    },
  ];

  const comparisonRows = [
    { feature: "Response Time", ai: "Instant, answers on the first ring", human: "20 to 45 seconds on average" },
    { feature: "Cost Per Call", ai: "$0.50 per call", human: "$15 to $25 per hour" },
    { feature: "Availability", ai: "24 hours, 7 days, 365 days a year", human: "Standard business hours only" },
    { feature: "Simultaneous Calls", ai: "1,000+ handled at once", human: "One call at a time" },
    { feature: "Brand Consistency", ai: "Consistent on every single call", human: "Varies depending on the day" },
    { feature: "CRM Sync", ai: "Automatic and real time", human: "Manual entry, often delayed" },
  ];

  const faqs = [
    { question: "What does an AI Receptionist actually do on a call?", answer: "It greets the caller, determines why they are calling, and takes the appropriate action based on your setup. That could mean booking an appointment, answering a common question, collecting contact details, or transferring the call to someone on your team. It works the way a great receptionist would, just available every hour without any gaps." },
    { question: "What does this cost compared to hiring someone full-time?", answer: "Callacy starts at A$0.35 per call. A full-time receptionist role in Australia costs upward of A$55,000 per year, including salary, super, leave, and onboarding. Most businesses that switch to Callacy cut their front-desk costs by more than 70% in the first month." },
    { question: "We are a small operation. Does this still make sense for us?", answer: "It makes even more sense. Smaller teams feel every missed call more than large ones do. If your business runs on inbound inquiries and you cannot always be by the phone, an AI Receptionist fills that gap without you needing to hire someone." },
    { question: "What happens when a caller wants to speak to me specifically?", answer: "Callacy handles that cleanly. It tells the caller you are unavailable, collects the reason for the call, and either transfers them through if you are free or books a callback at a time that suits both sides." },
    { question: "How long before it is actually live and taking calls?", answer: "Most setups are running within minutes. There is nothing complex to configure and no upfront cost to get started." },
  ];

  const integrations = ["HubSpot", "Salesforce", "Zapier", "GoHighLevel", "Calendly", "Segment"];

  return (
    <>
      <div className="min-h-screen bg-background text-foreground">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <PublicHeader />

        <main className="relative pt-20"><div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">
          {/* Breadcrumb */}
          <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <ol className="flex items-center space-x-2 text-xs font-medium text-muted-foreground uppercase tracking-widest">
              <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
              <ChevronRight size={12} />
              <li><a href="/au/solutions" className="hover:text-foreground transition-colors">Solutions</a></li>
              <ChevronRight size={12} />
              <li className="text-foreground">AI Receptionist</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Phone size={14} />
                  Built for Australia
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                  Never Miss a Call with an AI Receptionist{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Built for Australian Businesses
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Your 24/7 AI Receptionist picks up on the first ring, handles every caller with confidence, and keeps your calendar full around the clock, no front-desk hire needed.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Zero Hold Time</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> CRM Ready from Day One</div>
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
                  Unanswered Calls Are Walking Straight{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    to Your Competitors
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Most businesses lose customers not because of bad service, but because nobody picked up the phone.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                {painPoints.map((p, i) => (
                  <PainCard key={i} title={p.title} description={p.description} color={p.color} delay={i * 0.1} />
                ))}
              </div>
            </div>
          </section>

          {/* ─── HOW IT WORKS ─── */}
          <section id="how-it-works" className="py-32 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-24">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4">
                  How It Works
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Your AI Receptionist Handles the Call.{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    You Handle the Work.
                  </span>
                </h2>
                <p className="text-muted-foreground">Four simple steps from incoming call to confirmed booking, all without you being involved.</p>
              </div>
              <ProcessSteps steps={steps} />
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
                  One AI Receptionist.{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Every Feature Your Front Desk Needs.
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Callacy is built to run your inbound calls end-to-end, not just answer them.</p>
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
                  The AI Receptionist That Fits How{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Your Industry Actually Runs
                  </span>
                </h2>
                <p className="text-muted-foreground">Callacy is set up around the specific way calls work in your field, not a generic template built for everyone and suited to no one.</p>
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
                  AI Receptionist vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Traditional Receptionist
                  </span>
                </h2>
                <p className="text-muted-foreground">See exactly what changes when you move from reactive staffing to always-on call automation.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Callacy AI Receptionist</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Human Receptionist</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-10">Plugs Into the Stack You Already Use</p>
              <div className="flex flex-wrap justify-center gap-10 md:gap-16 opacity-50 hover:opacity-80 transition-opacity">
                {integrations.map((brand) => (
                  <div key={brand} className="text-xl font-black text-foreground italic">{brand}</div>
                ))}
              </div>
            </div>
          </section>

          {/* ─── SOCIAL PROOF ─── */}
          <section className="py-24 px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 dark:text-orange-400 text-sm font-medium mb-4">
                  Results
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  What Businesses See When They{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Switch to Callacy
                  </span>
                </h2>
                <p className="text-muted-foreground">These numbers come from real businesses that moved from traditional phone setups to a fully automated AI Receptionist.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { stat: "99.9%", label: "Of calls answered", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "< 1s", label: "Average response time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "42%", label: "More leads captured per month", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "78%", label: "Lower cost compared to receptionist staffing", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
            <div className="mx-auto max-w-7xl">
              <h3 className="text-xl font-bold text-foreground mb-8 text-center">More Ways to Automate Your Calls with Callacy</h3>
              <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">Extend the power of Callacy across your entire customer communication stack.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "AI Outbound Calling", href: "/au/solutions/ai-outbound-calling", color: "text-violet-600" },
                  { title: "AI Lead Qualification", href: "/au/solutions/ai-lead-qualification", color: "text-blue-600" },
                  { title: "AI Call Center", href: "/au/solutions/ai-call-center", color: "text-emerald-600" },
                  { title: "AI Appointment Scheduling", href: "/au/solutions/ai-appointment-scheduling", color: "text-orange-600" },
                ].map((link, i) => (
                  <a
                    key={i}
                    href={link.href}
                    className="p-6 rounded-2xl border border-border/60 bg-white dark:bg-black hover:shadow-md transition-all flex items-center justify-between group"
                  >
                    <span className={`font-bold text-sm ${link.color}`}>{link.title}</span>
                    <ArrowRight className={`${link.color} group-hover:translate-x-1 transition-transform`} size={16} />
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* ─── FINAL CTA ─── */}
          <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-zinc-950 via-black to-zinc-800 px-6 py-24 text-center sm:px-12 sm:py-32">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "40px 40px" }} />
              <div className="relative z-10 mx-auto max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">
                  Every Call Deserves an Answer. Callacy Makes Sure It Gets One.
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Over 1,500 businesses already use their AI Receptionist to capture more leads, book more appointments, and stop losing revenue to missed calls.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Start Free Trial →
                  </a>
                </div>
              </div>
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            </div>
          </section>
       </div> </main>

        <PublicFooter />
      </div>
    </>
  );
}