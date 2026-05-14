import { motion } from "framer-motion";
import {
  Zap,
  Clock,
  Wifi,
  ShieldCheck,
  Rocket,
  TrendingUp,
  Calendar,
  Filter,
  Phone,
  CalendarCheck,
  MessageSquare,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

const featurePills = [
  { icon: Zap, label: "100%", sub: "No-Code" },
  { icon: Clock, label: "< 60s", sub: "To Compile" },
  { icon: Wifi, label: "Live", sub: "On Autopilot" },
  { icon: ShieldCheck, label: "Enterprise", sub: "Grade Security" },
];

const stats = [
  { icon: Rocket, value: "2.5M+", label: "Calls Automated" },
  { icon: Clock, value: "120K+", label: "Hours Saved" },
  { icon: TrendingUp, value: "35%", label: "More Bookings" },
  { icon: ShieldCheck, value: "99.9%", label: "Uptime SLA" },
];

const workflowSteps = [
  {
    num: 1,
    icon: Calendar,
    name: "Schedule",
    desc: "Every Monday 09:00 AM — recurring",
    color: "text-[#d21323]",
    iconBg: "bg-red-500/20",
    iconColor: "text-[#d21323]",
  },
  {
    num: 2,
    icon: Filter,
    name: "Filter",
    desc: "Leads from last 7 days, no booking",
    color: "text-purple-400",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
  },
  {
    num: 3,
    icon: Phone,
    name: "Call",
    desc: "Outbound AI call — re-engagement",
    color: "text-green-400",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
  },
  {
    num: 4,
    icon: CalendarCheck,
    name: "Book",
    desc: "If interested → auto-book calendar",
    color: "text-green-400",
    iconBg: "bg-green-500/20",
    iconColor: "text-green-400",
  },
  {
    num: 5,
    icon: MessageSquare,
    name: "SMS",
    desc: "No answer → follow-up in 2 hours",
    color: "text-purple-400",
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
  },
];

const waveHeights = [8, 14, 22, 30, 38, 42, 38, 30, 22, 40, 50, 40, 28, 18, 28, 40, 48, 40, 26, 16, 30, 44, 52, 44, 32, 20, 14, 22, 30, 18];

export default function JustDescribeIt() {
  return (
    <section
      className="relative w-full py-20 overflow-hidden"
      style={{
  background:" url('/background6.png')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
}}
    >
      {/* subtle red background glow */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(180,0,0,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto ">
        {/* ── Top two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 items-start">

          {/* ── LEFT ── */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-6 col-span-5"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 self-start rounded-full px-4 py-1.5 border border-red-700/40 bg-red-950/40">
              <ArrowRight className="w-3 h-3 text-[#d21323]" />
              <span className="text-[#d21323] text-xs font-semibold uppercase tracking-widest">
                Natural Language Workflow Automation
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
              Just <span className="text-[#d21323]">Describe It.</span>
              <br />
              AI Does the Rest.
            </h2>

            {/* Subtitle */}
            <p className="text-gray-400 text-base leading-relaxed max-w-md">
              Type a workflow in plain English. Callacy compiles it into a live,{" "}
              <span className="text-[#d21323] font-medium">multi-step</span> business workflow —
              real phone calls, scheduled execution, follow-ups, all running{" "}
              <span className="text-[#d21323] font-medium">on autopilot.</span>
            </p>

            {/* Feature pills */}
           <div className="grid grid-cols-4 rounded-2xl overflow-hidden border border-red-500/10 bg-black/20">
  {featurePills.map(({ icon: Icon, label, sub }, i) => (
    <div
      key={sub}
      className="
        flex items-center gap-3 px-4 py-3
        border-r border-red-500/15 last:border-r-0
      "
    >
      <div
        className="
          flex h-10 w-10 shrink-0 items-center justify-center rounded-full
          bg-red-950/35 border border-red-500/20
          shadow-[0_0_16px_rgba(255,0,0,0.22)]
        "
      >
        <Icon className="h-7 w-7 text-[#d21323]" strokeWidth={1.5} />
      </div>

      <div>
        <div className="text-[13px] font-bold leading-none text-white">
          {label}
        </div>
        <div className="mt-1 text-[11px] leading-none text-white/55">
          {sub}
        </div>
      </div>
    </div>
  ))}
</div>

            {/* CTA */}
            <div className="flex flex-col col-span-8 gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3  text-white rounded-xl w-[60%] border border-red-500/45 bg-gradient-to-r from-[#3a0000] via-[#190000] to-[#3a0000] px-8 py-3 shadow-[0_0_20px_rgba(255,0,0,0.32),inset_0_0_18px_rgba(255,0,0,0.15)]"
                style={{ boxShadow: "0 0 24px rgba(220,38,38,0.4)" }}
              >
                Build Your First Workflow Free
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <ShieldCheck className="w-4 h-4 text-gray-500" />
                No credit card needed.
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT CARD ── */}
         <motion.div
  initial={{ opacity: 0, x: 24 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.55, delay: 0.1 }}
  className="relative overflow-hidden rounded-[22px] border col-span-7 border-red-500/45 bg-[#080000]"
  style={{
    background:
      "radial-gradient(circle at 80% 45%, rgba(255,0,0,0.22), transparent 34%), linear-gradient(145deg,#120000 0%,#050000 65%,#100000 100%)",
    boxShadow:
      "0 0 35px rgba(255,0,0,0.28), inset 0 0 40px rgba(255,0,0,0.12)",
  }}
>
  {/* top glow */}
  <div className="absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-80" />

  {/* Window chrome */}
  <div className="relative z-10 flex items-center justify-between px-5 py-4">
    <div className="flex items-center gap-4">
      <div className="flex gap-2">
        <span className="h-3 w-3 rounded-full bg-red-500 shadow-[0_0_8px_rgba(255,0,0,0.9)]" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-green-500" />
      </div>

      <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#d21323]">
        Your Instruction
      </span>
    </div>

    <div className="flex items-center gap-2">
      <span className="h-2 w-2 animate-pulse rounded-full bg-red-500 shadow-[0_0_8px_red]" />
      <span className="text-xs font-semibold text-[#d21323]">Live</span>
    </div>
  </div>

  {/* Quote + Waveform */}
  <div className="relative z-10 grid grid-cols-[1.25fr_1fr] gap-6 px-7 pb-4 pt-2">
    <div className="flex gap-3">
      <span className="mt-[-4px] text-5xl font-black leading-none text-[#d21323]">
        “
      </span>

      <p className="max-w-[430px] text-[16px] font-medium leading-8 text-white/85">
        Every Monday at 9 AM, call all leads from last week who didn&apos;t
        book, remind them of our offer, and if they&apos;re interested — book
        them in. If no answer, send a follow-up SMS 2 hours later.
        <span className="ml-1 text-2xl font-black text-[#d21323]">”</span>
      </p>
    </div>

    <div className="flex items-center justify-end gap-[3px] overflow-hidden">
     <video autoPlay loop muted playsInline className=" mx-auto top-0 s w-full h-full object-cover z-0"> <source src="/waves.mp4" type="video/mp4" /> </video>
    </div>
  </div>

  {/* AI Compiling button */}
  <div className="relative z-10 flex justify-center pb-7 pt-1">
    <div className="flex items-center gap-3 rounded-xl border border-red-500/45 bg-gradient-to-r from-[#3a0000] via-[#190000] to-[#3a0000] px-8 py-3 shadow-[0_0_20px_rgba(255,0,0,0.32),inset_0_0_18px_rgba(255,0,0,0.15)]">
      <Zap className="h-5 w-5 fill-red-500 text-[#d21323]" />
      <span className="text-[15px] font-semibold text-white/90">
        AI Compiling Workflow...
      </span>
    </div>
  </div>

  {/* Stats row */}
  <div className="relative z-10 grid grid-cols-4 gap-4 px-7 pb-7">
    {stats.map(({ icon: Icon, value, label }) => (
      <div
        key={label}
        className="flex min-h-[82px] justify-start items-center gap-4 rounded-xl border border-red-500/25 bg-gradient-to-br from-[#320000]/80 to-[#090000]/90 px-5 shadow-[inset_0_0_22px_rgba(255,0,0,0.08)]"
      >
        <Icon className="h-10 w-10 shrink-0 text-[#d21323]" strokeWidth={1.5}/>

        <div>
          <div className="text-[24px] font-extrabold leading-none text-white">
            {value}
          </div>
          <div className="mt-2 text-[11px] font-medium text-white/55">
            {label}
          </div>
        </div>
      </div>
    ))}
    
  </div>
</motion.div>
        </div>

        {/* ── COMPILED WORKFLOW CARD ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-10 rounded-2xl overflow-hidden"
          style={{
            background: "linear-gradient(145deg, #0f0000, #080000)",
            border: "1px solid rgba(220,38,38,0.25)",
            boxShadow: "0 0 30px rgba(180,0,0,0.1)",
          }}
        >
          {/* Card header */}
          <div
            className="flex items-center justify-between px-6 py-3 border-b border-red-900/25"
            style={{ background: "rgba(0,0,0,0.3)" }}
          >
            <span className="text-[#d21323] text-xs font-bold uppercase tracking-widest">
              Compiled Workflow — 5 Steps
            </span>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-green" />
              <span className="text-green-400 text-xs font-medium">All Systems Operational</span>
            </div>
          </div>

          {/* Steps */}
          <div className="divide-y divide-red-900/20">
            {workflowSteps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                className="flex items-center gap-4 px-6 py-4 
bg-gradient-to-r from-[#220000] via-[#120000] to-black
hover:from-[#0a0000] hover:via-[#180000] hover:to-black
transition-all duration-300 cursor-pointer"
              >
                {/* Step number */}
                <div
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-[#d21323] border border-red-800/50"
                  style={{ background: "rgba(180,0,0,0.15)" }}
                >
                  {step.num}
                </div>

                {/* Icon */}
                <div className={`flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center ${step.iconBg}`}>
                  <step.icon className={`w-4 h-4 ${step.iconColor}`} />
                </div>

                {/* Name */}
                <span className={`font-bold text-sm w-20 flex-shrink-0 ${step.color}`}>
                  {step.name}
                </span>

                {/* Description */}
                <span className="flex-1 text-gray-400 text-sm">{step.desc}</span>

                {/* Active badge */}
                <span className="flex-shrink-0 px-3 py-1 rounded-md text-xs font-semibold text-green-400 border border-green-700/40 bg-green-950/30">
                  Active
                </span>

                {/* Chevron */}
                <ChevronRight className="w-4 h-4 text-gray-600 flex-shrink-0" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
