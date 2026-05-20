import { motion } from "framer-motion";
import { Zap, Shield, Heart, Globe, Phone, Users, TrendingUp, Award, AlertCircle, CheckCircle2, Clock, DollarSign, PhoneOff, BrainCircuit, Rocket, Building2, Stethoscope, Wrench, Scale, ShoppingCart, GraduationCap, Star, Quote } from "lucide-react";
import { Link } from "wouter";
import PublicPageLayout from "@/components/public-page-layout";

const fadeInUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

const values = [
  { icon: Zap, title: "Speed Without Compromise", desc: "Businesses deserve AI that acts instantly. No lag, no dropped context, no moments where a caller feels unattended. Fast and right, every time.", color: "from-yellow-500 to-orange-500" },
  { icon: Shield, title: "Trust and Transparency", desc: "We do not sell your data. We operate with full regulatory compliance and keep everything straightforward so businesses can trust what they are deploying.", color: "from-blue-500 to-indigo-500" },
  { icon: Heart, title: "Customer Obsession", desc: "Every feature in Callacy started as a real problem a business owner told us about. We build what people actually need, not what looks good on a feature list.", color: "from-pink-500 to-rose-500" },
  { icon: Globe, title: "Global Accessibility", desc: "Enterprise-grade AI voice should be available to every business everywhere, regardless of size. We build and price Callacy with that principle at the center.", color: "from-emerald-500 to-teal-500" },
];

const stats = [
  { value: "50,000+", label: "Calls Daily" },
  { value: "2,400+", label: "Businesses Served" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "140+", label: "Countries Reached" },
];

const impactStats = [
  { value: "43%", label: "Reduction in missed calls within the first month" },
  { value: "2.3x", label: "Increase in booked appointments per week" },
  { value: "12 hrs", label: "Staff time recovered every single week" },
];

const problems = [
  {
    icon: PhoneOff,
    title: "Missed Calls Mean Missed Revenue",
    desc: "Research shows 85% of callers who cannot reach a business do not try again. For busy service businesses, one unanswered call can mean a lost customer and a lost referral chain.",
    color: "from-red-500 to-rose-600",
  },
  {
    icon: Clock,
    title: "Customers Do Not Call Only During Business Hours",
    desc: "Inquiries arrive at 9 PM. Bookings happen on Sundays. Most businesses have no way to handle calls after 5 PM without paying for round-the-clock staffing.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: DollarSign,
    title: "A Receptionist Is Not Always an Option",
    desc: "Hiring, training, and keeping front desk staff is costly. They take sick days, breaks, and holidays. Small businesses often simply cannot afford consistent coverage at the desk.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: AlertCircle,
    title: "Phone Menus Push Customers Away",
    desc: "67% of callers hang up the moment they hit a touch-tone menu. They rang because they wanted to speak to someone, not press numbers. Old IVR systems lose leads before they even begin.",
    color: "from-blue-500 to-indigo-600",
  },
];

const solutions = [
  { text: "Answers every call instantly, 24 hours a day, 7 days a week, 365 days a year" },
  { text: "Understands natural speech and caller intent without rigid scripts or menus" },
  { text: "Books appointments, qualifies leads, and follows up autonomously" },
  { text: "Escalates complex situations to a live human agent seamlessly" },
  { text: "Runs outbound campaigns, follow-up calls, and automated workflows" },
  { text: "Costs a fraction of a full-time receptionist with zero sick days" },
];

const industries = [
  { icon: Stethoscope, name: "Healthcare and Clinics", desc: "Appointment booking, patient intake, prescription reminders" },
  { icon: Scale, name: "Legal Firms", desc: "Client intake, consultation scheduling, case status updates" },
  { icon: Wrench, name: "Trades and Home Services", desc: "Job booking, quote requests, technician dispatch" },
  { icon: Building2, name: "Real Estate", desc: "Lead qualification, showing scheduling, property inquiries" },
  { icon: ShoppingCart, name: "Retail and E-Commerce", desc: "Order status, returns, customer support at scale" },
  { icon: GraduationCap, name: "Education", desc: "Enrollment inquiries, class scheduling, parent communications" },
];

const differentiators = [
  {
    number: "01",
    title: "True Conversational AI",
    desc: "Callacy does not follow a script. It understands context, handles interruptions, and responds the way a skilled human receptionist would, naturally and without friction.",
  },
  {
    number: "02",
    title: "Operational in 30 Minutes",
    desc: "No developers needed. Describe your business in plain English, connect your number, and go live. Most businesses are answering calls through Callacy within half an hour.",
  },
  {
    number: "03",
    title: "Natural Language Workflow Automation",
    desc: "Describe a process once in plain English and Callacy turns it into a live, multi-step workflow including calls, scheduling, follow-ups, and CRM updates.",
  },
  {
    number: "04",
    title: "Built for Agencies Too",
    desc: "The only AI calling platform built from the ground up for white-label agencies. Manage client accounts, set custom pricing, and launch under your own brand with no overhead.",
  },
];

const testimonials = [
  {
    quote: "We were losing four or five bookings a week because the team was too busy to get to the phone. Callacy fixed that on day one. Our calendar has not had a gap since.",
    name: "Sarah K.",
    role: "Owner, independent dental clinic",
  },
  {
    quote: "I am a one-man plumbing business. I cannot answer calls when I am under someone's floor. Callacy books the jobs while I work. I came home Friday to six confirmed bookings I never had to stop for.",
    name: "Marcus T.",
    role: "Sole trader, plumbing and heating",
  },
  {
    quote: "Our front desk was overwhelmed during peak hours and we could not justify another hire just for calls. Callacy handles the overflow and sounds more professional than I expected.",
    name: "Priya N.",
    role: "Practice manager, physiotherapy clinic",
  },
];

