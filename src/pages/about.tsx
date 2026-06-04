import { motion } from "framer-motion";
import { Zap, Shield, Heart, Globe, Phone, Users, TrendingUp, Award, AlertCircle, CheckCircle2, Clock, DollarSign, PhoneOff, BrainCircuit, Rocket, Building2, Stethoscope, Wrench, Scale, ShoppingCart, GraduationCap } from "lucide-react";
import { Link } from "wouter";
import PublicPageLayout from "@/components/public-page-layout";

const fadeInUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

const values = [
  { icon: Zap, title: "Speed Without Compromise", desc: "We believe businesses deserve AI that acts instantly — no lag, no dropped context, no missed opportunities.", color: "from-yellow-500 to-orange-500" },
  { icon: Shield, title: "Trust & Transparency", desc: "Security and honesty are at our core. We never sell data and operate with full regulatory compliance.", color: "from-blue-500 to-indigo-500" },
  { icon: Heart, title: "Customer Obsession", desc: "Every feature starts with a real business problem. We build what our customers actually need.", color: "from-pink-500 to-rose-500" },
  { icon: Globe, title: "Global Accessibility", desc: "Making enterprise-grade AI voice accessible to every business, everywhere, at any size.", color: "from-emerald-500 to-teal-500" },
];

const stats = [
  { value: "50,000+", label: "Calls Handled Daily" },
  { value: "2,400+", label: "Businesses Served" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "140+", label: "Countries Reached" },
];

const problems = [
  {
    icon: PhoneOff,
    title: "Missed Calls = Missed Revenue",
    desc: "Studies show 85% of callers who can't reach a business will not call back. For service businesses, a single missed call can mean thousands in lost revenue — every single day.",
    color: "from-red-500 to-rose-600",
  },
  {
    icon: Clock,
    title: "No 24/7 Coverage",
    desc: "Customers call outside business hours. Emergencies happen on weekends. Most businesses have no way to handle calls after 5 PM without paying for round-the-clock staff.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: DollarSign,
    title: "Front Desk Staff is Expensive",
    desc: "Hiring, training, and retaining receptionists is costly — and they still take sick days, lunch breaks, and vacations. Small businesses often can't afford consistent coverage.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: AlertCircle,
    title: "IVR Systems Kill Conversions",
    desc: "Traditional phone trees and IVR menus frustrate callers. 67% of customers hang up rather than navigate a menu. Businesses lose leads before the conversation even starts.",
    color: "from-blue-500 to-indigo-600",
  },
];

const solutions = [
  { icon: CheckCircle2, text: "Answers every call instantly — 24 hours a day, 7 days a week, 365 days a year" },
  { icon: CheckCircle2, text: "Understands natural speech and caller intent without rigid scripts or menus" },
  { icon: CheckCircle2, text: "Books appointments, qualifies leads, and follows up — autonomously" },
  { icon: CheckCircle2, text: "Escalates complex situations to a live human agent seamlessly" },
  { icon: CheckCircle2, text: "Runs outbound campaigns, follow-up calls, and automated workflows" },
  { icon: CheckCircle2, text: "Costs a fraction of a full-time receptionist — with zero sick days" },
];

const industries = [
  { icon: Stethoscope, name: "Healthcare & Clinics", desc: "Appointment booking, patient intake, prescription reminders" },
  { icon: Scale, name: "Legal Firms", desc: "Client intake, consultation scheduling, case status updates" },
  { icon: Wrench, name: "Trades & Home Services", desc: "Job booking, quote requests, technician dispatch" },
  { icon: Building2, name: "Real Estate", desc: "Lead qualification, showing scheduling, property inquiries" },
  { icon: ShoppingCart, name: "Retail & E-Commerce", desc: "Order status, returns, customer support at scale" },
  { icon: GraduationCap, name: "Education", desc: "Enrollment enquiries, class scheduling, parent communications" },
];

const differentiators = [
  {
    icon: BrainCircuit,
    title: "True Conversational AI",
    desc: "Callacy doesn't follow a script. It understands context, handles interruptions, and responds naturally — just like a skilled human receptionist would.",
  },
  {
    icon: Rocket,
    title: "Operational in 30 Minutes",
    desc: "No developers needed. Create your AI agent using our Smart Prompt Generator, connect your phone number, and go live. Most businesses are up and running in under 30 minutes.",
  },
  {
    icon: TrendingUp,
    title: "Natural Language Workflow Automation",
    desc: "Describe a business workflow in plain English and our AI compiles it into a live, multi-step automation — complete with real calls, schedules, follow-ups, and CRM updates.",
  },
  {
    icon: Users,
    title: "Built for Agencies Too",
    desc: "Callacy is the only AI calling platform built from the ground up for white-label agencies. Manage multiple client accounts, set custom pricing, and launch under your own brand.",
  },
];

