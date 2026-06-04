import { motion } from "framer-motion";
import { Zap, Shield, Heart, Globe, Award, AlertCircle, CheckCircle2, Clock, DollarSign, PhoneOff, BrainCircuit, Rocket, Stethoscope, Wrench, Home, Key, Building2, Star } from "lucide-react";
import { Link } from "wouter";
import PublicPageLayout from "@/components/public-page-layout";

const fadeInUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

const stats = [
  { value: "50,000+", label: "Calls Daily" },
  { value: "2,400+", label: "Businesses Served" },
  { value: "99.9%",  label: "Uptime SLA" },
  { value: "140+",   label: "Countries Reached" },
];

const problems = [
  {
    icon: PhoneOff,
    stat: "85% don't call back",
    title: "Missed calls mean missed revenue",
    desc: "Studies show 85% of callers who can't reach a business won't call back. For a service business, that isn't just a lost call. It's a lost job, a lost patient, a lost client, and often a lost referral down the line.",
    color: "from-red-500 to-rose-600",
  },
  {
    icon: Clock,
    stat: "Nights and weekends",
    title: "No coverage after hours",
    desc: "Customers call when it's convenient for them, not when you're open. Emergencies come in on Saturday mornings. New leads inquire at 10 PM. Most businesses have no way to handle that without paying for around-the-clock staff.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: DollarSign,
    stat: "$40K+ per year",
    title: "Front desk staff are expensive",
    desc: "A full-time receptionist earns $40,000 or more annually before benefits, yet still takes sick days, lunch breaks, and vacations. For small and growing businesses, that's a significant overhead for coverage that still has gaps.",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: AlertCircle,
    stat: "67% hang up",
    title: "Phone trees kill your conversions",
    desc: "67% of callers hang up rather than navigate a menu. Nobody wants to press 1 for sales and 2 for support. By the time they've heard three options, they've already opened Google to find someone else.",
    color: "from-blue-500 to-indigo-600",
  },
];

const solutions = [
  "Answers every call, 24/7/365, no exceptions",
  "Books appointments and qualifies leads automatically",
  "Understands natural speech, no scripts or menus",
  "Escalates to your team only when it truly matters",
  "Runs outbound follow-ups and automated workflows",
  "Costs a fraction of a full-time hire, zero sick days",
];

const impactStats = [
  { value: "43%",    label: "Fewer missed calls in month one" },
  { value: "2.3x",   label: "More appointments booked weekly" },
  { value: "12 hrs", label: "Staff time back every week" },
];

const differentiators = [
  {
    number: "01",
    title: "True Conversational AI",
    desc: "Callacy doesn't follow a script. It listens, understands context, handles interruptions, and responds the way a great receptionist would. Callers get answers, not menus.",
  },
  {
    number: "02",
    title: "Operational in 30 Minutes",
    desc: "No developers, no IT team, no lengthy onboarding. Use our Smart Prompt Generator, connect your number, and go live. Most businesses are up and running the same day.",
  },
  {
    number: "03",
    title: "Natural Language Workflow Automation",
    desc: "Describe any business process in plain English, and Callacy builds it into a live multi-step workflow complete with calls, scheduling, follow-ups, and CRM updates.",
  },
  {
    number: "04",
    title: "Built for Agencies, Too",
    desc: "The only AI calling platform built from the ground up for white-label use. Manage multiple client accounts, set your own pricing, and launch under your brand with no overhead.",
  },
];

const industries = [
  { icon: Wrench,      name: "HVAC",        slug: "/industries/hvac",        desc: "Service scheduling, emergency dispatch, seasonal tune-up campaigns, quote requests, after-hours coverage" },
  { icon: Home,        name: "Plumbing",    slug: "/industries/plumbing",    desc: "Emergency call handling, job booking, technician dispatch, quote follow-ups, weekend availability" },
  { icon: Zap,         name: "Electrical",  slug: "/industries/electrician", desc: "Service requests, emergency dispatch, project estimates, permit inquiries, job scheduling" },
  { icon: Stethoscope, name: "Dental",      slug: "/industry/dental",        desc: "New patient scheduling, appointment reminders, cancellation handling, insurance questions, after-hours intake" },
  { icon: Building2,   name: "Real Estate", slug: "/industries/real-estate", desc: "Lead qualification, showing requests, property inquiries, buyer and seller follow-ups, open house scheduling" },
  { icon: Key,         name: "Locksmith",   slug: "/industries/locksmith",   desc: "Emergency lockout response, key duplication requests, commercial lock inquiries, service area coverage" },
];