export default function About() {
  return (
    <PublicPageLayout
      title="About Callacy AI – Built for Businesses Too Busy to Miss a Call"
      description="Callacy is created for every business owner who is too deep in the work to answer every ring. We make sure that whoever calls your business always reaches a voice that listens, responds, and gets things done."
    >
      {/* ── Hero ── */}
      <section aria-label="About Callacy AI" className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="initial" animate="animate" variants={stagger}>
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Award className="w-4 h-4" />
              Our Story
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Built for businesses that are{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                too busy to miss a call
              </span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Callacy is created for every business owner who is too deep in the work to answer every ring. We make sure that whoever calls your business always reaches a voice that listens, responds, and gets things done.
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

      {/* ── Our Story ── */}
      <section aria-label="Callacy AI origin story" className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <Award className="w-4 h-4" />
              Our Story
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-6">
              How Callacy{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Came to Be</span>
            </motion.h2>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="bg-white/60 dark:bg-white/5 rounded-3xl border border-slate-200/50 dark:border-white/10 p-10">
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed mb-5">
              Callacy started with something every business owner knows too well. You are in the middle of a job, a patient, or a meeting. Your phone rings. You cannot get to it. By the time you do, that caller is already talking to someone else.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed mb-5">
              We heard this story from hundreds of business owners across trades, healthcare, legal, and retail. The problem was the same every time: not a lack of effort, just a lack of capacity.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
              So in 2026 we built Callacy. An AI voice agent smart enough that callers never realize they are not speaking to a human. It picks up every call, handles the conversation, books the appointment, and only passes things to your team when a human is genuinely needed. Today Callacy answers over 50,000 calls a day for businesses across 140 countries.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── The Problem ── */}
      <section aria-label="Problems Callacy AI solves for businesses" className="py-24 px-4 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-700/10 border border-red-700/20 text-red-700 text-sm font-semibold mb-6">
              <AlertCircle className="w-4 h-4" />
              The Problem We Set Out to Solve
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              We Talked to Hundreds of{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Business Owners</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              The stories were consistent: phones ringing at 9 PM with no one to answer, leads lost to competitors who picked up first, reception staff overwhelmed during peak hours. The problems were predictable and completely solvable.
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
      <section aria-label="Callacy AI mission and solution" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <Rocket className="w-4 h-4" />
              Our Mission
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              What We Are Here to Do
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl font-medium text-foreground max-w-3xl mx-auto leading-relaxed mb-6">
              No business should ever lose a customer simply because they were too busy doing the work to answer the phone.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We are making AI voice technology accessible to every business, from a local dental clinic to a global enterprise, so that any team can deploy an intelligent phone agent in minutes, not months.
            </motion.p>
          </motion.div>

          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {solutions.map((s) => (
              <motion.div key={s.text} variants={fadeInUp}
                className="flex items-start gap-3 p-4 bg-white/60 dark:bg-white/5 rounded-xl border border-slate-200/50 dark:border-white/10">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm text-muted-foreground leading-relaxed">{s.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Why Businesses Switch ── */}
      <section aria-label="Callacy AI business impact metrics" className="py-20 px-4 bg-gradient-to-r from-red-700 to-red-800">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Businesses Switch to Callacy
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-red-100 text-lg max-w-2xl mx-auto">
              On average, businesses using Callacy AI see measurable results within the first month.
            </motion.p>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-3 gap-8 text-center text-white">
            {impactStats.map((s) => (
              <motion.div key={s.label} variants={fadeInUp}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-5xl font-bold mb-3">{s.value}</div>
                <div className="text-red-100 text-sm leading-relaxed">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Why Callacy ── */}
      <section aria-label="Why businesses choose Callacy AI" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Why Businesses Choose{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Callacy</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our AI phone agents do not just answer calls. They understand context, take real action, and drive business outcomes around the clock.
            </motion.p>
          </motion.div>

          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-2 gap-6">
            {differentiators.map((d) => (
              <motion.div key={d.title} variants={fadeInUp}
                className="flex gap-5 p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10 hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform text-white font-bold text-sm">
                  {d.number}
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
      <section aria-label="Industries Callacy AI serves" className="py-24 px-4 bg-slate-50/50 dark:bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Trusted Across Every Industry
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From solo clinicians to multi-location enterprises, Callacy AI adapts to the unique communication needs of your industry out of the box.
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

      {/* ── Testimonials ── */}
      <section aria-label="What Callacy AI customers say" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              What Our Customers Say
            </motion.h2>
          </motion.div>

          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <motion.div key={t.name} variants={fadeInUp}
                className="flex flex-col gap-4 p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10 hover:shadow-md transition-shadow">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  "{t.quote}"
                </p>
                <div>
                  <p className="font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Values ── */}
      <section aria-label="Callacy AI company values" className="py-24 px-4 bg-slate-50/50 dark:bg-slate-900/50">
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
              Join thousands of busy businesses across 140 countries using Callacy to answer every call, fill their calendar, and grow without adding headcount.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://app.callacy.com/signup" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-white text-red-700 font-semibold hover:bg-red-50 transition-colors shadow-lg">
                Start Free Trial
              </a>
              <Link href="/us/docs" className="inline-flex items-center justify-center px-8 py-3 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors">
                Read the Docs
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </PublicPageLayout>
  );
}
