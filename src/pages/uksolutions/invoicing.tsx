import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  FileText, BellRing, Link2, LayoutDashboard,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown,
  Key,
  Scissors,
  GraduationCap,
  Lock,
  Phone,
  Bot,
  BarChart3,
  PhoneCall,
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
export default function AIAutomatedInvoicingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "Automated Invoicing for Service Businesses | Callacy",
    description: "Invoices generated and sent automatically after every completed job. Get paid faster without chasing customers or creating invoices manually.",
    canonical: "https://callacy.com/uk/solutions/automated-invoicing",
  });

  const painPoints = [
    {
      title: "Invoices That Go Out Days Late",
      description: "When billing depends on someone remembering to sit down and do it, invoices sit half finished while your bank balance falls further behind.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "Small Mistakes, Big Delays",
      description: "An incorrect tax figure, a missing business detail, or a wrong line item can bounce an invoice back and add weeks to your payment cycle.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      title: "Hours Lost to Admin",
      description: "Every hour spent drafting invoices and chasing payment by hand is an hour your team isn't spending on customers or new work.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
    {
      title: "Cash Flow You Can't Plan Around",
      description: "Without a clear picture of what's owed and when it's due, planning for stock, wages, or growth turns into guesswork.",
      color: "bg-gradient-to-br from-blue-500 to-cyan-600",
    },
  ];

  const steps = [
    { num: "01", title: "Invoice Created the Moment You're Done", desc: "As soon as a job, sale, or service is marked complete, an accurate invoice is generated and sent out, no spreadsheets or templates required.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Reminders Sent Without the Awkward Calls", desc: "If an invoice sits unpaid, polite and well-timed reminders go out on your behalf so you're not the one chasing the money.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Payments Matched and Reconciled", desc: "The second a client pays, it's matched to the right invoice and reflected in your accounting software straight away.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "A Clear Picture, Updated in Real Time", desc: "See what's paid, what's outstanding, and what's overdue whenever you need to, without waiting on anyone to pull a report.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Smart Invoice Templates", description: "Learns your usual rates, line items, and formatting so every invoice looks consistent and professional.", icon: FileText, gradient: "from-rose-500 to-pink-600" },
    { title: "Recurring Billing", description: "Set it up once for retainer or subscription clients, and invoices go out on schedule without anyone touching them.", icon: BellRing, gradient: "from-violet-500 to-purple-600" },
    { title: "Built-In Tax Compliance", description: "Every invoice automatically includes the correct tax calculation and the details required for a valid invoice.", icon: CheckCircle, gradient: "from-blue-500 to-indigo-600" },
    { title: "Xero and MYOB Sync", description: "Connects directly with the accounting software you already use, so nothing ever needs entering twice.", icon: Link2, gradient: "from-emerald-500 to-teal-600" },
    { title: "Pay-Now Links", description: "Clients can pay by card or bank transfer straight from the invoice, with no extra back and forth.", icon: ArrowRight, gradient: "from-amber-500 to-orange-600" },
    { title: "Live Cash Flow View", description: "See exactly what's owed and when it's due, updated the moment anything changes.", icon: LayoutDashboard, gradient: "from-cyan-500 to-blue-600" },
    { title: "Secure, Encrypted Records", description: "Client and billing data is encrypted and stored securely, with a full audit history kept for every invoice.", icon: Lock, gradient: "from-fuchsia-500 to-pink-600" },
    { title: "A Real Support Team", description: "When something needs a human touch, you're talking to a real person who actually knows your account.", icon: PhoneCall, gradient: "from-slate-500 to-slate-700" },
  ];

  const useCases = [
  {
    title: "Locksmith",
    description:
      "Locksmiths often finish one job and head straight to the next, with billing left for whenever there's a spare minute back at the shop. Automated invoicing captures parts, labour, and emergency callout fees on the spot and sends a complete invoice before the van pulls back into traffic, so nothing gets forgotten or billed late.",
    gradient: "from-rose-500 to-pink-600",
    icon: Key,
    slug: "/industries/locksmith",
  },
  {
    title: "Salons & Spa",
    description:
      "Salons and spas juggle walk-in services, package bookings, retail product sales, and memberships throughout the day, each needing to be billed a little differently. Automated invoicing bundles everything into one accurate invoice the moment an appointment wraps up, so staff can move straight on to the next client instead of stopping at the front desk.",
    gradient: "from-blue-500 to-indigo-600",
    icon: Scissors,
    slug: "/industries/salon-and-spa",
  },
  {
    title: "Education",
    description:
      "Schools, tutoring centres, and training providers deal with term fees, course enrolments, and ongoing tuition payments that are easy to lose track of when handled by hand. Automated invoicing keeps every student account up to date, bills on schedule, and sends a friendly reminder automatically whenever a payment is due.",
    gradient: "from-emerald-500 to-teal-600",
    icon: GraduationCap,
    slug: "/industries/education",
  },
];

  const comparisonRows = [
    { feature: "Invoice Turnaround", ai: "Under a minute", human: "20 to 40 minutes each" },
    { feature: "Error Rate", ai: "Checked automatically", human: "Common with manual entry" },
    { feature: "Tax Handling", ai: "Applied every time", human: "Calculated by hand" },
    { feature: "Payment Follow-Up", ai: "Sent automatically", human: "Relies on someone remembering" },
    { feature: "Accounting Sync", ai: "Real-time, no re-entry", human: "Manual data entry" },
    { feature: "Visibility", ai: "Live, anytime", human: "Usually found out at month-end" },
    { feature: "Cost Per Invoice", ai: "A few cents", human: "$15 to $25 in staff time" },
  ];

  const faqs = [
    { question: "What is automated invoicing?", answer: "Automated invoicing is a system that creates, sends, and follows up on invoices without anyone in your business having to type them out by hand. The invoice is generated the moment a job or sale is marked complete, sent straight to the client, and tracked through to payment, with reminders going out automatically if it's left unpaid." },
    { question: "Does it still meet tax and invoice requirements?", answer: "Yes. Every invoice generated automatically includes the correct tax calculation, your business details, and the other information required for a valid invoice, so you don't need to double-check each one before it goes out." },
    { question: "What does it cost for a small business?", answer: "Pricing is based on invoice volume and the features you need, and it usually costs a fraction of what it takes to have someone manually create and chase invoices each week. Most small businesses find it pays for itself within the first month through faster payments alone." },
    { question: "Will it work with the accounting software I already use?", answer: "It connects directly with Xero, MYOB, QuickBooks, and several other platforms, so payments and invoices sync automatically, and you're never re-entering the same information." },
    { question: "How long does setup take?", answer: "Most businesses are fully set up and sending automated invoices within a single business day, including connecting your accounting software and building your invoice templates." },
  ];

  const integrations = ["Xero", "MYOB", "QuickBooks", "Stripe", "Square", "Zapier"];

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
              <li className="text-foreground">Automated Invoicing</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <Phone size={14} />
                  AI Invoicing Solution
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                  Get Paid On Time, Every Time, with{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Automated Invoicing
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Stop spending your evenings writing invoices and chasing late payers. Callacy creates, sends, and follows up on every invoice the moment a job is finished, so your cash flow stays healthy while your team gets back to the work that actually grows the business.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Tax Compliant Invoices</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Accurate Every Time</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> No Lock-In Contracts</div>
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
                  Manual Invoicing Is Quietly{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Costing You Money
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Businesses lose thousands of dollars a year simply because invoices go out late, contain mistakes, or are never properly followed up on.</p>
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
                  From Job Done to{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Money In the Bank
                  </span>
                </h2>
                <p className="text-muted-foreground">Four automated steps replace an entire manual billing process.</p>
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
                  Everything Your Billing Process{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Has Been Missing
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Built around how growing businesses actually invoice and get paid, not a generic template.</p>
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
                  Built Around the Way{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    You Already Bill
                  </span>
                </h2>
                <p className="text-muted-foreground">Automated invoicing adapts to your industry's billing quirks instead of forcing you into a generic template.</p>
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
                  Automated Invoicing vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Doing It By Hand
                  </span>
                </h2>
                <p className="text-muted-foreground">A side-by-side look at what changes when billing runs itself.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Automated Invoicing</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Doing It By Hand</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4">Works With the Software You Already Run</p>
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
                  What Changes When{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Billing Runs Itself
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Real outcomes from businesses that switched to automated invoicing.</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { stat: "75%", label: "Less Time Spent on Billing Each Week", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "2x", label: "Faster Average Payment Time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "98%", label: "Invoice Accuracy Rate", color: "text-blue-500", bg: "bg-blue-500/10" },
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
      title: "Train Your Agent",
      href: "/solutions/train-your-agent",
      color: "from-rose-500 to-pink-600",
      icon: Bot,
    },
    {
      title: "Analytics Dashboard",
      href: "/solutions/analytics-dashboard",
      color: "from-violet-500 to-purple-600",
      icon: BarChart3,
    },
    {
      title: "AI Call Center",
      href: "/solutions/ai-call-center",
      color: "from-blue-500 to-cyan-600",
      icon: PhoneCall,
    },
    {
      title: "AI Outbound Calling",
      href: "/solutions/ai-outbound-calling",
      color: "from-emerald-500 to-teal-600",
      icon: PhoneOutgoing,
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
                  Ready to Get Paid Without Chasing Anyone?
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join the growing businesses that have cut billing admin down to almost nothing and started getting paid faster, without hiring extra staff.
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
      </div>  </main>

        <PublicFooter />
      </div>
    </>
  );
}