const testimonials = [
  {
    quote: "We were losing four or five new patient calls a week just because the front desk was slammed. Callacy handles the overflow, and our schedule has been fully booked since week one.",
    name: "Sarah K.",
    role: "Practice Owner, Dental Clinic",
  },
  {
    quote: "I run a one-person plumbing operation. I can't answer calls when I'm on a job. Callacy books everything for me. I came home last Friday to six confirmed jobs I didn't have to stop working for.",
    name: "Marcus T.",
    role: "Owner, Plumbing and Heating",
  },
  {
    quote: "Hiring another receptionist just for call overflow wasn't in the budget. Callacy solved it for a fraction of the cost and honestly handles calls better than I expected any AI to.",
    name: "Priya N.",
    role: "Practice Manager, Physical Therapy Clinic",
  },
];

const values = [
  {
    icon: Zap,
    title: "Speed Without Compromise",
    desc: "Every caller expects to be helped immediately. We build for instant response, zero lag, and no dropped context, so your business never keeps a customer waiting.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Shield,
    title: "Trust and Transparency",
    desc: "We never sell your data. We operate with full regulatory compliance and keep our terms straightforward. You should always know exactly what you're getting.",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: Heart,
    title: "Customer Obsession",
    desc: "Every feature we ship started as a real problem a real business owner brought to us. We build what actually solves things, not what looks good in a product demo.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Globe,
    title: "Accessible to Every Business",
    desc: "A two-person contractor operation deserves the same quality of phone coverage as a national healthcare network. We price and build Callacy with that in mind from day one.",
    color: "from-emerald-500 to-teal-500",
  },
];

