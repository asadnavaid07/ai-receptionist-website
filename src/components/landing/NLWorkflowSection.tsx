import { m } from "framer-motion";
import { ArrowRight, Zap, MessageSquare, Brain, Clock, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer, getAnimation, getStaggerAnimation } from "./animations";
import { useShouldReduceAnimations } from "@/hooks/use-reduced-motion";

interface Props {
  isUS: boolean;
}

const usSteps = [
  {
    step: "01",
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Describe in Plain English",
    desc: "Write your workflow like you are explaining it to someone on your team. No code, no diagrams, no technical knowledge needed. Just say what you want to happen and when.",
    gradient: "from-blue-500 to-indigo-600",
    shadow: "shadow-blue-500/30",
    glow: "group-hover:shadow-blue-500/20",
    label: "bg-blue-50 dark:bg-blue-950/40 border-blue-200/80 dark:border-blue-800/50",
    tag: "text-blue-600 dark:text-blue-400",
  },
  {
    step: "02",
    icon: <Brain className="w-6 h-6" />,
    title: "Callacy Compiles the Plan",
    desc: "The system reads your instruction, extracts every task, timing, condition, and contact involved, and stitches it all into a structured automation in seconds.",
    gradient: "from-violet-500 to-purple-600",
    shadow: "shadow-violet-500/30",
    glow: "group-hover:shadow-violet-500/20",
    label: "bg-violet-50 dark:bg-violet-950/40 border-violet-200/80 dark:border-violet-800/50",
    tag: "text-violet-600 dark:text-violet-400",
  },
  {
    step: "03",
    icon: <Clock className="w-6 h-6" />,
    title: "Auto-Schedules and Runs",
    desc: " One-time or recurring. Daily, weekly, or on a specific date. It runs on whatever schedule your business needs, adjusted automatically for your timezone.",
    gradient: "from-amber-500 to-orange-500",
    shadow: "shadow-amber-500/30",
    glow: "group-hover:shadow-amber-500/20",
    label: "bg-amber-50 dark:bg-amber-950/40 border-amber-200/80 dark:border-amber-800/50",
    tag: "text-amber-600 dark:text-amber-400",
  },
  {
    step: "04",
    icon: <Phone className="w-6 h-6" />,
    title: "Real Calls, Real Actions",
    desc: "Your agent places actual outbound calls, locks in appointments, sends follow-ups, and keeps your records current. Hands stay off the wheel the entire time.",
    gradient: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-500/30",
    glow: "group-hover:shadow-emerald-500/20",
    label: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200/80 dark:border-emerald-800/50",
    tag: "text-emerald-600 dark:text-emerald-400",
  },
];

const auSteps = [
  {
    step: "01",
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Brief Callacy in Plain English",
    desc: "Tell Callacy what the front desk needs to do. Mention the tone, timing, exceptions, and anything else that matters. No code or technical setup required.",
    gradient: "from-blue-500 to-indigo-600",
    shadow: "shadow-blue-500/30",
    glow: "group-hover:shadow-blue-500/20",
    label: "bg-blue-50 dark:bg-blue-950/40 border-blue-200/80 dark:border-blue-800/50",
    tag: "text-blue-600 dark:text-blue-400",
  },
  {
    step: "02",
    icon: <Brain className="w-6 h-6" />,
    title: "Callacy Builds the Logic",
    desc: "The system reads what you wrote, pulls out every task and condition, lines up the contacts and timing, and stitches it into a working automation. You see exactly what was understood. Edit anything before it goes live.",
    gradient: "from-violet-500 to-purple-600",
    shadow: "shadow-violet-500/30",
    glow: "group-hover:shadow-violet-500/20",
    label: "bg-violet-50 dark:bg-violet-950/40 border-violet-200/80 dark:border-violet-800/50",
    tag: "text-violet-600 dark:text-violet-400",
  },
  {
    step: "03",
    icon: <Clock className="w-6 h-6" />,
    title: "Lock the Schedule",
    desc: "One-off. Daily. Weekly. Triggered by something happening. Whatever the schedule looks like, it runs on the right days and times. AEST and AEDT are handled automatically. Public holidays are respected without you having to remember.",
    gradient: "from-amber-500 to-orange-500",
    shadow: "shadow-amber-500/30",
    glow: "group-hover:shadow-amber-500/20",
    label: "bg-amber-50 dark:bg-amber-950/40 border-amber-200/80 dark:border-amber-800/50",
    tag: "text-amber-600 dark:text-amber-400",
  },
  {
    step: "04",
    icon: <Phone className="w-6 h-6" />,
    title: "Real Calls. Real Outcomes.",
    desc: "Callacy makes the calls. Books the jobs. Sends the quotes. Updates the CRM. Closes the loop with customers. You watch the dashboard or just check in at the end of the week. Either way, the front desk runs itself.",
    gradient: "from-emerald-500 to-teal-500",
    shadow: "shadow-emerald-500/30",
    glow: "group-hover:shadow-emerald-500/20",
    label: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200/80 dark:border-emerald-800/50",
    tag: "text-emerald-600 dark:text-emerald-400",
  },
];

