import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, Calendar, Clock, PhoneForwarded,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown, Phone, ShieldCheck, Zap,
  BarChart3, Users, Headphones, Star,
  Thermometer,
  Wrench,
  GraduationCap,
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
export default function AnalyticsDashboardPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { slug } = useParams();
  useSEO({
    title: `AI Analytics Dashboard for Australian Businesses | Callacy`,
    description: "Every call, booking, lead and conversion tracked in one place. Make smarter decisions with real data built for your Australian business.",
    canonical: `https://callacy.com/au/solutions/analytics-dashboard`,
  });

  const painPoints = [
    { title: "Disconnected Data Sources", description: "Your sales, marketing, and finance data sit in separate tools. No single view means no clear picture of what's actually working across your business.", color: "bg-gradient-to-br from-rose-500 to-pink-600" },
    { title: "Delayed Reporting", description: "By the time your weekly report is ready, the opportunity has already passed. Slow data means slow decisions, and that costs you customers and revenue.", color: "bg-gradient-to-br from-orange-500 to-amber-600" },
    { title: "Team Confusion & Burnout", description: "When everyone is pulling numbers from different places, your team wastes hours reconciling data instead of acting on it. That frustration adds up fast.", color: "bg-gradient-to-br from-violet-500 to-purple-600" },
  ];

  const steps = [
    { num: "01", title: "Connect Your Data", desc: "Link your tools in minutes. Whether it's Shopify, Xero, Google Ads, or your CRM, our analytics dashboard Australia integrates with the platforms you already use.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Customize Your View", desc: "Choose the metrics that matter to your business. Build dashboards by team, department, or goal so everyone sees what they need, nothing they don't.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Get Instant Insights", desc: "Real-time alerts and automated reports surface trends, anomalies, and opportunities the moment they happen not a week later.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Act & Grow", desc: "Make confident decisions backed by clean, reliable data. Track progress, measure campaigns, and scale what's working across your entire business.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Real-Time Data Sync", description: "Your dashboard updates the moment your data changes. No refresh required, no lag, no stale numbers. What you see is exactly what's happening right now.", icon: Zap, gradient: "from-violet-500 to-purple-600" },
    { title: "Drag-and-Drop Builder", description: "Build any report without a developer. Drag widgets, drop KPIs, and create a custom analytics dashboard your whole Australian team can use from day one.", icon: BarChart3, gradient: "from-blue-500 to-indigo-600" },
    { title: "Multi-Source Integration", description: "Pull data from 100+ tools including Xero, MYOB, Salesforce, HubSpot, Google Analytics, and more. One dashboard, every data source, zero duplication.", icon: ShieldCheck, gradient: "from-emerald-500 to-teal-600" },
    { title: "Automated Reporting", description: "Schedule reports to land in your inbox or Slack every morning. Your leadership team gets the numbers they need without having to ask anyone to pull them.", icon: Clock, gradient: "from-orange-500 to-amber-600" },
  ];

  const useCases = [
    {
      title: "HVAC",
      slug: "/au/industries/hvac",
      description:
        "Keep tabs on job completion rates, technician performance, seasonal demand trends, and service revenue all from one screen. Know which jobs are profitable and which ones are draining your margins before it's too late.",
      gradient: "from-rose-500 to-pink-600",
      icon: Thermometer,
    },
    {
      title: "Plumbing",
      slug: "/au/industries/plumbing",
      description:
        "Track call volumes, booked jobs, parts costs, and team utilization in real time. Whether you run a solo operation or a crew across multiple suburbs, your numbers are always one click away.",
      gradient: "from-blue-500 to-indigo-600",
      icon: Wrench,
    },
    {
      title: "Education",
      slug: "/au/industries/education",
      description:
        "Monitor enrolments, student retention, course performance, and revenue streams without pulling data from five different systems. Give your admin team and principals the reporting clarity they need to make better decisions every term.",
      gradient: "from-emerald-500 to-teal-600",
      icon: GraduationCap,
    },
  ];

  const comparisonRows = [
    { feature: "Data Update Speed", ai: "Real-Time (Live)", human: "Weekly or Monthly" },
    { feature: "Setup Time", ai: "Under 30 Minutes", human: "Days or Weeks" },
    { feature: "Error Rate", ai: "Near Zero (Automated)", human: "High (Human Input)" },
    { feature: "Team Access", ai: "All Users, Any Device", human: "Single File, Email Attachment" },
    { feature: "Cost Per Insight", ai: "Low & Scalable", human: "High (Staff Hours)" },
    { feature: "Customisation", ai: "Full Drag-and-Drop", human: "Limited by Spreadsheet Skills" },
    { feature: "Australian Support", ai: "Yes, Local Team", human: "None" },
  ];

  const faqs = [
    { question: "What is an analytics dashboard?", answer: "An analytics dashboard is a visual tool that brings together data from multiple sources into one centralized view. Instead of jumping between spreadsheets, reports, and tools, your whole team can see key metrics like revenue, website traffic, or project status in real time, on a single screen." },
    { question: "Is this analytics dashboard suitable for small Australian businesses?", answer: "Absolutely. Whether you're a sole trader in Brisbane or a growing team in Sydney, the platform scales to your size. You don't need a data team or technical background to get started; setup takes less than 30 minutes." },
    { question: "How much does an analytics dashboard cost in Australia?", answer: "Pricing is flexible and designed for Australian businesses of all sizes. Plans start with a free trial so you can explore the full platform before committing. There are no lock-in contracts and no hidden fees." },
    { question: "Can I connect my existing Australian tools, such as Xero or MYOB?", answer: "Yes. The analytics dashboard integrates directly with Xero, MYOB, Shopify, Google Ads, and 100+ other platforms commonly used by Australian businesses. Your existing workflow stays intact; you just get a clearer view of it." },
    { question: "How quickly can I get my analytics dashboard set up?", answer: "Most Australian businesses are up and running within the same day. Our onboarding team walks you through every step, and our local support team is available if you need help along the way." },
  ];

  const integrations = ["HubSpot", "Xero", "Salesforce", "Shopify", "Google Analytics", "MYOB", "Zapier"];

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
              <li className="text-foreground">Analytics Dashboard</li>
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
                  Never Miss a Business Insight with Your{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Analytics Dashboard Australia
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Turn raw data into clear decisions. Our AI-powered analytics dashboard gives Australian businesses real-time visibility across every metric: no spreadsheets, no guesswork, no delay.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
                  </a>
                
                </div>
                <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground font-medium justify-center">
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> 24/7 Live Data</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> No Lock-in Contracts</div>
                  <div className="flex items-center gap-2"><CheckCircle size={16} className="text-emerald-500" /> Australian-Friendly Support</div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* ─── PAIN POINTS ─── */}
          <section className="py-24 bg-slate-50 dark:bg-black px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="text-center mb-16">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm font-medium mb-4">
                  Top Problem
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Every Missed Insight Is a{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    Missed Revenue Opportunity
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Australian businesses are losing money not because of bad products but because of blind spots. Without a proper analytics dashboard, you're flying without instruments.</p>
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
                  A New Standard for{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Data-Driven Decisions
                  </span>
                </h2>
                <p className="text-muted-foreground">Here's how Australian businesses go from scattered data to a single, powerful analytics dashboard without any technical headaches.</p>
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
                  Enterprise-Grade Analytics Dashboard{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Built for Australia
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Everything your team needs to monitor performance, report with confidence, and make decisions that move the needle all in one platform.</p>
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
                <p className="text-muted-foreground">Our analytics dashboard for Australia works the way your industry works, giving HVAC, plumbing, and education businesses a clear view of what's happening without the admin headache.</p>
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
                  Side by Side
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Analytics Dashboard vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Manual Reporting
                  </span>
                </h2>
                <p className="text-muted-foreground">See the real difference between a live analytics dashboard and traditional Excel-based reporting.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Analytics Dashboard</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-10">Trusted by Australian businesses using</p>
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
                  Proven Results
                </span>
                <h2 className="text-3xl font-bold text-foreground sm:text-4xl mb-4">
                  Proven Business Impact for{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Australian Teams
                  </span>
                </h2>
                <p className="text-muted-foreground">Real numbers from businesses that switched to a smarter analytics dashboard.</p>
              </div>
              <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
                {[
                  { stat: "87%", label: "of Australian users report faster decision-making within the first month", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "3x", label: "More reports generated compared to manual methods in half the time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "60%", label: "Reduction in time spent pulling data across teams each week", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
              <h3 className="text-xl font-bold text-foreground mb-8 text-center">Explore More AI Voice Solutions</h3>
              <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">The analytics dashboard is just one piece of the puzzle. Pair it with these solutions to build a fully connected, automated business operation.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "AI Customer Support", href: "/au/solutions/ai-customer-support", color: "text-violet-600" },
                  { title: "AI Text Messaging", href: "/au/solutions/ai-text-messaging", color: "text-blue-600" },
                  { title: "Smart Scheduling", href: "/au/solutions/smart-scheduling", color: "text-emerald-600" },
                  { title: "AI Communication Platform", href: "/au/solutions/ai-communication-platform", color: "text-orange-600" },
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
                  Start Making Smarter Decisions with Your Analytics Dashboard Australia Today
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  Over 1,500 Australian businesses trust our platform to track every metric, spot every opportunity, and grow with confidence.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-white px-10 py-5 text-sm font-bold text-primary shadow-2xl transition-all hover:scale-105 active:scale-95">
                    Book a Free Demo →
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