export default function About() {
  return (
    <PublicPageLayout
      title="About Callacy – Built for Businesses Too Busy to Miss a Call"
      description="Callacy was built to ensure no business ever loses a customer just because they were too busy to pick up the phone. AI voice agents that answer, book, and act 24/7."
    >
      <div className="dark:bg-black">
      {/* Hero */}
      <section aria-label="About Callacy" className="relative py-24 px-4">
        <div className="pointer-events-none absolute inset-0" style={{background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(185,10,10,0.18) 0%, transparent 70%)'}} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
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
              Every day, business owners lose customers not because they don't care, but because they're in the middle of their work. Callacy was built to ensure it never costs you a lead again.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section aria-label="Callacy platform statistics" className="py-16 bg-gradient-to-r from-red-700 to-red-800">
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

      {/* Our Story */}
      <section aria-label="Callacy origin story" className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-10">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <Award className="w-4 h-4" />
              Founded 2026
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Our{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Story</span>
            </motion.h2>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="bg-white/60 dark:bg-white/5 rounded-3xl border border-slate-200/50 dark:border-white/10 p-10 space-y-5">
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
              We talked to hundreds of business owners before we wrote a single line of code. A plumber lost three jobs in one afternoon because he couldn't answer his phone on a job site. A dental office manager watches new patient calls go to voicemail during a fully booked Tuesday. A solo attorney is missing consultation requests over the weekend.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
              Different businesses, same story: too busy doing the work to catch every call, and every missed call walks straight to a competitor.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
              Callacy was built to fix that. An AI voice agent so natural that callers never realize they aren't speaking with your team. It handles the call, books the appointment, captures the lead, and gets out of the way so you can stay focused on the work that grows your business.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* The Problem */}
      <section aria-label="Problems Callacy solves" className="py-24 px-4 bg-slate-50/50 dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-700/10 border border-red-700/20 text-red-700 text-sm font-semibold mb-6">
              <AlertCircle className="w-4 h-4" />
              The Problem We Set Out to Solve
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              We talked to hundreds of{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">business owners</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              The stories were consistent: phones ringing at 9 PM with no one to answer, leads lost to competitors who answered first, and front desk staff overwhelmed during peak hours. The problems were predictable and completely solvable.
            </motion.p>
          </motion.div>

          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-2 gap-6">
            {problems.map((p) => (
              <motion.div key={p.title} variants={fadeInUp}
                className="flex gap-5 p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center shrink-0 shadow-md`}>
                  <p.icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-bold text-red-600 uppercase tracking-wide mb-1">{p.stat}</div>
                  <h3 className="font-semibold text-foreground mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Mission */}
      <section aria-label="Callacy mission" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <Rocket className="w-4 h-4" />
              What We're Here to Do
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Our Mission
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl font-medium text-foreground max-w-3xl mx-auto leading-relaxed mb-4">
              No business should lose a customer just because they were too busy doing great work to pick up the phone.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We're making intelligent AI voice agents available to every business, whether you're a one-person shop or a multi-location operation, so you can deploy a phone agent in minutes and never miss a revenue opportunity again.
            </motion.p>
          </motion.div>

          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {solutions.map((s) => (
              <motion.div key={s} variants={fadeInUp}
                className="flex items-start gap-3 p-4 bg-white/60 dark:bg-white/5 rounded-xl border border-slate-200/50 dark:border-white/10">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-sm text-muted-foreground leading-relaxed">{s}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Businesses Switch */}
      <section aria-label="Callacy business impact" className="py-20 px-4 bg-gradient-to-r from-red-700 to-red-800">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Businesses Switch to Callacy
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-red-100 text-lg max-w-2xl mx-auto">
              On average, businesses using Callacy see a 43% reduction in missed calls, a 2.3x increase in booked appointments, and a recovery of over 12 hours of staff time per week within the first month.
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

      {/* Why Callacy */}
      <section aria-label="Why choose Callacy" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Why Businesses Choose{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">Callacy</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our AI phone agents don't just answer calls. They understand context, take real action, and drive business outcomes around the clock.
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

      {/* Industries */}
      <section aria-label="Industries Callacy serves" className="py-24 px-4 bg-slate-50/50 dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Trusted Across Every Industry
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From solo contractors to multi-location operations, Callacy adapts to exactly how your business handles calls, right out of the box.
            </motion.p>
          </motion.div>

          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {industries.map((ind) => (
              <Link key={ind.name} href={ind.slug}>
                <motion.div variants={fadeInUp}
                  className="flex flex-col items-center text-center gap-3 p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10 hover:shadow-md hover:border-red-200/50 transition-all group cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                    <ind.icon className="w-6 h-6 text-white" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm mb-1">{ind.name}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{ind.desc}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section aria-label="Customer testimonials" className="py-24 px-4">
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
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{t.quote}"</p>
                <div>
                  <p className="font-semibold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section aria-label="Callacy company values" className="py-24 px-4 bg-slate-50/50 dark:bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">Our Values</motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              The principles that guide everything we build.
            </motion.p>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}
            className="grid md:grid-cols-2 gap-6">
            {values.map((v) => (
              <motion.div key={v.title} variants={fadeInUp}
                className="flex gap-4 p-6 bg-white/60 dark:bg-white/5 rounded-2xl border border-slate-200/50 dark:border-white/10">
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

      {/* CTA */}
      <section aria-label="Get started with Callacy" className="py-20 px-4 bg-gradient-to-r from-red-700 to-red-800">
        <div className="max-w-3xl mx-auto text-center text-white">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to stop losing calls?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-red-100 text-lg mb-8 leading-relaxed">
              Join thousands of businesses using Callacy to answer every call, book more appointments, and grow without adding headcount.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://app.callacy.com/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-white text-red-700 font-semibold hover:bg-red-50 transition-colors shadow-lg"
              >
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