const auTags = [
  { icon: "📞", label: "Real outbound calls" },
  { icon: "🔁", label: "Recurring schedules" },
  { icon: "📅", label: "Calendar booking" },
  { icon: "💬", label: "SMS follow-ups" },
  { icon: "🔍", label: "Lead filtering" },
  { icon: "🔄", label: "CRM sync" },
  { icon: "🧠", label: "Multi-step logic" },
  { icon: "🌍", label: "Timezone aware" },
  { icon: "✨", label: "Zero code required" },
  { icon: "⚡", label: "Sub-60s compile" },
];

const usTags = [
  { icon: "📞", label: "Real outbound calls" },
  { icon: "🔁", label: "Recurring schedules" },
  { icon: "📅", label: "Calendar booking" },
  { icon: "💬", label: "Follow-up messaging" },
  { icon: "🔍", label: "Lead filtering" },
  { icon: "🔄", label: "CRM sync" },
  { icon: "🧠", label: "Multi-step logic" },
  { icon: "🌍", label: "Timezone aware" },
  { icon: "✨", label: "Zero code required" },
  { icon: "⚡", label: "Sub-60s compile" },
];

export default function NLWorkflowSection({ isUS }: Props) {
  const shouldReduce = useShouldReduceAnimations();
  const steps = isUS ? usSteps : auSteps;
  const tags = isUS ? usTags : auTags;

  return (
    <section
      id="nl-workflow"
      aria-label="Natural Language Workflow Automation – Build AI Workflows in Plain English"
      className="py-32 cv-auto relative overflow-hidden "
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-background dark:bg-background dark:bg-[radial-gradient(ellipse_100%_55%_at_50%_0%,rgba(185,10,10,0.4),transparent_65%)] dark:bg-fixed" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-700/25 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-700/15 to-transparent" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 left-0 w-[550px] h-[550px] bg-red-600/8 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-rose-500/6 rounded-full blur-[110px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[250px] bg-red-700/4 rounded-full blur-[90px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Two-column hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center mb-28">
          {/* Left — text */}
          <m.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduce ? 0 : 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-700/10 border border-red-700/25 text-red-700 dark:text-red-400 text-sm font-semibold mb-7">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
              {isUS ?"Natural Language Workflow Automation":"No code. No flowcharts. No fluff."}
            </div>

            <h2 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-foreground leading-[1.08] mb-6">
              Just{" "}
              <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">
                {isUS?"Describe":"Type"} It{" "}
              </span>
              Callacy {isUS ?"Does":"Builds"} the Rest
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
              {isUS
                ? "Tell Callacy what you want your business to do. The way you would tell a new hire on their first morning over coffee. Callacy reads it, pulls out every step and condition, and turns it into a working automation in under 60 seconds. No flowcharts. No developers. No back and forth."
                : "Forget boxes and arrows. Forget hiring a developer. Open Callacy, type out what you need the front desk to do (the way you would brief a new staff member), and the system compiles a working automation inside a minute. No formal language required. No technical knowledge. Just the actual thing you want done."}
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { value: "100%", label: "No-code" },
                { value: "< 60s", label: "To compile" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-2xl font-extrabold text-foreground leading-none">{s.value}</span>
                  <span className="text-xs text-muted-foreground mt-1 uppercase tracking-wide font-medium">{s.label}</span>
                </div>
              ))}
            </div>

            <a href="https://app.callacy.com/signup">
              <Button size="lg" className="bg-gradient-to-r from-red-700 to-red-800 hover:opacity-90 text-white text-base px-8 py-5 shadow-xl shadow-red-700/25 rounded-xl">
                Build Your First Workflow Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
           
          </m.div>

          {/* Right — dark terminal card */}
          <m.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduce ? 0 : 0.6, delay: 0.15 }}
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/20 border border-white/10 bg-slate-900 dark:bg-black ring-1 ring-white/5">
              <div className="flex items-center gap-2 px-5 py-3.5 bg-slate-900 dark:bg-black border-b border-white/8">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="ml-3 text-xs text-slate-400 font-mono tracking-wide">NL Workflow Builder</span>
                <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  live
                </span>
              </div>

              <div className="px-6 pt-5 pb-4">
                <p className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-3">Your instruction</p>
                {isUS ? (
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-light">
                    "Every Monday at 9 AM, call all leads from last week who didn't book. Remind them of our offer, and if they're interested, book them in. If no one picks up, send a follow-up SMS two hours later"
                  </p>
                ) : (
                  <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-light">
                    "Every Monday morning, ring the customers we serviced last week. Ask how the work is holding up. If they mention anything broken, flag it to me directly and book a callback for the same week"
                  </p>
                )}
              </div>

              <div className="mx-6 mb-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-600/50 to-transparent" />
                <div className="flex items-center gap-1.5 text-xs text-red-400 font-mono font-semibold">
                  <Zap className="w-3.5 h-3.5" />
                  AI Compiling…
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-600/50 to-transparent" />
              </div>

              <div className="px-6 pb-6 space-y-2">
                <p className="text-xs text-slate-500 font-mono uppercase tracking-widest mb-3">Compiled workflow — 5 steps</p>
                {[
                  { icon: "🗓️", step: "Schedule", desc: "Every Monday 09:00 AM — recurring", color: "text-blue-400" },
                  { icon: "🔍", step: "Filter", desc: "Leads from last 7 days, no booking", color: "text-violet-400" },
                  { icon: "📞", step: "Call", desc: "Outbound AI call — re-engagement", color: "text-amber-400" },
                  { icon: "📅", step: "Book", desc: "If interested → auto-book calendar", color: "text-emerald-400" },
                  { icon: "💬", step: "SMS", desc: "No answer → follow-up in 2 hours", color: "text-pink-400" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-slate-900 dark:bg-black border border-white/6 group hover:border-white/12 transition-colors">
                    <span className="text-sm w-6 text-center shrink-0">{item.icon}</span>
                    <span className={`text-xs font-bold w-14 shrink-0 font-mono ${item.color}`}>{item.step}</span>
                    <span className="text-xs text-slate-400">{item.desc}</span>
                    <span className="ml-auto w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </m.div>
        </div>

        {/* How it works steps */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-3">How it works</p>
            {isUS ? (
              <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                From idea to autopilot in{" "}
                <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent">4 steps</span>
              </h3>
            ) : (
              <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                Live in Four Steps.{" "}
                <span className="bg-gradient-to-r from-red-700 to-red-800 bg-clip-text text-transparent"> Off the Tools the Same Day</span>
              </h3>
            )}
          </div>

          <m.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4 relative items-stretch"
          >
            <div className="hidden lg:block absolute top-[28px] left-[calc(25%-12px)] right-[calc(25%-12px)] h-px bg-gradient-to-r from-blue-400 via-violet-400 via-amber-500 to-emerald-500 opacity-25 z-0" />

            {steps.map((card, i) => (
              <m.div
                key={i}
                variants={fadeInUp}
                className="relative flex flex-col items-center text-center group z-10 h-full"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white text-xl font-black mb-6 shadow-xl ${card.shadow} ring-4 ring-white dark:ring-slate-950 relative z-10 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-2xl`}>
                  {card.step}
                </div>
                <m.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={`w-full flex-1 rounded-2xl border p-6 ${card.label} shadow-md group-hover:shadow-xl ${card.glow} transition-all duration-300 overflow-hidden relative`}
                >
                  <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  <span className={`absolute -bottom-3 -right-2 text-8xl font-black leading-none select-none opacity-[0.07] ${card.tag} pointer-events-none`}>
                    {card.step}
                  </span>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white mx-auto mb-4 shadow-lg relative z-10`}>
                    {card.icon}
                  </div>
                  <p className={`text-[10px] font-extrabold uppercase tracking-widest mb-2 ${card.tag}`}>Step {card.step}</p>
                  <h3 className="font-bold text-foreground text-base mb-2 leading-snug">{card.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed relative z-10">{card.desc}</p>
                </m.div>
              </m.div>
            ))}
          </m.div>
        </div>

        {/* Feature pills */}
        <m.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <ul role="list" aria-label="Natural Language Workflow Automation features" className="flex flex-wrap justify-center gap-3 list-none p-0 m-0">
            {tags.map((tag) => (
              <li key={tag.label} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-foreground/75 bg-white dark:bg-slate-900 border border-border hover:border-red-700/40 hover:text-red-700 shadow-sm transition-all duration-200">
                <span aria-hidden="true">{tag.icon}</span>
                {tag.label}
              </li>
            ))}
          </ul>
        </m.div>
      </div>
    </section>
  );
}