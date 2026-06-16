import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, Calendar, Clock, PhoneForwarded,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown, Phone, ShieldCheck, Zap,
  BarChart3, Users, Headphones, Star,
  CircleDot,
  Droplets,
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
export default function JobsManagerPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { slug } = useParams();
  useSEO({
    title: `AI Jobs Manager for Australian Service Businesses | Callacy`,
    description: "Every job tracked from first inquiry to completion. Automated updates, zero manual follow-up. Built for Australian trade and service businesses.",
    canonical: `https://callacy.com/au/solutions/jobs-manager`,
  });

  const painPoints = [
    { title: "Unanswered Calls During Busy Hours", description: "Customers call when you are flat out, and no one is free to pick up.", color: "bg-gradient-to-br from-rose-500 to-pink-600" },
    { title: "After-Hours Inquiries Going to Voicemail", description: "Half your leads come in outside business hours and never get followed up.", color: "bg-gradient-to-br from-violet-500 to-purple-600" },
    { title: "Staff Pulled Off Real Work to Answer Phones", description: "Your best people are distracted by call handling instead of doing the actual job.", color: "bg-gradient-to-br from-orange-500 to-amber-600" },
    { title: "Inconsistent Customer Experience", description: "Every person who picks up sounds different and gives a different answer.", color: "bg-gradient-to-br from-blue-500 to-indigo-600" },
  ];

  const steps = [
    { num: "01", title: "Call Answered Instantly", desc: "Every inbound call is answered within the first ring. No waiting, no hold music, no missed connection. The caller hears a natural, professional voice that represents your business from the very first second.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Real Conversation, Real Qualification", desc: "Callacy does not just take a message. It holds a two-way conversation with the caller, asks the right questions, and figures out exactly what they need, whether that is a tyre fitting, a full car service, or a premium wash and detail package.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Job Booked or Lead Captured", desc: "Once the details are collected, Callacy either books the appointment straight into your calendar or saves the lead with full notes so your team can follow up. Nothing falls through the cracks.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Everything Synced in Real Time", desc: "Every call, every booking, and every lead detail is pushed to your CRM the moment the call ends. Your team always knows what is happening without having to chase anyone for notes.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Sounds Like a Real Person", description: "Callacy uses a natural voice that does not sound scripted or robotic. Callers often have no idea they are speaking with an AI. What they do notice is that someone picked up, listened properly, and helped them straight away.", icon: Mic2, gradient: "from-rose-500 to-pink-600" },
    { title: "Books Jobs While You Work", description: "Whether your team is under a car, running a wash bay, or fitting tyres, Callacy is handling the phones. It checks your availability in real time and locks in bookings that slot straight into your schedule.", icon: Calendar, gradient: "from-violet-500 to-purple-600" },
    { title: "Available Every Hour of Every Day", description: "Public holidays, early mornings, late nights, weekends. Callacy is on every single time the phone rings. That means leads you were previously losing at 7pm on a Sunday are now being captured and booked.", icon: Clock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Transfers Calls When It Counts", description: "When a caller has a question that requires a real person, Callacy instantly routes the call and gives your team the full context of the conversation, so nothing has to be repeated.", icon: PhoneForwarded, gradient: "from-emerald-500 to-teal-600" },
  ];

  const useCases = [
    {
      title: "Tyre Shops",
      slug: "/au/industries/tire-shop-owner",
      description:
        "Tyre shops run on volume. When customers need new rubber, they call the first number that answers. Callacy ensures that the number is yours. It handles fitment inquiries, checks your booking slots, and locks in the appointment before the customer even thinks about calling a competitor. Busy Saturdays, long weekends and peak hours are no longer a problem.",
      gradient: "from-rose-500 to-pink-600",
      icon: CircleDot,
    },
    {
      title: "Car Wash Businesses",
      slug: "/au/industries/car-wash",
      description:
        "Car wash bookings are impulse decisions. Customers call to check availability, ask about packages, and ask about the price. If nobody answers, they move on in under a minute. Callacy captures those moments by answering immediately, explaining your packages clearly, and booking the customer in right then. You stop losing customers to silence.",
      gradient: "from-blue-500 to-indigo-600",
      icon: Droplets,
    },
    {
      title: "Mechanic Shops",
      slug: "/au/industries/mechanic-shop",
      description:
        "Mechanics cannot stop mid-job to take a call. But customers who cannot get through just call the next workshop on the list. With Callacy acting as your Jobs Manager Australia backup, every call is picked up, every service inquiry is handled properly, and every booking opportunity is taken. Your workshop stays full without your team being pulled away from the pit.",
      gradient: "from-emerald-500 to-teal-600",
      icon: Wrench,
    },
  ];

  const comparisonRows = [
    { feature: "Call Response", ai: "Picks up within 1 ring", human: "23 to 45 seconds average" },
    { feature: "Running Cost", ai: "$0.10 per call", human: "$15 to $25 per hour" },
    { feature: "Hours of Operation", ai: "24 hours, 7 days", human: "Business hours only" },
    { feature: "Simultaneous Calls", ai: "Handles 1,000 at once", human: "One call at a time" },
    { feature: "Brand Voice", ai: "Same every single time", human: "Changes person to person" },
    { feature: "CRM Updates", ai: "Instant and automatic", human: "Manual, often delayed" },
  ];

  const faqs = [
    { question: "What does a Jobs Manager service actually do for my business?", answer: "A Jobs Manager service handles all your inbound phone inquiries so you never miss a lead. Callacy does this automatically, qualifying callers, booking jobs, and updating your systems without any input from your team. Think of it as a receptionist who is always available and never makes a mistake." },
    { question: "How is this different from hiring a receptionist?", answer: "A full-time receptionist in Australia costs anywhere from $50,000 to $70,000 per year once you factor in super, leave and training. They also work fixed hours, handle one call at a time, and have off days. Callacy runs around the clock, handles unlimited simultaneous calls and costs a fraction of that price." },
    { question: "Will it work for my tyre shop or mechanic business?", answer: "Yes, and this is exactly the type of business Callacy was built for. Automotive and vehicle service businesses lose more leads than almost any other industry because staff are often unavailable to take calls while they are working. Callacy fills that gap completely." },
    { question: "Can it handle calls in languages other than English?", answer: "Yes. Callacy supports multilingual call handling, which is especially useful for businesses in areas with diverse communities. You can find out more on the Multilingual Support page at callacy.com/au/solution/multilingual-support." },
    { question: "What happens if a customer needs to speak to a real person?", answer: "Callacy transfers the call straight through to whoever you nominate, with a full summary of the conversation ready to go. The customer does not have to repeat themselves, and your team already knows the context before the customer says hello." },
    { question: "How fast can I get set up?", answer: "Most Australian businesses are live within 24 to 48 hours. The onboarding team handles all the configuration, including your call scripts, booking rules, calendar integration, and CRM connection. You do not need to be technical to get started." },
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

        <main className="relative pt-20">
          {/* Breadcrumb */}
          <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
            <ol className="flex items-center space-x-2 text-xs font-medium text-muted-foreground uppercase tracking-widest">
              <li><a href="/" className="hover:text-foreground transition-colors">Home</a></li>
              <ChevronRight size={12} />
              <li><a href="/au/solutions" className="hover:text-foreground transition-colors">Solutions</a></li>
              <ChevronRight size={12} />
              <li className="text-foreground">Jobs Manager</li>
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
                  Stop Losing Jobs. Get a{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Jobs Manager Australia That Never Sleeps
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Phone calls are still how most Australians book a job. A plumber in Perth, a tyre shop in Parramatta, a mechanic in Melbourne — they all depend on the phone ringing and someone picking up. When that does not happen, the job goes to the next business on Google. Callacy fixes that problem at the root by acting as a full-time Jobs Manager Australia service that handles every incoming call, captures the lead and locks in the booking before the customer even has time to look elsewhere.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                  <a href="#how-it-works" className="rounded-full border border-border px-8 py-4 text-sm font-bold text-foreground transition-all hover:bg-slate-50 dark:hover:bg-slate-800 text-center">
                    See How It Works
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground font-medium justify-center">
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
                  Missed Calls Are Costing Australian Businesses{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Real Money
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">It is not always obvious how much a missed call actually costs. But when you work it out, the numbers are hard to ignore. A tyre shop that misses five calls on a Saturday morning could be losing over two thousand dollars in a single day. A car wash that goes to voicemail during peak hours loses repeat customers who will not bother calling back. A mechanic shop that cannot take calls while a technician is under a car loses the job to whoever answers.
These are the everyday problems Callacy was built to solve.
</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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
                  How Callacy Works as Your{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Jobs Manager in Australia
                  </span>
                </h2>
                <p className="text-muted-foreground">Callacy is not a call center. It is not a voicemail system. It is an intelligent inbound call handler that does everything a good receptionist would, just faster, more consistently, and around the clock.</p>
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
                  What You Get With Callacy as Your{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Jobs Manager in Australia
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Callacy is built specifically for the way Australian trade and service businesses operate. That means fast, reliable and genuinely useful from day one.</p>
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
                  Industries
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Built for Australian Automotive and{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Service Businesses
                  </span>
                </h2>
                <p className="text-muted-foreground">Callacy is used by hundreds of Australian businesses in the automotive and service space. Here is how it works for the three most common types.</p>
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
                  Callacy AI Jobs Manager vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Human Receptionist
                  </span>
                </h2>
                <p className="text-muted-foreground">This is a straightforward comparison. Here is how Callacy compares to a traditional in-house receptionist for Australian businesses.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Callacy AI Jobs Manager</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-10">Connects with the tools your business already uses</p>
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
                  Real Results From Australian Businesses{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Using Callacy
                  </span>
                </h2>
                <p className="text-muted-foreground">These numbers come from businesses that made the switch and tracked what changed in the first 90 days.</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                {[
                  { stat: "99.9%", label: "Call Capture Rate", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "Under 1s", label: "Average Pick-Up Speed", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "78%", label: "Reduction in Staff Call Load", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
                  Questions People Ask{" "}
                  <span className="bg-gradient-to-r from-fuchsia-500 to-pink-600 bg-clip-text text-transparent">
                    Before Getting Started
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
              <h3 className="text-xl font-bold text-foreground mb-8 text-center">Explore More AI Voice Solutions</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "Automated Invoicing", href: "/au/solution/automated-invoicing", color: "text-violet-600" },
                  { title: "Automated Quoting", href: "/au/solution/automated-quoting", color: "text-blue-600" },
                  { title: "Multilingual Support", href: "/au/solution/multilingual-support", color: "text-emerald-600" },
                  { title: "AI Receptionist", href: "/au/solution/ai-receptionist", color: "text-orange-600" },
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
            <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-rose-600 via-primary to-orange-500 px-6 py-24 text-center sm:px-12 sm:py-32">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)", backgroundSize: "40px 40px" }} />
              <div className="relative z-10 mx-auto max-w-3xl">
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl mb-6">
                  Start Taking Every Call. Book Every Job. Grow Without More Staff.
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  More than 1,500 Australian businesses are already using Callacy as their Jobs Manager to capture leads they were previously losing, fill their schedules faster and reduce the pressure on their teams. Setup takes less than 48 hours, and there are no lock-in contracts.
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
        </main>

        <PublicFooter />
      </div>
    </>
  );
}