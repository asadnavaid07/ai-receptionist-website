import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  PenLine, Clock3, ListChecks, RefreshCw,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown,
  Smile,
  Footprints,
  Scissors,
  Mail,
  Phone,
  FileText,
  PhoneCall,
  UserCheck,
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
export default function AIAutomatedEmailPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Automated Email Follow-Ups for Business | Callacy",
    description: "Follow-up emails sent automatically after every call, chat, or inquiry. Keep leads warm and customers informed without lifting a finger.",
    canonical: "https://callacy.com/uk/solutions/automated-email",
  });

  const painPoints = [
    {
      title: "The Reply That Comes Too Late",
      description: "People expect a response within minutes of reaching out. By the time someone sits down to write it, the lead has already booked with whoever answered first.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "Templates Customers Can Spot Instantly",
      description: "A generic mail-merge message feels exactly like what it is. Customers notice, and impersonal follow-up quietly drags down open rates and bookings.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      title: "Your Front Desk Buried in Routine Email",
      description: "Confirmations, reminders, reschedules, invoice notices. Someone has to write all of it, every day. That's hours of admin time that should be going toward customers in the room, not customers in the inbox.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
    {
      title: "Every Slow Reply Is a Lead Walking Away",
      description: "Most businesses still write follow-up emails by hand, hours after the moment that actually mattered, and that delay quietly costs real business.",
      color: "bg-gradient-to-br from-blue-500 to-cyan-600",
    },
  ];

  const steps = [
    { num: "01", title: "The Trigger Happens", desc: "A call ends, an appointment is booked, a form is submitted, or an invoice comes due. Callacy is already listening for the moment that matters.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "AI Drafts the Email", desc: "The system pulls details from the call, the booking, or your CRM and writes a message in your brand's voice, not a one-size-fits-all script.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "It's Sent Instantly", desc: "The email goes out within seconds of the trigger. Prefer a human check first? Set it to hold for approval instead, your call.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Your CRM Updates Itself", desc: "Opens, clicks, replies, and bookings flow straight back into your CRM and dashboard. No one has to log it manually.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Writes Like a Person, Not a Macro", description: "Callacy pulls context from the actual call or interaction, so each email reads like it was written specifically for that customer, because it was.", icon: PenLine, gradient: "from-rose-500 to-pink-600" },
    { title: "Smart Send-Time Timing", description: "The AI learns when your audience actually opens and acts on email, and times sends to match instead of firing everything the moment a trigger fires.", icon: Clock3, gradient: "from-violet-500 to-purple-600" },
    { title: "Triggers for Every Moment That Matters", description: "Booking confirmations, appointment reminders, invoice notices, review requests, and re-engagement nudges all fire automatically, exactly when they should.", icon: ListChecks, gradient: "from-blue-500 to-indigo-600" },
    { title: "Two-Way CRM Sync", description: "Every send, open, and reply updates your CRM in real time, so your team always has the full picture without touching a spreadsheet.", icon: RefreshCw, gradient: "from-emerald-500 to-teal-600" },
];

  const useCases = [
  {
    title: "Dental Practices",
    description:
      "Appointment confirmations, reminder sequences, and recall emails go out automatically, while post-treatment care instructions land in the patient's inbox before they've even left the parking lot.",
    gradient: "from-rose-500 to-pink-600",
    icon: Smile,
    slug: "/industries/dental",
  },
  {
    title: "Podiatry Clinics",
    description:
      "Ongoing treatment plans mean a lot of touchpoints. Callacy handles appointment reminders, post-procedure care emails, and billing follow-ups automatically, reducing no-shows and missed payments.",
    gradient: "from-blue-500 to-indigo-600",
    icon: Footprints,
    slug: "/industries/podiatrist",
  },
  {
    title: "Salons & Spas",
    description:
      "From booking confirmations to rebooking nudges after a service, Callacy keeps clients engaged with personalized emails timed around their visit, not generic blasts to the whole list.",
    gradient: "from-emerald-500 to-teal-600",
    icon: Scissors,
    slug: "/industries/salon-and-spa",
  },
];

  const comparisonRows = [
    { feature: "Send Time", ai: "Within seconds of the trigger", human: "Hours, sometimes days" },
    { feature: "Cost per Email", ai: "Fractions of a cent", human: "Staff time at hourly wage" },
    { feature: "Availability", ai: "24/7/365", human: "Business hours only" },
    { feature: "Volume", ai: "Unlimited simultaneous sends", human: "One at a time" },
    { feature: "Personalization", ai: "Context-aware on every send", human: "Consistent only with real effort" },
    { feature: "CRM Sync", ai: "Automatic, real-time", human: "Manual entry, prone to gaps" },
  ];

  const faqs = [
    { question: "What is automated email follow-up?", answer: "It's an AI-driven system that writes and sends emails the moment a trigger occurs, such as a call, a booking, or an invoice due date, without anyone having to manually draft a message. It uses real context from the interaction so the email doesn't read like a template." },
    { question: "How quickly are the emails actually sent?", answer: "Most go out within seconds of the trigger event. You can also set a short delay or require manual approval if you'd rather have a team member glance at it first." },
    { question: "Can someone on my team review emails before they go out?", answer: "Yes. You can run fully automatic, or set specific email types to hold for approval, which is useful for anything sensitive, like billing disputes or complaint responses." },
    { question: "Does this work with the CRM and email tool I already use?", answer: "Callacy connects with HubSpot, Salesforce, Zapier, GoHighLevel, Calendly, and Segment, among others. If you use a different platform, our team can usually still connect it." },
    { question: "Will the emails sound robotic or obviously automated?", answer: "No. The AI writes in the context of the interaction and matches your brand's tone, so most customers can't tell the email wasn't written by a person." },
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

        <main className="relative pt-20"><div className="min-h-screen bg-white dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed text-black dark:text-white">
          {/* Breadcrumb */}
          <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <ol className="flex items-center space-x-2 text-xs font-medium text-muted-foreground uppercase tracking-widest">
              <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
              <ChevronRight size={12} />
              <li><a href="/solutions" className="hover:text-foreground transition-colors">Solutions</a></li>
              <ChevronRight size={12} />
              <li className="text-foreground">Automated Email</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Phone size={14} />
                  AI Email Solution
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                  Automated Email That Replies the Moment a{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Lead Reaches Out
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Whether it's a missed call, a new booking, or a question from your website, Callacy's AI drafts and sends the right email automatically, in seconds, not hours. No copy-paste templates, no chasing leads the next morning, no inbox backlog.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Sent Within Seconds</div>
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
                  Every Slow Reply Is a{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Lead Walking Away
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Most businesses still write follow-up emails by hand, hours after the moment that actually mattered. Here's what that delay quietly costs.</p>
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
                  From Conversation to{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Inbox, Automatically
                  </span>
                </h2>
                <p className="text-muted-foreground">Every email Callacy sends starts with real context, not a blank template. Here's what happens behind the scenes.</p>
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
                  Everything Email Automation Should Have{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Had From the Start
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Built to handle the volume of automation without sounding like automation.</p>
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
                    Every Email Is a Touchpoint
                  </span>
                </h2>
                <p className="text-muted-foreground">Callacy adapts tone, timing, and content to match how your industry actually communicates with patients and clients.</p>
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
                  Automated Email vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Manual Follow-Up
                  </span>
                </h2>
                <p className="text-muted-foreground">See the real difference between an always-on AI email system and writing every message by hand.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Callacy Automated Email</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Manual Follow-Up</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4">Plug Directly Into the Tools You Already Use</p>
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
                  Real Inboxes.{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Real Response Numbers.
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Businesses using Callacy's automated email aren't just sending faster. They're getting replies, bookings, and payments faster too.</p>
              </div>
              <div className="grid sm:grid-cols-4 gap-6">
                {[
                  { stat: "68%", label: "Average Open Rate", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "<10s", label: "Average Time to Send", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "42%", label: "Increase in Confirmed Bookings", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "35%", label: "Reduction in No-Shows", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
      title: "Automated Invoicing",
      href: "/solutions/automated-invoicing",
      color: "from-rose-500 to-pink-600",
      icon: FileText,
    },
    {
      title: "Call Transcripts",
      href: "/solutions/call-transcripts",
      color: "from-violet-500 to-purple-600",
      icon: ListChecks,
    },
    {
      title: "AI Lead Qualification",
      href: "/solutions/ai-lead-qualification",
      color: "from-blue-500 to-cyan-600",
      icon: UserCheck,
    },
    {
      title: "Train Your Agent",
      href: "/solutions/train-your-agent",
      color: "from-emerald-500 to-teal-600",
      icon: PhoneCall,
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
            <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-zinc-950 via-black to-zinc-800 px-6 py-24 text-center sm:px-12 sm:py-32">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "40px 40px" }} />
              <div className="relative z-10 mx-auto max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">
                  Start Sending Automated Email That Actually Gets Replies
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join the businesses using Callacy to follow up on every call, every booking, and every inquiry, automatically, in seconds, without losing the personal touch.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Start Your Free Trial
                  </a>
                </div>
              </div>
              <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            </div>
          </section>
        </div></main>

        <PublicFooter />
      </div>
    </>
  );
}