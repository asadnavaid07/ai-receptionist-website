import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  BarChart3, LayoutDashboard, RefreshCw, FileBarChart,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown,
  Stethoscope,
  Wrench,
  HardHat,
  Phone,
  Users,
  ClipboardList,
  Workflow,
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
export default function AnalyticsDashboardPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSEO({
    title: "AI Front Office Analytics Dashboard | Callacy",
    description: "See every call, chat, booking, and lead in one dashboard. Track performance, spot trends, and make smarter business decisions with real data.",
    canonical: "https://callacy.com/uk/solutions/analytics-dashboard",
  });

  const painPoints = [
    {
      title: "Scattered Data Across Tools",
      description: "Your bookings, invoices, and marketing numbers all live in separate apps. Nobody has one place to check what's actually happening, so small problems go unnoticed until they're expensive ones.",
      color: "bg-gradient-to-br from-rose-500 to-pink-600",
    },
    {
      title: "Reports That Show Up Too Late",
      description: "Pulling a report takes hours, and by the time it lands in someone's inbox, the week is already over. You end up reacting to last month's problems instead of fixing this week's.",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
    },
    {
      title: "Teams Stuck in Spreadsheets",
      description: "Copying numbers between systems eats up time your team could spend on actual work. Manual entry also means manual mistakes, and those mistakes shape the decisions you make.",
      color: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
  ];

  const steps = [
    { num: "01", title: "Connect Your Tools", desc: "Link the apps you already use, like your CRM, scheduling software, accounting platform, or job manager. Most connections take a few minutes and need zero technical setup.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Build Your View", desc: "Pick the numbers that actually matter to your business and arrange them the way you want. Different teams can have different views, so everyone sees what's relevant to their role.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Watch the Insights Roll In", desc: "Your dashboard updates as your business runs. Spot a slow week, a busy technician, or a drop in bookings while there's still time to do something about it.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Act With Confidence", desc: "Make decisions based on what's actually happening right now, not what happened last month. Track the impact of every change as it unfolds.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Live Data Sync", description: "The moment something changes in your connected tools, it appears on your dashboard. No manual refresh, no waiting on someone to update a spreadsheet.", icon: RefreshCw, gradient: "from-rose-500 to-pink-600" },
    { title: "Drag-and-Drop Dashboards", description: "Build the exact report you need without writing a single line of code. Add widgets, rearrange layouts, and create views for different teams in minutes.", icon: LayoutDashboard, gradient: "from-violet-500 to-purple-600" },
    { title: "Multi-Source Integrations", description: "Bring data together from your CRM, job manager, accounting software, and marketing tools. One dashboard, every number, no double entry.", icon: BarChart3, gradient: "from-blue-500 to-indigo-600" },
    { title: "Automated Report Delivery", description: "Schedule reports to land in inboxes or team chats every morning. Leadership gets the numbers they need without having to chase anyone down for them.", icon: FileBarChart, gradient: "from-emerald-500 to-teal-600" },
  ];

  const useCases = [
    {
      title: "Chiropractor",
      description:
        "Track patient visit frequency, no-show rates, revenue per practitioner, and treatment plan completion in one screen. See which marketing efforts bring in patients who actually stick around, not just first-time bookings.",
      gradient: "from-rose-500 to-pink-600",
      icon: Stethoscope,
      slug: "/industries/chiropractor",
    },
    {
      title: "HVAC",
      description:
        "Monitor job completion times, technician utilization, seasonal call spikes, and average ticket value without digging through separate systems. Find out which crews and service areas are driving your profit.",
      gradient: "from-blue-500 to-indigo-600",
      icon: Wrench,
      slug: "/industries/hvac",
    },
    {
      title: "Tradies",
      description:
        "Whether you run plumbing, electrical, or general trade work, track quote-to-job conversion, materials cost against your quoted price, and crew productivity in real time. Know which jobs made money before the month is even over.",
      gradient: "from-emerald-500 to-teal-600",
      icon: HardHat,
      slug: "/industries/tradies",
    },
  ];

  const comparisonRows = [
    { feature: "Data Refresh Rate", ai: "Live, continuous updates", human: "Weekly or monthly, at best" },
    { feature: "Setup Time", ai: "Under 30 minutes", human: "Days, sometimes weeks" },
    { feature: "Error Rate", ai: "Near zero, fully automated", human: "High, depends on manual entry" },
    { feature: "Team Access", ai: "Every team member, any device", human: "One file, often one owner" },
    { feature: "Cost Per Report", ai: "Low and scalable", human: "High, eats into staff hours" },
    { feature: "Customisation", ai: "Full drag-and-drop control", human: "Limited by spreadsheet skills" },
  ];

  const faqs = [
    { question: "What is an analytics dashboard?", answer: "It's a single screen that pulls data from the different tools your business runs on, like your CRM, job manager, or accounting software, and displays it as live, easy-to-read numbers and charts. Instead of logging into five apps to get a picture of your week, you check one screen." },
    { question: "Is this dashboard suitable for a small team?", answer: "Yes. You don't need a data analyst or technical background to set it up. Most small teams are up and running within half an hour, and you only pay for what you actually use." },
    { question: "How much does an analytics dashboard cost?", answer: "Pricing is based on your team size and the number of tools you connect. You can start with a free trial to explore the full platform before deciding on a plan, with no lock-in contracts." },
    { question: "Can I connect the tools I already use?", answer: "Most likely, yes. The dashboard integrates with over 100 platforms, including CRMs, scheduling tools, accounting software, and job management systems. Your current workflow stays the same; you just get a clearer view of it." },
    { question: "How quickly can I get set up?", answer: "Most businesses are fully set up the same day. Onboarding is guided step by step, and support is available if you run into questions along the way." },
  ];

  const integrations = ["HubSpot", "Salesforce", "Xero", "Zapier", "Shopify", "Google Analytics"];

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
              <li className="text-foreground">Analytics Dashboard</li>
            </ol>
          </nav>

          {/* ─── HERO ─── */}
          <section className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="max-w-7xl w-full">
                <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-rose-500/5 px-3 py-1 text-xs font-semibold text-rose-600 mb-6 uppercase tracking-wider">
                  <BarChart3 size={14} />
                  Analytics Solution
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-7xl lg:leading-[1.1] mb-6 text-foreground">
                  Run Your Business on Real Numbers With{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">Your Analytics Dashboard</span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Stop piecing together reports from five different tools. Callacy's analytics dashboard pulls your data into one live view, so you can see what's working and fix what isn't, the moment it happens.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-lg text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Real-Time Sync</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> 100+ Integrations</div>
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
                  Every Hour Without Live Data Is a{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Decision Made in the Dark
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Most businesses don't lose money because they make bad calls. They lose money because they make calls without the full picture. By the time the numbers catch up, the opportunity is already gone.</p>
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
                  A New Standard for{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Business Reporting
                  </span>
                </h2>
                <p className="text-muted-foreground">Here's how teams go from scattered spreadsheets to one live dashboard, without needing a developer or a data team.</p>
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
                  Enterprise-Grade Reporting{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Built for Growing Teams
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to monitor performance, report with confidence, and spot opportunities before your competitors do.</p>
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
                  Tailored for{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Your Industry
                  </span>
                </h2>
                <p className="text-muted-foreground">Every industry tracks success differently. Your dashboard adapts to the numbers that matter most in your line of work.</p>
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
                  Analytics Dashboard vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Manual Spreadsheets
                  </span>
                </h2>
                <p className="text-muted-foreground">See the practical difference between a live dashboard and the spreadsheet routine most teams are stuck with.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Callacy Analytics Dashboard</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Manual Reporting</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4">Plug Directly Into the Tools Your Team Already Uses</p>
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
                  Proven{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Business Impact
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Real numbers from teams that replaced spreadsheet chaos with a live dashboard.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { stat: "95%", label: "Of Teams Report Faster Decision-Making Within the First Month", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "4x", label: "More Reports Generated Compared to Manual Methods, in Less Time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "50%", label: "Less Time Spent on Manual Data Entry Each Week", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "3 Hours", label: "Saved Per Manager, Every Single Week", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {[
    {
      title: "AI Phone Answering",
      href: "/solutions/ai-phone-answering",
      color: "from-rose-500 to-pink-600",
      icon: Phone,
    },
    {
      title: "AI CRM Platform",
      href: "/solutions/ai-crm-platform",
      color: "from-violet-500 to-purple-600",
      icon: Users,
    },
    {
      title: "Jobs Manager",
      href: "/solutions/jobs-manager",
      color: "from-blue-500 to-cyan-600",
      icon: ClipboardList,
    },
    {
      title: "AI Workflow Automation",
      href: "/solutions/ai-workflow-automation",
      color: "from-emerald-500 to-teal-600",
      icon: Workflow,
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
                  Start Making Smarter Decisions With Your Analytics Dashboard Today
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Join the businesses already using Callacy to track every metric, catch problems early, and grow with confidence.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Book a Free Demo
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