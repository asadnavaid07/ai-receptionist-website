import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "wouter";
import {
  Mic2, Calendar, Clock, PhoneForwarded,
  CheckCircle, ArrowRight, ChevronRight,
  ChevronDown, Phone, ShieldCheck, Zap,
  BarChart3, Users, Headphones, Star,
  Zap as ZapIcon,
  Search,
  AlarmClock,
  GitMerge,
  ShoppingCart,
  Hospital,
  Landmark,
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
export default function AutomatedQuotingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { slug } = useParams();
  useSEO({
    title: `Instant Automated Quoting for Australian Businesses | Callacy`,
    description: "Quotes generated and sent before competitors even pick up the phone. Win more Australian jobs by responding faster, automatically.",
    canonical: `https://callacy.com/au/solutions/automated-quoting`,
  });

  const painPoints = [
    { title: "Missed Quote Requests", description: "A customer sends an inquiry, waits a few hours, and then calls the next business on Google. Your team never even knew the lead came in. With automated quoting in place, every single request gets picked up the moment it arrives, so no opportunity slips through.", color: "bg-gradient-to-br from-rose-500 to-pink-600" },
    { title: "After Hours Inquiries Going Cold", description: "Australians search for services at night, on weekends, and during public holidays. If your quoting process only runs during business hours, you are handing those leads to competitors who respond faster. Automated quoting works around the clock so warm leads stay warm.", color: "bg-gradient-to-br from-violet-500 to-purple-600" },
    { title: "Staff Burned Out on Admin", description: "When your team spends hours manually preparing quotes for jobs that may never convert, that is time and money disappearing without a return. Taking repetitive quoting tasks off their plate lets your people focus on the work that actually moves the business forward.", color: "bg-gradient-to-br from-orange-500 to-amber-600" },
  ];

  const steps = [
    { num: "01", title: "Inquiry Comes In", desc: "The system picks up every inbound request the second it arrives, whether it comes through your website, a phone call, or an online form. No hold time, no missed messages, no manual sorting required.", color: "text-rose-600", border: "border-rose-200 dark:border-rose-900", bg: "bg-rose-50 dark:bg-rose-950/30" },
    { num: "02", title: "Intelligent Scoping", desc: "The AI works through the inquiry by asking the right questions to understand the scope of the job. It gathers the exact details needed to put together a quote that reflects your actual pricing, not a rough estimate.", color: "text-violet-600", border: "border-violet-200 dark:border-violet-900", bg: "bg-violet-50 dark:bg-violet-950/30" },
    { num: "03", title: "Quote Sent Automatically", desc: "A clean, professional quote goes straight to the customer within seconds of the inquiry. The customer feels looked after, and your business looks sharp, without anyone on your team doing a thing.", color: "text-blue-600", border: "border-blue-200 dark:border-blue-900", bg: "bg-blue-50 dark:bg-blue-950/30" },
    { num: "04", title: "Everything Syncs to Your CRM", desc: "The moment the quote goes out, every detail, including the customer information, job scope, and outcome, lands in your CRM automatically. Your whole team has the full picture without anyone needing to chase updates or type anything in manually.", color: "text-emerald-600", border: "border-emerald-200 dark:border-emerald-900", bg: "bg-emerald-50 dark:bg-emerald-950/30" },
  ];

  const features = [
    { title: "Instant Quote Generation", description: "Automated quoting that responds to every inquiry in under a second. Australian customers expect fast turnaround, and this system delivers it every time, day or night.", icon: ZapIcon, gradient: "from-rose-500 to-pink-600" },
    { title: "Smart Job Scoping", description: "Before a quote goes out, the system properly qualifies the job. It asks the right questions so the quote your customer receives is accurate and your team is not wasting time on work that will not convert.", icon: Search, gradient: "from-violet-500 to-purple-600" },
    { title: "Always On Coverage", description: "The system quotes around the clock, every day of the year, including weekends and Australian public holidays. No shift gaps, no overtime costs, and no coverage issues during busy periods.", icon: AlarmClock, gradient: "from-blue-500 to-indigo-600" },
    { title: "Seamless Team Handoff", description: "When a job needs a real person involved, the system passes it to the right team member with all the context already attached. Nothing needs to be repeated, and nothing gets missed in the handover.", icon: GitMerge, gradient: "from-emerald-500 to-teal-600" },
  ];

  const useCases = [
    {
      title: "E-commerce",
      slug: "/au/industries/e-commerce",
      description:
        "Online stores in Australia handle hundreds of bulk-order requests, custom product inquiries, and wholesale pricing questions every week. Automated quoting picks up each request the moment it comes in, works through the order details with the customer, and sends an accurate quote straight away so the sale does not go to a competitor who responded faster.",
      gradient: "from-rose-500 to-pink-600",
      icon: ShoppingCart,
    },
    {
      title: "Hospital and Travel",
      slug: "/au/industries/hospital-travel",
      description:
        "Healthcare providers and travel businesses handle a high volume of service inquiries in which both speed and accuracy matter. Automated quoting takes care of package pricing, procedure cost estimates, and service requests around the clock, so patients and travelers get a clear answer quickly without your team being tied up in routine back-and-forth.",
      gradient: "from-blue-500 to-indigo-600",
      icon: Hospital,
    },
    {
      title: "Government",
      slug: "/au/industries/government",
      description:
        "Government agencies and councils fielding contractor quotes, supplier requests, and procurement inquiries need a process that is consistent, traceable, and fast. Automated quoting brings structure to the process by capturing every request, gathering the right information, and generating a formal quote that meets compliance requirements, all without the usual delays.",
      gradient: "from-emerald-500 to-teal-600",
      icon: Landmark,
    },
  ];

  const comparisonRows = [
    { feature: "Response Time", ai: "Under 1 second", human: "2 to 24 hours on average" },
    { feature: "Operating Cost", ai: "$0.50 per quote", human: "$15 to $25 per staff hour" },
    { feature: "Availability", ai: "24 hours, 7 days, 365 days", human: "Business hours only" },
    { feature: "Volume Capacity", ai: "1,000 plus quotes at once", human: "One at a time" },
    { feature: "Quote Consistency", ai: "Accurate every single time", human: "Depends on who is handling it" },
    { feature: "CRM Sync", ai: "Live and automatic", human: "Manual entry with room for error" },
  ];

  const faqs = [
    { question: "What exactly is automated quoting?", answer: "Automated quoting is a system that receives a customer inquiry, gathers the job details through a smart back-and-forth, and sends out an accurate quote without any involvement from your team. Businesses across Australia are using it to win more work, cut admin time, and respond to customers faster than their competitors." },
    { question: "How much does it cost to run automated quoting?", answer: "You pay per quote rather than a flat monthly fee, so your costs stay in line with actual activity. Most Australian businesses recover that cost within weeks through the admin time saved and the extra jobs won from faster response times." },
    { question: "Is this the right fit for a small business in Australia?", answer: "It works especially well for small and medium businesses that cannot afford a dedicated quoting team but still need to respond to every inquiry quickly. If you are losing jobs because a competitor got back to the customer faster, automated quoting fixes that problem directly." },
    { question: "Can I set my own pricing rules inside the system?", answer: "Yes. Before going live, the system is configured around your actual rates, job types, and business requirements. Every quote the customer receives reflects your real pricing, not a generic figure." },
    { question: "How fast can I get set up?", answer: "Most Australian businesses are live and quoting automatically within one business day. No technical background is needed, and the setup process is handled for you." },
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
              <li className="text-foreground">Automated Quoting</li>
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
                  Never Miss an{" "}
                  <span className="bg-gradient-to-r from-rose-600 to-red-700 bg-clip-text text-transparent">
                    Automated Quoting Opportunity in Australia
                  </span>
                </h1>
                <p className="mb-10 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                  Your business keeps quoting around the clock when AI is handling the work. Customers get fast answers, leads get qualified, and appointments get booked without you needing to lift a finger or hire extra staff.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 mb-10 justify-center">
                  <a href="https://app.callacy.com/signup" className="rounded-full bg-gradient-to-r from-rose-600 to-primary px-8 py-4 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:scale-105 active:scale-95 text-center flex items-center justify-center gap-2">
                    Start Free Trial
                    <ArrowRight size={16} />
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
                  Every Slow Quote Is a Job{" "}
                  <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
                    You Already Lost
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Most Australian business owners do not realize how much revenue walks out the door simply because their quoting process takes too long. By the time you respond, the customer has already moved on.</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                  A Better Way to Handle{" "}
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                    Every Quote Request
                  </span>
                </h2>
                <p className="text-muted-foreground">Get automated quoting running in your business in under a day, trained on your pricing and ready to respond to real customer inquiries from the very first request.</p>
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
                  Serious Quoting Automation Built for{" "}
                  <span className="bg-gradient-to-r from-violet-500 to-purple-600 bg-clip-text text-transparent">
                    Australian Businesses
                  </span>
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Reliable, scalable, and straightforward to set up without needing a tech team to manage it.</p>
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
                  Built for the Industries Where{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">
                    Speed Wins the Job
                  </span>
                </h2>
                <p className="text-muted-foreground">Purpose-built automated quoting for Australian sectors where the fastest response almost always gets the work.</p>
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
                  Automated Quoting vs.{" "}
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                    Doing It Manually
                  </span>
                </h2>
                <p className="text-muted-foreground">See the real difference between running automated quoting and relying on your team to handle it the old way.</p>
              </div>
              <div className="overflow-hidden rounded-3xl border border-border/60 bg-white dark:bg-black shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border/50 bg-slate-50 dark:bg-black">
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Feature</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-primary">Automated Quoting</th>
                        <th className="p-6 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Manual Process</th>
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
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] mb-10">Works with the tools your team already relies on</p>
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
                  Real Numbers from Real{" "}
                  <span className="bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
                    Australian Businesses
                  </span>
                </h2>
                <p className="text-muted-foreground">These are the actual results businesses across Australia have seen after switching to automated quoting.</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                {[
                  { stat: "99.9%", label: "Quote Response Rate", color: "text-rose-500", bg: "bg-rose-500/10" },
                  { stat: "< 1s", label: "Average Quote Delivery Time", color: "text-violet-500", bg: "bg-violet-500/10" },
                  { stat: "42%", label: "More Jobs Won After Switching", color: "text-blue-500", bg: "bg-blue-500/10" },
                  { stat: "78%", label: "Reduction in Quoting Costs Compared to Staff", color: "text-emerald-500", bg: "bg-emerald-500/10" },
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
                  FAQ's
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
              <h3 className="text-xl font-bold text-foreground mb-8 text-center">Explore More AI Automation Solutions</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { title: "Live Call Transfers", href: "/au/solution/live-call-transfers", color: "text-violet-600" },
                  { title: "Automated Email", href: "/au/solution/automated-email", color: "text-blue-600" },
                  { title: "AI Appointment Booking", href: "/au/solution/ai-appointment-booking", color: "text-emerald-600" },
                  { title: "API Integrations", href: "/au/solution/api-integrations", color: "text-orange-600" },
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
                  Start Sending Automated Quotes Across Australia Today
                </h2>
                <p className="mb-10 text-lg text-white/80 leading-relaxed">
                  More than 1,500 businesses across Australia are already using this system to respond to every inquiry on the spot, win more jobs, and take the manual work out of quoting.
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