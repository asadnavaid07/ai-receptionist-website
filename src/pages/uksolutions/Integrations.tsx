import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Plug, RefreshCw, Boxes, BellRing,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown,
  CircleDot,
  Droplets,
  CarFront,
  FileText,
  Users,
  Bot,
  Receipt,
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
export default function ApiIntegrationsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "API Integrations for the Callacy AI Platform | Callacy",
    description: "Connect Callacy to the tools you already use. Seamless integrations with your CRM, calendar, and business apps via a simple API.",
    canonical: "https://callacy.com/uk/solutions/api-integrations",
  });

  const painPoints = [
    {
      title: "Typing the Same Thing Twice (Or Three Times)",
      description: "Every booking, invoice, and customer note ends up entered by hand into two or three different systems. One small typo along the way, and suddenly nothing lines up.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "A Customer's Story Scattered Across Apps",
      description: "Their history lives in your calendar tool, their invoice is sitting somewhere else, and the notes from their last call never made it anywhere at all. Nobody on your team gets the full picture.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      title: "Leads That Go Cold While You're Not Looking",
      description: "A call comes in, gets jotted down or half-remembered for a few hours, and by the time it makes it into your CRM, the customer has already booked somewhere else.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
  ];

  const steps = [
    { num: "01", title: "Tell Us What You're Already Using", desc: "Just let us know which tools your business runs on today, whether that's a CRM, a scheduling app, accounting software, or a payment processor.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "We Build the Connection Behind the Scenes", desc: "Our team sets up a secure, two-way link between Callacy and each platform. Nothing for your staff to install, and nothing new for them to learn.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Your Data Starts Moving on Its Own", desc: "Calls, quotes, bookings, and invoices update across every connected tool in real time the moment they happen, without anyone touching a keyboard twice.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "You Watch It All From One Screen", desc: "A simple dashboard shows you what's syncing and what might need a second look, so you're never left guessing what's actually up to date.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Two-Way Sync", description: "Information moves in both directions. Update something in your CRM, and it shows up in Callacy; update it in Callacy and your CRM catches up just as fast.", icon: RefreshCw, gradient: "from-rose-500 to-pink-600" },
    { title: "Pre-Built Connectors", description: "Ready-made connections for the CRM, calendar, accounting, and payment tools most shops already use, so you're rarely starting from zero.", icon: Boxes, gradient: "from-violet-500 to-purple-600" },
    { title: "Custom API Access", description: "Running something a little less common? Our open API means our team, or yours, can build a direct connection to nearly anything you rely on.", icon: Plug, gradient: "from-blue-500 to-indigo-600" },
    { title: "Live Error Alerts", description: "If a sync ever hiccups, you'll know right away, instead of finding out weeks later when the numbers no longer match.", icon: BellRing, gradient: "from-emerald-500 to-teal-600" },
  ];

  const useCases = [
    {
      title: "Tire Shop",
      description:
        "Tire inventory, appointment slots, and vehicle history rarely live in the same place. Callacy ties your booking calendar, point-of-sale, and customer records together, so a walk-in tire change and a scheduled alignment both land in the same system without anyone having to touch a spreadsheet.",
      gradient: "from-rose-500 to-pink-600",
      icon: CircleDot,
      slug: "/industries/tire-shop-owner",
    },
    {
      title: "Car Wash",
      description:
        "Membership status, visit history, and payment records often sit in separate tools for a car wash. Once they're connected, your team can see who's a member, who's due a top-up, and who just paid, all from one screen, even across multiple locations.",
      gradient: "from-blue-500 to-indigo-600",
      icon: Droplets,
      slug: "/industries/car-wash",
    },
    {
      title: "Car Dealership",
      description:
        "Between a sales CRM, finance paperwork, service scheduling, and inventory software, dealerships juggle more systems than almost any business on this list. Callacy connects them so a lead captured at the front desk follows the customer all the way through financing and into the service department, with nothing retyped along the way.",
      gradient: "from-emerald-500 to-teal-600",
      icon: CarFront,
      slug: "/industries/car-dealership",
    },
  ];

  const comparisonRows = [
    { feature: "Data Entry", ai: "Automatic, syncs once", human: "Manual, repeated across each tool" },
    { feature: "Lead Follow-Up Speed", ai: "Updates instantly, every time", human: "Depends on someone remembering to log it" },
    { feature: "Record Accuracy", ai: "One reliable source of truth", human: "A few slightly different versions of the same customer" },
    { feature: "Reporting", ai: "Pulled together automatically", human: "Built by hand from separate exports" },
    { feature: "Staff Time on Admin", ai: "A few minutes a week", human: "Several hours a week" },
    { feature: "Visibility", ai: "One dashboard for every connection", human: "Logging into five different apps just to check" },
  ];

  const faqs = [
    { question: "What is an API integration, in plain terms?", answer: "It's simply a connection between two pieces of software that lets them exchange information on their own. Instead of someone manually copying a customer's details from your booking calendar into your CRM, the two systems handle it quietly." },
    { question: "Do I need a developer on staff to set this up?", answer: "Not usually. For most common platforms, our team handles the setup directly. If you're connecting something a bit more unusual, we'll work with whatever technical support you already have, but it's not required to get started." },
    { question: "Which tools does Callacy actually integrate with?", answer: "Most of the CRM, scheduling, accounting, and payment platforms that small- and mid-sized businesses already use, including those listed above. If yours isn't on the list, just ask, since plenty of integrations get built on request." },
    { question: "Is my customer data safe while it's syncing?", answer: "Yes. Every connection runs over encrypted channels with authenticated access, and we only ever move the data each integration actually needs to do its job." },
    { question: "How long does setup usually take?", answer: "Most standard integrations are up and running within a few business days. More custom or unusual connections can take a little longer, depending on how many systems are involved." },
  ];

  const integrations = ["HubSpot", "Salesforce", "QuickBooks", "Zapier", "GoHighLevel", "Calendly", "Stripe", "Mailchimp"];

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
              <li className="text-foreground">API Integrations</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Plug size={14} />
                  API Integrations
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                  API Integrations That Let Your{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Tools Finally Talk to Each Other</span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Callacy's API integrations quietly connect your calls, calendar, CRM, invoicing, and payment system into a single, live, always-up-to-date workflow, so nobody on your team has to retype the same customer details into three different tools before lunch.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> No-Code Setup</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Real-Time Data Sync</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Works With Your Existing Stack</div>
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
                  Your Software Stack Wasn't{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Built to Work Together
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Most shops run on a handful of separate apps that were never really designed to share information. Without proper API integrations tying them together, those small gaps quietly cost you sales, time, and the trust of customers who expect you to remember them.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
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
                  Setting Up API Integrations{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Doesn't Take a Dev Team
                  </span>
                </h2>
                <p className="text-muted-foreground">We handle the technical side quietly in the background, so your team can stay focused on the business instead of the software running it.</p>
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
                  API Integrations Built for Real Businesses,{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Not Just Tech Teams
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Whatever your stack looks like today, Callacy is built to fit into it rather than ask you to start over.</p>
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
                  API Integrations That Fit the Way{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Your Industry Actually Works
                  </span>
                </h2>
                <p className="text-muted-foreground">Every business keeps track of customers a little differently. Our integrations bend to fit the workflow you already have, rather than asking you to change how you work.</p>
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
                  What Actually Changes Once{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Your Systems Are Connected
                  </span>
                </h2>
                <p className="text-muted-foreground">Here's the honest difference between running on connected tools and working around tools that don't talk to each other.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">With Callacy API Integrations</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Without Integration</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4">Plays Nicely With the Tools You Already Trust</p>
              <p className="text-muted-foreground mb-10">Compatible with the tools your team already relies on every day.</p>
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
                  What Businesses Notice{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    After Connecting Everything
                  </span>
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { stat: "98%", label: "Sync Accuracy Across Connected Tools", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "< 3s", label: "Average Time for Data to Update", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "35%", label: "Less Time Spent on Manual Admin", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "10+", label: "Platforms Supported Out of the Box", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
                  Common Questions About{" "}
                  <span className="bg-gradient-to-r from-fuchsia-500 to-pink-600 bg-clip-text text-transparent">
                    API Integrations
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
      title: "Automated Quoting",
      href: "/solutions/automated-quoting",
      color: "from-rose-500 to-pink-600",
      icon: FileText,
    },
    {
      title: "Customer CRM",
      href: "/solutions/customer-crm",
      color: "from-violet-500 to-purple-600",
      icon: Users,
    },
    {
      title: "AI Custom Agents",
      href: "/solutions/ai-custom-agents",
      color: "from-blue-500 to-cyan-600",
      icon: Bot,
    },
    {
      title: "Automated Invoicing",
      href: "/solutions/automated-invoicing",
      color: "from-emerald-500 to-teal-600",
      icon: Receipt,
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
                  Let API Integrations Handle the Repetitive Work for You
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join the tire shops, car washes, and dealerships already running on one connected system instead of five disconnected ones.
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
       </div> </main>

        <PublicFooter />
      </div>
    </>
  );
}