export default function About() {
  return (
    <PublicPageLayout
      title="About Callacy AI – Our Mission to Eliminate Missed Business Calls"
      description="Callacy AI was built to solve a critical problem: businesses losing revenue from missed calls, poor IVR systems, and the high cost of 24/7 staff. Learn how we're changing business phone communication with intelligent AI voice agents."
    >
      <div className="dark:bg-black">
      {/* ── Hero ── */}
      <section aria-label="About Callacy AI" className="relative py-24 px-4">
        <div className="pointer-events-none absolute inset-0" style={{background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(185,10,10,0.18) 0%, transparent 70%)'}} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial="initial" animate="animate" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Award className="w-4 h-4" />
              Our Story
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Built for Businesses That{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                Can't Afford to Miss a Call
              </span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
              Callacy AI was born from a simple truth: every missed call is a missed opportunity. We set out to give every business — from a solo tradesperson to a national enterprise — an AI voice agent so capable, callers never know they're not speaking to a human.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Today, Callacy handles over 50,000 calls daily for businesses across 140 countries — booking appointments, qualifying leads, running automated workflows, and escalating to humans when it matters most.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section aria-label="Callacy AI platform statistics" className="py-16 bg-gradient-to-r from-red-700 to-red-800">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeInUp}>
                <div className="text-4xl font-bold mb-1">{s.value}</div>
                <div className="text-red-100 text-sm">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── The Problem ── */}
      <section aria-label="Problems Callacy AI solves for businesses" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-700/10 border border-red-700/20 text-red-700 text-sm font-semibold mb-6">
              <AlertCircle className="w-4 h-4" />
              The Problem We Set Out to Solve
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Businesses Were Losing Customers{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Every Single Day</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We talked to hundreds of business owners. The stories were consistent: phones ringing at 9 PM with no one to answer, leads lost to competitors who picked up first, reception staff overwhelmed during peak hours. The problems were predictable — and completely solvable.
            </motion.p>
          </motion.div>

          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-2 gap-6">
            {problems.map((p) => (
              <motion.div key={p.title} variants={fadeInUp}
                className="flex gap-5 p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center shrink-0 shadow-md`}>
                  <p.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Our Mission + Solution ── */}
      <section aria-label="Callacy AI mission and solution" className="py-24 px-4 bg-slate-50/50 dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}>
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
                <Rocket className="w-4 h-4" />
                Our Mission
              </motion.div>
              <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-6">
                One AI Agent That Handles It All
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We're democratizing AI voice technology — making it possible for any business, from a local dental clinic to a global enterprise, to deploy intelligent AI phone agents in minutes, not months.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Founded in 2023, Callacy AI has grown from a bold idea to a platform trusted by thousands of businesses globally. Our AI phone agents don't just answer calls — they understand context, take real action, and drive business outcomes around the clock.
              </motion.p>
              <motion.ul variants={stagger} className="space-y-3" role="list">
                {solutions.map((s) => (
                  <motion.li key={s.text} variants={fadeInUp} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{s.text}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              className="bg-gradient-to-br from-red-700/10 to-rose-500/10 rounded-3xl p-8 border border-red-200/20">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Phone, label: "AI Voice Agents" },
                  { icon: Zap, label: "30-Min Setup" },
                  { icon: Users, label: "Multi-Tenant" },
                  { icon: TrendingUp, label: "Auto-Scales" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-2 p-4 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-medium">{label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-5 bg-white/70 dark:bg-white/5 rounded-2xl border border-slate-200/30 dark:border-white/10">
                <p className="text-sm font-semibold text-foreground mb-1">Why businesses switch to Callacy</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  On average, businesses using Callacy AI see a <strong className="text-foreground">43% reduction in missed calls</strong>, a <strong className="text-foreground">2.3× increase in booked appointments</strong>, and reclaim over <strong className="text-foreground">12 hours of staff time</strong> per week — within the first month.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Why Callacy ── */}
      <section aria-label="Why businesses choose Callacy AI" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Why Businesses Choose{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Callacy AI</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We didn't build another chatbot or IVR. We built a platform that thinks, speaks, and acts — turning every phone call into a business outcome.
            </motion.p>
          </motion.div>

          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-2 gap-6">
            {differentiators.map((d) => (
              <motion.div key={d.title} variants={fadeInUp}
                className="flex gap-5 p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10 hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform">
                  <d.icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{d.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{d.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Industries ── */}
      <section aria-label="Industries Callacy AI serves" className="py-24 px-4 bg-slate-50/50 dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Trusted Across Every Industry
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From solo clinicians to multi-location enterprises, Callacy AI adapts to the unique communication needs of your industry — out of the box.
            </motion.p>
          </motion.div>

          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {industries.map((ind) => (
              <motion.div key={ind.name} variants={fadeInUp}
                className="flex flex-col items-center text-center gap-3 p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10 hover:shadow-md hover:border-red-200/50 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <ind.icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">{ind.name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{ind.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Values ── */}
      <section aria-label="Callacy AI company values" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">Our Values</motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">The principles that guide everything we build.</motion.p>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 gap-6">
            {values.map((v) => (
              <motion.div key={v.title} variants={fadeInUp} className="flex gap-4 p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${v.color} flex items-center justify-center shrink-0`}>
                  <v.icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section aria-label="Get started with Callacy AI" className="py-20 px-4 bg-gradient-to-r from-red-700 to-red-800">
        <div className="max-w-3xl mx-auto text-center text-white">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Stop Losing Calls?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-red-100 text-lg mb-8 leading-relaxed">
              Join thousands of businesses using Callacy AI to answer every call, book more appointments, and grow without adding headcount.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://app.callacy.com/signup" className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-white text-red-700 font-semibold hover:bg-red-50 transition-colors shadow-lg">
                Start Free Trial — No Credit Card
              </a>
              <Link href="/docs" className="inline-flex items-center justify-center px-8 py-3 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors">
                Read the Docs
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
      </div>
    </PublicPageLayout>
  );
}
